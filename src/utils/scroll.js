const HEADER_OFFSET = 72;

export function scrollToSection(hash) {
  const id = hash.replace('#', '');
  const element = document.getElementById(id);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });

  // Re-trigger dynamic entry animation wave on section elements
  element.classList.remove('section-pulse');
  void element.offsetWidth;
  element.classList.add('section-pulse');

  const reveals = element.querySelectorAll('.reveal');
  reveals.forEach((el, idx) => {
    el.classList.remove('in');
    el.style.setProperty('--reveal-index', idx);
    void el.offsetWidth;
    el.classList.add('in');
  });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function handleNavClick(event, hash, onNavigate) {
  event.preventDefault();
  scrollToSection(hash);
  onNavigate?.();
}
