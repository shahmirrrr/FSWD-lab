import { useEffect } from 'react';

// Takes a key and a handler. Calls the handler outside editable fields and returns nothing.
export function useKeyPress(key, handler) {
  useEffect(() => {
    function handleKey(event) {
      const target = event.target;
      if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey
        || event.altKey || target.closest?.('input, textarea, select, [contenteditable]')) return;

      if (event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        handler();
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [key, handler]);
}
