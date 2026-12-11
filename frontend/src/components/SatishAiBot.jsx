import { useCallback, useEffect, useRef, useState } from 'react';
import { checkHealth, streamChatMessage } from '../utils/aiApi';

const INITIAL_MESSAGE = {
  id: 'welcome-1',
  role: 'model',
  content:
    "Hi! I'm **Bot**, Satish's portfolio AI assistant. I can check Satish's real-time Google Calendar availability, answer questions about his 4+ years of full-stack engineering experience, explain his projects like **TalentAI** & **KIP Bot**, or pass a message straight to him if you'd like to get in touch.\n\nHow can I help you today?",
  timestamp: new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  }),
};

const SUGGESTIONS = [
  '📅 Is Satish available today?',
  "💻 What are Satish's top technical skills?",
  '🤖 Tell me about the email automation AI agents',
  '📨 I want to leave Satish a message',
];

function parseInlineMarkdown(str) {
  if (!str) return '';
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>');
}

function renderFormattedText(text) {
  if (!text) return null;

  const paragraphs = text.split('\n\n');

  return paragraphs.map((para, pIdx) => {
    const lines = para.split('\n');
    const isBulletList =
      lines.length > 1 &&
      lines.every((line) => {
        const t = line.trim();
        return t.startsWith('* ') || t.startsWith('- ') || t.startsWith('🟢 ');
      });

    if (isBulletList) {
      return (
        <ul key={pIdx} className="bot-msg-list">
          {lines.map((line, lIdx) => {
            let cleanLine = line.trim();
            if (cleanLine.startsWith('* ') || cleanLine.startsWith('- ')) {
              cleanLine = cleanLine.substring(2);
            }
            return (
              <li
                key={lIdx}
                dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(cleanLine) }}
              />
            );
          })}
        </ul>
      );
    }

    const parsedHtml = lines
      .map((line) => {
        let trimmed = line.trim();
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          trimmed = '• ' + trimmed.replace(/^[*|-]\s*/, '');
        }
        return parseInlineMarkdown(trimmed);
      })
      .join('<br />');

    return (
      <p
        key={pIdx}
        className="bot-msg-p"
        dangerouslySetInnerHTML={{ __html: parsedHtml }}
      />
    );
  });
}

