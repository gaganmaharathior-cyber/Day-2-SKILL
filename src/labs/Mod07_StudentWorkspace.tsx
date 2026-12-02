import { useState } from "react";
import type { ChangeEvent, FormEvent, CSSProperties, MouseEvent } from "react";

interface FormState {
  fullName: string;
  usn: string;
  meal: string;
  rating: number;
  comments: string;
  wantsFollowUp: boolean;
}

interface Feedback extends FormState {
  id: number; // unique and stable, used for key={f.id}
}

const INITIAL: FormState = {
  fullName: "",
  usn: "",
  meal: "Lunch",
  rating: 3,
  comments: "",
  wantsFollowUp: false,
};

const MEALS = ["Breakfast", "Lunch", "Snacks", "Dinner"];
const MOODS = ["", "Very poor", "Poor", "Okay", "Good", "Excellent"];

const text3D = (glow: string): CSSProperties => ({
  color: "#fff",
  textShadow: `0 1px 0 #e6e6ee, 0 2px 0 #c9c9d6, 0 3px 0 #adadc0, 0 4px 0 #9191a8,
    0 5px 0 #767690, 0 10px 12px rgba(0,0,0,.5), 0 18px 28px rgba(0,0,0,.4), 0 0 28px ${glow}`,
});

const label: CSSProperties = {
  display: "block",
  marginBottom: 6,
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: 1.5,
  color: "#b8c4ff",
  textTransform: "uppercase",
  textShadow: "0 2px 4px rgba(0,0,0,.6)",
};

const field: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 14px",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,.18)",
  background: "rgba(8,10,30,.55)",
  color: "#fff",
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  boxShadow: "inset 0 3px 8px rgba(0,0,0,.55), 0 1px 0 rgba(255,255,255,.08)",
};

