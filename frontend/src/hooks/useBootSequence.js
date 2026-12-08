import { useCallback, useEffect, useState } from 'react';
import { bootLines } from '../data/portfolio';

export function useBootSequence(reduceMotion, onComplete) {
  const [hidden, setHidden] = useState(false);
  const [logHtml, setLogHtml] = useState(bootLines[0]);
  const [progress, setProgress] = useState(0);

  const skip = useCallback(() => {
    setHidden(true);
    document.body.classList.remove('booting');
    onComplete?.();
    setTimeout(() => {
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('resize'));
    }, 30);
  }, [onComplete]);

  useEffect(() => {
    document.body.classList.add('booting');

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
        timeoutId = setTimeout(skip, 600);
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
    };
  }, [reduceMotion, skip]);

  return {
    hidden,
    logHtml,
    progress,
    skip,
  };
}
