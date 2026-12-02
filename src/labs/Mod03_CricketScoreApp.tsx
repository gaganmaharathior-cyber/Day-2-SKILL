import React, { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 03: STATE MANAGEMENT WITH USESTATE & BATCHING
// Full Working App: Live Cricket Scoreboard & Ball-by-Ball Log
//
// 📌 WHAT TO NOTICE IN THIS CODE:
// 1. Object state (`match`) is updated immutably: `{ ...prev, runs: prev.runs + 4 }`.
// 2. Array state (`commentary`) is updated immutably: `[newLine, ...prev]`.
// 3. Batching Trap: Calling `setMatch({ ...match, runs: match.runs + 1 })` 3 times
//    only adds +1 because all 3 read the SAME frozen `match` snapshot!
// 4. Fix: `setMatch(prev => ({ ...prev, runs: prev.runs + 1 }))` x3 adds +3!
// ============================================================================

interface MatchState {
  runs: number;
  wickets: number;
  balls: number;
}

export const Mod03_CricketScoreApp: React.FC = () => {
  const [match, setMatch] = useState<MatchState>({
    runs: 42,
    wickets: 1,
    balls: 24
  });

  const [commentary, setCommentary] = useState<string[]>([
    'Match Live: SJBIT XI Batting'
  ]);

  const addLog = (text: string) => {
    setCommentary((prev) => [text, ...prev.slice(0, 5)]);
  };

  // ✅ Proper functional update for +4 boundary
  const handleBoundary = () => {
    setMatch((prev) => ({
      ...prev,
      runs: prev.runs + 4,
      balls: prev.balls + 1
    }));
    addLog('🏏 FOUR! Cracked through the covers (+4 Runs)');
  };

  // ❌ BUGGY Direct Snapshot x3 (Only adds +1 instead of +3!)
  const handleBuggyTriple = () => {
    setMatch({ ...match, runs: match.runs + 1 });
    setMatch({ ...match, runs: match.runs + 1 });
    setMatch({ ...match, runs: match.runs + 1 });
    addLog('⚠️ Buggy Direct x3 clicked: Snapshot stayed frozen, only added +1!');
  };

  // ✅ FIXED Functional Updater x3 (Reliably adds +3!)
  const handleFixedTriple = () => {
    setMatch((prev) => ({ ...prev, runs: prev.runs + 1 }));
    setMatch((prev) => ({ ...prev, runs: prev.runs + 1 }));
    setMatch((prev) => ({ ...prev, runs: prev.runs + 1, balls: prev.balls + 1 }));
    addLog('✅ Functional (prev => ...) x3 clicked: Safely ran 3 runs (+3)!');
  };

  const handleWicket = () => {
    setMatch((prev) => {
      if (prev.wickets >= 10) return prev;
      return { ...prev, wickets: prev.wickets + 1, balls: prev.balls + 1 };
    });
    addLog('☝️ OUT! Clean bowled!');
  };

  const handleReset = () => {
    setMatch({ runs: 0, wickets: 0, balls: 0 });
    setCommentary(['Match Reset: 0/0 (0 balls)']);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Live Scoreboard Banner */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          borderRadius: '12px',
          padding: '18px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase' }}>
            🏏 SJBIT Premier League — Live Score
          </div>
          <div style={{ fontSize: '32px', fontWeight: 800, marginTop: '4px' }}>
            {match.runs} / {match.wickets}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>Balls Bowled</div>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#4ade80' }}>{match.balls}</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={handleBoundary}
          style={{ padding: '9px 15px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
        >
          🏏 +4 Boundary
        </button>
        <button
          onClick={handleBuggyTriple}
          style={{ padding: '9px 15px', borderRadius: '8px', border: 'none', backgroundColor: '#ea580c', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
        >
          ⚠️ Buggy +3 (Direct x3)
        </button>
        <button
          onClick={handleFixedTriple}
          style={{ padding: '9px 15px', borderRadius: '8px', border: 'none', backgroundColor: '#16a34a', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
        >
          ✅ Fixed +3 (Functional x3)
        </button>
        <button
          onClick={handleWicket}
          disabled={match.wickets >= 10}
          style={{ padding: '9px 15px', borderRadius: '8px', border: 'none', backgroundColor: match.wickets >= 10 ? '#cbd5e1' : '#dc2626', color: '#fff', fontWeight: 700, fontSize: '13px', cursor: match.wickets >= 10 ? 'not-allowed' : 'pointer' }}
        >
          ☝️ Wicket
        </button>
        <button
          onClick={handleReset}
          style={{ padding: '9px 15px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#fff', color: '#334155', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Immutable Commentary Log */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '14px 16px'
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 800, color: '#475569', marginBottom: '8px' }}>
          📡 Ball-by-Ball Log (Updated via <code>[newLog, ...prev]</code>):
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {commentary.map((line, i) => (
            <div key={i} style={{ fontSize: '13px', color: '#1e293b', backgroundColor: '#fff', padding: '6px 10px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
