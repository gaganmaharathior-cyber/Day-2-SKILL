import React, { useRef, useState } from 'react';

const YT_CSS = `
@keyframes ytFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes ytProgress { from { width: 0%; } to { width: 100%; } }
@keyframes ytLog { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: none; } }
.yt-card { transition: background 0.15s; }
.yt-card:hover { background: #f7f7f7; }
.yt-btn { transition: transform 0.08s, background 0.15s; }
.yt-btn:active { transform: scale(0.93); }
.yt-scroll::-webkit-scrollbar { width: 6px; }
.yt-scroll::-webkit-scrollbar-thumb { background: #cfcfcf; border-radius: 6px; }
`;

// ---------- Typed synthetic event (Module 04) ----------
type ClickEvent = React.MouseEvent<HTMLButtonElement>;

// ---------- Typed action button: required + optional props with defaults ----------
interface ActionButtonProps {
  label: string;
  onPress: (e: ClickEvent) => void; // receives the click event so the parent can call e.stopPropagation()
  icon?: string;
  tone?: 'gray' | 'blue' | 'red' | 'orange';
  active?: boolean;
}

const TONES: Record<NonNullable<ActionButtonProps['tone']>, { bg: string; fg: string; onBg: string; onFg: string }> = {
  gray: { bg: '#f2f2f2', fg: '#0f0f0f', onBg: '#0f0f0f', onFg: '#ffffff' },
  blue: { bg: '#e8f0fe', fg: '#065fd4', onBg: '#065fd4', onFg: '#ffffff' },
  red: { bg: '#fdecea', fg: '#cc0000', onBg: '#cc0000', onFg: '#ffffff' },
  orange: { bg: '#fff1e0', fg: '#b45309', onBg: '#f59e0b', onFg: '#ffffff' },
};

const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  onPress,
  icon = '👍',
  tone = 'gray',
  active = false,
}) => {
  const t = TONES[tone];
  return (
    <button
      className="yt-btn"
      onClick={onPress}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        border: 'none',
        borderRadius: '18px',
        padding: '7px 12px',
        background: active ? t.onBg : t.bg,
        color: active ? t.onFg : t.fg,
        fontWeight: 600,
        fontSize: '12.5px',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontSize: '14px' }}>{icon}</span>
      {label}
    </button>
  );
};

// ---------- Data ----------
interface Video {
  id: number;
  title: string;
  views: string;
  age: string;
  duration: string;
  thumb: string;
  pos: string; // where to focus the thumbnail crop
  videoSrc?: string; // optional: if set, this video really plays
  fit?: 'cover' | 'contain'; // optional: how the player fits wide videos
  likes: number;
  liked: boolean;
  saved: boolean;
}

const INITIAL_VIDEOS: Video[] = [
  {
    id: 1,
    title: 'GOOFY speed - ishowmeat',
    views: '2.4M views',
    age: '3 days ago',
    duration: '0:11',
    thumb: '/yt-goofy.png',
    pos: 'center 40%',
    videoSrc: '/yt-goofy.mp4',
    likes: 1240,
    liked: false,
    saved: false,
  },
  {
    id: 2,
    title: 'DOOMSDAY trailer',
    views: '18M views',
    age: '1 week ago',
    duration: '3:15',
    thumb: '/yt-doomsday.png',
    pos: 'center center',
    videoSrc: '/yt-doomsday.mp4',
    fit: 'contain',
    likes: 9800,
    liked: false,
    saved: false,
  },
  {
    id: 3,
    title: 'Japanese Hitler',
    views: '356K views',
    age: '2 months ago',
    duration: '1:12',
    thumb: '/yt-japan.png',
    pos: 'center 5%',
    likes: 410,
    liked: false,
    saved: false,
  },
  {
    id: 4,
    title: 'THE DELIMITATION BILL',
    views: '640K views',
    age: '5 hours ago',
    duration: '12:05',
    thumb: '/yt-delimitation.png',
    pos: 'center center',
    likes: 2300,
    liked: false,
    saved: false,
  },
];

