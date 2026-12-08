import { useEffect } from 'react';
import { useTasks } from '../context/tasksContext.js';
import { priorities } from '../utils/tasks.js';

export default function TaskStats() {
  const { tasks } = useTasks();
  const done = tasks.filter(task => task.done).length;
  const pending = tasks.length - done;
  const counts = Object.fromEntries(priorities.map(priority => [priority, 0]));
  for (const task of tasks) counts[task.priority]++;

  useEffect(() => {
    document.title = pending ? `Planner (${pending})` : 'Planner';
  }, [pending]);

  return (
    <section className="panel" aria-labelledby="progress-heading">
      <h2 id="progress-heading">Study progress</h2>
      <dl className="stats">
        {[['Total', tasks.length], ['Done', done], ['Pending', pending]].map(([label, count]) => (
          <div key={label}><dt>{label}</dt><dd>{count}</dd></div>
        ))}
      </dl>
      <dl className="priority-stats">
        {priorities.map(priority => <div key={priority}><dt>{priority}</dt><dd>{counts[priority]}</dd></div>)}
      </dl>
    </section>
  );
}
