import { useCallback, useEffect, useState } from 'react';
import { heroWords } from '../data/portfolio';

export function useHeroReveal(reduceMotion, bootComplete) {
  const [heroExtrasVisible, setHeroExtrasVisible] = useState(false);

  const revealHeroExtras = useCallback(() => {
    const elements = document.querySelectorAll('.reveal-hero');
    elements.forEach((el, index) => {
      setTimeout(() => el.classList.add('in'), 100 + index * 100);
    });
    setHeroExtrasVisible(true);
  }, []);

  useEffect(() => {
    // Reveal hero elements on load or when boot completes
    if (bootComplete || reduceMotion) {
      if (reduceMotion) {
        document.querySelectorAll('.reveal-hero').forEach((el) => el.classList.add('in'));
        setHeroExtrasVisible(true);
      } else {
        revealHeroExtras();
      }
      // Force trigger scroll/layout update for all observers
      setTimeout(() => {
        window.dispatchEvent(new Event('scroll'));
      }, 50);
    }
  }, [bootComplete, reduceMotion, revealHeroExtras]);

  // Always return titleElements to prevent layout shift & collapsed <h1> height on load
  const titleElements = heroWords.map((word, index) => ({
    word: word.replace(/@/g, ''),
    accent: word.startsWith('@'),
    index,
  }));

  return { titleElements, heroExtrasVisible };
}
