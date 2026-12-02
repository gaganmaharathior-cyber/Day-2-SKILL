import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 04: SYNTHETIC EVENTS, EVENT BUBBLING & STOPPROPAGATION
// Full Working App: Mini Email Inbox (Click Row to Open vs Star/Delete!)
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. Clicking an Email Row triggers `onClick` on the parent <div> to open it.
// 2. Clicking a button INSIDE that row normally "bubbles" up and ALSO triggers
//    the parent <div>'s onClick!
// 3. `e.stopPropagation()` stops the bubble so Star/Delete ONLY runs its own action!
// ============================================================================

interface EmailItem {
  id: number;
  sender: string;
  subject: string;
  starred: boolean;
}

const INITIAL_EMAILS: EmailItem[] = [
  { id: 1, sender: 'SJBIT Placement Cell', subject: 'Campus Drive Registration Open', starred: false },
  { id: 2, sender: 'HOD CSE Dept', subject: 'React Bootcamp Lab Schedule', starred: true },
  { id: 3, sender: 'GitHub', subject: 'New pull request in team-repo', starred: false }
];

export const Mod04_EmailInboxApp: React.FC = () => {
  const [emails, setEmails] = useState<EmailItem[]>(INITIAL_EMAILS);
  const [openedEmail, setOpenedEmail] = useState<string>('None (Click any row to open)');
  const [eventLog, setEventLog] = useState<string[]>([
    'Event Log: Click a row or a button inside a row...'
  ]);

  const logEvent = (msg: string) => {
    setEventLog((prev) => [msg, ...prev.slice(0, 4)]);
  };

  // Parent Row Click Handler
  const handleOpenRow = (email: EmailItem) => {
    setOpenedEmail(`${email.sender} — "${email.subject}"`);
    logEvent(`📩 PARENT ROW CLICKED: Opened "${email.subject}"`);
  };

  // ✅ SAFE Child Click (Uses e.stopPropagation!)
  const handleSafeStar = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation(); // <-- Stops click from bubbling to the parent row!
    setEmails((prev) =>
      prev.map((em) => (em.id === id ? { ...em, starred: !em.starred } : em))
    );
    logEvent('⭐ SAFE CHILD CLICK: Starred email (stopPropagation blocked parent!)');
  };

  // ❌ BUGGY Child Click (Forgot e.stopPropagation — Bubbles up!)
  const handleBuggyStar = (id: number) => {
    setEmails((prev) =>
      prev.map((em) => (em.id === id ? { ...em, starred: !em.starred } : em))
    );
    logEvent('⚠️ BUGGY CHILD CLICK: Starred email, NOW BUBBLING TO PARENT...');
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>, id: number) => {
    e.stopPropagation();
    setEmails((prev) => prev.filter((em) => em.id !== id));
    logEvent('🗑️ DELETED email cleanly (stopPropagation prevented opening it!)');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Currently Opened Email Preview */}
      <div
        style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '10px',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div style={{ fontSize: '14px', color: '#1e3a8a' }}>
          <strong>📖 Currently Opened Email:</strong> {openedEmail}
        </div>
        <button
          onClick={() => {
            setEmails(INITIAL_EMAILS);
            setOpenedEmail('None (Click any row to open)');
            setEventLog(['🔄 Inbox reset!']);
          }}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #93c5fd',
            backgroundColor: '#ffffff',
            color: '#1d4ed8',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          🔄 Reset Inbox
        </button>
      </div>

      {/* Email Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {emails.map((email) => (
          <div
            key={email.id}
            onClick={() => handleOpenRow(email)}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              cursor: 'pointer'
            }}
          >
            <div>
              <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                {email.starred ? '⭐ ' : '✉️ '}
                {email.sender}
              </strong>
              <div style={{ fontSize: '13px', color: '#475569' }}>{email.subject}</div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={(e) => handleSafeStar(e, email.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#16a34a',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ✅ Safe Star (stopPropagation)
              </button>
              <button
                onClick={() => handleBuggyStar(email.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#ea580c',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ⚠️ Buggy Star (Bubbles!)
              </button>
              <button
                onClick={(e) => handleDelete(e, email.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#dc2626',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Event Bubbling Log */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          borderRadius: '10px',
          padding: '12px 16px',
          fontFamily: 'Consolas, monospace',
          fontSize: '12px'
        }}
      >
        {eventLog.map((line, i) => (
          <div key={i} style={{ color: line.includes('BUGGY') || line.includes('PARENT') ? '#fbbf24' : '#4ade80' }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};
