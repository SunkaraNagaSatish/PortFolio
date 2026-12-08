import { useEffect, useRef, useState } from 'react';
import { contact, deployments, navLinks } from '../data/portfolio';
import { handleNavClick } from '../utils/scroll';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenBot,
  onToggleRecruiterMode,
  isRecruiterMode,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Commands definition
  const COMMANDS = [
    // Navigation
    ...navLinks.map((link) => ({
      id: `nav-${link.href}`,
      category: 'Navigation',
      icon: '🧭',
      title: `Go to ${link.label}`,
      subtitle: `Jump to #${link.href.slice(1)} section`,
      action: () => {
        handleNavClick({ preventDefault: () => {} }, link.href);
        onClose();
      },
    })),
    // Actions
    {
      id: 'action-ask-bot',
      category: 'Actions',
      icon: '🤖',
      title: 'Ask Satish AI Assistant',
      subtitle: 'Check availability or ask technical questions',
      action: () => {
        onOpenBot();
        onClose();
      },
    },
    {
      id: 'action-toggle-mode',
      category: 'Actions',
      icon: '🎯',
      title: isRecruiterMode
        ? 'Switch to Full Interactive Mode'
        : 'Switch to Executive Recruiter Mode',
      subtitle: isRecruiterMode
        ? 'Show full animations & interactive visualizers'
        : 'High-density fast-scan summary for HR & recruiters',
      action: () => {
        onToggleRecruiterMode();
        onClose();
      },
    },
    {
      id: 'action-copy-email',
      category: 'Actions',
      icon: '✉️',
      title: 'Copy Contact Email',
      subtitle: contact.email,
      action: () => {
        navigator.clipboard?.writeText(contact.email);
        alert(`Copied ${contact.email} to clipboard!`);
        onClose();
      },
    },
    {
      id: 'action-linkedin',
      category: 'Actions',
      icon: '🔗',
      title: 'Open LinkedIn Profile',
      subtitle: contact.linkedin,
      action: () => {
        window.open(contact.linkedin, '_blank');
        onClose();
      },
    },
    {
      id: 'action-github',
      category: 'Actions',
      icon: '💻',
      title: 'Open GitHub Profile',
      subtitle: contact.github,
      action: () => {
        window.open(contact.github, '_blank');
        onClose();
      },
    },
    // Deployments
    ...deployments.map((d) => ({
      id: `deploy-${d.id}`,
      category: 'Projects & Deployments',
      icon: d.cyan ? '⚡' : '🚀',
      title: d.title,
      subtitle: d.description,
      action: () => {
        handleNavClick({ preventDefault: () => {} }, '#deployments');
        onClose();
      },
    })),
    // Skills
    {
      id: 'skill-voice-ai',
      category: 'Skills & Tech',
      icon: '🎙️',
      title: 'Voice AI & Barge-In Interrupts',
      subtitle: 'ElevenLabs WebSocket API, Azure Speech SDK, WebSockets',
      action: () => {
        handleNavClick({ preventDefault: () => {} }, '#genai');
        onClose();
      },
    },
    {
      id: 'skill-rag',
      category: 'Skills & Tech',
      icon: '🧠',
      title: 'RAG & Vector Search',
      subtitle: 'ChromaDB, PostgreSQL, Prompt Engineering, Gemini Live API',
      action: () => {
        handleNavClick({ preventDefault: () => {} }, '#genai');
        onClose();
      },
    },
    {
      id: 'skill-frontend',
      category: 'Skills & Tech',
      icon: '⚛️',
      title: 'Frontend Mastery',
      subtitle: 'React.js, Next.js, TypeScript, RTK Query, Redux Saga',
      action: () => {
        handleNavClick({ preventDefault: () => {} }, '#components');
        onClose();
      },
    },
  ];

  // Filter commands by query
  const filteredCommands = COMMANDS.filter((cmd) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.subtitle.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q)
    );
  });

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredCommands.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredCommands.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="cmd-header">
          <span className="cmd-search-icon">🔍</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or search (e.g. RAG, TalentAI, mode...)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd className="cmd-kbd-esc" onClick={onClose}>
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="cmd-results">
          {filteredCommands.length === 0 ? (
            <div className="cmd-empty">No matching commands found.</div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                className={`cmd-item ${idx === selectedIndex ? 'selected' : ''}`}
                onClick={cmd.action}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <span className="cmd-item-icon">{cmd.icon}</span>
                <div className="cmd-item-text">
                  <div className="cmd-item-title">{cmd.title}</div>
                  <div className="cmd-item-sub">{cmd.subtitle}</div>
                </div>
                <span className="cmd-item-badge">{cmd.category}</span>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="cmd-footer">
          <span>
            Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate, <kbd>↵</kbd> to select
          </span>
          <span className="cmd-meta">Satish OS Terminal</span>
        </div>
      </div>
    </div>
  );
}
