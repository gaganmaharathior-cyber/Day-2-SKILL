import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 07: CONTROLLED COMPONENTS & MULTI-INPUT FORMS
// Full Working App: SJBIT Tech Fest Registration Form
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. Every input has `name="..."` and `value={form.fieldName}`.
// 2. ONE shared `handleChange` updates any field using `[name]: value`!
// 3. `onSubmit` calls `e.preventDefault()` so the page NEVER reloads,
//    adds the registration to the list, and resets the form to empty!
// ============================================================================

interface RegistrationForm {
  fullName: string;
  usn: string;
  branch: 'CSE' | 'ISE' | 'ECE' | 'AIML';
  needCharger: boolean;
}

const INITIAL_FORM: RegistrationForm = {
  fullName: '',
  usn: '',
  branch: 'CSE',
  needCharger: false
};

export const Mod07_EventRegistrationApp: React.FC = () => {
  const [form, setForm] = useState<RegistrationForm>(INITIAL_FORM);
  const [registrations, setRegistrations] = useState<RegistrationForm[]>([
    { fullName: 'Aarav Sharma', usn: '1JB24CS001', branch: 'CSE', needCharger: true }
  ]);

  // ONE shared handler for text inputs, dropdowns, AND checkboxes!
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const value =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setForm((prev) => ({
      ...prev,
      [target.name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // <-- Stops browser from reloading the page!
    if (!form.fullName.trim() || !form.usn.trim()) return;

    setRegistrations((prev) => [form, ...prev]);
    setForm(INITIAL_FORM); // Reset all fields cleanly
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
          alignItems: 'start'
        }}
      >
        {/* Left: Controlled Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="e.g. Priya Nair"
              style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #94a3b8', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              USN
            </label>
            <input
              type="text"
              name="usn"
              value={form.usn}
              onChange={handleChange}
              placeholder="e.g. 1JB24CS042"
              style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #94a3b8', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
              Branch
            </label>
            <select
              name="branch"
              value={form.branch}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #94a3b8', boxSizing: 'border-box' }}
            >
              <option value="CSE">CSE</option>
              <option value="ISE">ISE</option>
              <option value="ECE">ECE</option>
              <option value="AIML">AIML</option>
            </select>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="needCharger"
              checked={form.needCharger}
              onChange={handleChange}
            />
            Need Power Extension / Charger?
          </label>

          <button
            type="submit"
            style={{
              padding: '9px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            ✅ Register Participant
          </button>
        </form>

        {/* Right: Live Controlled State Mirror + Submitted List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              backgroundColor: '#0f172a',
              color: '#38bdf8',
              borderRadius: '10px',
              padding: '12px 14px',
              fontFamily: 'Consolas, monospace',
              fontSize: '12px'
            }}
          >
            <div style={{ color: '#94a3b8', marginBottom: '4px' }}>⚡ Live React Form State:</div>
            <pre style={{ margin: 0, color: '#4ade80' }}>{JSON.stringify(form, null, 2)}</pre>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <strong style={{ fontSize: '13px' }}>Registered ({registrations.length}):</strong>
            {registrations.map((r, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '13px'
                }}
              >
                🎓 <strong>{r.fullName}</strong> ({r.usn}) — {r.branch}{' '}
                {r.needCharger ? '🔌' : ''}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
