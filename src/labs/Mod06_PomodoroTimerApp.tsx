import React, { useState, useEffect } from 'react';

// ============================================================================
// DAY 2 • MODULE 06: THE USEEFFECT HOOK, DEPENDENCIES & CLEANUPS
// Full Working App: Study Timer + Live Browser Tab Title + Cleanup Demo
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. `useEffect` runs AFTER React renders the UI.
// 2. Effect #1 depends on `[isRunning]`: Starts `setInterval` when running,
//    and ALWAYS returns `() => clearInterval(id)` to prevent stacked timers!
// 3. Effect #2 depends on `[seconds, isRunning]`: Updates `document.title`
//    (look at your browser tab!) whenever time changes.
// ============================================================================

export const Mod06_PomodoroTimerApp: React.FC = () => {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [cleanupCount, setCleanupCount] = useState<number>(0);

  // Effect 1: Interval Timer with Mandatory Cleanup!
  useEffect(() => {
    if (!isRunning) return;

    const timerId = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup runs when user clicks Pause/Reset or unmounts!
    return () => {
      window.clearInterval(timerId);
      setCleanupCount((c) => c + 1);
    };
  }, [isRunning]);

  // Effect 2: Sync Browser Tab Title (Side-effect outside React DOM)
  useEffect(() => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    document.title = isRunning ? `⏱️ ${mins}:${secs} — Studying` : 'SJBIT Day 2 Labs';

    return () => {
      document.title = 'SJBIT Day 2 Labs';
    };
  }, [seconds, isRunning]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Timer Card */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase' }}>
            ⏱️ Study Session Timer (Watch Your Browser Tab Title!)
          </div>
          <div style={{ fontSize: '38px', fontWeight: 800, fontFamily: 'Consolas, monospace', marginTop: '4px' }}>
            {mins}:{secs}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Cleanups Executed</div>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#4ade80' }}>
            {cleanupCount}x
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setIsRunning((r) => !r)}
          style={{
            padding: '9px 18px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isRunning ? '#d97706' : '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          {isRunning ? '⏸ Pause Timer' : '▶ Start Timer'}
        </button>

        <button
          onClick={() => {
            setIsRunning(false);
            setSeconds(0);
          }}
          style={{
            padding: '9px 18px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#334155',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
};
