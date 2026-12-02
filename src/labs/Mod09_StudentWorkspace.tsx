import { useState } from "react";
import type { CSSProperties, MouseEvent } from "react";

interface Task {
  id: string; // unique and stable, used for key={t.id}
  title: string;
  done: boolean;
}

const INITIAL_TASKS: Task[] = [
  { id: "t1", title: "Revise Operating Systems notes", done: true },
  { id: "t2", title: "Solve 10 Data Structures problems", done: false },
  { id: "t3", title: "Practice C++ OOP programs", done: false },
  { id: "t4", title: "Finish Maths assignment", done: false },
  { id: "t5", title: "Read Computer Organisation chapter", done: false },
  { id: "t6", title: "Complete React lab Module 9", done: false },
];

const text3D = (glow: string): CSSProperties => ({
  color: "#fff",
  textShadow: `0 1px 0 #e9e3ff, 0 2px 0 #cfc4f5, 0 3px 0 #b3a5e8, 0 4px 0 #9786d9,
    0 5px 0 #7b68c4, 0 10px 12px rgba(0,0,0,.5), 0 18px 28px rgba(0,0,0,.4), 0 0 28px ${glow}`,
});

/* ---------- SIBLING A: the checklist. Gets data + callbacks via props ---------- */
interface ChecklistProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (title: string) => void;
}

