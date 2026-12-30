import { useEffect, useState } from 'react';

function formatWibTime() {
  const now = new Date();
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return { time, date };
}

export function useWibClock() {
  const [clock, setClock] = useState(formatWibTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatWibTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