interface LogEntry {
  id: number;
  text: string;
}

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${n}`);

// ---------- Video card (parent clickable <div>, child buttons inside) ----------
interface VideoCardProps {
  video: Video;
  opened: boolean;
  onOpen: () => void;
  onLike: (e: ClickEvent) => void;
  onSave: (e: ClickEvent) => void;
  onDismiss: (e: ClickEvent) => void;
  onBuggyLike: (e: ClickEvent) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, opened, onOpen, onLike, onSave, onDismiss, onBuggyLike }) => (
  // PARENT click handler: fires when the card (or a bubbled child click) is clicked
  <div
    className="yt-card"
    onClick={onOpen}
    style={{
      cursor: 'pointer',
      borderRadius: '14px',
      paddingBottom: '12px',
      border: opened ? '2px solid #cc0000' : '2px solid transparent',
      animation: 'ytFade 0.3s ease-out',
    }}
  >
    {/* Thumbnail: a muted looping video preview if the video has a file, otherwise the image */}
    <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
      {video.videoSrc && !opened ? (
        <video
          src={video.videoSrc}
          poster={video.thumb}
          autoPlay
          muted
          loop
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <img
          src={video.thumb}
          alt={video.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: video.pos, display: 'block' }}
        />
      )}
      <span
        style={{
          position: 'absolute',
          right: '8px',
          bottom: '8px',
          background: 'rgba(0,0,0,0.85)',
          color: '#fff',
          fontSize: '12px',
          fontWeight: 600,
          padding: '2px 6px',
          borderRadius: '5px',
        }}
      >
        {video.duration}
      </span>
      {opened && (
        <span
          style={{
            position: 'absolute',
            left: '8px',
            top: '8px',
            background: '#cc0000',
            color: '#fff',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: '5px',
          }}
        >
          ▶ NOW PLAYING
        </span>
      )}
    </div>

    {/* Title + channel info */}
    <div style={{ display: 'flex', gap: '12px', padding: '10px 6px 0' }}>
      <div
        style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          flexShrink: 0,
        }}
      >
        🎓
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: '15px', lineHeight: 1.3 }}>{video.title}</div>
        <div style={{ fontSize: '12.5px', color: '#606060', marginTop: '3px' }}>
          SJBIT Student · {video.views} · {video.age}
        </div>
      </div>
      <span style={{ fontSize: '18px', color: '#606060' }}>⋮</span>
    </div>

    {/* CHILD buttons: each handler decides whether to stop the bubbling */}
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', padding: '10px 6px 0 56px' }}>
      <ActionButton icon="👍" label={fmt(video.likes)} tone="blue" active={video.liked} onPress={onLike} />
      <ActionButton icon="🔖" label={video.saved ? 'Saved' : 'Save'} active={video.saved} onPress={onSave} />
      <ActionButton icon="✕" label="Dismiss" tone="red" onPress={onDismiss} />
      <ActionButton icon="⚠️" label="Buggy Like (bubbles!)" tone="orange" onPress={onBuggyLike} />
    </div>
  </div>
);

// ---------- Now playing player ----------
const NowPlaying: React.FC<{ video: Video }> = ({ video }) => (
  <div key={video.id} style={{ animation: 'ytFade 0.3s ease-out', marginBottom: '16px' }}>
    <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: '14px', overflow: 'hidden', background: '#000' }}>
      {video.videoSrc ? (
        // Real video: plays with sound and controls (the card click counts as the user's tap)
        <video
          key={video.id}
          src={video.videoSrc}
          poster={video.thumb}
          autoPlay
          controls
          playsInline
          style={{ width: '100%', height: '100%', objectFit: video.fit ?? 'cover', display: 'block' }}
        />
      ) : (
        <>
          <img
            src={video.thumb}
            alt={video.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: video.pos }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)' }} />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '64px',
              height: '44px',
              borderRadius: '12px',
              background: '#ff0000',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}
          >
            ▶
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '4px', background: 'rgba(255,255,255,0.35)' }}>
            <div style={{ height: '100%', background: '#ff0000', animation: 'ytProgress 30s linear forwards' }} />
          </div>
        </>
      )}
    </div>
    <div style={{ fontWeight: 700, fontSize: '16px', marginTop: '10px' }}>{video.title}</div>
    <div style={{ fontSize: '12.5px', color: '#606060', marginTop: '2px' }}>
      {video.views} · {video.age}
    </div>
  </div>
);

// ---------- Composition container ({children}): the tall YouTube panel ----------
interface YtPanelProps {
  openedTitle: string | null;
  count: number;
  onReset: () => void;
  footer: React.ReactNode;
  children: React.ReactNode;
}

const YtPanel: React.FC<YtPanelProps> = ({ openedTitle, count, onReset, footer, children }) => (
  <div
    style={{
      width: '100%',
      maxWidth: '460px',
      height: '940px', // large vertical rectangle
      margin: '0 auto',
      background: '#ffffff',
      color: '#0f0f0f',
      borderRadius: '22px',
      overflow: 'hidden',
      border: '1px solid #e5e5e5',
      boxShadow: '0 24px 50px rgba(0,0,0,0.25)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Roboto, Arial, sans-serif',
    }}
  >
    <style>{YT_CSS}</style>

    {/* YouTube top bar with your logo */}
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 14px',
        borderBottom: '1px solid #ececec',
        background: '#ffffff',
      }}
    >
      <img src="/yt-logo.png" alt="YouTube" style={{ height: '42px', objectFit: 'contain' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '20px' }}>
        <span>🔍</span>
        <span>🔔</span>
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '15px',
          }}
        >
          🎓
        </div>
      </div>
    </div>

    {/* Currently opened line */}
    <div style={{ background: '#e8f0fe', padding: '9px 16px', fontSize: '13px' }}>
      <b>▶ Currently Opened Video:</b> {openedTitle ?? 'None (click any video card to open)'}
    </div>

    {/* Section heading: Your videos */}
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px 6px',
      }}
    >
      <div style={{ fontWeight: 700, fontSize: '19px' }}>
        Your videos <span style={{ fontSize: '13px', color: '#606060', fontWeight: 500 }}>({count})</span>
      </div>
      <button
        className="yt-btn"
        onClick={onReset}
        style={{
          border: '1px solid #cfcfcf',
          background: '#fff',
          borderRadius: '18px',
          padding: '6px 14px',
          fontWeight: 600,
          fontSize: '12.5px',
          cursor: 'pointer',
          color: '#065fd4',
        }}
      >
        🔄 Reset
      </button>
    </div>

    {/* Scrollable video column */}
    <div className="yt-scroll" style={{ flex: 1, overflowY: 'auto', padding: '8px 14px 14px' }}>
      {children}
    </div>

    {/* Event log footer */}
    {footer}
  </div>
);

// ---------- Parent: owns the state ----------
export const Mod04_StudentWorkspace: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS);
  const [openedId, setOpenedId] = useState<number | null>(null);
  const [log, setLog] = useState<LogEntry[]>([{ id: 0, text: 'Click a video card or a button inside it...' }]);
  const nextId = useRef(1);

  // Immutable array update: fresh array, newest first
  const addLog = (text: string) => {
    const entry: LogEntry = { id: nextId.current++, text };
    setLog((prev) => [entry, ...prev].slice(0, 6));
  };

  // PARENT handler: runs when the card itself is clicked, or when a child click bubbles up
  const openVideo = (v: Video) => {
    setOpenedId(v.id);
    addLog(`🎬 Card onClick fired → opened "${v.title}"`);
  };

  // ✅ Safe Like: stopPropagation() keeps the click from reaching the card
  const handleLike = (e: ClickEvent, v: Video) => {
    e.stopPropagation();
    setVideos((prev) =>
      prev.map((x) => (x.id === v.id ? { ...x, liked: !x.liked, likes: x.liked ? x.likes - 1 : x.likes + 1 } : x))
    );
    addLog(`👍 ${v.liked ? 'Unlike' : 'Like'} clicked → stopPropagation() → card did NOT open`);
  };

  // ✅ Safe Save
  const handleSave = (e: ClickEvent, v: Video) => {
    e.stopPropagation();
    setVideos((prev) => prev.map((x) => (x.id === v.id ? { ...x, saved: !x.saved } : x)));
    addLog(`🔖 ${v.saved ? 'Unsave' : 'Save'} clicked → stopPropagation() → card did NOT open`);
  };

  // ✅ Safe Dismiss: removes the video with a fresh filtered array
  const handleDismiss = (e: ClickEvent, v: Video) => {
    e.stopPropagation();
    setVideos((prev) => prev.filter((x) => x.id !== v.id));
    setOpenedId((cur) => (cur === v.id ? null : cur));
    addLog(`✕ Dismiss clicked → stopPropagation() → "${v.title}" removed, card did NOT open`);
  };

  // ⚠️ Buggy Like: NO stopPropagation(), so the click bubbles up and the card opens too
  const handleBuggyLike = (e: ClickEvent, v: Video) => {
    void e; // event is received but never stopped
    setVideos((prev) =>
      prev.map((x) => (x.id === v.id ? { ...x, liked: !x.liked, likes: x.liked ? x.likes - 1 : x.likes + 1 } : x))
    );
    addLog('⚠️ Buggy Like clicked → NO stopPropagation() → click bubbles up!');
  };

  const reset = () => {
    setVideos(INITIAL_VIDEOS);
    setOpenedId(null);
    setLog([{ id: nextId.current++, text: '🔄 Reset: all videos restored' }]);
  };

  const opened = videos.find((v) => v.id === openedId) ?? null;

  const footer = (
    <div
      style={{
        background: '#0f172a',
        color: '#4ade80',
        fontFamily: 'Consolas, monospace',
        fontSize: '12px',
        padding: '10px 14px',
        maxHeight: '150px',
        overflowY: 'auto',
        borderTop: '3px solid #cc0000',
      }}
    >
      <div style={{ color: '#94a3b8', marginBottom: '4px' }}>Event Log (updated via [newLog, ...prev]):</div>
      {log.map((entry, idx) => (
        <div
          key={entry.id}
          style={{
            padding: '2px 0',
            opacity: idx === 0 ? 1 : 0.7,
            animation: idx === 0 ? 'ytLog 0.25s ease-out' : undefined,
          }}
        >
          {'> '}
          {entry.text}
        </div>
      ))}
    </div>
  );

  return (
    <YtPanel openedTitle={opened ? opened.title : null} count={videos.length} onReset={reset} footer={footer}>
      {opened && <NowPlaying video={opened} />}

      {videos.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 10px', color: '#606060' }}>
          <div style={{ fontSize: '40px' }}>📭</div>
          <div style={{ fontWeight: 600, marginTop: '8px' }}>No videos left</div>
          <div style={{ fontSize: '13px' }}>Press Reset to bring them back.</div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {videos.map((v) => (
          <VideoCard
            key={v.id}
            video={v}
            opened={v.id === openedId}
            onOpen={() => openVideo(v)}
            onLike={(e) => handleLike(e, v)}
            onSave={(e) => handleSave(e, v)}
            onDismiss={(e) => handleDismiss(e, v)}
            onBuggyLike={(e) => handleBuggyLike(e, v)}
          />
        ))}
      </div>
    </YtPanel>
  );
};

export default Mod04_StudentWorkspace;