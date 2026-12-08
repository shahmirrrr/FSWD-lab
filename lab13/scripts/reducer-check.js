import assert from 'node:assert/strict';
import { tasksReducer } from '../src/context/tasksReducer.js';

const before = Object.freeze([]);
const task = Object.freeze({ id: '1', title: 'Review React hooks', priority: 'high', done: false, createdAt: 0 });
const added = Object.freeze(tasksReducer(before, { type: 'add', task }));
const toggled = tasksReducer(added, { type: 'toggle', id: task.id });

console.log('Before add (unchanged):', JSON.stringify(before));
console.log('After add / before toggle (unchanged):', JSON.stringify(added));
console.log('After toggle:', JSON.stringify(toggled));

assert.deepEqual(before, []);
assert.equal(added[0].done, false);
assert.equal(toggled[0].done, true);
assert.notEqual(added[0], toggled[0]);
const edited = tasksReducer(added, { type: 'edit', id: task.id, title: 'Read chapter 2', priority: 'low' });
assert.deepEqual(edited[0], { ...task, title: 'Read chapter 2', priority: 'low' });
assert.equal(added[0].title, 'Review React hooks');
assert.deepEqual(tasksReducer(edited, { type: 'remove', id: task.id }), []);
assert.deepEqual(tasksReducer(toggled, { type: 'clearCompleted' }), []);
assert.throws(() => tasksReducer(before, { type: 'unknown' }), /Unknown task action/);
console.log('PASS: all actions, unknown action and immutable state.');
