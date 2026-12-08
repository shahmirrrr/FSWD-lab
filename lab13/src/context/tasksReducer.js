export function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'add':
      return [...tasks, action.task];
    case 'toggle':
      return tasks.map(task => task.id === action.id ? { ...task, done: !task.done } : task);
    case 'remove':
      return tasks.filter(task => task.id !== action.id);
    case 'edit':
      return tasks.map(task => task.id === action.id
        ? { ...task, title: action.title, priority: action.priority }
        : task);
    case 'clearCompleted':
      return tasks.filter(task => !task.done);
    default:
      throw new Error(`Unknown task action: ${action.type}`);
  }
}
