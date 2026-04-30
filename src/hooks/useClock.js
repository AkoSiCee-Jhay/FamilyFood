import { useState, useEffect } from 'react';

export const useClock = () => {
  const [clock, setClock] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      const dateString = now.toLocaleDateString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
      setClock(timeString);
      setDate(dateString);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return { clock, date };
};