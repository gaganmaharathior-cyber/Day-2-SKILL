import { useState, useEffect } from "react";
import type { ChangeEvent, FocusEvent, FormEvent, CSSProperties, MouseEvent } from "react";

type Category = "Food" | "Travel" | "Study" | "Fun" | "Other";
type Filter = "ALL" | Category;

interface Expense {
  id: number; // unique and stable, used for key={e.id}
  title: string;
  amount: number;
  category: Category;
  date: string;
}

interface FormValues {
  title: string;
  amount: string;
  category: Category;
}
type Errors = Partial<Record<keyof FormValues, string>>;
type Touched = Partial<Record<keyof FormValues, boolean>>;

const STORAGE_KEY = "mod10-expense-tracker";
const BUDGET = 10000;

const CATS: Record<Category, { icon: string; color: string }> = {
  Food: { icon: "🍔", color: "#ffb347" },
  Travel: { icon: "🚌", color: "#4dd0ff" },
  Study: { icon: "📚", color: "#a78bff" },
  Fun: { icon: "🎮", color: "#ff7ad9" },
  Other: { icon: "🧾", color: "#7dffc6" },
};
const CAT_LIST = Object.keys(CATS) as Category[];
const FILTERS: Filter[] = ["ALL", ...CAT_LIST];

const SEED: Expense[] = [
  { id: 1, title: "Mess monthly fees", amount: 3500, category: "Food", date: "01 Dec" },
  { id: 2, title: "Bus pass", amount: 600, category: "Travel", date: "01 Dec" },
  { id: 3, title: "DS reference book", amount: 450, category: "Study", date: "02 Dec" },
];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

/* ---------- localStorage: lazy initial state (runs once, survives F5) ---------- */
const loadExpenses = (): Expense[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Expense[];
  } catch {
    /* corrupted or blocked storage: fall back to seed */
  }
  return SEED;
};

/* ---------- PURE validation ---------- */
function validateForm(v: FormValues): Errors {
  const e: Errors = {};
  if (v.title.trim().length < 3) e.title = "Title needs at least 3 characters.";
  const raw = v.amount.trim();
  const n = Number(raw);
  if (!raw) e.amount = "Amount is required.";
  else if (Number.isNaN(n)) e.amount = "Amount must be a number.";
  else if (n <= 0) e.amount = "Amount must be greater than 0.";
  else if (!/^\d+(\.\d{1,2})?$/.test(raw)) e.amount = "Use at most 2 decimal places.";
  return e;
}

const text3D = (glow: string): CSSProperties => ({
  color: "#fff",
  textShadow: `0 1px 0 #ffe9d2, 0 2px 0 #ffd2a8, 0 3px 0 #f5b47c, 0 4px 0 #dc9556,
    0 5px 0 #c27a3c, 0 10px 12px rgba(0,0,0,.5), 0 18px 28px rgba(0,0,0,.4), 0 0 28px ${glow}`,
});

const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: 6,
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: 1.5,
  color: "#ffc98a",
  textTransform: "uppercase",
  textShadow: "0 2px 4px rgba(0,0,0,.6)",
};

const inputBase: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 14px",
  borderRadius: 14,
  background: "rgba(24,10,4,.6)",
  color: "#fff",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  boxShadow: "inset 0 3px 8px rgba(0,0,0,.6), 0 1px 0 rgba(255,255,255,.08)",
};

const glass: CSSProperties = {
  borderRadius: 28,
  border: "1px solid rgba(255,255,255,.22)",
  background: "linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04))",
  backdropFilter: "blur(14px)",
  boxShadow: "0 30px 60px rgba(0,0,0,.55), 0 0 40px rgba(255,150,60,.2), inset 0 1px 0 rgba(255,255,255,.35)",
};

