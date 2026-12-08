import { useEffect, useMemo, useReducer } from 'react';
import { TasksContext } from './tasksContext.js';
import { tasksReducer } from './tasksReducer.js';
import { readStorage, writeStorage } from '../utils/storage.js';
import { priorities } from '../utils/tasks.js';

const storageKey = 'planner-tasks';

function loadTasks() {
  const saved = readStorage(storageKey, []);
  if (!Array.isArray(saved)) return [];
  return saved.filter(task => task && typeof task.id === 'string'
    && typeof task.title === 'string' && priorities.includes(task.priority)
    && typeof task.done === 'boolean' && Number.isFinite(task.createdAt));
}

export default function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadTasks);
  useEffect(() => writeStorage(storageKey, tasks), [tasks]);
  const value = useMemo(() => ({ tasks, dispatch }), [tasks, dispatch]);
  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
