import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds) {
  const [activeSection, setActiveSection] = useState(null);
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const onScroll = () => {
      setShowToTop(window.scrollY > 700);

      let current = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top < 140) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds]);

  return { activeSection, showToTop };
}
