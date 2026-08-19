import { useEffect, useState } from 'react';

export function useClock() {
  const [time, setTime] = useState('IST —:—:—');

  useEffect(() => {
    const tick = () => {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
      setTime(`IST ${formatted}`);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
