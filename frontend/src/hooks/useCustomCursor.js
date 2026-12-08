import { useEffect } from 'react';

export function useCustomCursor(reduceMotion) {
  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (!fine || reduceMotion) {
      document.body.classList.add('no-fine');
      return undefined;
    }

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return undefined;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let frameId;

    const onMove = (event) => {
      mx = event.clientX;
      my = event.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    };

    const loop = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      frameId = requestAnimationFrame(loop);
    };

    const hoverTargets = document.querySelectorAll('a, button, .tilt');
    const onEnter = () => ring.classList.add('h');
    const onLeave = () => ring.classList.remove('h');

    window.addEventListener('mousemove', onMove);
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    frameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      hoverTargets.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
      cancelAnimationFrame(frameId);
    };
  }, [reduceMotion]);
}
