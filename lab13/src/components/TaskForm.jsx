import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext.js';
import { useToast } from '../context/toastContext.js';
import { useKeyPress } from '../hooks/useKeyPress.js';
import PrioritySelect from './ui/PrioritySelect.jsx';

export default function TaskForm() {
  const { dispatch } = useTasks();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [lastAdded, setLastAdded] = useState('');
  const input = useRef(null);
  const latestTitle = useRef('');
  const focusInput = useCallback(() => input.current?.focus(), []);
  useEffect(() => { focusInput(); }, [focusInput]);
  useKeyPress('n', focusInput);

  function addTask(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      focusInput();
      return;
    }

    const createdAt = Date.now();
    const task = {
      id: typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
      title: trimmed,
      priority,
      done: false,
      createdAt,
    };
    dispatch({ type: 'add', task });
    latestTitle.current = trimmed;
    setTitle('');
    focusInput();
    showToast(`Added “${trimmed}”`);
  }

  return (
    <section className="panel" aria-labelledby="add-heading">
      <h2 id="add-heading">Add a task</h2>
      <form className="form-row" onSubmit={addTask}>
        <label className="grow">New task
          <input ref={input} required maxLength={120} placeholder="e.g. Review React hooks"
            value={title} onChange={event => setTitle(event.target.value)} />
        </label>
        <PrioritySelect value={priority} onChange={setPriority} />
        <button className="primary" type="submit">Add</button>
      </form>
      <div className="form-footer">
        <span>Press <kbd>N</kbd> to focus New task.</span>
        <button className="quiet" type="button" onClick={() => setLastAdded(latestTitle.current || 'None yet')}>Show last added</button>
      </div>
      {lastAdded && <p role="status" className="last-added">Last added: {lastAdded}</p>}
    </section>
  );
}
