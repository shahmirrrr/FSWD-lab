import { memo, useState } from 'react';
import PrioritySelect from './ui/PrioritySelect.jsx';

export default memo(function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);

  function beginEdit() {
    setTitle(task.title);
    setPriority(task.priority);
    setEditing(true);
  }

  function saveEdit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onEdit(task.id, title.trim(), priority);
    setEditing(false);
  }

  return (
    <li className={task.done ? 'task done' : 'task'}>
      {editing ? (
        <form className="form-row edit-form" onSubmit={saveEdit}>
          <label className="grow">Edit title
            <input required maxLength={120} value={title} onChange={event => setTitle(event.target.value)} />
          </label>
          <PrioritySelect value={priority} onChange={setPriority} />
          <button className="primary" type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <label className="task-title">
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task)} />
            <span>{task.title}</span>
          </label>
          <span className={`pill ${task.priority}`}>{task.priority}</span>
          <div className="row-actions">
            <button type="button" aria-label={`Edit ${task.title}`} onClick={beginEdit}>Edit</button>
            <button type="button" aria-label={`Delete ${task.title}`} onClick={() => onRemove(task)}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
});
