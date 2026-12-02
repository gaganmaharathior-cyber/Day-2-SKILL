import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent, CSSProperties, MouseEvent } from "react";

interface FormValues {
  payeeName: string;
  upiId: string;
  amount: string;
  note: string;
}
type Errors = Partial<Record<keyof FormValues, string>>;
type Touched = Partial<Record<keyof FormValues, boolean>>;

interface Txn {
  id: number; // unique and stable, used for key={t.id}
  payeeName: string;
  upiId: string;
  amount: number;
  note: string;
  time: string;
}

const INITIAL: FormValues = { payeeName: "", upiId: "", amount: "", note: "" };
const START_BALANCE = 25000;
const QUICK = [100, 500, 1000, 2000];
const inr = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

/* ---------- PURE validation: no state, just values in, errors out ---------- */
function validateForm(v: FormValues, balance: number): Errors {
  const e: Errors = {};

  if (v.payeeName.trim().length < 3) e.payeeName = "Payee name needs at least 3 characters.";

  const upi = v.upiId.trim();
  if (!upi) e.upiId = "UPI ID is required.";
  else if (!upi.includes("@")) e.upiId = 'UPI ID must contain "@" (e.g. priya@okhdfc).';
  else if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upi)) e.upiId = "Enter a valid UPI ID like name@bank.";

  const raw = v.amount.trim();
  const amt = Number(raw);
  if (!raw) e.amount = "Amount is required.";
  else if (Number.isNaN(amt)) e.amount = "Amount must be a number.";
  else if (amt <= 0) e.amount = "Amount must be greater than 0.";
  else if (!/^\d+(\.\d{1,2})?$/.test(raw)) e.amount = "Use at most 2 decimal places.";
  else if (amt > balance) e.amount = `Insufficient balance. You have ${inr(balance)}.`;

  if (v.note.length > 30) e.note = "Note can be at most 30 characters.";

  return e;
}

const text3D = (glow: string): CSSProperties => ({
  color: "#fff",
  textShadow: `0 1px 0 #dfe9e4, 0 2px 0 #bfd0c8, 0 3px 0 #9fb5aa, 0 4px 0 #7f998c,
    0 5px 0 #5f7d6e, 0 10px 12px rgba(0,0,0,.5), 0 18px 28px rgba(0,0,0,.4), 0 0 28px ${glow}`,
});

const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: 6,
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: 1.5,
  color: "#9be7c4",
  textTransform: "uppercase",
  textShadow: "0 2px 4px rgba(0,0,0,.6)",
};

const inputBase: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  borderRadius: 14,
  background: "rgba(4,16,16,.6)",
  color: "#fff",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  boxShadow: "inset 0 3px 8px rgba(0,0,0,.6), 0 1px 0 rgba(255,255,255,.08)",
};

