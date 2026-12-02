import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 01: WHY REACT COMPONENTS?
// Simple Real-Life Example: A Reusable Student Attendance Card
// Write the card design ONCE -> reuse it for any student!
// ============================================================================

type Attendance = 'Present' | 'Late' | 'Absent';

const BADGE_COLORS: Record<Attendance, { bg: string; text: string; cardBg: string; border: string }> = {
  Present: { bg: '#16a34a', text: '#ffffff', cardBg: '#f0fdf4', border: '#16a34a' },
  Late:    { bg: '#d97706', text: '#ffffff', cardBg: '#fffbeb', border: '#d97706' },
  Absent:  { bg: '#dc2626', text: '#ffffff', cardBg: '#fef2f2', border: '#dc2626' }
};

// Reusable Component #1: Just a colored badge!
const AttendanceBadge: React.FC<{ status: Attendance }> = ({ status }) => {
  const c = BADGE_COLORS[status];
  return (
    <span
      style={{
        backgroundColor: c.bg,
        color: c.text,
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: 800
      }}
    >
      {status}
    </span>
  );
};

// Reusable Component #2: A Student Card that wraps whatever you put inside {children}!
const StudentCard: React.FC<{
  name: string;
  status: Attendance;
  children: React.ReactNode;
}> = ({ name, status, children }) => {
  const c = BADGE_COLORS[status];
  return (
    <div
      style={{
        backgroundColor: c.cardBg,
        border: `2px solid ${c.border}`,
        borderRadius: '12px',
        padding: '16px 20px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <strong style={{ fontSize: '17px', color: '#0f172a' }}>🎓 {name}</strong>
        <AttendanceBadge status={status} />
      </div>
      <div style={{ fontSize: '13.5px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {children}
      </div>
    </div>
  );
};

export const Mod01_Reference: React.FC = () => {
  const [name, setName] = useState('Aarav Sharma');
  const [status, setStatus] = useState<Attendance>('Present');
  const [notes, setNotes] = useState<string[]>(['Roll No: 101', 'Branch: CSE (3rd Sem)']);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '10px 14px', borderRadius: '8px', fontSize: '13.5px', color: '#1e3a8a' }}>
        <strong>Why use Components?</strong> Instead of copy-pasting HTML for 100 students, you build <code>&lt;StudentCard&gt;</code> <strong>ONCE</strong> and change only its <strong>name</strong>, <strong>status</strong>, and inside text (<code>children</code>)!
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', alignItems: 'start' }}>
        {/* Left: Controls + Live Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <StudentCard name={name || 'Student Name'} status={status}>
            {notes.map((n, i) => (
              <div key={i} style={{ backgroundColor: '#fff', padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                {n}
              </div>
            ))}
          </StudentCard>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Type a student name..."
              style={{ padding: '7px 12px', borderRadius: '8px', border: '1px solid #94a3b8', fontSize: '13px', flex: 1, minWidth: '150px' }}
            />
            {(['Present', 'Late', 'Absent'] as Attendance[]).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                style={{
                  padding: '7px 12px',
                  borderRadius: '8px',
                  border: `2px solid ${BADGE_COLORS[s].border}`,
                  backgroundColor: status === s ? BADGE_COLORS[s].bg : '#fff',
                  color: status === s ? '#fff' : '#0f172a',
                  fontSize: '12.5px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {s}
              </button>
            ))}
            <button
              onClick={() => setNotes((prev) => [...prev, `Extra Note #${prev.length - 1}: Submitted Lab!`])}
              style={{ padding: '7px 12px', borderRadius: '8px', border: 'none', backgroundColor: '#0f172a', color: '#fff', fontSize: '12.5px', fontWeight: 700, cursor: 'pointer' }}
            >
              + Add Line Inside Card
            </button>
          </div>
        </div>

        {/* Right: Simple JSX Code */}
        <div style={{ backgroundColor: '#0f172a', color: '#e2e8f0', borderRadius: '12px', padding: '16px', fontFamily: 'Consolas, monospace', fontSize: '13px', lineHeight: '1.6' }}>
          <div style={{ color: '#38bdf8', fontSize: '11.5px', fontWeight: 800, marginBottom: '6px' }}>
            WHAT REACT IS RUNNING RIGHT NOW:
          </div>
          <div>&lt;<span style={{ color: '#4ade80' }}>StudentCard</span> <span style={{ color: '#c084fc' }}>name</span>=<span style={{ color: '#fbbf24' }}>"{name || 'Student Name'}"</span> <span style={{ color: '#c084fc' }}>status</span>=<span style={{ color: '#fbbf24' }}>"{status}"</span>&gt;</div>
          {notes.map((n, i) => (
            <div key={i} style={{ paddingLeft: '16px', color: '#a7f3d0' }}>&lt;div&gt;{n}&lt;/div&gt;</div>
          ))}
          <div>&lt;/<span style={{ color: '#4ade80' }}>StudentCard</span>&gt;</div>
        </div>
      </div>
    </div>
  );
};
