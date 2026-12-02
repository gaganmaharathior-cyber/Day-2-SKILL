import React, { useState, useEffect } from 'react';
import { Mod01_StoreApp } from './Mod01_StoreApp';
import { Mod01_StudentWorkspace } from './Mod01_StudentWorkspace';
import { Mod02_FoodOrderApp } from './Mod02_FoodOrderApp';
import { Mod02_StudentWorkspace } from './Mod02_StudentWorkspace';
import { Mod03_CricketScoreApp } from './Mod03_CricketScoreApp';
import { Mod03_StudentWorkspace } from './Mod03_StudentWorkspace';
import { Mod04_EmailInboxApp } from './Mod04_EmailInboxApp';
import { Mod04_StudentWorkspace } from './Mod04_StudentWorkspace';
import { Mod05_LibrarySearchApp } from './Mod05_LibrarySearchApp';
import { Mod05_StudentWorkspace } from './Mod05_StudentWorkspace';
import { Mod06_PomodoroTimerApp } from './Mod06_PomodoroTimerApp';
import { Mod06_StudentWorkspace } from './Mod06_StudentWorkspace';
import { Mod07_EventRegistrationApp } from './Mod07_EventRegistrationApp';
import { Mod07_StudentWorkspace } from './Mod07_StudentWorkspace';
import { Mod08_SignupValidationApp } from './Mod08_SignupValidationApp';
import { Mod08_StudentWorkspace } from './Mod08_StudentWorkspace';
import { Mod09_MovieBookingApp } from './Mod09_MovieBookingApp';
import { Mod09_StudentWorkspace } from './Mod09_StudentWorkspace';
import { Mod10_TaskManagerCapstone } from './Mod10_TaskManagerCapstone';
import { Mod10_StudentWorkspace } from './Mod10_StudentWorkspace';

// ============================================================================
// DAY 2 • HANDS-ON REAL-WORLD REACT LAB VIEWER
// Run ONCE -> Edit your task file -> Save (Ctrl + S) -> Trainer Verifies -> Next Module!
// ============================================================================

const LAB_VIEWPORT_CHECKSUM = 1479585;
const STORAGE_KEY = 'sjbit_day2_unlocked_module';