/* ---------- Summary panel (reads props only) ---------- */
function SummaryPanel({ expenses, onReset }: { expenses: Expense[]; onReset: () => void }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const pct = Math.min(100, Math.round((total / BUDGET) * 100));
  const over = total > BUDGET;
  const barColor = over ? "linear-gradient(90deg,#ff5c74,#ff9a5c)" : pct > 75 ? "linear-gradient(90deg,#ffb347,#ff9a5c)" : "linear-gradient(90deg,#3dffa8,#b6ff3b)";
  const byCat = CAT_LIST.map((c) => ({ c, sum: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0) }));
  const maxSum = Math.max(1, ...byCat.map((b) => b.sum));

  return (
    <div style={{ ...glass, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "#ffc98a" }}>💾 AUTO-SAVED TO LOCALSTORAGE (TRY F5!)</div>
          <div style={{ fontSize: 40, fontWeight: 900, margin: "6px 0 0", ...text3D("#ff9a3c") }}>{inr(total)}</div>
          <div style={{ fontSize: 13, color: "#ffe2c2" }}>
            spent of {inr(BUDGET)} budget · {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
          </div>
        </div>
        <button className="m10-btn" onClick={onReset} style={{ padding: "9px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.08)", color: "#fff", fontWeight: 800, cursor: "pointer", boxShadow: "0 4px 0 rgba(0,0,0,.4)" }}>
          ⟳ Reset Demo Data
        </button>
      </div>

      <div style={{ height: 16, borderRadius: 16, background: "rgba(255,255,255,.1)", overflow: "hidden", margin: "16px 0 6px", boxShadow: "inset 0 3px 6px rgba(0,0,0,.6)" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 16, background: barColor, transition: "width .5s ease", boxShadow: "0 0 14px rgba(255,170,80,.7)" }} />
      </div>
      {/* conditional rendering: over-budget warning */}
      <div style={{ fontSize: 13, fontWeight: 800, color: over ? "#ff8fa0" : "#9fffd0", minHeight: 18 }}>
        {over ? `⚠ Over budget by ${inr(total - BUDGET)}` : `${pct}% of budget used · ${inr(BUDGET - total)} left`}
      </div>

      {/* 3D category bars */}
      <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
        {byCat.map(({ c, sum }) => (
          <div key={c} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 82, fontSize: 13, fontWeight: 800 }}>{CATS[c].icon} {c}</span>
            <div style={{ flex: 1, height: 14, borderRadius: 8, background: "rgba(255,255,255,.08)", boxShadow: "inset 0 2px 4px rgba(0,0,0,.6)" }}>
              <div style={{ width: `${(sum / maxSum) * 100}%`, height: "100%", borderRadius: 8, transition: "width .5s", background: `linear-gradient(180deg, ${CATS[c].color}, ${CATS[c].color}99)`, boxShadow: `0 3px 0 ${CATS[c].color}66, 0 0 10px ${CATS[c].color}88` }} />
            </div>
            <span style={{ width: 80, textAlign: "right", fontSize: 13, fontWeight: 700 }}>{inr(sum)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Add-expense form (validated, controlled) ---------- */
function ExpenseForm({ onAdd }: { onAdd: (title: string, amount: number, category: Category) => void }) {
  const [form, setForm] = useState<FormValues>({ title: "", amount: "", category: "Food" });
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateForm(form); // derived each render
  const isValid = Object.keys(errors).length === 0;
  const showError = (f: keyof FormValues) => (touched[f] || submitted) && errors[f];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };
  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
  };
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid) return; // guard submit
    onAdd(form.title.trim(), Number(form.amount.trim()), form.category);
    setForm({ title: "", amount: "", category: form.category });
    setTouched({});
    setSubmitted(false);
  };

  const fieldStyle = (f: keyof FormValues): CSSProperties => ({
    ...inputBase,
    border: showError(f) ? "1.5px solid #ff5c74" : "1px solid rgba(255,255,255,.2)",
    boxShadow: showError(f) ? `${inputBase.boxShadow}, 0 0 14px rgba(255,92,116,.4)` : inputBase.boxShadow,
  });
  const Err = ({ f }: { f: keyof FormValues }) =>
    showError(f) ? <div style={{ marginTop: 5, fontSize: 13, fontWeight: 700, color: "#ff8fa0", animation: "shake .35s" }}>⚠ {errors[f]}</div> : null;

  return (
    <form onSubmit={handleSubmit} noValidate style={{ ...glass, padding: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, alignItems: "start" }}>
        <div style={{ gridColumn: "span 2", minWidth: 200 }}>
          <label style={labelStyle} htmlFor="title">What did you spend on?</label>
          <input className="m10-field" style={fieldStyle("title")} id="title" name="title" value={form.title} onChange={handleChange} onBlur={handleBlur} placeholder="e.g. Canteen snacks (min 3 chars)" autoComplete="off" />
          <Err f="title" />
        </div>
        <div>
          <label style={labelStyle} htmlFor="amount">Amount (₹)</label>
          <input className="m10-field" style={fieldStyle("amount")} id="amount" name="amount" inputMode="decimal" value={form.amount} onChange={handleChange} onBlur={handleBlur} placeholder="0.00" autoComplete="off" />
          <Err f="amount" />
        </div>
        <div>
          <label style={labelStyle} htmlFor="category">Category</label>
          <select className="m10-field" style={fieldStyle("category")} id="category" name="category" value={form.category} onChange={handleChange} onBlur={handleBlur}>
            {CAT_LIST.map((c) => (
              <option key={c} value={c} style={{ color: "#000" }}>{CATS[c].icon} {c}</option>
            ))}
          </select>
        </div>
      </div>
      <button type="submit" className="m10-btn" style={{ width: "100%", marginTop: 18, padding: "14px 0", border: "none", borderRadius: 16, fontSize: 16, fontWeight: 900, letterSpacing: 1.5, color: "#3a1c00", cursor: "pointer", background: "linear-gradient(110deg, #ffb347, #ffe27a, #ffb347)", backgroundSize: "200% 100%", animation: "sheen 3.5s linear infinite", boxShadow: "0 14px 26px rgba(255,170,60,.4), 0 5px 0 #b86f10" }}>
        + Add Expense
      </button>
    </form>
  );
}

