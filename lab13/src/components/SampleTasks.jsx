import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { generateTasks, priorities } from '../utils/tasks.js';
import PrioritySelect from './ui/PrioritySelect.jsx';

const samples = generateTasks(5000);

export default function SampleTasks() {
  const [query, setQuery] = useState('');
  const [savedPriority, setPriority] = useLocalStorage('planner-sample-priority', 'all');
  const [sort, setSort] = useState('title');
  const [shaded, setShaded] = useState(false);
  const settledQuery = useDebounce(query, 450);
  const priority = priorities.includes(savedPriority) ? savedPriority : 'all';

  const matches = useMemo(() => {
    console.log('filtering...');
    const term = settledQuery.trim().toLowerCase();
    const filtered = samples.filter(task =>
      task.title.toLowerCase().includes(term) && (priority === 'all' || task.priority === priority));

    return filtered.sort((first, second) => {
      const titleOrder = first.title.localeCompare(second.title);
      if (sort === 'title') return titleOrder;
      return priorities.indexOf(second.priority) - priorities.indexOf(first.priority) || titleOrder;
    });
  }, [settledQuery, priority, sort]);

  return (
    <section className={shaded ? 'panel sample shaded' : 'panel sample'} id="practice" aria-labelledby="practice-heading">
      <div className="section-heading">
        <h2 id="practice-heading">Practice dataset</h2>
        <button type="button" aria-pressed={shaded} onClick={() => setShaded(current => !current)}>Shade list</button>
      </div>
      <div className="form-row">
        <label className="grow">Search sample tasks
          <input type="search" value={query} placeholder="Try “React”" onChange={event => setQuery(event.target.value)} />
        </label>
        <PrioritySelect label="Sample priority" value={priority} onChange={setPriority} includeAll />
        <label>Sort by
          <select value={sort} onChange={event => setSort(event.target.value)}>
            <option value="title">Title</option>
            <option value="priority">Priority</option>
          </select>
        </label>
      </div>
      <p className="sample-count" role="status">
        {query !== settledQuery ? 'Searching...' : `Showing ${Math.min(matches.length, 50)} of ${matches.length.toLocaleString('en-US')} matches · 5,000 sample tasks`}
      </p>
      <ul className="sample-list">
        {matches.slice(0, 50).map(task => <li key={task.id}><span>{task.title}</span><span className={`pill ${task.priority}`}>{task.priority}</span></li>)}
      </ul>
    </section>
  );
}
