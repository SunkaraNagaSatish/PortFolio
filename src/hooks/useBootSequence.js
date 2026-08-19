import { useCallback, useEffect, useState } from 'react';
import { bootLines, confidenceQuotes } from '../data/portfolio';

export function useBootSequence(reduceMotion, onComplete) {
  const [hidden, setHidden] = useState(false);
  const [logHtml, setLogHtml] = useState(bootLines[0]);
  const [progress, setProgress] = useState(0);
  const [quote, setQuote] = useState('');

  const skip = useCallback(() => {
    setHidden(true);
    document.body.classList.remove('booting');
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    document.body.classList.add('booting');

    let lastIndex = -1;
    try {
      const stored = sessionStorage.getItem('lastQuoteIndex');
      if (stored !== null) {
        lastIndex = parseInt(stored, 10);
      }
    } catch {
      // Ignore storage restrictions
    }

    let randomIndex = Math.floor(Math.random() * confidenceQuotes.length);
    if (confidenceQuotes.length > 1 && randomIndex === lastIndex) {
      randomIndex = (randomIndex + 1) % confidenceQuotes.length;
    }

    try {
      sessionStorage.setItem('lastQuoteIndex', String(randomIndex));
    } catch {
      // Ignore storage restrictions
    }

    setQuote(confidenceQuotes[randomIndex]);

    if (reduceMotion) {
      skip();
      return undefined;
    }


    let index = 0;
    let timeoutId;

    const next = () => {
      if (index < bootLines.length) {
        setLogHtml(bootLines[index]);
        setProgress(((index + 1) / bootLines.length) * 100);
        index += 1;
        timeoutId = setTimeout(next, 650);
      } else {
        timeoutId = setTimeout(() => {
          skip();
        }, 1800);
      }
    };


    next();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        skip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('booting');
    };
  }, [reduceMotion, skip]);

  return { hidden, logHtml, progress, quote, skip };
}