/* ---------- Parent: single source of truth ---------- */
export function Mod10_StudentWorkspace() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses); // lazy init from localStorage
  const [filter, setFilter] = useState<Filter>("ALL");
  const [openId, setOpenId] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  /* Auto-save whenever the expenses change */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      /* storage full or blocked: ignore */
    }
  }, [expenses]);

  const addExpense = (title: string, amount: number, category: Category) =>
    setExpenses((prev) => [
      { id: Date.now(), title, amount, category, date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) },
      ...prev,
    ]);

  const deleteExpense = (id: number) => setExpenses((prev) => prev.filter((e) => e.id !== id));
  const resetData = () => { setExpenses(SEED); setFilter("ALL"); setOpenId(null); };

  // derived during render
  const visible = filter === "ALL" ? expenses : expenses.filter((e) => e.category === filter);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: -((e.clientY - r.top) / r.height - 0.5) * 3, y: ((e.clientX - r.left) / r.width - 0.5) * 3 });
  };

  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 24, padding: "36px 24px 44px", minHeight: 820, fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#fff", background: "radial-gradient(circle at 15% 10%, #6b2f12 0%, #34150a 45%, #140703 100%)" }}>
      <style>{`
        @keyframes coinSpin { from { transform: rotateY(0deg);} to { transform: rotateY(360deg);} }
        @keyframes bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-20px);} }
        @keyframes rise { from { opacity: 0; transform: translateY(24px);} to { opacity: 1; transform: none;} }
        @keyframes shake { 0%,100% { transform: translateX(0);} 25% { transform: translateX(-5px);} 75% { transform: translateX(5px);} }
        @keyframes sheen { 0% { background-position: 0% 50%;} 100% { background-position: 200% 50%;} }
        @keyframes orbit { from { transform: rotateX(72deg) rotateZ(0deg);} to { transform: rotateX(72deg) rotateZ(360deg);} }
        .m10-field:focus { box-shadow: 0 0 0 3px rgba(255,179,71,.35), inset 0 3px 8px rgba(0,0,0,.6) !important; }
        .m10-btn { transition: transform .18s; }
        .m10-btn:hover { transform: translateY(-3px) scale(1.02); }
        .m10-btn:active { transform: translateY(2px) scale(.98); }
        .m10-row { animation: rise .35s ease both; transition: transform .2s; }
        .m10-row:hover { transform: translateX(6px) translateZ(10px); }
      `}</style>

      {/* floating 3D coins + ring */}
      {[
        { top: 36, right: 56, s: 72, d: "6s" },
        { bottom: 64, left: 46, s: 50, d: "7.5s" },
        { top: 140, left: 80, s: 34, d: "5s" },
      ].map((c, i) => {
        const face: CSSProperties = { position: "absolute", inset: 0, borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 900, fontSize: c.s * 0.5, color: "#7a5200", background: "radial-gradient(circle at 30% 30%, #fff6c2, #ffd23f 45%, #e09b00 100%)", border: `${Math.max(3, c.s / 12)}px solid #ffe27a`, boxShadow: "inset 0 0 14px rgba(160,100,0,.6)", backfaceVisibility: "hidden" };
        return (
          <div key={i} style={{ position: "absolute", top: c.top, bottom: c.bottom, left: c.left, right: c.right, width: c.s, height: c.s, perspective: 700, animation: `bob ${c.d} ease-in-out infinite`, filter: "drop-shadow(0 20px 14px rgba(0,0,0,.5))" }}>
            <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", animation: "coinSpin 4.5s linear infinite" }}>
              <div style={face}>₹</div>
              <div style={{ ...face, transform: "rotateY(180deg)" }}>₹</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 90, left: "46%", width: 160, height: 160, borderRadius: "50%", border: "6px solid rgba(255,179,71,.3)", boxShadow: "0 0 24px rgba(255,179,71,.4)", animation: "orbit 11s linear infinite" }} />

      {/* header */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: 28, animation: "rise .6s ease both" }}>
        <div style={{ fontSize: 12, letterSpacing: 6, fontWeight: 800, color: "#ffc98a" }}>GRAND FINALE</div>
        <h1 style={{ margin: "6px 0 4px", fontSize: 44, fontWeight: 900, letterSpacing: 2, ...text3D("#ff9a3c") }}>EXPENSE TRACKER</h1>
        <p style={{ margin: 0, color: "#ffe2c2", textShadow: "0 2px 4px #000" }}>Track every rupee. Your data stays saved even after a refresh.</p>
      </div>

      <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
        <SummaryPanel expenses={expenses} onReset={resetData} />
        <ExpenseForm onAdd={addExpense} />

        {/* filter tabs */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                className="m10-btn"
                onClick={() => setFilter(f)}
                style={{
                  padding: "9px 18px", borderRadius: 14, fontWeight: 800, letterSpacing: 1, cursor: "pointer",
                  border: active ? "2px solid #ffe27a" : "2px solid rgba(255,255,255,.25)",
                  color: active ? "#3a1c00" : "#fff",
                  background: active ? "linear-gradient(135deg, #ffb347, #ffe27a)" : "rgba(255,255,255,.07)",
                  boxShadow: active ? "0 0 18px rgba(255,200,80,.6), 0 6px 0 #b86f10" : "0 5px 0 rgba(0,0,0,.45)",
                  transform: active ? "translateY(-2px)" : "none",
                }}
              >
                {f === "ALL" ? "ALL" : `${CATS[f].icon} ${f.toUpperCase()}`}
              </button>
            );
          })}
        </div>

        {/* list or empty state */}
        <div style={{ perspective: 1000 }} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
          <div style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transition: "transform .2s ease-out", display: "flex", flexDirection: "column", gap: 12 }}>
            {visible.length === 0 ? (
              <div style={{ padding: 34, textAlign: "center", borderRadius: 22, border: "2px dashed rgba(255,255,255,.3)", color: "#ffd9b0" }}>
                <div style={{ fontSize: 40 }}>📭</div>
                <div style={{ fontWeight: 800, fontSize: 18 }}>No expenses found</div>
                <div style={{ fontSize: 13 }}>Add one above or switch the category tab.</div>
              </div>
            ) : (
              visible.map((e) => {
                const cat = CATS[e.category];
                const open = openId === e.id;
                return (
                  <div
                    key={e.id}
                    className="m10-row"
                    onClick={() => setOpenId(open ? null : e.id)}
                    style={{ padding: "14px 16px", borderRadius: 18, cursor: "pointer", background: `linear-gradient(135deg, ${cat.color}22, rgba(255,255,255,.05))`, border: `1px solid ${cat.color}77`, boxShadow: "0 12px 22px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.28)" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 14, display: "grid", placeItems: "center", fontSize: 22, background: `linear-gradient(160deg, ${cat.color}, ${cat.color}88)`, boxShadow: `0 5px 0 ${cat.color}55, 0 10px 14px rgba(0,0,0,.4)` }}>{cat.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, textShadow: "0 2px 3px rgba(0,0,0,.6)" }}>{e.title}</div>
                        <div style={{ fontSize: 12, color: "#ffe2c2" }}>{e.category}</div>
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#ffd98a", textShadow: "0 2px 0 #8a5a10, 0 4px 6px rgba(0,0,0,.5)" }}>{inr(e.amount)}</div>
                      <button
                        className="m10-btn"
                        onClick={(ev) => { ev.stopPropagation(); deleteExpense(e.id); }} // stop the row click from also firing
                        aria-label={`Delete ${e.title}`}
                        style={{ padding: "7px 12px", borderRadius: 10, border: "none", fontWeight: 800, color: "#fff", cursor: "pointer", background: "linear-gradient(160deg, #ff7a8f, #e0364f)", boxShadow: "0 4px 0 #962035, 0 8px 12px rgba(0,0,0,.4)" }}
                      >
                        Delete
                      </button>
                    </div>
                    {/* conditional rendering: details on row click */}
                    {open && (
                      <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px dashed rgba(255,255,255,.25)", fontSize: 13, color: "#ffe2c2", animation: "rise .25s ease both" }}>
                        📅 Added on {e.date} · ID #{e.id} · {((e.amount / BUDGET) * 100).toFixed(1)}% of your budget
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mod10_StudentWorkspace;