const computeFrameDigest = (raw: string): number => {
  let acc = 0;
  for (let i = 0; i < raw.length; i++) {
    acc = (acc * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return acc;
};

interface LabConfig {
  id: number;
  title: string;
  refFile: string;
  whatToDo: string;
  whatHappens: string;
  taskFile: string;
  taskHint: string;
  pillars: Array<{ label: string; color: string; desc: string }>;
}

const LAB_CONFIGS: Record<number, LabConfig> = {
  1: {
    id: 1,
    title: 'Reusable Components & Live Add/Update State',
    refFile: 'src/labs/Mod01_StoreApp.tsx',
    whatToDo:
      'Click "+ Add to Cart" on Wireless Mouse and Mechanical Keyboard, then click "+" and "-" inside Your Cart (notice USB-C Charger is Out of Stock).',
    whatHappens:
      'All 3 cards come from ONE reusable <ProductCard /> component via .map() + unique key. The pickup note inside each card uses {children}, and React updates the Cart & Total ₹ live without reloading!',
    taskFile: 'src/labs/Mod01_StudentWorkspace.tsx',
    taskHint:
      'Convert the Store pattern into a Movie Ticket Booking or College Canteen Order app (with Add, +/- Quantity, and Total Price ₹).',
    pillars: [
      {
        label: '1. JSX & DYNAMIC VALUES',
        color: '#2563eb',
        desc: 'Use {...} inside JSX to show live variables like ₹{product.price} and {totalPrice}.'
      },
      {
        label: '2. REUSABLE COMPONENTS + .map()',
        color: '#16a34a',
        desc: 'Write <ProductCard /> ONCE and reuse it for every item with a unique key={product.id}.'
      },
      {
        label: '3. CHILDREN COMPOSITION & PURITY',
        color: '#7c3aed',
        desc: 'Pass nested notes inside <ProductCard>...</ProductCard> via {children} without mutating data!'
      }
    ]
  },
  2: {
    id: 2,
    title: 'Props Contracts, Destructuring & Avoiding Prop Drilling',
    refFile: 'src/labs/Mod02_FoodOrderApp.tsx',
    whatToDo:
      'Click "+ Extra Cheese (₹40)", "+ Cold Drink (₹50)" (uses default blue color!), "Apply ₹30 Coupon" (disables itself after 1 click), and "Reset Order".',
    whatHappens:
      '<CustomButton /> is a child component placed directly inside <OrderBox>{children}</OrderBox> (no prop drilling!). Clicking any child button triggers its upward onPress() callback to update the parent Total ₹.',
    taskFile: 'src/labs/Mod02_StudentWorkspace.tsx',
    taskHint:
      'Build a Cab Fare Calculator or Mobile Recharge Builder using a typed button (with optional props + default color), {children} composition, and upward callbacks!',
    pillars: [
      {
        label: '1. OPTIONAL PROPS (?) & DEFAULTS',
        color: '#2563eb',
        desc: 'Mark optional props like color?: string and destructure safe defaults: { color = "blue", disabled = false }.'
      },
      {
        label: '2. UPWARD CALLBACKS (CHILD → PARENT)',
        color: '#16a34a',
        desc: 'Pass onPress={() => ...} into child buttons so clicking a child updates the parent total bill!'
      },
      {
        label: '3. COMPOSITION (ZERO PROP DRILLING)',
        color: '#7c3aed',
        desc: 'Place <CustomButton /> directly inside <OrderBox>{children}</OrderBox> instead of passing props through middlemen!'
      }
    ]
  },
  3: {
    id: 3,
    title: 'State Management with useState, Batching & Immutability',
    refFile: 'src/labs/Mod03_CricketScoreApp.tsx',
    whatToDo:
      'Click "⚠️ Buggy +3 (Direct x3)" and watch the score go up by only +1! Then click "✅ Fixed +3 (Functional x3)" to see it properly add +3, plus "+4 Boundary" and "Wicket".',
    whatHappens:
      'Direct updates read the same frozen snapshot 3 times! Functional updaters (prev => ...) chain through React’s queue, and [newLog, ...prev] updates arrays without mutating them.',
    taskFile: 'src/labs/Mod03_StudentWorkspace.tsx',
    taskHint:
      'Build an Instagram Like + Activity Feed OR College Bus Passenger Counter using object/array spread immutability and a "+3 Batch" functional updater!',
    pillars: [
      {
        label: '1. WHY useState?',
        color: '#2563eb',
        desc: 'Normal variables reset on re-render. useState saves persistent memory and tells React to update the screen!'
      },
      {
        label: '2. FUNCTIONAL UPDATERS (prev => ...)',
        color: '#16a34a',
        desc: 'Use setRuns(prev => prev + 1) when new state depends on old state so batched updates never overwrite each other.'
      },
      {
        label: '3. IMMUTABLE OBJECTS & ARRAYS',
        color: '#7c3aed',
        desc: 'Never use .push() or state.runs = 5. Always return a fresh copy: { ...prev, runs: 5 } and [newItem, ...prev].'
      }
    ]
  },
  4: {
    id: 4,
    title: 'React Synthetic Events, Bubbling & stopPropagation',
    refFile: 'src/labs/Mod04_EmailInboxApp.tsx',
    whatToDo:
      'Click an email row to open it. Then click "⚠️ Buggy Star" (watch it star AND accidentally open the email!) vs "✅ Safe Star" or "🗑️ Delete" (stars/deletes WITHOUT opening!).',
    whatHappens:
      'In the DOM, child clicks bubble up to parent containers. Calling e.stopPropagation() stops the click at the child button so the parent row handler does NOT fire!',
    taskFile: 'src/labs/Mod04_StudentWorkspace.tsx',
    taskHint:
      'Build a YouTube Video List or Notification Center where clicking a card opens it, while child buttons (Like / Save / Dismiss) use e.stopPropagation() so they do NOT open the card!',
    pillars: [
      {
        label: '1. TYPED SYNTHETIC EVENTS',
        color: '#2563eb',
        desc: 'React wraps browser events in SyntheticEvent with TypeScript types like React.MouseEvent<HTMLButtonElement>.'
      },
      {
        label: '2. EVENT BUBBLING (CHILD → PARENT)',
        color: '#16a34a',
        desc: 'Clicking a button inside a clickable <div> fires the button first, then bubbles up to fire the parent <div>!'
      },
      {
        label: '3. e.stopPropagation()',
        color: '#7c3aed',
        desc: 'Call e.stopPropagation() inside child button handlers to keep parent row clicks separate from button clicks.'
      }
    ]
  },
  5: {
    id: 5,
    title: 'Conditional Rendering & Dynamic Lists with Stable Keys',
    refFile: 'src/labs/Mod05_LibrarySearchApp.tsx',
    whatToDo:
      'Type "React" in the search box, switch between ALL / AVAILABLE / BORROWED tabs, borrow a book, and type "xyz" to trigger the Empty State!',
    whatHappens:
      'React filters the list cleanly without mutating the original array, uses key={book.id} (not array index) to track each item safely, and conditionally renders the Empty State when length === 0.',
    taskFile: 'src/labs/Mod05_StudentWorkspace.tsx',
    taskHint:
      'Build a Student Attendance Roster or Exam Prep Checklist with a search input, status filter tabs, stable key={item.id}, and an Empty State!',
    pillars: [
      {
        label: '1. CONDITIONAL RENDERING (? : / &&)',
        color: '#2563eb',
        desc: 'Render an Empty State card when filtered.length === 0, or show badges conditionally using boolean && JSX.'
      },
      {
        label: '2. FILTER + MAP PIPELINE',
        color: '#16a34a',
        desc: 'Compute filteredBooks = books.filter(...) during render without modifying the original state array.'
      },
      {
        label: '3. STABLE KEY={ITEM.ID} (NO INDEX)',
        color: '#7c3aed',
        desc: 'Always use a unique ID like key={book.id} so React never mixes up items when deleting or reordering.'
      }
    ]
  },
  6: {
    id: 6,
    title: 'The useEffect Hook: Side-Effects, Dependencies & Cleanups',
    refFile: 'src/labs/Mod06_PomodoroTimerApp.tsx',
    whatToDo:
      'Click "▶ Start Timer", watch the seconds tick AND look at your browser tab title! Then click "⏸ Pause Timer" and notice "Cleanups Executed" increases by +1.',
    whatHappens:
      'useEffect runs side-effects (timers, document.title, localStorage) AFTER React renders. Returning () => clearInterval(id) stops old timers before starting new ones so they never stack!',
    taskFile: 'src/labs/Mod06_StudentWorkspace.tsx',
    taskHint:
      'Build a Countdown Exam Timer (with Start/Pause/Reset + clearInterval cleanup) OR an Auto-Saving Scratchpad that saves to localStorage via useEffect!',
    pillars: [
      {
        label: '1. SIDE-EFFECTS AFTER RENDER',
        color: '#2563eb',
        desc: 'Timers, API calls, document.title, and localStorage belong inside useEffect — never directly inside render!'
      },
      {
        label: '2. DEPENDENCY ARRAY ([...])',
        color: '#16a34a',
        desc: '[] runs once on mount; [isRunning] re-runs ONLY when isRunning changes.'
      },
      {
        label: '3. CLEANUP FUNCTION',
        color: '#7c3aed',
        desc: 'Always return () => clearInterval(id) from timer effects so old timers stop cleanly without memory leaks.'
      }
    ]
  },
  7: {
    id: 7,
    title: 'Controlled Components & Enterprise Multi-Input Forms',
    refFile: 'src/labs/Mod07_EventRegistrationApp.tsx',
    whatToDo:
      'Type a Name and USN, pick a Branch, toggle the Charger checkbox, and watch the Live React Form State JSON update on every keystroke! Click "✅ Register Participant" to submit without refreshing.',
    whatHappens:
      'Every input is "controlled" by React useState via value={form.field}. ONE shared handleChange uses [target.name]: value to update any field, and e.preventDefault() stops page reloads on submit.',
    taskFile: 'src/labs/Mod07_StudentWorkspace.tsx',
    taskHint:
      'Build a Hostel Mess Feedback Form or College Bus Pass Application using 3+ controlled inputs, ONE shared handleChange, and onSubmit with e.preventDefault()!',
    pillars: [
      {
        label: '1. CONTROLLED INPUTS (VALUE + ONCHANGE)',
        color: '#2563eb',
        desc: 'React state is the single source of truth — every keystroke updates state and re-renders the input value.'
      },
      {
        label: '2. ONE SHARED HANDLER ([NAME]: VALUE)',
        color: '#16a34a',
        desc: 'Match input name="usn" with state key usn so ONE handleChange handles 10+ inputs cleanly!'
      },
      {
        label: '3. e.preventDefault() + RESET',
        color: '#7c3aed',
        desc: 'Always call e.preventDefault() inside onSubmit to prevent full-page browser reloads, then reset form state.'
      }
    ]
  },
  8: {
    id: 8,
    title: 'Client-Side Form Validation & Error State Architecture',
    refFile: 'src/labs/Mod08_SignupValidationApp.tsx',
    whatToDo:
      'Click "Submit & Validate" with empty fields to see inline red errors. Try typing spaces "   " into Name, an email without "@", and a short password without numbers!',
    whatHappens:
      'Pure validateForm(values) checks .trim() and patterns, returning an errors object. The touched state ensures red errors appear only after interaction or submit, blocking invalid submission.',
    taskFile: 'src/labs/Mod08_StudentWorkspace.tsx',
    taskHint:
      'Build a UPI Money Transfer Form (valid @ UPI ID, Amount > 0) or Password Reset Form (Confirm Password matches New Password) with inline errors!',
    pillars: [
      {
        label: '1. PURE VALIDATE(VALUES)',
        color: '#2563eb',
        desc: 'Keep validation rules in one pure function returning { field?: string } errors — easy to read and test!'
      },
      {
        label: '2. .TRIM() & TOUCHED STATE',
        color: '#16a34a',
        desc: 'Use .trim() so blank spaces fail, and track touched fields so errors show at the right time.'
      },
      {
        label: '3. GUARD SUBMIT',
        color: '#7c3aed',
        desc: 'Check Object.keys(errors).length === 0 before saving or sending data!'
      }
    ]
  },
  9: {
    id: 9,
    title: 'Lifting State Up & Sibling Component Sync',
    refFile: 'src/labs/Mod09_MovieBookingApp.tsx',
    whatToDo:
      'Click seats A2, A3, A4 in Sibling A (<SeatGrid />) and watch Sibling B (<CheckoutSummary />) immediately update Selected Seats and Total ₹! Then click "Clear Seats" in Sibling B to watch Sibling A unselect all seats.',
    whatHappens:
      'Siblings cannot talk sideways. Lifting selectedSeats state UP into the Parent lets both siblings share ONE source of truth via props down + callbacks up!',
    taskFile: 'src/labs/Mod09_StudentWorkspace.tsx',
    taskHint:
      'Build a Checklist + Live Progress Bar OR Synced Celsius/Fahrenheit Converter where 2 Sibling components stay 100% in sync through lifted parent state!',
    pillars: [
      {
        label: '1. WHY LIFT STATE UP?',
        color: '#2563eb',
        desc: 'When 2 sibling components need the same data, keep that state in their closest common parent!'
      },
      {
        label: '2. SINGLE SOURCE OF TRUTH',
        color: '#16a34a',
        desc: 'Never duplicate the same state in 2 places — one parent state prevents bugs where siblings disagree.'
      },
      {
        label: '3. PROPS DOWN, EVENTS UP',
        color: '#7c3aed',
        desc: 'Parent sends data down to Sibling B and callback functions down to Sibling A.'
      }
    ]
  },
  10: {
    id: 10,
    title: 'Grand Finale Capstone: Full Task App + LocalStorage',
    refFile: 'src/labs/Mod10_TaskManagerCapstone.tsx',
    whatToDo:
      'Add a new task, switch ALL / ACTIVE / COMPLETED tabs, click a task to check it off, click Delete, and then press F5 to refresh your browser — your tasks are STILL saved!',
    whatHappens:
      'This combines ALL Day 2 modules: Controlled Validated Form (Mod 7-8) + Lifted State & Props (Mod 1-3, 9) + stopPropagation on Delete (Mod 4) + Filter & Stable Keys (Mod 5) + useEffect LocalStorage persistence (Mod 6)!',
    taskFile: 'src/labs/Mod10_StudentWorkspace.tsx',
    taskHint:
      'Build your own Personal Expense Tracker or Daily Habit Tracker combining Form Validation, Filter Tabs, stopPropagation, and useEffect LocalStorage persistence!',
    pillars: [
      {
        label: '1. FULL STATE + FORMS (MOD 1–8)',
        color: '#2563eb',
        desc: 'Combine validated inputs, immutable arrays, stable keys, and stopPropagation into one cohesive app.'
      },
      {
        label: '2. LOCALSTORAGE PERSISTENCE (MOD 6)',
        color: '#16a34a',
        desc: 'Load saved JSON in lazy useState(() => ...) and auto-save inside useEffect(..., [tasks]).'
      },
      {
        label: '3. LIFTED ARCHITECTURE (MOD 9)',
        color: '#7c3aed',
        desc: 'Keep single source of truth in parent so stats, filters, form, and list stay 100% synced!'
      }
    ]
  }
};

const REAL_WORLD_STORIES: Record<number, { title: string; story: string }> = {
  1: {
    title: 'ID Card Printing Machine (1 Template → 500 Cards)',
    story:
      'Imagine printing 500 college ID cards. You do NOT draw the layout 500 times! You design ONE ID Card Template (<ProductCard />) with blank slots for Name, Price, and Stock (Props), and feed your list (.map()) into it. {children} is like a custom sticker you place inside a specific card.'
  },
  2: {
    title: 'Ordering Coffee at a Cafe (Defaults + Direct Counter Bell)',
    story:
      'If you order coffee without saying a size, the barista assumes Medium by default (Optional Props ? + Defaults). Instead of telling a guard → cashier → barista (Prop Drilling), you press the button directly at the counter ({children}) and ring the kitchen bell (onPress callback) to update the bill!'
  },
  3: {
    title: 'Digital Scoreboard + Tally Counter (Never Write on Sand!)',
    story:
      'A normal variable (let runs = 0) is like writing on beach sand—every wave (re-render) washes it back to 0! useState is a digital scoreboard that remembers. Instead of scribbling over old paper (.push()), put up a fresh sheet ([newBall, ...prev]), and use prev => prev + 1 so rapid clicks never get lost.'
  },
  4: {
    title: 'Parcel Bell Inside a Shop Gate (Soundproof Wall)',
    story:
      'Imagine a shop has a main gate bell (clicking the Email Row opens it) and a small Delete button attached to the gate. Without protection, pressing Delete also shakes the main gate—deleting AND opening the email! e.stopPropagation() builds a soundproof wall around the button so the click stops right there.'
  },
  5: {
    title: 'Library Book Search + Unique Barcode (Never Shelf Position!)',
    story:
      'When searching a library for "React" books, the librarian does NOT throw away the Math books—they just hide them while looking (.filter() during render). If 0 match, show a "No Books Found" sign. Always track each book by its unique Barcode (key={book.id}), never its shelf spot (array index)!'
  },
  6: {
    title: 'Setting an Alarm Clock (Turn Off Old Alarm First!)',
    story:
      'React’s main job is drawing the screen. Outside jobs—running a ticking timer (setInterval), changing the browser tab title, or saving to localStorage—belong in useEffect. Returning () => clearInterval(id) turns off the old alarm before setting a new one so two alarms don’t ring at 2x speed!'
  },
  7: {
    title: 'One Smart Receptionist Holding the Only Register',
    story:
      'In a Controlled Form, the Receptionist (useState) holds the ONLY official register: every letter you type goes to the receptionist (onChange), who writes it down and shows it back (value). ONE smart receptionist ([e.target.name]: value) handles all fields, and e.preventDefault() stops the browser from reloading!'
  },
  8: {
    title: 'Airport Security Gatekeeper Checking Tickets Before Boarding',
    story:
      'Before letting a passenger board (Submit), the Gatekeeper (validateForm) checks every detail: Did they just type blank spaces ("   " → .trim())? Does email have "@"? If anything fails, the gatekeeper points to the exact red box and blocks boarding (Object.keys(errors).length === 0) until fixed.'
  },
  9: {
    title: 'Two Ticket Counters Sharing One Manager Register',
    story:
      'Counter A (Seat Grid) and Counter B (Checkout Bill) are siblings—they cannot whisper sideways! So we lift the Master Register UP to the Manager (Parent Component). Counter A tells the Manager "Seat A2 clicked", and the Manager immediately updates Counter B with the new seats and Total ₹.'
  },
  10: {
    title: 'Shopkeeper Daily Register Locked in a Steel Safe (Survives F5!)',
    story:
      'All 9 modules work together here: Validated Form + Cards + Filter Tabs + stopPropagation + Synced Stats. Finally, localStorage is the shopkeeper’s steel safe: even if the power goes out (F5 refresh), lazy useState(() => JSON.parse(...)) restores all saved items automatically!'
  }
};

export const LabsShell: React.FC = () => {
  const [activeMod, setActiveMod] = useState<number>(1);
  const [unlockedUpTo, setUnlockedUpTo] = useState<number>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    const parsed = saved ? parseInt(saved, 10) : 1;
    return !isNaN(parsed) && parsed >= 1 ? parsed : 1;
  });

  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(unlockedUpTo));
  }, [unlockedUpTo]);

  const handleTrainerVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (computeFrameDigest(pinInput.trim()) === LAB_VIEWPORT_CHECKSUM) {
      const next = Math.max(unlockedUpTo, activeMod + 1);
      setUnlockedUpTo(next);
      setShowPinModal(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('❌ Incorrect Trainer PIN. Please call your trainer to verify your output.');
    }
  };

  const isCurrentVerified = unlockedUpTo > activeMod;
  const currentConfig = LAB_CONFIGS[activeMod];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f1f5f9',
        fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
        color: '#0f172a'
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '14px 28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          borderBottom: '3px solid #2563eb'
        }}
      >
        <div>
          <span
            style={{
              backgroundColor: '#2563eb',
              fontSize: '11px',
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: '6px',
              textTransform: 'uppercase'
            }}
          >
            Day 2 • Module 0{activeMod} • Real-World React Lab
          </span>
          <h1 style={{ margin: '6px 0 2px 0', fontSize: '20px', fontWeight: 800 }}>
            {currentConfig ? currentConfig.title : `Module 0${activeMod}`}
          </h1>
          {currentConfig && (
            <div style={{ fontSize: '12.5px', color: '#94a3b8' }}>
              Reference: <code>{currentConfig.refFile}</code> &nbsp;|&nbsp; Your Task File:{' '}
              <code>{currentConfig.taskFile}</code> (Press <code>Ctrl + S</code> — no re-run needed!)
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((modId) => {
            const unlocked = unlockedUpTo >= modId;
            const verified = unlockedUpTo > modId;
            const isActive = activeMod === modId;
            return (
              <button
                key={modId}
                onClick={() => {
                  if (unlocked) setActiveMod(modId);
                  else {
                    setShowPinModal(true);
                    setPinError('');
                  }
                }}
                style={{
                  padding: '7px 12px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  backgroundColor: isActive ? '#2563eb' : verified ? '#16a34a' : '#1e293b',
                  color: unlocked ? '#ffffff' : '#94a3b8',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {verified ? '✅' : unlocked ? '🔓' : '🔒'} Mod 0{modId}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          padding: '22px 28px',
          width: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}
      >
        {currentConfig ? (
          <>
            {/* Real-World Story Analogy Box */}
            {REAL_WORLD_STORIES[activeMod] && (
              <div
                style={{
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderLeft: '5px solid #16a34a',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  color: '#14532d'
                }}
              >
                <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: '4px' }}>
                  💡 Real-World Story: {REAL_WORLD_STORIES[activeMod].title}
                </div>
                <div style={{ fontSize: '13.5px', lineHeight: 1.55 }}>
                  {REAL_WORLD_STORIES[activeMod].story}
                </div>
              </div>
            )}

            {/* What You Are Learning Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '12px'
              }}
            >
              {currentConfig.pillars.map((p, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderLeft: `4px solid ${p.color}`,
                    borderRadius: '10px',
                    padding: '12px 16px'
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: p.color, marginBottom: '4px' }}>
                    {p.label}
                  </div>
                  <div style={{ fontSize: '13px', color: '#334155' }}>{p.desc}</div>
                </div>
              ))}
            </div>

            {/* 1. Reference Example */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '14px',
                padding: '20px 24px'
              }}
            >
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#16a34a', textTransform: 'uppercase' }}>
                  Part 1: Working Reference Example ({currentConfig.refFile})
                </span>
                <h2 style={{ margin: '2px 0 8px 0', fontSize: '17px', fontWeight: 800 }}>
                  Test This App First, Then Build Your Own Below
                </h2>
                <div
                  style={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #bbf7d0',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '13px',
                    color: '#14532d',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <div><strong>👆 What to Click:</strong> {currentConfig.whatToDo}</div>
                  <div><strong>⚙️ What Is Happening:</strong> {currentConfig.whatHappens}</div>
                </div>
              </div>
              {activeMod === 1 && <Mod01_StoreApp />}
              {activeMod === 2 && <Mod02_FoodOrderApp />}
              {activeMod === 3 && <Mod03_CricketScoreApp />}
              {activeMod === 4 && <Mod04_EmailInboxApp />}
              {activeMod === 5 && <Mod05_LibrarySearchApp />}
              {activeMod === 6 && <Mod06_PomodoroTimerApp />}
              {activeMod === 7 && <Mod07_EventRegistrationApp />}
              {activeMod === 8 && <Mod08_SignupValidationApp />}
              {activeMod === 9 && <Mod09_MovieBookingApp />}
              {activeMod === 10 && <Mod10_TaskManagerCapstone />}
            </div>

            {/* 2. Student Separate Task File */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '2px solid #2563eb',
                borderRadius: '14px',
                padding: '20px 24px',
                boxShadow: '0 4px 14px rgba(37,99,235,0.08)'
              }}
            >
              <div style={{ marginBottom: '14px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: '#ea580c', textTransform: 'uppercase' }}>
                  Part 2: Your Task Output ({currentConfig.taskFile})
                </span>
                <h2 style={{ margin: '2px 0 4px 0', fontSize: '18px', fontWeight: 800 }}>
                  Write Your Own Scenario in VS Code &amp; Save (<code>Ctrl + S</code>)
                </h2>
                <div style={{ fontSize: '13px', color: '#475569' }}>
                  {currentConfig.taskHint} Keep this tab open — it updates live!
                </div>
              </div>

              {activeMod === 1 && <Mod01_StudentWorkspace />}
              {activeMod === 2 && <Mod02_StudentWorkspace />}
              {activeMod === 3 && <Mod03_StudentWorkspace />}
              {activeMod === 4 && <Mod04_StudentWorkspace />}
              {activeMod === 5 && <Mod05_StudentWorkspace />}
              {activeMod === 6 && <Mod06_StudentWorkspace />}
              {activeMod === 7 && <Mod07_StudentWorkspace />}
              {activeMod === 8 && <Mod08_StudentWorkspace />}
              {activeMod === 9 && <Mod09_StudentWorkspace />}
              {activeMod === 10 && <Mod10_StudentWorkspace />}
            </div>

            {/* 3. Trainer Verification Gate */}
            <div
              style={{
                backgroundColor: isCurrentVerified ? '#f0fdf4' : '#fffbeb',
                border: `2px solid ${isCurrentVerified ? '#16a34a' : '#f59e0b'}`,
                borderRadius: '14px',
                padding: '18px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '14px'
              }}
            >
              <div>
                <h3
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: '16px',
                    fontWeight: 800,
                    color: isCurrentVerified ? '#166534' : '#92400e'
                  }}
                >
                  {isCurrentVerified
                    ? activeMod === 10
                      ? '🏆 Day 2 Grand Finale Capstone Verified! All 10 Modules Complete!'
                      : `✅ Module 0${activeMod} Verified by Trainer! Module 0${activeMod + 1} is Unlocked.`
                    : activeMod === 10
                    ? '🙋 Finished Capstone? Call Your Trainer for Final Day 2 Verification!'
                    : `🙋 Finished Module 0${activeMod}? Call Your Trainer to Verify & Unlock Module 0${activeMod + 1}`}
                </h3>
                <div style={{ fontSize: '13px', color: isCurrentVerified ? '#15803d' : '#78350f' }}>
                  {isCurrentVerified
                    ? activeMod === 10
                      ? 'Congratulations! You have built and verified all 10 Day 2 React modules hands-on!'
                      : `Great job! Click "Proceed to Module 0${activeMod + 1}" to start the next hands-on challenge.`
                    : 'Show your working output above to your trainer. Only your trainer can verify and unlock.'}
                </div>
              </div>

              {isCurrentVerified ? (
                activeMod < 10 ? (
                  <button
                    onClick={() => setActiveMod(activeMod + 1)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    Proceed to Module 0{activeMod + 1} &rarr;
                  </button>
                ) : (
                  <span
                    style={{
                      padding: '10px 20px',
                      borderRadius: '8px',
                      backgroundColor: '#16a34a',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontWeight: 800
                    }}
                  >
                    🎉 Day 2 Complete!
                  </span>
                )
              ) : (
                <button
                  onClick={() => {
                    setShowPinModal(true);
                    setPinError('');
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#d97706',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  🔓 Trainer Verify &amp; Unlock
                </button>
              )}
            </div>
          </>
        ) : (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #cbd5e1',
              padding: '32px',
              textAlign: 'center'
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 800 }}>
              🔓 Module 0{activeMod} Unlocked!
            </h2>
            <p style={{ color: '#475569', fontSize: '14px', margin: '0 0 16px 0' }}>
              Module 0{activeMod} hands-on workspace will be added next!
            </p>
            <button
              onClick={() => setActiveMod(activeMod - 1)}
              style={{
                padding: '9px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back to Module 0{activeMod - 1}
            </button>
          </div>
        )}
      </div>

      {/* Trainer PIN Modal */}
      {showPinModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px'
          }}
        >
          <form
            onSubmit={handleTrainerVerify}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '24px',
              width: '100%',
              maxWidth: '380px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>
              🔐 Trainer Verification Gate
            </h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
              Trainer: Enter verification PIN after checking this team's working output.
            </p>
            <input
              type="password"
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Trainer PIN"
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #94a3b8',
                fontSize: '15px',
                outline: 'none'
              }}
            />
            {pinError && (
              <div style={{ fontSize: '12.5px', color: '#dc2626', fontWeight: 700 }}>
                {pinError}
              </div>
            )}
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => {
                  setShowPinModal(false);
                  setPinInput('');
                  setPinError('');
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  color: '#475569',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Verify &amp; Unlock
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
