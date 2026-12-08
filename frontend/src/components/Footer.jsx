import { useState } from 'react';
import { contact } from '../data/portfolio';

export default function Footer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('Opens your email client with these details filled in.');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail) {
      setNote('Please enter your email address.');
      setSent(false);
      return;
    }

    const subject = encodeURIComponent(`Role opportunity — from ${trimmedName || 'a recruiter'}`);
    const body = encodeURIComponent(
      `${trimmedMessage || '(no details added)'}\n\n— ${trimmedName || ''} ${trimmedEmail ? `(${trimmedEmail})` : ''}`,
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setNote('Opening your email client...');
    setSent(true);
  };

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="foot-cta reveal">
            <div className="eyebrow">
              <span className="tick" />
              Contact
            </div>
            <h2>Let&apos;s talk about the role.</h2>
            <p className="contact-sub">
              Open to full-time Frontend / Full Stack / GenAI roles and high-impact contract work.
              Based in India, comfortable with remote &amp; hybrid.
            </p>

            <div className="contact-rows">
              <a className="contact-row" href={`mailto:${contact.email}`}>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <span className="label">{contact.email}</span>
              </a>
              <a className="contact-row" href={`tel:${contact.phone}`}>
                <span className="contact-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.78.6 2.63a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.45-1.45a2 2 0 0 1 2.11-.45c.85.28 1.73.48 2.63.6A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="label">{contact.phoneDisplay}</span>
              </a>
              <a
                className="contact-row"
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon" style={{ fontWeight: 700, fontSize: '0.72rem' }}>
                  in
                </span>
                <span className="label">LinkedIn Profile</span>
              </a>
              <a
                className="contact-row"
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon">↗</span>
                <span className="label">GitHub Profile</span>
              </a>
            </div>
          </div>

          <div className="contact-form reveal">
            <input
              type="text"
              id="cf-name"
              placeholder="Your name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <input
              type="email"
              id="cf-email"
              placeholder="Work email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <textarea
              id="cf-msg"
              placeholder="Role, team, or project details..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <button className="btn btn-primary" id="cf-send" type="button" onClick={handleSend}>
              Send message
            </button>
            <div className={`cf-note${sent ? ' sent' : ''}`}>{note}</div>
          </div>
        </div>

        <div className="foot-meta">
          <span>Machilipatnam / Hyderabad, India</span>
          <span>© 2026 Sunkara Nagasatish</span>
        </div>
      </div>
    </footer>
  );
}
