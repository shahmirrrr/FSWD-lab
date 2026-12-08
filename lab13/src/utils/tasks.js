export const priorities = ['low', 'medium', 'high'];

export function generateTasks(count) {
  const topics = ['Algorithms', 'Databases', 'Networks', 'React', 'Writing'];
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `${topics[index % topics.length]} practice ${String(index + 1).padStart(4, '0')}`,
    priority: priorities[index % priorities.length],
    done: false,
    createdAt: index,
  }));
}
