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

    const checkVisible = () => {
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      elements.forEach((el) => {
        if (el.classList.contains('in')) return;
        const rect = el.getBoundingClientRect();
        // Immediately reveal if element is inside or near the viewport
        if (rect.top < windowHeight * 1.15 && rect.bottom > -50) {
          el.classList.add('in');
        }
      });
    };

    // Immediate check on mount
    checkVisible();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '120px 0px 80px 0px',
      },
    );

    elements.forEach((el) => {
      observer.observe(el);
    });

    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkVisible);
      window.removeEventListener('resize', checkVisible);
    };
  }, [selector]);
}
