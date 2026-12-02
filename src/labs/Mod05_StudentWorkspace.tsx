import { useState, useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";

type Status = "done" | "pending";
type Filter = "all" | Status;

interface Module {
  id: string; // unique and stable, used for key={m.id}
  subjectId: string;
  title: string;
  status: Status;
}

interface Subject {
  id: string;
  name: string;
  colors: [string, string]; // glowing border gradient
}

const SUBJECTS: Subject[] = [
  { id: "os", name: "Operating Systems (OS)", colors: ["#ff4fd8", "#7c4dff"] },
  { id: "co", name: "Computer Organisation (CO)", colors: ["#00e5ff", "#2979ff"] },
  { id: "cpp", name: "C++ using OOPs", colors: ["#b6ff3b", "#00e676"] },
  { id: "ds", name: "Data Structures (DS)", colors: ["#ffb300", "#ff5252"] },
  { id: "maths", name: "Maths", colors: ["#ff80ab", "#ffd740"] },
];

const MODULE_TITLES: Record<string, string[]> = {
  os: ["Process Management", "CPU Scheduling", "Memory Management", "Deadlocks", "File Systems"],
  co: ["Basic Structure", "Instruction Set", "Pipelining", "Memory Hierarchy", "I/O Organisation"],
  cpp: ["Classes & Objects", "Inheritance", "Polymorphism", "Templates", "Exceptions & Files"],
  ds: ["Arrays & Linked Lists", "Stacks & Queues", "Trees", "Graphs", "Sorting & Hashing"],
  maths: ["Matrices", "Calculus", "Probability", "Statistics", "Discrete Maths"],
};

const INITIAL_MODULES: Module[] = SUBJECTS.flatMap((s) =>
  MODULE_TITLES[s.id].map((title, i) => ({
    id: `${s.id}-${i + 1}`,
    subjectId: s.id,
    title,
    status: "pending" as Status,
  }))
);

/* 3D extruded text shadow */
const text3D = (glow: string): CSSProperties => ({
  color: "#ffffff",
  textShadow: `0 1px 0 #d8d8d8, 0 2px 0 #bdbdbd, 0 3px 0 #a2a2a2, 0 4px 0 #888,
    0 5px 0 #6d6d6d, 0 6px 6px rgba(0,0,0,.55), 0 12px 22px rgba(0,0,0,.45), 0 0 26px ${glow}`,
});

/* ---------- One subject panel (horizontal, curved, glowing, tilts in 3D) ---------- */
interface PanelProps {
  subject: Subject;
  items: Module[];
  doneCount: number;
  totalCount: number;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

function SubjectPanel({ subject, items, doneCount, totalCount, onToggle, onRemove }: PanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [c1, c2] = subject.colors;
  const pct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 7, y: px * 7 });
  };

  return (
    <div style={{ perspective: 1200 }}>
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform .15s ease-out",
          borderRadius: 30,
          border: "4px solid transparent",
          background: `linear-gradient(rgba(10,10,14,.88), rgba(10,10,14,.88)) padding-box,
            linear-gradient(120deg, ${c1}, ${c2}, ${c1}) border-box`,
          boxShadow: `0 0 22px ${c1}88, 0 0 46px ${c2}55, 0 24px 40px rgba(0,0,0,.7),
            inset 0 0 30px rgba(255,255,255,.04)`,
          padding: "22px 26px",
          backdropFilter: "blur(8px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, transform: "translateZ(40px)" }}>
          <h2 style={{ margin: 0, fontSize: 24, letterSpacing: 1.5, fontWeight: 800, ...text3D(c1) }}>
            {subject.name}
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 200 }}>
            <div style={{ flex: 1, height: 10, borderRadius: 10, background: "rgba(255,255,255,.1)", overflow: "hidden", boxShadow: "inset 0 2px 4px rgba(0,0,0,.6)" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${c1}, ${c2})`, boxShadow: `0 0 12px ${c1}`, transition: "width .4s" }} />
            </div>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 13, textShadow: "0 2px 4px #000" }}>
              {doneCount}/{totalCount}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 18, transform: "translateZ(30px)" }}>
          {items.map((m) => (
            <div
              key={m.id}
              className="mod-chip"
              style={{
                flex: "1 1 170px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                padding: "12px 14px",
                borderRadius: 16,
                cursor: "pointer",
                background: m.status === "done"
                  ? `linear-gradient(135deg, ${c1}55, ${c2}44)`
                  : "linear-gradient(135deg, rgba(255,255,255,.09), rgba(255,255,255,.03))",
                border: `1px solid ${m.status === "done" ? c1 : "rgba(255,255,255,.18)"}`,
                boxShadow: "0 8px 16px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.2)",
              }}
              onClick={() => onToggle(m.id)}
              title="Click to toggle Done / Pending"
            >
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, textShadow: "0 1px 0 #888, 0 2px 0 #555, 0 4px 6px rgba(0,0,0,.7)" }}>
                  {m.title}
                </div>
                {/* conditional rendering: badge changes with status */}
                {m.status === "done" ? (
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#7dff9b" }}>✔ DONE</span>
                ) : (
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#ffd166" }}>● PENDING</span>
                )}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onRemove(m.id); }}
                aria-label={`Remove ${m.title}`}
                style={{ background: "rgba(255,70,70,.15)", color: "#ff6b6b", border: "1px solid #ff6b6b66", borderRadius: 8, width: 26, height: 26, cursor: "pointer", fontWeight: 800 }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Main component ---------- */
export function Mod05_StudentWorkspace() {
  const [modules, setModules] = useState<Module[]>(INITIAL_MODULES);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const toggle = (id: string) =>
    setModules((prev) => prev.map((m) => (m.id === id ? { ...m, status: m.status === "done" ? "pending" : "done" } : m)));
  const remove = (id: string) => setModules((prev) => prev.filter((m) => m.id !== id));
  const reset = () => { setQuery(""); setFilter("all"); };

  // derived during render: never stored in state, original array never mutated
  const q = query.trim().toLowerCase();
  const filtered = modules.filter((m) => {
    const subjectName = SUBJECTS.find((s) => s.id === m.subjectId)?.name.toLowerCase() ?? "";
    const matchesText = m.title.toLowerCase().includes(q) || subjectName.includes(q);
    const matchesTab = filter === "all" || m.status === filter;
    return matchesText && matchesTab;
  });

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "ALL" },
    { key: "done", label: "DONE" },
    { key: "pending", label: "PENDING" },
  ];

  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 24, padding: "36px 28px 44px", minHeight: 640, fontFamily: "'Segoe UI', system-ui, sans-serif", background: "linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.75)), url('/bg.png') center/cover, #050505" }}>
      <style>{`
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(0deg);} 50% { transform: translateY(-18px) rotate(4deg);} }
        @keyframes spinCube { from { transform: rotateX(-25deg) rotateY(0deg);} to { transform: rotateX(-25deg) rotateY(360deg);} }
        @keyframes blob { 0%,100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; transform: rotate(0deg) scale(1);} 50% { border-radius: 40% 60% 45% 55% / 60% 40% 60% 40%; transform: rotate(25deg) scale(1.08);} }
        @keyframes bookSwing { 0%,100% { transform: rotateY(-25deg) rotateX(8deg);} 50% { transform: rotateY(25deg) rotateX(-8deg);} }
        @keyframes pop { from { opacity: 0; transform: translateY(24px) scale(.97);} to { opacity: 1; transform: none;} }
        .mod-chip { transition: transform .2s, box-shadow .2s; }
        .mod-chip:hover { transform: translateY(-5px) translateZ(20px) scale(1.03); }
        .panel-wrap { animation: pop .5s ease both; }
      `}</style>

      {/* floating 3D decorations */}
      <div style={{ position: "absolute", top: -60, right: -40, width: 260, height: 220, background: "linear-gradient(135deg, #ff5ee0, #8dff6a, #e6ff3b)", filter: "blur(2px)", opacity: 0.85, animation: "blob 9s ease-in-out infinite", boxShadow: "0 30px 60px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", top: 40, left: 40, width: 50, height: 50, perspective: 400, animation: "floaty 5s ease-in-out infinite" }}>
        <div style={{ position: "relative", width: 50, height: 50, transformStyle: "preserve-3d", animation: "spinCube 9s linear infinite" }}>
          {["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"].map((t) => (
            <div key={t} style={{ position: "absolute", inset: 0, border: "2px solid #fff", background: "rgba(255,255,255,.12)", transform: `${t} translateZ(25px)`, boxShadow: "0 0 10px rgba(255,255,255,.4)" }} />
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 30, left: 36, width: 70, height: 96, perspective: 500, animation: "floaty 6s ease-in-out infinite" }}>
        <div style={{ width: "100%", height: "100%", border: "4px solid #fff", borderRadius: 6, boxShadow: "8px 10px 0 rgba(255,255,255,.15), 0 0 18px rgba(255,255,255,.35)", transformStyle: "preserve-3d", animation: "bookSwing 7s ease-in-out infinite" }}>
          <div style={{ margin: 8, height: "calc(100% - 16px)", border: "3px solid #fff", borderRadius: 3 }} />
        </div>
      </div>

      {/* header */}
      <div style={{ position: "relative", textAlign: "center", marginBottom: 26 }}>
        <h1 style={{ margin: 0, fontSize: 40, letterSpacing: 3, fontWeight: 900, ...text3D("#8dff6a") }}>EXAM PREP CHECKLIST</h1>
        <p style={{ margin: "8px 0 0", color: "#cfcfcf", textShadow: "0 2px 4px #000" }}>Tap a module to mark it Done or Pending</p>
      </div>

      {/* controls */}
      <div style={{ position: "relative", display: "flex", gap: 10, flexWrap: "wrap", maxWidth: 1100, margin: "0 auto 26px" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search subject or module..."
          style={{ flex: "1 1 280px", padding: "12px 18px", borderRadius: 14, border: "2px solid #ffffff33", background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 15, outline: "none", boxShadow: "inset 0 3px 8px rgba(0,0,0,.7), 0 6px 14px rgba(0,0,0,.5)" }}
        />
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            style={{
              padding: "10px 20px", borderRadius: 14, fontWeight: 800, cursor: "pointer", letterSpacing: 1,
              border: filter === t.key ? "2px solid #8dff6a" : "2px solid #ffffff33",
              color: filter === t.key ? "#0a0a0a" : "#fff",
              background: filter === t.key ? "linear-gradient(135deg, #8dff6a, #e6ff3b)" : "rgba(255,255,255,.07)",
              boxShadow: filter === t.key ? "0 0 18px #8dff6a99, 0 8px 0 #4c9a2a" : "0 6px 0 rgba(0,0,0,.6)",
              transform: filter === t.key ? "translateY(-2px)" : "none",
            }}
          >
            {t.label}
          </button>
        ))}
        <button onClick={reset} style={{ padding: "10px 18px", borderRadius: 14, fontWeight: 800, cursor: "pointer", color: "#fff", border: "2px solid #ff4fd8", background: "rgba(255,79,216,.15)", boxShadow: "0 0 14px #ff4fd855, 0 6px 0 rgba(0,0,0,.6)" }}>
          ⟳ Reset
        </button>
      </div>

      {/* panels or Empty State */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28, maxWidth: 1100, margin: "0 auto" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px 20px", borderRadius: 30, border: "4px solid transparent", background: "linear-gradient(rgba(10,10,14,.9), rgba(10,10,14,.9)) padding-box, linear-gradient(120deg, #ff4fd8, #00e5ff, #b6ff3b) border-box", boxShadow: "0 0 30px #00e5ff66, 0 20px 40px rgba(0,0,0,.6)" }}>
            <div style={{ fontSize: 44 }}>📭</div>
            <h3 style={{ margin: "8px 0", fontSize: 26, ...text3D("#00e5ff") }}>No Modules Found</h3>
            <p style={{ color: "#bbb", margin: 0 }}>Try a different search or tab, or press Reset.</p>
          </div>
        ) : (
          SUBJECTS.map((s) => {
            const items = filtered.filter((m) => m.subjectId === s.id);
            const all = modules.filter((m) => m.subjectId === s.id);
            return (
              items.length > 0 && (
                <div key={s.id} className="panel-wrap">
                  <SubjectPanel
                    subject={s}
                    items={items}
                    doneCount={all.filter((m) => m.status === "done").length}
                    totalCount={all.length}
                    onToggle={toggle}
                    onRemove={remove}
                  />
                </div>
              )
            );
          })
        )}
      </div>
    </div>
  );
}
export default Mod05_StudentWorkspace;