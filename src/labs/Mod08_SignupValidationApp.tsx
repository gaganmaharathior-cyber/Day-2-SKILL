import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 08: CLIENT-SIDE FORM VALIDATION & ERROR STATE
// Full Working App: Student Portal Sign-Up with Live Field Validation
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. Pure `validateForm(values)` returns an `errors` object without mutating state.
// 2. `.trim()` catches whitespace-only inputs like `"   "`.
// 3. `touched` tracks which fields the user visited so red errors only appear
//    after interacting or clicking Submit!
// ============================================================================

interface SignupValues {
  name: string;
  email: string;
  password: string;
}

interface SignupErrors {
  name?: string;
  email?: string;
  password?: string;
}

function validateForm(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};
  if (values.name.trim().length < 3) {
    errors.name = 'Name must be at least 3 characters (spaces do not count).';
  }
  if (!values.email.trim().includes('@') || !values.email.trim().includes('.')) {
    errors.email = 'Enter a valid email address (e.g. aarav@sjbit.edu.in).';
  }
  if (values.password.length < 6 || !/\d/.test(values.password)) {
    errors.password = 'Password needs 6+ characters AND at least 1 number.';
  }
  return errors;
}

export const Mod08_SignupValidationApp: React.FC = () => {
  const [values, setValues] = useState<SignupValues>({
    name: '',
    email: '',
    password: ''
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submittedUser, setSubmittedUser] = useState<string | null>(null);

  const errors = validateForm(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setSubmittedUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (!isValid) return;

    setSubmittedUser(`${values.name.trim()} (${values.email.trim()})`);
    setValues({ name: '', email: '', password: '' });
    setTouched({});
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        {/* Full Name */}
        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            Full Name (Min 3 chars)
          </label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Try typing spaces '   ' or 'ab'"
            style={{
              width: '100%',
              padding: '8px 10px',
              borderRadius: '6px',
              border: `2px solid ${touched.name ? (errors.name ? '#dc2626' : '#16a34a') : '#94a3b8'}`,
              boxSizing: 'border-box'
            }}
          />
          {touched.name && errors.name && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.name}
            </div>
          )}
          {touched.name && !errors.name && (
            <div style={{ color: '#16a34a', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ✓ Valid Name
            </div>
          )}
        </div>

        {/* Email */}
        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            College Email
          </label>
          <input
            type="text"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="e.g. priya@sjbit.edu.in"
            style={{
              width: '100%',
              padding: '8px 10px',
              borderRadius: '6px',
              border: `2px solid ${touched.email ? (errors.email ? '#dc2626' : '#16a34a') : '#94a3b8'}`,
              boxSizing: 'border-box'
            }}
          />
          {touched.email && errors.email && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.email}
            </div>
          )}
        </div>

        {/* Password */}
        <div>
          <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
            Password (6+ chars &amp; 1 number)
          </label>
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            placeholder="e.g. react2026"
            style={{
              width: '100%',
              padding: '8px 10px',
              borderRadius: '6px',
              border: `2px solid ${touched.password ? (errors.password ? '#dc2626' : '#16a34a') : '#94a3b8'}`,
              boxSizing: 'border-box'
            }}
          />
          {touched.password && errors.password && (
            <div style={{ color: '#dc2626', fontSize: '12px', fontWeight: 700, marginTop: '4px' }}>
              ❌ {errors.password}
            </div>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: isValid ? '#16a34a' : '#2563eb',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '13.5px',
            cursor: 'pointer'
          }}
        >
          {isValid ? '✅ Create Account (All Valid!)' : 'Submit & Validate'}
        </button>
      </form>

      {submittedUser && (
        <div
          style={{
            backgroundColor: '#f0fdf4',
            border: '1px solid #86efac',
            borderRadius: '10px',
            padding: '12px 16px',
            color: '#166534',
            fontWeight: 700,
            fontSize: '13.5px'
          }}
        >
          🎉 Account Created Successfully for: {submittedUser}
        </div>
      )}
    </div>
  );
};
