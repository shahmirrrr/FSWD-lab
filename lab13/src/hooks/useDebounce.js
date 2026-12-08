import { useEffect, useState } from 'react';

// Takes a value and delay in milliseconds. Returns the last settled value.
export function useDebounce(value, delay) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}
