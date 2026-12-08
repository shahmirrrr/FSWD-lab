import { useEffect, useState } from 'react';

export default function ClockWidget() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearInterval(timer);
      console.log('Clock stopped');
    };
  }, []);

  return <time className="clock" dateTime={time.toISOString()}>
    {time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
  </time>;
}
