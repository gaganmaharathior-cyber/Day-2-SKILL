import React, { useState } from 'react';

// ---------- CSS for the moving road scene ----------
const SCENE_CSS = `
@keyframes qcRoad { from { background-position: 0 0; } to { background-position: 0 90px; } }
@keyframes qcStreakL {
  0%   { transform: translate(0,0) rotate(-14deg) scaleX(.2); opacity: 0; }
  25%  { opacity: 1; }
  100% { transform: translate(-380px,140px) rotate(-14deg) scaleX(1.5); opacity: 0; }
}
@keyframes qcStreakR {
  0%   { transform: translate(0,0) rotate(14deg) scaleX(.2); opacity: 0; }
  25%  { opacity: 1; }
  100% { transform: translate(380px,140px) rotate(14deg) scaleX(1.5); opacity: 0; }
}
@keyframes qcTwinkle { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
@keyframes qcBounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-2px); } }
@keyframes qcGlow { 0%,100% { box-shadow: 0 0 60px 10px rgba(96,165,250,.35); } 50% { box-shadow: 0 0 90px 22px rgba(96,165,250,.6); } }
`;

// ---------- 1. Typed 3D button: required + optional props with defaults ----------
interface FareButtonProps {
  label: string;
  onPress: () => void;
  emoji?: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
  disabled?: boolean;
}

const BUTTON_COLORS: Record<NonNullable<FareButtonProps['color']>, { face: string; edge: string }> = {
  blue: { face: '#3b82f6', edge: '#1d4ed8' },
  green: { face: '#22c55e', edge: '#15803d' },
  orange: { face: '#fb923c', edge: '#c2410c' },
  red: { face: '#ef4444', edge: '#b91c1c' },
  purple: { face: '#a855f7', edge: '#6b21a8' },
};

const FareButton: React.FC<FareButtonProps> = ({
  label,
  onPress,
  emoji = '🚕',
  color = 'blue',
  disabled = false,
}) => {
  const [pressed, setPressed] = useState(false);
  const { face, edge } = disabled ? { face: '#475569', edge: '#334155' } : BUTTON_COLORS[color];
  const down = pressed && !disabled;

  return (
    <button
      onClick={onPress}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        minWidth: '115px',
        padding: '12px 14px',
        border: 'none',
        borderRadius: '16px',
        background: `linear-gradient(160deg, ${face}, ${edge})`,
        color: disabled ? '#94a3b8' : '#ffffff',
        fontWeight: 800,
        fontSize: '13px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: down ? 'translateY(6px)' : 'translateY(0)',
        boxShadow: down
          ? `0 0 0 ${edge}, 0 3px 6px rgba(0,0,0,0.5)`
          : `0 6px 0 ${edge}, 0 12px 18px rgba(0,0,0,0.5)`,
        transition: 'transform 0.08s, box-shadow 0.08s',
      }}
    >
      <span style={{ fontSize: '28px', filter: 'drop-shadow(0 3px 2px rgba(0,0,0,0.4))' }}>{emoji}</span>
      <span>{label}</span>
    </button>
  );
};

// ---------- 2. Composition container: moving road scene + {children} ----------
interface FareBoxProps {
  title: string;
  totalFare: number;
  km: number;
  speed: number;
  children: React.ReactNode;
}

