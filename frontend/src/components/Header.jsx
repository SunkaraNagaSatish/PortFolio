import { useEffect, useState } from 'react';
import { contact, navLinks } from '../data/portfolio';
import { handleNavClick, scrollToTop } from '../utils/scroll';

export default function Header({
  activeSection,
  onOpenCmdPalette,
  onToggleRecruiterMode,
  isRecruiterMode,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const renderLink = (link, className = '') => {
    const sectionId = link.href.slice(1);
    const isActive = activeSection === sectionId;

    return (
      <a
        key={link.href}
        href={link.href}
        className={`${className}${isActive ? ' active' : ''}`.trim()}
        onClick={(event) => handleNavClick(event, link.href, closeMenu)}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header>
      <nav>
        <a
          href="#top"
          className="logo"
          onClick={(event) => {
            event.preventDefault();
            scrollToTop();
            closeMenu();
          }}
        >
          <span className="mark">SN</span>
          nagasatish
        </a>

        <div className="nav-links nav-links--desktop">
          {navLinks.map((link) => renderLink(link))}
        </div>

        <div className="nav-actions">
          {/* Recruiter View Mode Toggle Button */}
          <button
            type="button"
            className={`nav-mode-btn nav-mode-btn--desktop ${isRecruiterMode ? 'recruiter' : ''}`}
            title="Toggle between Full Interactive and Fast-Scan Recruiter Mode"
            onClick={onToggleRecruiterMode}
          >
            {isRecruiterMode ? '🎯 Recruiter View' : '⚡ Interactive'}
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            className="nav-cmd-btn nav-cmd-btn--desktop"
            title="Open Command Palette (Ctrl + K)"
            onClick={onOpenCmdPalette}
          >
            <span>🔍</span>
            <kbd>Ctrl K</kbd>
          </button>

          <a className="nav-cta nav-cta--desktop" href={`mailto:${contact.email}`}>
            Get in touch
          </a>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-inner">
          <button
            type="button"
            className="mobile-link mode-toggle-mobile"
            onClick={() => {
              onToggleRecruiterMode();
              closeMenu();
            }}
          >
            <span>View Mode:</span>
            <strong>{isRecruiterMode ? '🎯 Recruiter' : '⚡ Interactive'}</strong>
          </button>
          <button
            type="button"
            className="mobile-link cmd-toggle-mobile"
            onClick={() => {
              onOpenCmdPalette();
              closeMenu();
            }}
          >
            <span>Command Terminal</span>
            <code>Ctrl + K</code>
          </button>
          {navLinks.map((link) => renderLink(link, 'mobile-link'))}
          <a
            className="btn btn-primary mobile-cta"
            href={`mailto:${contact.email}`}
            onClick={closeMenu}
          >
            Get in touch
          </a>
        </div>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="mobile-overlay"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}
