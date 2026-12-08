import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ToastContext } from './toastContext.js';

export default function ToastProvider({ children }) {
  const [messages, setMessages] = useState([]);
  const timers = useRef(new Map());
  const nextId = useRef(0);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
    };
  }, []);

  const showToast = useCallback(message => {
    const id = ++nextId.current;
    setMessages(current => [...current, { id, message }]);
    const timer = setTimeout(() => {
      setMessages(current => current.filter(toast => toast.id !== id));
      timers.current.delete(id);
    }, 3000);
    timers.current.set(id, timer);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-list" role="status" aria-live="polite">
        {messages.map(toast => <div className="toast" key={toast.id}>{toast.message}</div>)}
      </div>
    </ToastContext.Provider>
  );
}