/* A real 3D cube built from 6 CSS faces */
function Cube({ size, color, style }: { size: number; color: string; style: CSSProperties }) {
  const faces = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"];
  return (
    <div style={{ position: "absolute", width: size, height: size, perspective: 700, ...style }}>
      <div style={{ position: "relative", width: size, height: size, transformStyle: "preserve-3d", animation: "cubeSpin 14s linear infinite" }}>
        {faces.map((f) => (
          <div
            key={f}
            style={{
              position: "absolute",
              inset: 0,
              transform: `${f} translateZ(${size / 2}px)`,
              background: `linear-gradient(135deg, ${color}cc, ${color}44)`,
              border: `1px solid ${color}`,
              boxShadow: `inset 0 0 16px ${color}88`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Mod07_StudentWorkspace() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [entries, setEntries] = useState<Feedback[]>([]);
  const [error, setError] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  /* ONE shared handler for every field: [name]: value */
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val =
      type === "checkbox" ? (e.target as HTMLInputElement).checked :
      type === "range" ? Number(value) :
      value;
    setForm((prev) => ({ ...prev, [name]: val }));
    if (error) setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // stops the full-page reload
    if (!form.fullName.trim() || !form.usn.trim()) {
      setError("Please enter your name and USN.");
      return;
    }
    if (form.comments.trim().length < 5) {
      setError("Add a short comment (at least 5 characters).");
      return;
    }
    setEntries((prev) => [{ ...form, id: Date.now() }, ...prev]);
    setForm(INITIAL); // reset form state
  };

  const removeEntry = (id: number) => setEntries((prev) => prev.filter((f) => f.id !== id));

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 5,
      y: ((e.clientX - r.left) / r.width - 0.5) * 5,
    });
  };

  const stars = "★".repeat(form.rating) + "☆".repeat(5 - form.rating);

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 24,
        padding: "36px 24px 44px",
        minHeight: 720,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        background: "radial-gradient(circle at 20% 10%, #2b2f7a 0%, #141746 45%, #080a24 100%)",
        color: "#fff",
      }}
    >
      <style>{`
        @keyframes cubeSpin { from { transform: rotateX(-25deg) rotateY(0deg);} to { transform: rotateX(-25deg) rotateY(360deg);} }
        @keyframes bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-20px);} }
        @keyframes ringSpin { from { transform: rotateX(70deg) rotateZ(0deg);} to { transform: rotateX(70deg) rotateZ(360deg);} }
        @keyframes rise { from { opacity: 0; transform: translateY(24px);} to { opacity: 1; transform: none;} }
        @keyframes shine { 0% { background-position: 0% 50%;} 100% { background-position: 200% 50%;} }
        .m7-field:focus { border-color: #7c8cff !important; box-shadow: 0 0 0 3px rgba(124,140,255,.35), inset 0 3px 8px rgba(0,0,0,.55) !important; }
        .m7-btn { transition: transform .18s, box-shadow .18s; }
        .m7-btn:hover { transform: translateY(-3px) scale(1.02); }
        .m7-btn:active { transform: translateY(2px) scale(.98); }
        .m7-entry { animation: rise .4s ease both; transition: transform .2s; }
        .m7-entry:hover { transform: translateX(6px) translateZ(10px); }
        .m7-range { -webkit-appearance: none; appearance: none; height: 10px; border-radius: 10px; background: linear-gradient(90deg,#ff6b9d,#ffd166,#6bffb0); outline: none; box-shadow: inset 0 2px 4px rgba(0,0,0,.5); }
        .m7-range::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, #b8c4ff 60%, #6a78ff); box-shadow: 0 6px 10px rgba(0,0,0,.55); cursor: pointer; border: none; }
        .m7-range::-moz-range-thumb { width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, #b8c4ff 60%, #6a78ff); box-shadow: 0 6px 10px rgba(0,0,0,.55); cursor: pointer; border: none; }
      `}</style>

      {/* 3D floating decorations */}
      <Cube size={54} color="#7c8cff" style={{ top: 36, left: 40, animation: "bob 6s ease-in-out infinite" }} />
      <Cube size={38} color="#ff6bd6" style={{ bottom: 60, right: 70, animation: "bob 7s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: 70, right: 90, width: 90, height: 90, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, #fff 0%, #ffb86b 35%, #ff5e7e 100%)", boxShadow: "0 24px 30px rgba(0,0,0,.55), inset -10px -10px 20px rgba(0,0,0,.3)", animation: "bob 5s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: 80, left: 60, width: 60, height: 60, borderRadius: "50%", background: "radial-gradient(circle at 30% 30%, #fff 0%, #6bffd0 40%, #2aa7ff 100%)", boxShadow: "0 20px 26px rgba(0,0,0,.55), inset -8px -8px 16px rgba(0,0,0,.3)", animation: "bob 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", top: 120, left: "46%", width: 150, height: 150, borderRadius: "50%", border: "6px solid rgba(124,140,255,.45)", boxShadow: "0 0 24px rgba(124,140,255,.5), inset 0 0 24px rgba(124,140,255,.3)", animation: "ringSpin 10s linear infinite" }} />

      {/* header */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: 30, animation: "rise .6s ease both" }}>
        <div style={{ fontSize: 12, letterSpacing: 6, fontWeight: 800, color: "#9fb0ff" }}>HOSTEL MESS</div>
        <h1 style={{ margin: "6px 0 4px", fontSize: 46, fontWeight: 900, letterSpacing: 2, ...text3D("#7c8cff") }}>FEEDBACK FORM</h1>
        <p style={{ margin: 0, color: "#c3cbff", textShadow: "0 2px 4px #000" }}>Tell us how the food was. Every response helps the mess improve.</p>
      </div>

      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28, maxWidth: 1100, margin: "0 auto", alignItems: "start" }}>
        {/* ---------- Form card (tilts in 3D) ---------- */}
        <div style={{ perspective: 1300 }} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
          <form
            onSubmit={handleSubmit}
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform .2s ease-out",
              padding: 26,
              borderRadius: 28,
              border: "1px solid rgba(255,255,255,.22)",
              background: "linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04))",
              backdropFilter: "blur(14px)",
              boxShadow: "0 30px 60px rgba(0,0,0,.55), 0 0 40px rgba(124,140,255,.25), inset 0 1px 0 rgba(255,255,255,.35)",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={label} htmlFor="fullName">Full Name</label>
                <input className="m7-field" style={field} id="fullName" name="fullName" value={form.fullName} onChange={handleChange} placeholder="e.g. Priya Nair" />
              </div>
              <div>
                <label style={label} htmlFor="usn">USN</label>
                <input className="m7-field" style={field} id="usn" name="usn" value={form.usn} onChange={handleChange} placeholder="e.g. 1JB24CS042" />
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={label} htmlFor="meal">Meal</label>
              <select className="m7-field" style={field} id="meal" name="meal" value={form.meal} onChange={handleChange}>
                {MEALS.map((m) => (
                  <option key={m} value={m} style={{ color: "#000" }}>{m}</option>
                ))}
              </select>
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={label} htmlFor="rating">
                Rating: <span style={{ color: "#ffd166" }}>{stars}</span> · {MOODS[form.rating]}
              </label>
              <input className="m7-range" style={{ width: "100%" }} id="rating" type="range" name="rating" min={1} max={5} step={1} value={form.rating} onChange={handleChange} />
            </div>

            <div style={{ marginTop: 16 }}>
              <label style={label} htmlFor="comments">Comments</label>
              <textarea className="m7-field" style={{ ...field, minHeight: 90, resize: "vertical" }} id="comments" name="comments" value={form.comments} onChange={handleChange} placeholder="What was good? What can improve?" />
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16, cursor: "pointer", color: "#dfe4ff", fontWeight: 600 }}>
              <input type="checkbox" name="wantsFollowUp" checked={form.wantsFollowUp} onChange={handleChange} style={{ width: 18, height: 18, accentColor: "#7c8cff" }} />
              I'd like the mess committee to follow up with me
            </label>

            {/* conditional rendering: error message */}
            {error && (
              <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 12, background: "rgba(255,80,100,.18)", border: "1px solid #ff5c74", color: "#ffb3be", fontWeight: 700, fontSize: 14 }}>
                ⚠ {error}
              </div>
            )}

            <button
              type="submit"
              className="m7-btn"
              style={{
                width: "100%",
                marginTop: 18,
                padding: "14px 0",
                border: "none",
                borderRadius: 16,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 1,
                color: "#fff",
                cursor: "pointer",
                background: "linear-gradient(110deg, #5b6bff, #9b5bff, #ff5bd6, #5b6bff)",
                backgroundSize: "200% 100%",
                animation: "shine 4s linear infinite",
                boxShadow: "0 14px 26px rgba(91,107,255,.5), 0 5px 0 #3a3fa8",
              }}
            >
              ✔ Submit Feedback
            </button>
          </form>
        </div>

        {/* ---------- Live state + submitted list ---------- */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ padding: 20, borderRadius: 22, background: "rgba(4,6,24,.75)", border: "1px solid rgba(124,140,255,.4)", boxShadow: "0 22px 40px rgba(0,0,0,.55), 0 0 26px rgba(124,140,255,.2)" }}>
            <div style={{ fontFamily: "Consolas, monospace", fontSize: 12, color: "#8fa0ff", marginBottom: 8 }}>⚡ Live React Form State:</div>
            <pre style={{ margin: 0, fontFamily: "Consolas, monospace", fontSize: 13, color: "#7dffb4", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {JSON.stringify(form, null, 2)}
            </pre>
          </div>

          <div>
            <h3 style={{ margin: "0 0 12px", fontSize: 22, ...text3D("#ff6bd6") }}>Submitted ({entries.length})</h3>
            {/* conditional rendering: empty state */}
            {entries.length === 0 ? (
              <div style={{ padding: 24, textAlign: "center", borderRadius: 20, border: "2px dashed rgba(255,255,255,.25)", color: "#b8c4ff" }}>
                No feedback yet. Fill the form and submit.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, perspective: 900 }}>
                {entries.map((f) => (
                  <div
                    key={f.id}
                    className="m7-entry"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 18, background: "linear-gradient(135deg, rgba(255,255,255,.14), rgba(255,255,255,.05))", border: "1px solid rgba(255,255,255,.2)", boxShadow: "0 12px 22px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.3)" }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, textShadow: "0 2px 3px rgba(0,0,0,.6)" }}>
                        {f.fullName} <span style={{ color: "#9fb0ff", fontWeight: 600, fontSize: 13 }}>({f.usn})</span>
                      </div>
                      <div style={{ fontSize: 13, color: "#ffd166" }}>
                        {"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)} <span style={{ color: "#c3cbff" }}>· {f.meal}</span>
                        {f.wantsFollowUp && <span style={{ color: "#7dffb4" }}> · follow-up requested</span>}
                      </div>
                      <div style={{ fontSize: 13, color: "#dfe4ff", marginTop: 4 }}>{f.comments}</div>
                    </div>
                    <button
                      onClick={() => removeEntry(f.id)}
                      aria-label={`Remove feedback from ${f.fullName}`}
                      className="m7-btn"
                      style={{ width: 30, height: 30, borderRadius: 10, border: "1px solid #ff6b81aa", background: "rgba(255,80,100,.18)", color: "#ff8fa0", fontWeight: 800, cursor: "pointer", flexShrink: 0 }}
                    >
                      ×
                    </button>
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

export default Mod07_StudentWorkspace;