function Checklist({ tasks, onToggle, onRemove, onAdd }: ChecklistProps) {
  const [draft, setDraft] = useState(""); // local state: only this sibling needs it
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const submit = () => {
    if (!draft.trim()) return;
    onAdd(draft.trim());
    setDraft("");
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: -((e.clientY - r.top) / r.height - 0.5) * 4, y: ((e.clientX - r.left) / r.width - 0.5) * 4 });
  };

  return (
    <div style={{ perspective: 1300 }} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform .2s ease-out",
          padding: 26,
          borderRadius: 28,
          border: "1px solid rgba(255,255,255,.22)",
          background: "linear-gradient(145deg, rgba(255,255,255,.14), rgba(255,255,255,.04))",
          backdropFilter: "blur(14px)",
          boxShadow: "0 30px 60px rgba(0,0,0,.55), 0 0 40px rgba(155,124,255,.25), inset 0 1px 0 rgba(255,255,255,.35)",
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "#c9b8ff", marginBottom: 14 }}>
          SIBLING A: {"<Checklist />"}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="Add a new task..."
            style={{ flex: 1, padding: "12px 14px", borderRadius: 14, border: "1px solid rgba(255,255,255,.2)", background: "rgba(10,6,30,.6)", color: "#fff", fontSize: 15, outline: "none", boxShadow: "inset 0 3px 8px rgba(0,0,0,.6)" }}
          />
          <button className="m9-btn" onClick={submit} style={{ padding: "0 20px", borderRadius: 14, border: "none", fontWeight: 800, color: "#fff", cursor: "pointer", background: "linear-gradient(160deg, #a78bff, #6c4df0)", boxShadow: "0 10px 18px rgba(108,77,240,.45), 0 4px 0 #4a30b8" }}>
            + Add
          </button>
        </div>

        {/* conditional rendering: empty state */}
        {tasks.length === 0 ? (
          <div style={{ padding: 22, textAlign: "center", borderRadius: 18, border: "2px dashed rgba(255,255,255,.25)", color: "#c9b8ff" }}>
            Nothing to do. Add a task above.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, perspective: 900 }}>
            {tasks.map((t) => (
              <div
                key={t.id}
                className="m9-row"
                onClick={() => onToggle(t.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 14px",
                  borderRadius: 16,
                  cursor: "pointer",
                  background: t.done ? "linear-gradient(135deg, rgba(61,255,168,.22), rgba(61,255,168,.06))" : "linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,.04))",
                  border: `1px solid ${t.done ? "#3dffa8aa" : "rgba(255,255,255,.18)"}`,
                  boxShadow: "0 10px 18px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.25)",
                }}
              >
                {/* 3D checkbox tile */}
                <div style={{ width: 26, height: 26, borderRadius: 8, display: "grid", placeItems: "center", fontWeight: 900, color: "#04281f", flexShrink: 0, background: t.done ? "linear-gradient(160deg, #7dffc6, #2fd88f)" : "rgba(255,255,255,.1)", border: t.done ? "none" : "2px solid rgba(255,255,255,.35)", boxShadow: t.done ? "0 4px 0 #1b9c6a, 0 8px 10px rgba(0,0,0,.4)" : "inset 0 2px 4px rgba(0,0,0,.5)", transition: "all .2s" }}>
                  {t.done && "✔"}
                </div>
                <span style={{ flex: 1, fontWeight: 700, color: t.done ? "#9fb5aa" : "#fff", textDecoration: t.done ? "line-through" : "none", textShadow: "0 2px 3px rgba(0,0,0,.6)" }}>
                  {t.title}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(t.id); }}
                  aria-label={`Remove ${t.title}`}
                  style={{ width: 28, height: 28, borderRadius: 9, border: "1px solid #ff6b81aa", background: "rgba(255,80,100,.18)", color: "#ff8fa0", fontWeight: 800, cursor: "pointer" }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- SIBLING B: live progress. Only reads props, owns no data ---------- */
interface ProgressProps {
  done: number;
  total: number;
  onClear: () => void;
  onCheckAll: () => void;
}

function ProgressPanel({ done, total, onClear, onCheckAll }: ProgressProps) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const complete = total > 0 && done === total;
  const R = 70;
  const C = 2 * Math.PI * R;

  return (
    <div style={{ padding: 26, borderRadius: 28, background: "rgba(8,4,28,.78)", border: "1px solid rgba(155,124,255,.45)", boxShadow: "0 30px 50px rgba(0,0,0,.55), 0 0 36px rgba(155,124,255,.25)" }}>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "#7dd8ff", marginBottom: 16 }}>
        SIBLING B: {"<ProgressPanel />"} (synced via parent)
      </div>

      {/* 3D ring */}
      <div style={{ position: "relative", width: 180, height: 180, margin: "0 auto 18px", animation: "bob 5s ease-in-out infinite", filter: "drop-shadow(0 18px 14px rgba(0,0,0,.5))" }}>
        <svg width={180} height={180} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={90} cy={90} r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth={16} />
          <circle cx={90} cy={90} r={R} fill="none" stroke={complete ? "#3dffa8" : "#a78bff"} strokeWidth={16} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} style={{ transition: "stroke-dashoffset .6s ease, stroke .3s", filter: `drop-shadow(0 0 8px ${complete ? "#3dffa8" : "#a78bff"})` }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
          <div>
            <div style={{ fontSize: 40, fontWeight: 900, ...text3D("#a78bff") }}>{pct}%</div>
            <div style={{ fontSize: 12, color: "#c9b8ff", fontWeight: 700 }}>{done} of {total} done</div>
          </div>
        </div>
      </div>

      {/* linear progress bar */}
      <div style={{ height: 16, borderRadius: 16, background: "rgba(255,255,255,.1)", overflow: "hidden", boxShadow: "inset 0 3px 6px rgba(0,0,0,.6)" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 16, transition: "width .6s ease", background: complete ? "linear-gradient(90deg, #3dffa8, #b6ff3b)" : "linear-gradient(90deg, #6c4df0, #a78bff, #7dd8ff)", boxShadow: "0 0 14px rgba(167,139,255,.8)" }} />
      </div>

      {/* conditional rendering: message changes with progress */}
      <div style={{ marginTop: 14, textAlign: "center", fontWeight: 800, color: complete ? "#7dffc6" : "#dcd2ff", minHeight: 22 }}>
        {total === 0 ? "No tasks yet" : complete ? "🎉 All tasks complete!" : pct >= 50 ? "Over halfway there. Keep going!" : "Let's get started."}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
        <button className="m9-btn" onClick={onCheckAll} style={{ flex: 1, padding: "12px 0", borderRadius: 14, border: "none", fontWeight: 800, color: "#04281f", cursor: "pointer", background: "linear-gradient(160deg, #7dffc6, #2fd88f)", boxShadow: "0 10px 18px rgba(47,216,143,.35), 0 4px 0 #1b9c6a" }}>
          ✔ Check All
        </button>
        <button className="m9-btn" onClick={onClear} style={{ flex: 1, padding: "12px 0", borderRadius: 14, border: "none", fontWeight: 800, color: "#fff", cursor: "pointer", background: "linear-gradient(160deg, #ff7a8f, #e0364f)", boxShadow: "0 10px 18px rgba(224,54,79,.4), 0 4px 0 #962035" }}>
          ✖ Clear All
        </button>
      </div>
    </div>
  );
}

