import { useEffect } from 'react';

export function useTilt(reduceMotion) {
  useEffect(() => {
    if (reduceMotion) return undefined;

    const cards = Array.from(document.querySelectorAll('.tilt')).map((el) => ({
      el,
      tx: 0,
      ty: 0,
      cx: 0,
      cy: 0,
    }));

    const handlers = cards.map((card) => {
      const onMove = (event) => {
        const rect = card.el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.tx = (py - 0.5) * -7;
        card.ty = (px - 0.5) * 7;
      };
      const onLeave = () => {
        card.tx = 0;
        card.ty = 0;
      };

      card.el.addEventListener('mousemove', onMove);
      card.el.addEventListener('mouseleave', onLeave);
      return { card, onMove, onLeave };
    });

    let frameId;
    const loop = () => {
      cards.forEach((card) => {
        card.cx += (card.tx - card.cx) * 0.12;
        card.cy += (card.ty - card.cy) * 0.12;
        card.el.style.transform = `perspective(800px) rotateX(${card.cx}deg) rotateY(${card.cy}deg)`;
      });
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.el.removeEventListener('mousemove', onMove);
        card.el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [reduceMotion]);
}