const FareBox: React.FC<FareBoxProps> = ({ title, totalFare, km, speed, children }) => {
  // faster speed = shorter animation time = road moves faster
  const dur = Math.max(0.25, 40 / (speed + 10));

  return (
    <div
      style={{
        background: '#020617',
        borderRadius: '22px',
        overflow: 'hidden',
        border: '1px solid #1e293b',
        boxShadow: '0 25px 40px rgba(2,6,23,0.5)',
        color: '#f8fafc',
      }}
    >
      <style>{SCENE_CSS}</style>

      {/* ===== SCENE ===== */}
      <div
        style={{
          position: 'relative',
          height: '380px',
          overflow: 'hidden',
          background:
            'linear-gradient(180deg, #020617 0%, #0b1437 38%, #1e3a8a 52%, #f97316 55%, #020617 56%)',
        }}
      >
        {/* stars */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            height: '50%',
            backgroundImage:
              'radial-gradient(1.5px 1.5px at 12% 20%, #fff, transparent), radial-gradient(1px 1px at 30% 60%, #fff, transparent), radial-gradient(1.5px 1.5px at 78% 25%, #fff, transparent), radial-gradient(1px 1px at 90% 55%, #fff, transparent), radial-gradient(1px 1px at 55% 12%, #fff, transparent), radial-gradient(1px 1px at 68% 70%, #fff, transparent)',
            animation: 'qcTwinkle 3s infinite',
          }}
        />

        {/* moon */}
        <div
          style={{
            position: 'absolute',
            top: '22px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '170px',
            height: '170px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 30%, #cbd5e1, #475569 55%, #0f172a 100%)',
            animation: 'qcGlow 4s infinite',
          }}
        />

        {/* speed readout on the moon */}
        <div
          style={{
            position: 'absolute',
            top: '62px',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            textShadow: '0 2px 12px rgba(0,0,0,0.8)',
          }}
        >
          <div style={{ fontSize: '46px', fontWeight: 300, lineHeight: 1 }}>{speed}</div>
          <div style={{ fontSize: '12px', letterSpacing: '3px', opacity: 0.85 }}>KMH</div>
        </div>

        {/* top-left HUD */}
        <div style={{ position: 'absolute', top: '14px', left: '18px', fontSize: '12px', zIndex: 5 }}>
          <div style={{ fontWeight: 700 }}>🚕 {title}</div>
          <div style={{ opacity: 0.8, marginTop: '4px' }}>
            <span style={{ color: '#4ade80' }}>▮▮▮</span> Comfort · {km} km
          </div>
        </div>

        {/* top-right HUD: total fare */}
        <div style={{ position: 'absolute', top: '14px', right: '18px', textAlign: 'right', zIndex: 5 }}>
          <div style={{ fontSize: '12px', opacity: 0.8 }}>🌙 17°C</div>
          <div
            style={{
              fontSize: '22px',
              fontWeight: 900,
              color: '#4ade80',
              textShadow: '0 3px 0 #14532d',
              marginTop: '4px',
            }}
          >
            💰 ₹{totalFare}
          </div>
        </div>

        {/* road (3D perspective plane) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '44%',
            perspective: '260px',
            perspectiveOrigin: '50% 0%',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '-60%',
              width: '220%',
              height: '120%',
              bottom: 0,
              transformOrigin: '50% 100%',
              transform: 'rotateX(62deg)',
              background: 'linear-gradient(90deg, #020617, #0f172a 30%, #0f172a 70%, #020617)',
            }}
          >
            {/* neon road edges */}
            {[30, 70].map((pos) => (
              <div
                key={pos}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${pos}%`,
                  width: '6px',
                  background: '#38bdf8',
                  boxShadow: '0 0 14px 4px rgba(56,189,248,0.8)',
                }}
              />
            ))}
            {/* moving lane dashes */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: '10px',
                marginLeft: '-5px',
                backgroundImage: 'repeating-linear-gradient(to bottom, #ffffff 0 45px, transparent 45px 90px)',
                animation: `qcRoad ${dur}s linear infinite`,
              }}
            />
          </div>
        </div>

        {/* neon speed streaks flying past */}
        {[0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                top: '62%',
                left: '42%',
                width: '140px',
                height: '7px',
                borderRadius: '6px',
                background: 'linear-gradient(90deg, transparent, #38bdf8)',
                boxShadow: '0 0 12px #38bdf8',
                animation: `qcStreakL ${dur * 2.5}s linear ${(i * dur * 2.5) / 3}s infinite`,
                opacity: 0,
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '62%',
                right: '42%',
                width: '140px',
                height: '7px',
                borderRadius: '6px',
                background: 'linear-gradient(270deg, transparent, #38bdf8)',
                boxShadow: '0 0 12px #38bdf8',
                animation: `qcStreakR ${dur * 2.5}s linear ${(i * dur * 2.5) / 3}s infinite`,
                opacity: 0,
              }}
            />
          </React.Fragment>
        ))}

        {/* the car, seen from behind */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '12%',
            width: '74px',
            height: '36px',
            borderRadius: '12px 12px 5px 5px',
            background: 'linear-gradient(180deg, #1f2937, #030712)',
            animation: 'qcBounce 0.6s infinite',
            zIndex: 4,
          }}
        >
          <div style={{ position: 'absolute', bottom: '9px', left: '7px', width: '16px', height: '6px', borderRadius: '3px', background: '#ef4444', boxShadow: '0 0 10px 3px #ef4444' }} />
          <div style={{ position: 'absolute', bottom: '9px', right: '7px', width: '16px', height: '6px', borderRadius: '3px', background: '#ef4444', boxShadow: '0 0 10px 3px #ef4444' }} />
        </div>
      </div>

      {/* ===== CONTROLS (children go here) ===== */}
      <div
        style={{
          padding: '20px 22px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          background: 'linear-gradient(180deg, #020617, #0f172a)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ---------- 3. Parent owns the state; children update it via callbacks ----------
const BASE_FARE = 50;
const BASE_SPEED = 17;

export const Mod02_StudentWorkspace: React.FC = () => {
  const [total, setTotal] = useState<number>(BASE_FARE);
  const [km, setKm] = useState<number>(0);
  const [trip, setTrip] = useState<string[]>(['🚦 Base fare (₹50)']);
  const [promoUsed, setPromoUsed] = useState<boolean>(false);

  // more distance = faster road animation (capped at 140 km/h)
  const speed = Math.min(140, BASE_SPEED + km * 6);

  const addCharge = (text: string, amount: number, extraKm = 0) => {
    setTrip((prev) => [...prev, `${text} (+₹${amount})`]);
    setTotal((prev) => prev + amount);
    setKm((prev) => prev + extraKm);
  };

  const applyPromo = () => {
    if (promoUsed) return;
    setTrip((prev) => [...prev, '🎟️ Promo applied (-₹25)']);
    setTotal((prev) => Math.max(0, prev - 25));
    setPromoUsed(true);
  };

  const reset = () => {
    setTotal(BASE_FARE);
    setKm(0);
    setTrip(['🚦 Base fare (₹50)']);
    setPromoUsed(false);
  };

  return (
    <FareBox title="QuickCab Night Ride" totalFare={total} km={km} speed={speed}>
      {/* Trip receipt */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '140px', overflowY: 'auto' }}>
        {trip.map((item, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid #1e293b',
              borderRadius: '10px',
              padding: '7px 12px',
              fontSize: '13.5px',
              fontWeight: 600,
            }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Distance + upgrade options. First button uses default blue + default emoji */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingBottom: '8px' }}>
        <FareButton label="+5 km" onPress={() => addCharge('📏 Distance 5 km', 60, 5)} />
        <FareButton emoji="🛺" label="Auto +₹30" color="orange" onPress={() => addCharge('🛺 Auto upgrade', 30)} />
        <FareButton emoji="🚙" label="SUV +₹80" color="purple" onPress={() => addCharge('🚙 SUV upgrade', 80)} />
        <FareButton emoji="🛣️" label="Toll +₹40" color="orange" onPress={() => addCharge('🛣️ Toll road', 40)} />
        <FareButton emoji="🌙" label="Night +₹35" color="purple" onPress={() => addCharge('🌙 Night charge', 35)} />
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingBottom: '8px' }}>
        <FareButton
          emoji={promoUsed ? '✅' : '🎟️'}
          label={promoUsed ? 'Promo Applied' : 'Promo -₹25'}
          color="green"
          disabled={promoUsed}
          onPress={applyPromo}
        />
        <FareButton emoji="🔄" label="Reset Trip" color="red" onPress={reset} />
      </div>
    </FareBox>
  );
};

export default Mod02_StudentWorkspace;