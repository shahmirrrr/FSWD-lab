# Study Planner · Lab 13

CS-301L Full Stack Web Development Lab  
Shahmir Khan · 242837 · BSCS 5C

## Run

Use Node.js 22.12+ or 24 LTS. From the repository's `lab13/` directory:

```sh
npm ci
npm run dev
npm run lint
npm run build
node scripts/reducer-check.js
```

Open the local URL printed by Vite. The planner starts with an empty personal task list. The practice dataset is generated separately and contains 5,000 tasks.

## Component tree

```txt
main.jsx
└─ StrictMode
   └─ ThemeProvider
      └─ ToastProvider (also renders the live notification region)
         └─ TasksProvider
            └─ App
               ├─ ThemeToggle
               ├─ ClockWidget (conditional)
               ├─ TaskForm
               │  └─ PrioritySelect
               ├─ TaskStats
               ├─ TaskList
               │  └─ TaskItem (memo, one per real task)
               │     └─ PrioritySelect (editing only)
               ├─ SampleTasks
               │  └─ PrioritySelect
               └─ BackToTop
```

## Hooks used

| Hook | Files | Purpose |
| --- | --- | --- |
| `useState` | `App`, `ClockWidget`, `BackToTop`, `TaskForm`, `TaskItem`, `SampleTasks`, `ToastProvider`, `useLocalStorage`, `useDebounce`, `useOnlineStatus` | Store interactive values, current time, scroll visibility, local drafts, toast messages, and hook state. |
| `useEffect` | `ClockWidget`, `BackToTop`, `TaskForm`, `TaskStats`, all three providers, all four custom hook files | Set up timers and listeners, focus the input, update the tab title and root theme, and persist values. |
| `useRef` | `TaskForm`, `ToastProvider` | Reach the input, keep the latest task title, and track toast timers and the next toast ID. |
| `useMemo` | `SampleTasks`, `TasksProvider`, `ToastProvider`, `ThemeProvider` | Cache sample results and maintain stable context value objects. |
| `useCallback` | `TaskForm`, `TaskList`, `ToastProvider`, `ThemeProvider` | Stabilize focus, task actions, toast publishing, and theme toggling. |
| `useReducer` | `TasksProvider` | Load persisted tasks once and route task actions through a pure reducer. |
| `useContext` | `tasksContext.js`, `themeContext.js`, `toastContext.js` | Implement the guarded `useTasks`, `useTheme`, and `useToast` hooks. |
| `useId` | `PrioritySelect` | Give each priority selector a unique accessible label. |
| `useTasks` | `TaskForm`, `TaskList`, `TaskStats` | Provide direct access to the real task list and dispatch. |
| `useTheme` | `ThemeToggle` | Read and switch the current theme. |
| `useToast` | `TaskForm`, `TaskList` | Publish feedback after adding, completing, editing, or deleting a task. |
| `useLocalStorage(key, initial)` | `ThemeProvider`, `SampleTasks` | Restore and save the theme and last sample priority filter as JSON, with a fallback if storage fails. |
| `useDebounce(value, delay)` | `SampleTasks` | Settle the sample search after 450 ms of inactivity and cancel superseded timeouts. |
| `useOnlineStatus()` | `App` | Track browser network status and display the offline banner. |
| `useKeyPress(key, handler)` | `TaskForm` | Let the user press N to focus the new-task field from outside an editable control. |

## Refs, memoized filtering and task rows

The most recently added title lives in a ref because adding a task should leave the displayed “Last added” snapshot alone. Clicking **Show last added** copies the ref into state and updates the snapshot. The other form ref points at the input so the page can focus it on mount, after submitting, or when the N shortcut runs.

`generateTasks(5000)` runs once when the module loads. The memo calculation depends on the settled search, priority filter, and sort order. **Shade list** changes a separate UI state. The console adds no `filtering...` entry when that button is clicked. Strict Mode may print two entries for the initial calculation or a dependency change.

With React DevTools update highlighting enabled, the theme toggle and page regions highlighted. The individual task rows showed no highlights. The screenshot captures the update traces immediately after the switch. The props passed to each memoized `TaskItem` keep their identity during the toggle because the task objects and action callbacks stay stable. Editing or completing a task creates a new object for that row so React updates it.

## Screenshot guide

| Task | Evidence in `screenshots/` |
| --- | --- |
| 1 | `task1.png` shows the clock and pending count. Additional captures show the clock cleanup log and the button after scrolling. |
| 2 | `task2.png` shows the sample list, priority filter, sorting and the filtering log after the shade toggle. `task2-ref.png` shows the task input and the last-added snapshot. |
| 3 | `task3.png` shows the real task list and computed statistics. Additional captures show an open edit form, saved changes after a reload, and the reducer script output. |
| 4 | `task4.png` shows the pending debounce message. Additional captures show the offline banner, saved browser storage and the N shortcut focusing the input. |
| 5 | `task5.png` and `task5-dark.png` show both themes. `task5-toast.png` shows task feedback. `task5-highlight.png` shows the theme toggle update experiment. |
| 6 | `task6.png` shows the build and lint output. |

The clock and sample filtering logs, tab title, and localStorage values were captured from the running Chromium browser. The screenshot captions identify the browser diagnostics and recorded terminal outputs.

## Reflection questions

1. **Why must hook calls stay at the top level?** React associates each call with a position in the component's hook sequence. A condition or loop can change that sequence, so a later call could receive state belonging to a different hook.
2. **When does cleanup run?** React runs the effect's cleanup before repeating that effect after a dependency change and when the component unmounts. A clock without cleanup can leave multiple intervals running after it is hidden and shown again.
3. **How do a ref and state differ?** Both survive re-renders. A state update schedules a render, while changing a ref does not. Use a ref for an input element, a timer ID, or a mutable value that the UI can read on demand.
4. **When is memoization unnecessary?** Caching can cost more than repeating a cheap calculation or creating a small function. A memoized component can still render when a prop reference changes or when its own state or a context it reads changes.
5. **When should you use a reducer?** A reducer helps when several named actions change related state. It must produce the same result for the same inputs and preserve the previous state so that React can safely replay updates and compare snapshots.
6. **How does Context prevent prop drilling?** A provider lets distant children read a shared value without passing it through every intermediate component. Consumers update when the context value changes identity. Split independent values into separate contexts and memoize values when their inputs stay stable.
