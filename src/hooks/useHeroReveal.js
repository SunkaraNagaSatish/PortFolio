import { useCallback, useEffect, useState } from 'react';
import { heroWords } from '../data/portfolio';

export function useHeroReveal(reduceMotion, bootComplete) {
  const [titleReady, setTitleReady] = useState(false);
  const [heroExtrasVisible, setHeroExtrasVisible] = useState(false);

  const revealHeroExtras = useCallback(() => {
    const elements = document.querySelectorAll('.reveal-hero');
    elements.forEach((el, index) => {
      setTimeout(() => el.classList.add('in'), 120 + index * 130);
    });
    setHeroExtrasVisible(true);
  }, []);

  useEffect(() => {
    if (!bootComplete) return;

    setTitleReady(true);

    if (reduceMotion) {
      document.querySelectorAll('.reveal-hero').forEach((el) => el.classList.add('in'));
      setHeroExtrasVisible(true);
      return;
    }

    revealHeroExtras();
  }, [bootComplete, reduceMotion, revealHeroExtras]);

  const titleElements = titleReady
    ? heroWords.map((word, index) => ({
        word: word.replace(/@/g, ''),
        accent: word.startsWith('@'),
        index,
      }))
    : [];

  return { titleElements, heroExtrasVisible };
}
