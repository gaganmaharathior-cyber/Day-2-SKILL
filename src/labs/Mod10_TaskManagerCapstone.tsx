import React, { useState, useEffect } from 'react';

// ============================================================================
// DAY 2 • MODULE 10: GRAND FINALE CAPSTONE (ALL MODULES COMBINED!)
// Full Working App: Persistent SJBIT Task Manager with LocalStorage
//
// 📌 COMBINES ALL DAY 2 CONCEPTS:
// • Mod 01-02: Reusable components + Typed Props
// • Mod 03:    Immutable `useState` updates (`[newItem, ...prev]`, `.map`, `.filter`)
// • Mod 04:    `e.stopPropagation()` on Delete button inside clickable Task row
// • Mod 05:    Filter tabs + Search + Stable `key={task.id}` + Empty State
// • Mod 06:    Lazy `useState(() => ...)` + `useEffect` saving to `localStorage`!
// • Mod 07-08: Controlled Form + `.trim()` validation + inline error message
// • Mod 09:    Lifted `tasks` state syncing Form, Filter Tabs, List & Stats Bar!
// ============================================================================

type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
}

const STORAGE_KEY = 'sjbit_day2_mod10_capstone_tasks';

const DEFAULT_TASKS: TaskItem[] = [
  { id: 't-1', title: 'Complete Day 2 React Labs', priority: 'HIGH', completed: true },
  { id: 't-2', title: 'Test LocalStorage persistence on F5 refresh', priority: 'MEDIUM', completed: false }
];

export const Mod10_TaskManagerCapstone: React.FC = () => {
  // Lazy initializer loads saved tasks from localStorage on mount!
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  });

  const [title, setTitle] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [error, setError] = useState<string>('');
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETED'>('ALL');

  // Auto-save to localStorage whenever `tasks` changes!
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Task title must be at least 3 characters.');
      return;
    }
    const newTask: TaskItem = {
      id: `t-${Date.now()}`,
      title: title.trim(),
      priority,
      completed: false
    };
    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setError('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation(); // Prevent toggling completed when clicking Delete!
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'ACTIVE') return !t.completed;
    if (filter === 'COMPLETED') return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const percent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Sibling Stats Banner */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '10px',
          padding: '14px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div>
          <div style={{ fontSize: '11.5px', color: '#38bdf8', fontWeight: 800 }}>
            💾 AUTO-SAVED TO LOCALSTORAGE (TRY PRESSING F5!)
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, marginTop: '2px' }}>
            Completed {completedCount} of {tasks.length} tasks ({percent}%)
          </div>
        </div>
        <button
          onClick={() => setTasks(DEFAULT_TASKS)}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #475569',
            backgroundColor: '#1e293b',
            color: '#e2e8f0',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          🔄 Reset Demo Data
        </button>
      </div>

      {/* Controlled Validated Add Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'flex-start' }}
      >
        <div style={{ flex: 1, minWidth: '220px' }}>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="Add a new task (min 3 chars)..."
            style={{
              width: '100%',
              padding: '9px 12px',
              borderRadius: '8px',
              border: `2px solid ${error ? '#dc2626' : '#94a3b8'}`,
              boxSizing: 'border-box',
              fontSize: '13.5px'
            }}
          />
          {error && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {error}
            </div>
          )}
        </div>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          style={{ padding: '9px 12px', borderRadius: '8px', border: '1px solid #94a3b8', fontSize: '13.5px' }}
        >
          <option value="HIGH">🔴 HIGH</option>
          <option value="MEDIUM">🟡 MEDIUM</option>
          <option value="LOW">🟢 LOW</option>
        </select>

        <button
          type="submit"
          style={{
            padding: '10px 18px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          + Add Task
        </button>
      </form>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(['ALL', 'ACTIVE', 'COMPLETED'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: filter === tab ? '#16a34a' : '#ffffff',
              color: filter === tab ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Task List or Empty State */}
      {filteredTasks.length === 0 ? (
        <div
          style={{
            padding: '24px',
            textAlign: 'center',
            backgroundColor: '#f8fafc',
            border: '1px dashed #94a3b8',
            borderRadius: '10px',
            color: '#64748b',
            fontWeight: 700
          }}
        >
          No tasks in {filter}. Add a task above!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              style={{
                backgroundColor: task.completed ? '#f0fdf4' : '#ffffff',
                border: `1px solid ${task.completed ? '#86efac' : '#cbd5e1'}`,
                borderRadius: '10px',
                padding: '10px 14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>{task.completed ? '✅' : '⬜'}</span>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: '14px',
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? '#166534' : '#0f172a'
                  }}
                >
                  {task.title}
                </span>
                <span
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '6px',
                    backgroundColor: '#f1f5f9',
                    color: '#475569'
                  }}
                >
                  {task.priority}
                </span>
              </div>

              <button
                onClick={(e) => deleteTask(e, task.id)}
                style={{
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
