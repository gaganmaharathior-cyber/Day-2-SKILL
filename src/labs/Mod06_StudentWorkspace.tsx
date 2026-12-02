import { useState, useEffect, useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";

const DURATIONS = [30, 60, 90, 120]; // minutes
const SIZE = 340;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * RADIUS;

const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`;
};

/* floating 3D crystals around the page */
const CRYSTALS: { style: CSSProperties; anim: string }[] = [
  { style: { top: "8%", left: "-4%", width: 240, height: 260, clipPath: "polygon(0 0, 100% 45%, 40% 100%)" }, anim: "drift1 11s" },
  { style: { top: "14%", right: "-3%", width: 220, height: 200, clipPath: "polygon(100% 0, 70% 100%, 0 60%)" }, anim: "drift2 13s" },
  { style: { bottom: "18%", left: "9%", width: 130, height: 130, clipPath: "polygon(50% 0, 100% 70%, 20% 100%)" }, anim: "drift2 9s" },
  { style: { bottom: "6%", right: "-2%", width: 200, height: 240, clipPath: "polygon(0 0, 100% 40%, 60% 100%)" }, anim: "drift1 14s" },
  { style: { top: "-3%", left: "34%", width: 110, height: 90, clipPath: "polygon(0 0, 100% 30%, 50% 100%)" }, anim: "drift2 10s" },
  { style: { bottom: "-3%", left: "58%", width: 120, height: 130, clipPath: "polygon(30% 0, 100% 60%, 0 100%)" }, anim: "drift1 12s" },
];

export function Mod06_StudentWorkspace() {
  const [minutes, setMinutes] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [cleanups, setCleanups] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const total = minutes * 60;
  const finished = secondsLeft <= 0;

  /* Effect 1: the ticking timer. Re-runs ONLY when isRunning changes. */
  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => {
      clearInterval(id); // cleanup: old timer stops before a new one starts
      setCleanups((c) => c + 1);
    };
  }, [isRunning]);

  /* Effect 2: stop automatically at zero */
  useEffect(() => {
    if (secondsLeft <= 0 && isRunning) setIsRunning(false);
  }, [secondsLeft, isRunning]);

  /* Effect 3: browser tab title shows the countdown */
  useEffect(() => {
    const old = document.title;
    document.title = isRunning ? `⏳ ${fmt(Math.max(secondsLeft, 0))} | Exam Time` : "Exam Time";
    return () => {
      document.title = old;
    };
  }, [secondsLeft, isRunning]);

  const pickDuration = (m: number) => {
    setIsRunning(false);
    setMinutes(m);
    setSecondsLeft(m * 60);
  };
  const reset = () => {
    setIsRunning(false);
    setSecondsLeft(minutes * 60);
  };
  const toggle = () => {
    if (finished) setSecondsLeft(total);
    setIsRunning((r) => !r);
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 14,
      y: ((e.clientX - r.left) / r.width - 0.5) * 14,
    });
  };

  const progress = Math.max(secondsLeft, 0) / total;
  const status = finished
    ? "Time's up. Great work!"
    : isRunning
    ? "Stay focused. You've got this."
    : secondsLeft < total
    ? "Paused. Take a breath."
    : "Ready when you are";

  const heavy: CSSProperties = {
    fontFamily: "'Montserrat', 'Segoe UI', system-ui, sans-serif",
    fontWeight: 900,
    fontStyle: "italic",
    color: "#1f5a85",
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 24,
        minHeight: 780,
        padding: "34px 20px 40px",
        textAlign: "center",
        fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif",
        background: "radial-gradient(circle at 50% 30%, #eaf5fd, #cfe5f4 70%, #bcd9ee)",
        perspective: 1400,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@1,900&family=Nunito:wght@600;700;800&display=swap');
        @keyframes drift1 { 0%,100% { transform: translate3d(0,0,0) rotateX(0) rotateY(0) rotateZ(0);} 50% { transform: translate3d(22px,-26px,40px) rotateX(18deg) rotateY(-22deg) rotateZ(6deg);} }
        @keyframes drift2 { 0%,100% { transform: translate3d(0,0,0) rotateX(0) rotateY(0) rotateZ(0);} 50% { transform: translate3d(-24px,22px,40px) rotateX(-20deg) rotateY(24deg) rotateZ(-8deg);} }
        @keyframes pulseRing { 0%,100% { box-shadow: 0 30px 60px rgba(31,90,133,.28), 0 0 0 0 rgba(74,144,196,.35);} 50% { box-shadow: 0 36px 70px rgba(31,90,133,.34), 0 0 0 22px rgba(74,144,196,0);} }
        @keyframes riseIn { from { opacity:0; transform: translateY(26px) scale(.96);} to { opacity:1; transform:none;} }
        @keyframes blink { 50% { opacity: .35; } }
        .chip3d { transition: transform .18s, box-shadow .18s; }
        .chip3d:hover { transform: translateY(-4px) scale(1.05); }
        .chip3d:active { transform: translateY(1px) scale(.98); }
      `}</style>

      {/* 3D crystals */}
      {CRYSTALS.map((c, i) => (
        <div key={i} style={{ position: "absolute", ...c.style, transformStyle: "preserve-3d", animation: `${c.anim} ease-in-out infinite`, filter: "drop-shadow(18px 26px 22px rgba(31,90,133,.28))" }}>
          <div style={{ width: "100%", height: "100%", clipPath: "inherit", background: "linear-gradient(135deg, #f2f9ff 0%, #b8d9ee 55%, #8dbfe0 100%)" }} />
        </div>
      ))}

      {/* heading */}
      <div style={{ position: "relative", animation: "riseIn .6s ease both" }}>
        <div style={{ fontSize: 12, letterSpacing: 5, fontWeight: 800, color: "#5d87a8" }}>FOCUS MODE</div>
        <h1
          style={{
            ...heavy,
            margin: "6px 0 4px",
            fontSize: 72,
            letterSpacing: -2,
            textShadow: "0 1px 0 #2a6c9c, 0 2px 0 #245f8b, 0 3px 0 #1f5379, 0 4px 0 #1a4769, 0 5px 0 #153b59, 0 10px 14px rgba(21,59,89,.35), 0 22px 30px rgba(21,59,89,.25)",
            transform: `rotateX(${tilt.x * 0.5}deg) rotateY(${tilt.y * 0.5}deg)`,
            transition: "transform .15s ease-out",
          }}
        >
          exam time.
        </h1>
        <p style={{ margin: 0, color: "#5d87a8", fontWeight: 700 }}>Your time, your pace. You've got this.</p>
      </div>

      {/* 3D timer dial */}
      <div style={{ position: "relative", margin: "30px auto 26px", width: SIZE + 36, height: SIZE + 36, display: "grid", placeItems: "center", transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d", transition: "transform .15s ease-out" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "linear-gradient(145deg, #ffffff, #dcebf6)", animation: isRunning ? "pulseRing 2.4s ease-in-out infinite" : undefined, boxShadow: "0 30px 60px rgba(31,90,133,.28), inset 0 -8px 16px rgba(31,90,133,.1)" }} />
        <svg width={SIZE} height={SIZE} style={{ position: "relative", transform: "translateZ(30px) rotate(-90deg)", filter: "drop-shadow(0 10px 10px rgba(31,90,133,.35))" }}>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="#d9e9f5" strokeWidth={STROKE} />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={finished ? "#3aa675" : "#4a90c4"}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - progress)}
            style={{ transition: "stroke-dashoffset 1s linear, stroke .3s" }}
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", transform: "translateZ(70px)" }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 4, fontWeight: 800, color: "#6f97b6" }}>TIME REMAINING</div>
            <div
              style={{
                ...heavy,
                fontSize: secondsLeft >= 3600 ? 58 : 74,
                letterSpacing: -2,
                margin: "6px 0",
                animation: finished ? "blink 1s infinite" : undefined,
                textShadow: "0 1px 0 #2a6c9c, 0 2px 0 #245f8b, 0 3px 0 #1f5379, 0 4px 0 #1a4769, 0 9px 12px rgba(21,59,89,.35), 0 16px 22px rgba(21,59,89,.2)",
              }}
            >
              {fmt(Math.max(secondsLeft, 0))}
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#6f97b6" }}>{status}</div>
          </div>
        </div>
      </div>

      {/* duration chips */}
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 12, letterSpacing: 4, fontWeight: 800, color: "#5d87a8", marginBottom: 12 }}>SET YOUR DURATION</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {DURATIONS.map((m) => (
            <button
              key={m}
              className="chip3d"
              onClick={() => pickDuration(m)}
              style={{
                padding: "9px 20px",
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 14,
                cursor: "pointer",
                border: "1px solid #bcd6ea",
                color: minutes === m ? "#fff" : "#4a7aa0",
                background: minutes === m ? "linear-gradient(160deg, #4a90c4, #2e6e9e)" : "linear-gradient(160deg, #ffffff, #e6f1f9)",
                boxShadow: minutes === m ? "0 10px 18px rgba(31,90,133,.4), 0 4px 0 #1f5379" : "0 8px 14px rgba(31,90,133,.15), 0 3px 0 #c5dcee",
              }}
            >
              {m} min
            </button>
          ))}
        </div>
      </div>

      {/* start / pause / reset */}
      <div style={{ position: "relative", display: "flex", justifyContent: "center", gap: 14, marginTop: 26, flexWrap: "wrap" }}>
        <button
          className="chip3d"
          onClick={toggle}
          style={{ padding: "14px 34px", borderRadius: 16, fontWeight: 800, fontSize: 16, color: "#fff", cursor: "pointer", border: "none", background: isRunning ? "linear-gradient(160deg, #e09a3a, #c27a1c)" : "linear-gradient(160deg, #3a82b8, #2a6a9a)", boxShadow: isRunning ? "0 14px 24px rgba(194,122,28,.4), 0 5px 0 #8f5810" : "0 14px 24px rgba(31,90,133,.4), 0 5px 0 #1b4c72" }}
        >
          {finished ? "↻ Restart" : isRunning ? "❚❚ Pause" : "▶ Start timer"}
        </button>
        <button
          className="chip3d"
          onClick={reset}
          style={{ padding: "14px 28px", borderRadius: 16, fontWeight: 800, fontSize: 16, color: "#2e6e9e", cursor: "pointer", border: "1px solid #bcd6ea", background: "linear-gradient(160deg, #ffffff, #e6f1f9)", boxShadow: "0 10px 18px rgba(31,90,133,.15), 0 4px 0 #c5dcee" }}
        >
          ⟳ Reset
        </button>
      </div>

      <p style={{ position: "relative", marginTop: 22, fontSize: 13, fontWeight: 800, color: "#7ca0bd" }}>
        Take a breath. Do your best. · Cleanups executed: <span style={{ color: "#2e6e9e" }}>{cleanups}x</span>
      </p>
    </div>
  );
}

export default Mod06_StudentWorkspace;