export default function SatishAiBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesContainerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Check backend status on load & periodically
  useEffect(() => {
    let mounted = true;

    const verifyBackend = async () => {
      const res = await checkHealth();
      if (mounted) {
        setIsOnline(res.status === 'ok');
      }
    };

    verifyBackend();
    const interval = setInterval(verifyBackend, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  // Auto scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Control scroll position when opening or getting new messages
  useEffect(() => {
    if (isOpen) {
      if (messages.length <= 1) {
        // Keep initial welcome message scrolled to top so header text is 100% visible
        if (messagesContainerRef.current) {
          messagesContainerRef.current.scrollTop = 0;
        }
      } else {
        scrollToBottom();
      }
      inputRef.current?.focus();
      setHasUnread(false);
    }
  }, [isOpen, messages.length, scrollToBottom]);

  // Scroll to bottom during live streaming responses
  useEffect(() => {
    if (isOpen && messages.length > 1) {
      scrollToBottom();
    }
  }, [messages, isOpen, scrollToBottom]);

  // Handle input textarea height resizing
  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  // Handle stream send
  const handleSend = async (customText = null) => {
    const textToSend = customText || inputMessage;
    if (!textToSend || !textToSend.trim() || isLoading) return;

    const userMsgText = textToSend.trim();
    if (!customText) {
      setInputMessage('');
      if (inputRef.current) {
        inputRef.current.style.height = 'auto';
      }
    }

    const timeStr = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsgId = `user-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      role: 'user',
      content: userMsgText,
      timestamp: timeStr,
    };

    const botMsgId = `bot-${Date.now()}`;
    const initialBotMsg = {
      id: botMsgId,
      role: 'model',
      content: '',
      events: [],
      timestamp: timeStr,
    };

    // Format conversation history for API
    const historyPayload = messages
      .filter((m) => m.id !== 'welcome-1')
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    setMessages((prev) => [...prev, userMsg, initialBotMsg]);
    setIsLoading(true);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    await streamChatMessage(
      userMsgText,
      historyPayload,
      (event) => {
        setMessages((prevMessages) => {
          return prevMessages.map((msg) => {
            if (msg.id !== botMsgId) return msg;

            const updatedEvents = [...(msg.events || [])];
            let newContent = msg.content;

            if (event.type === 'thinking') {
              updatedEvents.push({
                type: 'thinking',
                status: event.status || 'Analyzing request...',
              });
            } else if (event.type === 'tool_call') {
              updatedEvents.push({
                type: 'tool_call',
                name: event.name,
                args: event.args,
              });
            } else if (event.type === 'tool_result') {
              updatedEvents.push({
                type: 'tool_result',
                name: event.name,
                result: event.result,
              });
            } else if (event.type === 'final_response') {
              newContent = event.content || newContent;
            } else if (event.type === 'error') {
              updatedEvents.push({
                type: 'error',
                message: event.message,
              });
              if (!newContent) {
                newContent = `⚠️ ${event.message || 'Error occurred while contacting Bot.'}`;
              }
            }

            return {
              ...msg,
              content: newContent,
              events: updatedEvents,
            };
          });
        });
      },
      abortControllerRef.current.signal
    );

    setIsLoading(false);
    if (!isOpen) {
      setHasUnread(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearHistory = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  // Helper to format event badges cleanly
  const renderToolEvent = (ev, idx) => {
    if (ev.type === 'thinking') {
      return (
        <div key={idx} className="tool-event-badge thinking">
          <span className="tool-spinner" />
          <span>🧠 {ev.status || 'Analyzing query...'}</span>
        </div>
      );
    }
    if (ev.type === 'tool_call') {
      let label = `Executing ${ev.name}...`;
      let icon = '📅';
      if (ev.name === 'get_availability') {
        label = `Checking Satish's Google Calendar (${ev.args?.date || 'Search'})...`;
      } else if (ev.name === 'get_project_details') {
        label = `Fetching ${ev.args?.project_id || 'project'} specs...`;
      } else if (ev.name === 'get_skills') {
        label = 'Retrieving technical stack...';
      } else if (ev.name === 'send_contact_message') {
        label = 'Sending your message to Satish...';
        icon = '📨';
      }
      return (
        <div key={idx} className="tool-event-badge tool_call">
          <span className="tool-spinner" />
          <span>{icon} {label}</span>
        </div>
      );
    }
    if (ev.type === 'tool_result') {
      let resultText = 'Data retrieved';
      const slots = ev.result?.available_slots || [];
      if (ev.name === 'get_availability' && slots.length > 0) {
        resultText = `Found ${slots.length} available Google Calendar slots`;
      } else if (ev.name === 'send_contact_message') {
        resultText = ev.result?.delivered
          ? 'Message delivered to Satish'
          : ev.result?.reason || 'Could not deliver the message';
      }
      return (
        <div key={idx} className="tool-event-group">
          <div className="tool-event-badge tool_result">
            <span>✅ {resultText}</span>
          </div>
          {ev.name === 'get_availability' && slots.length > 0 && (
            <div className="bot-slot-actions">
              {slots.map((slot, sIdx) => {
                const slotText = `${slot.start} – ${slot.end}`;
                const mailtoUrl = `mailto:nagsatish7893@gmail.com?subject=Meeting Request for Satish (${slotText})&body=Hi Satish,%0D%0A%0D%0AI saw your available calendar slot (${slotText}) on your portfolio. I would like to request a 30-minute chat/interview.%0D%0A%0D%0ABest regards,`;
                return (
                  <a
                    key={sIdx}
                    href={mailtoUrl}
                    className="bot-book-slot-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    📅 Book {slotText} ↵
                  </a>
                );
              })}
            </div>
          )}
        </div>
      );
    }
    if (ev.type === 'error') {
      return (
        <div key={idx} className="tool-event-badge error">
          <span>⚠️ {ev.message}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {/* Floating Trigger Launcher Button */}
      <div id="satish-bot-trigger-wrap">
        {!isOpen && <div className="bot-trigger-tooltip">💬 Ask Bot anything!</div>}
        <button
          id="satish-bot-trigger"
          type="button"
          className={isOpen ? 'open' : ''}
          aria-label={isOpen ? 'Close Bot Assistant' : 'Open Bot Assistant'}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <div className="bot-avatar-ring">
            🤖
            <span className={`bot-status-dot ${isOnline ? 'online' : 'offline'}`} />
            {hasUnread && !isOpen && <span className="bot-unread-ping" />}
          </div>
          <div className="bot-trigger-label">
            <span>Bot</span>
            <span className="ai-tag">{hasUnread ? 'Online' : 'RAG Bot'}</span>
          </div>
        </button>
      </div>

      {/* Floating Chat Drawer Window */}
      <div className={`satish-bot-window ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="bot-header">
          <div className="bot-header-info">
            <div className="bot-header-avatar">🤖</div>
            <div className="bot-header-title">
              <h4>
                Bot
                <span
                  className={`bot-status-badge ${isOnline ? 'online' : 'offline'}`}
                >
                  {isOnline ? '● Online' : '○ Standby'}
                </span>
              </h4>
              <div className="bot-header-subtitle">
                Google Calendar &amp; Portfolio Assistant
              </div>
            </div>
          </div>
          <div className="bot-header-actions">
            <button
              type="button"
              className="bot-icon-btn"
              title="Clear Chat History"
              aria-label="Clear chat history"
              onClick={handleClearHistory}
            >
              🗑️
            </button>
            <button
              type="button"
              className="bot-icon-btn"
              title="Close Assistant"
              aria-label="Close assistant"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Message Log */}
        <div className="bot-messages-list" ref={messagesContainerRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`bot-message-item ${msg.role}`}>
              {/* Tool activity streaming badges */}
              {msg.events && msg.events.length > 0 && (
                <div className="bot-tool-activity">
                  {msg.events.map((ev, idx) => renderToolEvent(ev, idx))}
                </div>
              )}

              {/* Formatted Markdown Message Bubble */}
              {msg.content && (
                <div className="bot-msg-bubble">
                  {renderFormattedText(msg.content)}
                </div>
              )}

              <div className="bot-msg-meta">{msg.timestamp}</div>
            </div>
          ))}

          {/* Empty / Initial State Quick Suggestions */}
          {messages.length === 1 && (
            <div className="bot-suggestions">
              <div className="bot-suggestions-title">Suggested Queries</div>
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="bot-chip-btn"
                  onClick={() => handleSend(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Footer Input Form */}
        <div className="bot-footer">
          <form
            className="bot-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <textarea
              ref={inputRef}
              rows={1}
              className="bot-input-field"
              placeholder="Ask Bot about availability, skills, projects..."
              value={inputMessage}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
            />
            <button
              type="submit"
              className="bot-send-btn"
              disabled={isLoading || !inputMessage.trim()}
              aria-label="Send message"
            >
              ➔
            </button>
          </form>
          <div className="bot-footer-meta">
            FastAPI SSE • Google Calendar &amp; LLM RAG
          </div>
        </div>
      </div>
    </>
  );
}
