import { useCallback } from 'react';
import { useTasks } from '../context/tasksContext.js';
import { useToast } from '../context/toastContext.js';
import TaskItem from './TaskItem.jsx';

export default function TaskList() {
  const { tasks, dispatch } = useTasks();
  const { showToast } = useToast();

  const toggle = useCallback(task => {
    dispatch({ type: 'toggle', id: task.id });
    showToast(task.done ? `Reopened “${task.title}”` : `Completed “${task.title}”`);
  }, [dispatch, showToast]);

  const remove = useCallback(task => {
    dispatch({ type: 'remove', id: task.id });
    showToast(`Deleted “${task.title}”`);
  }, [dispatch, showToast]);

  const edit = useCallback((id, title, priority) => {
    dispatch({ type: 'edit', id, title, priority });
    showToast(`Updated “${title}”`);
  }, [dispatch, showToast]);

  return (
    <section className="panel" id="tasks" aria-labelledby="tasks-heading">
      <div className="section-heading">
        <h2 id="tasks-heading">My tasks</h2>
        <button type="button" disabled={!tasks.some(task => task.done)}
          onClick={() => dispatch({ type: 'clearCompleted' })}>Clear completed</button>
      </div>
      {tasks.length ? (
        <ul className="task-list">
          {tasks.map(task => <TaskItem key={task.id} task={task} onToggle={toggle} onRemove={remove} onEdit={edit} />)}
        </ul>
      ) : <p className="empty">No tasks yet. Add a study task to get started.</p>}
    </section>
  );
}