/* 3D spinning coin */
function Coin({ size, style }: { size: number; style: CSSProperties }) {
  const face: CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    fontWeight: 900,
    fontSize: size * 0.5,
    color: "#7a5200",
    background: "radial-gradient(circle at 30% 30%, #fff6c2, #ffd23f 45%, #e09b00 100%)",
    border: `${Math.max(3, size / 12)}px solid #ffe27a`,
    boxShadow: "inset 0 0 14px rgba(160,100,0,.6)",
    backfaceVisibility: "hidden",
    textShadow: "0 1px 0 #fff2a8, 0 2px 2px rgba(120,70,0,.5)",
  };
  return (
    <div style={{ position: "absolute", width: size, height: size, perspective: 700, filter: "drop-shadow(0 22px 14px rgba(0,0,0,.5))", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", animation: "coinSpin 4.5s linear infinite" }}>
        <div style={face}>₹</div>
        <div style={{ ...face, transform: "rotateY(180deg)" }}>₹</div>
      </div>
    </div>
  );
}

export function Mod08_StudentWorkspace() {
  const [form, setForm] = useState<FormValues>(INITIAL);
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState(false);
  const [balance, setBalance] = useState(START_BALANCE);
  const [txns, setTxns] = useState<Txn[]>([]);
  const [success, setSuccess] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // derived during render, never stored in state
  const errors = validateForm(form, balance);
  const isValid = Object.keys(errors).length === 0;
  const showError = (f: keyof FormValues) => (touched[f] || submitted) && errors[f];

  /* ONE shared handler for every field */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (success) setSuccess("");
  };

  /* mark a field as touched when the user leaves it */
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stops the full-page reload
    setSubmitted(true);
    if (!isValid) return; // guard: Object.keys(errors).length === 0

    const amt = Number(form.amount.trim());
    setTxns((prev) => [
      {
        id: Date.now(),
        payeeName: form.payeeName.trim(),
        upiId: form.upiId.trim(),
        amount: amt,
        note: form.note.trim(),
        time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      },
      ...prev,
    ]);
    setBalance((b) => b - amt);
    setSuccess(`${inr(amt)} sent to ${form.upiId.trim()}`);
    setForm(INITIAL);
    setTouched({});
    setSubmitted(false);
  };

  const removeTxn = (id: number) => setTxns((prev) => prev.filter((t) => t.id !== id));

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 5,
      y: ((e.clientX - r.left) / r.width - 0.5) * 5,
    });
  };

  const fieldStyle = (f: keyof FormValues): CSSProperties => ({
    ...inputBase,
    border: showError(f) ? "1.5px solid #ff5c74" : touched[f] && !errors[f] && form[f] ? "1.5px solid #3dffa8" : "1px solid rgba(255,255,255,.18)",
    boxShadow: showError(f) ? `${inputBase.boxShadow}, 0 0 14px rgba(255,92,116,.4)` : inputBase.boxShadow,
  });

  const ErrorMsg = ({ f }: { f: keyof FormValues }) =>
    showError(f) ? (
      <div style={{ marginTop: 6, fontSize: 13, fontWeight: 700, color: "#ff8fa0", animation: "shake .35s" }}>⚠ {errors[f]}</div>
    ) : null;

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 24,
        padding: "36px 24px 44px",
        minHeight: 760,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#fff",
        background: "radial-gradient(circle at 15% 10%, #0f6b5a 0%, #08332f 42%, #041412 100%)",
      }}
    >
      <style>{`
        @keyframes coinSpin { from { transform: rotateY(0deg);} to { transform: rotateY(360deg);} }
        @keyframes bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-22px);} }
        @keyframes rise { from { opacity: 0; transform: translateY(24px);} to { opacity: 1; transform: none;} }
        @keyframes shake { 0%,100% { transform: translateX(0);} 25% { transform: translateX(-5px);} 75% { transform: translateX(5px);} }
        @keyframes sheen { 0% { background-position: 0% 50%;} 100% { background-position: 200% 50%;} }
        @keyframes pop { 0% { transform: scale(.85); opacity: 0;} 60% { transform: scale(1.04);} 100% { transform: scale(1); opacity: 1;} }
        @keyframes orbit { from { transform: rotateX(72deg) rotateZ(0deg);} to { transform: rotateX(72deg) rotateZ(360deg);} }
        .m8-field:focus { box-shadow: 0 0 0 3px rgba(61,255,168,.3), inset 0 3px 8px rgba(0,0,0,.6) !important; }
        .m8-btn { transition: transform .18s, box-shadow .18s, filter .18s; }
        .m8-btn:hover:not(:disabled) { transform: translateY(-3px) scale(1.02); }
        .m8-btn:active:not(:disabled) { transform: translateY(2px) scale(.98); }
        .m8-txn { animation: rise .4s ease both; transition: transform .2s; }
        .m8-txn:hover { transform: translateX(6px) translateZ(10px); }
      `}</style>

      {/* 3D floating decorations */}
      <Coin size={78} style={{ top: 40, right: 60, animation: "bob 6s ease-in-out infinite" }} />
      <Coin size={52} style={{ bottom: 70, left: 50, animation: "bob 7.5s ease-in-out infinite" }} />
      <Coin size={36} style={{ top: 150, left: 90, animation: "bob 5s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: 90, left: "48%", width: 170, height: 170, borderRadius: "50%", border: "6px solid rgba(61,255,168,.35)", boxShadow: "0 0 26px rgba(61,255,168,.4), inset 0 0 26px rgba(61,255,168,.25)", animation: "orbit 11s linear infinite" }} />

      {/* header */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: 28, animation: "rise .6s ease both" }}>
        <div style={{ fontSize: 12, letterSpacing: 6, fontWeight: 800, color: "#7dffc6" }}>QUICK PAY</div>
        <h1 style={{ margin: "6px 0 4px", fontSize: 46, fontWeight: 900, letterSpacing: 2, ...text3D("#3dffa8") }}>UPI MONEY TRANSFER</h1>
        <p style={{ margin: 0, color: "#bfeedd", textShadow: "0 2px 4px #000" }}>Send money instantly. Every field is checked before you pay.</p>
      </div>

      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28, maxWidth: 1100, margin: "0 auto", alignItems: "start" }}>
        {/* ---------- Form card ---------- */}
        <div style={{ perspective: 1300 }} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform .2s ease-out",
              padding: 26,
              borderRadius: 28,
              border: "1px solid rgba(255,255,255,.22)",
              background: "linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04))",
              backdropFilter: "blur(14px)",
              boxShadow: "0 30px 60px rgba(0,0,0,.55), 0 0 40px rgba(61,255,168,.22), inset 0 1px 0 rgba(255,255,255,.35)",
            }}
          >
            {/* balance chip */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, padding: "12px 16px", borderRadius: 16, background: "linear-gradient(120deg, #12a37f, #0b6e66)", boxShadow: "0 10px 18px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.35)" }}>
              <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "#d6fff0" }}>WALLET BALANCE</span>
              <span style={{ fontSize: 22, fontWeight: 900, textShadow: "0 2px 0 #0a5a4e, 0 4px 6px rgba(0,0,0,.5)" }}>{inr(balance)}</span>
            </div>

            <div>
              <label style={labelStyle} htmlFor="payeeName">Payee Name (min 3 chars)</label>
              <input className="m8-field" style={fieldStyle("payeeName")} id="payeeName" name="payeeName" value={form.payeeName} onChange={handleChange} onBlur={handleBlur} placeholder="e.g. Priya Nair" autoComplete="off" />
              <ErrorMsg f="payeeName" />
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={labelStyle} htmlFor="upiId">UPI ID</label>
              <input className="m8-field" style={fieldStyle("upiId")} id="upiId" name="upiId" value={form.upiId} onChange={handleChange} onBlur={handleBlur} placeholder="e.g. priya@okhdfc" autoComplete="off" />
              <ErrorMsg f="upiId" />
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={labelStyle} htmlFor="amount">Amount (₹, must be greater than 0)</label>
              <input className="m8-field" style={{ ...fieldStyle("amount"), fontSize: 20, fontWeight: 800 }} id="amount" name="amount" inputMode="decimal" value={form.amount} onChange={handleChange} onBlur={handleBlur} placeholder="0.00" autoComplete="off" />
              <ErrorMsg f="amount" />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="m8-btn"
                    onClick={() => { setForm((p) => ({ ...p, amount: String(q) })); setTouched((p) => ({ ...p, amount: true })); }}
                    style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(255,255,255,.25)", background: "linear-gradient(160deg, rgba(255,255,255,.18), rgba(255,255,255,.05))", color: "#d6fff0", fontWeight: 800, fontSize: 13, cursor: "pointer", boxShadow: "0 5px 0 rgba(0,0,0,.4), 0 8px 12px rgba(0,0,0,.35)" }}
                  >
                    +{inr(q)}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={labelStyle} htmlFor="note">Note (optional, {30 - form.note.length} left)</label>
              <input className="m8-field" style={fieldStyle("note")} id="note" name="note" value={form.note} onChange={handleChange} onBlur={handleBlur} placeholder="e.g. Mess fees, snacks" autoComplete="off" />
              <ErrorMsg f="note" />
            </div>

            {/* conditional rendering: success banner */}
            {success && (
              <div style={{ marginTop: 16, padding: "12px 16px", borderRadius: 14, background: "rgba(61,255,168,.16)", border: "1px solid #3dffa8", color: "#b9ffe0", fontWeight: 800, animation: "pop .4s ease both" }}>
                ✔ {success}
              </div>
            )}

            <button
              type="submit"
              className="m8-btn"
              style={{
                width: "100%",
                marginTop: 20,
                padding: "15px 0",
                border: "none",
                borderRadius: 16,
                fontSize: 16,
                fontWeight: 900,
                letterSpacing: 1.5,
                color: "#04281f",
                cursor: "pointer",
                background: "linear-gradient(110deg, #3dffa8, #b6ff3b, #3dffa8)",
                backgroundSize: "200% 100%",
                animation: "sheen 3.5s linear infinite",
                boxShadow: "0 14px 26px rgba(61,255,168,.4), 0 5px 0 #1b9c6a",
              }}
            >
              ➤ Send Money
            </button>
          </form>
        </div>

        {/* ---------- Live state + history ---------- */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ padding: 20, borderRadius: 22, background: "rgba(2,12,12,.78)", border: "1px solid rgba(61,255,168,.4)", boxShadow: "0 22px 40px rgba(0,0,0,.55), 0 0 26px rgba(61,255,168,.18)" }}>
            <div style={{ fontFamily: "Consolas, monospace", fontSize: 12, color: "#7dffc6", marginBottom: 8 }}>⚡ Live Validation (errors object):</div>
            <pre style={{ margin: 0, fontFamily: "Consolas, monospace", fontSize: 13, color: isValid ? "#7dffb4" : "#ffb3be", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {isValid ? "{}  // Object.keys(errors).length === 0, ready to send" : JSON.stringify(errors, null, 2)}
            </pre>
          </div>

          <div>
            <h3 style={{ margin: "0 0 12px", fontSize: 22, ...text3D("#ffd23f") }}>Transactions ({txns.length})</h3>
            {/* conditional rendering: empty state */}
            {txns.length === 0 ? (
              <div style={{ padding: 24, textAlign: "center", borderRadius: 20, border: "2px dashed rgba(255,255,255,.25)", color: "#9be7c4" }}>
                No transfers yet. Fill the form and press Send Money.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, perspective: 900 }}>
                {txns.map((t) => (
                  <div
                    key={t.id}
                    className="m8-txn"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 18, background: "linear-gradient(135deg, rgba(255,255,255,.14), rgba(255,255,255,.05))", border: "1px solid rgba(255,255,255,.2)", boxShadow: "0 12px 22px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.3)" }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, textShadow: "0 2px 3px rgba(0,0,0,.6)" }}>{t.payeeName}</div>
                      <div style={{ fontSize: 13, color: "#9be7c4" }}>{t.upiId} · {t.time}</div>
                      {t.note && <div style={{ fontSize: 13, color: "#d6fff0", marginTop: 2 }}>“{t.note}”</div>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#ff9db0", textShadow: "0 2px 0 #7a2a3a, 0 4px 6px rgba(0,0,0,.5)" }}>-{inr(t.amount)}</div>
                      <button
                        onClick={() => removeTxn(t.id)}
                        aria-label={`Remove transfer to ${t.payeeName}`}
                        className="m8-btn"
                        style={{ width: 30, height: 30, borderRadius: 10, border: "1px solid #ff6b81aa", background: "rgba(255,80,100,.18)", color: "#ff8fa0", fontWeight: 800, cursor: "pointer", flexShrink: 0 }}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mod08_StudentWorkspace;