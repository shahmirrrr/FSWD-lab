import { useId } from 'react';
import { priorities } from '../../utils/tasks.js';

export default function PrioritySelect({ label = 'Priority', value, onChange, includeAll = false }) {
  const labelId = useId();
  return (
    <label>
      <span id={labelId}>{label}</span>
      <select aria-labelledby={labelId} value={value} onChange={event => onChange(event.target.value)}>
        {includeAll && <option value="all">All priorities</option>}
        {priorities.map(priority => (
          <option key={priority} value={priority}>{priority[0].toUpperCase() + priority.slice(1)}</option>
        ))}
      </select>
    </label>
  );
}
