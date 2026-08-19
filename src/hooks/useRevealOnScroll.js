import { useEffect } from 'react';

export function useRevealOnScroll(selector = '.reveal') {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    const groups = {};

    elements.forEach((el) => {
      const parent = el.closest('section, .sec, .hero, footer') || el.parentElement;
      groups[parent] = groups[parent] || 0;
      el.style.setProperty('--reveal-index', groups[parent]);
      groups[parent] += 1;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);
}
