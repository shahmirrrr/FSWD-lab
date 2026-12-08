import { useState } from 'react';
import BackToTop from './components/BackToTop.jsx';
import ClockWidget from './components/ClockWidget.jsx';
import SampleTasks from './components/SampleTasks.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useOnlineStatus } from './hooks/useOnlineStatus.js';

export default function App() {
  const [showClock, setShowClock] = useState(true);
  const online = useOnlineStatus();
  return (
    <>
      <header>
        <div className="header-inner">
          <a className="brand" href="#top"><span aria-hidden="true">✓</span> Study Planner</a>
          <nav aria-label="Sections"><a href="#tasks">My tasks</a><a href="#practice">Practice dataset</a></nav>
          <ThemeToggle />
        </div>
      </header>
      <main id="top">
        {!online && <p className="offline" role="alert">You are offline</p>}
        <div className="hero">
          <div><h1>Study Planner</h1><p>Organize your coursework and track what’s left to do.</p></div>
          <div className="clock-box">
            <label><input type="checkbox" checked={showClock} onChange={event => setShowClock(event.target.checked)} /> Show clock</label>
            {showClock && <ClockWidget />}
          </div>
        </div>
        <div className="overview"><TaskForm /><TaskStats /></div>
        <TaskList />
        <SampleTasks />
      </main>
      <BackToTop />
    </>
  );
}