/* ---------- PARENT: the single source of truth ---------- */
export function Mod09_StudentWorkspace() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const toggle = (id: string) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const add = (title: string) => setTasks((prev) => [...prev, { id: `t${Date.now()}`, title, done: false }]);
  const checkAll = () => setTasks((prev) => prev.map((t) => ({ ...t, done: true })));
  const clearAll = () => setTasks((prev) => prev.map((t) => ({ ...t, done: false })));

  // derived during render, never stored as separate state
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 24, padding: "36px 24px 44px", minHeight: 720, fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#fff", background: "radial-gradient(circle at 20% 10%, #3a2a8c 0%, #1a1250 45%, #0a0624 100%)" }}>
      <style>{`
        @keyframes bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-14px);} }
        @keyframes cubeSpin { from { transform: rotateX(-25deg) rotateY(0deg);} to { transform: rotateX(-25deg) rotateY(360deg);} }
        @keyframes rise { from { opacity: 0; transform: translateY(24px);} to { opacity: 1; transform: none;} }
        @keyframes orbit { from { transform: rotateX(72deg) rotateZ(0deg);} to { transform: rotateX(72deg) rotateZ(360deg);} }
        .m9-btn { transition: transform .18s; }
        .m9-btn:hover { transform: translateY(-3px) scale(1.03); }
        .m9-btn:active { transform: translateY(2px) scale(.97); }
        .m9-row { animation: rise .35s ease both; transition: transform .2s; }
        .m9-row:hover { transform: translateX(6px) translateZ(10px); }
      `}</style>

      {/* floating 3D cubes + ring */}
      {[
        { top: 40, left: 44, s: 50, c: "#a78bff", d: "6s" },
        { bottom: 60, right: 60, s: 38, c: "#7dd8ff", d: "7s" },
        { top: 100, right: 120, s: 28, c: "#ff7ad9", d: "5s" },
      ].map((cube, i) => (
        <div key={i} style={{ position: "absolute", top: cube.top, bottom: cube.bottom, left: cube.left, right: cube.right, width: cube.s, height: cube.s, perspective: 700, animation: `bob ${cube.d} ease-in-out infinite` }}>
          <div style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", animation: "cubeSpin 12s linear infinite" }}>
            {["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"].map((f) => (
              <div key={f} style={{ position: "absolute", inset: 0, transform: `${f} translateZ(${cube.s / 2}px)`, background: `linear-gradient(135deg, ${cube.c}cc, ${cube.c}44)`, border: `1px solid ${cube.c}`, boxShadow: `inset 0 0 14px ${cube.c}88` }} />
            ))}
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", top: 80, left: "46%", width: 150, height: 150, borderRadius: "50%", border: "6px solid rgba(167,139,255,.35)", boxShadow: "0 0 24px rgba(167,139,255,.45)", animation: "orbit 10s linear infinite" }} />

      {/* header */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: 28, animation: "rise .6s ease both" }}>
        <div style={{ fontSize: 12, letterSpacing: 6, fontWeight: 800, color: "#b9a7ff" }}>LIFTED STATE</div>
        <h1 style={{ margin: "6px 0 4px", fontSize: 44, fontWeight: 900, letterSpacing: 2, ...text3D("#a78bff") }}>STUDY CHECKLIST</h1>
        <p style={{ margin: 0, color: "#d6ccff", textShadow: "0 2px 4px #000" }}>Tick a task and watch the progress panel update instantly.</p>
      </div>

      {/* two siblings, one parent state */}
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 28, maxWidth: 1100, margin: "0 auto", alignItems: "start" }}>
        <Checklist tasks={tasks} onToggle={toggle} onRemove={remove} onAdd={add} />
        <ProgressPanel done={doneCount} total={tasks.length} onClear={clearAll} onCheckAll={checkAll} />
      </div>
    </div>
  );
}

export default Mod09_StudentWorkspace;