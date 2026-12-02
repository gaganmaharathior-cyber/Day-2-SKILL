import React, { useRef, useState } from 'react';

// ---------- Four neon shades ----------
const SHADES = ['#ff4f9a', '#c026d3', '#22ff66', '#22e5ee'];

const frames = (build: (c: string) => string) =>
  SHADES.map((c, i) => `${i * 25}% { ${build(c)} }`).join('\n') + `\n100% { ${build(SHADES[0])} }`;

const IG_CSS = `
@keyframes igNeonBox { ${frames((c) => `border-color:${c}; box-shadow:0 0 10px ${c}, 0 0 26px ${c}99, inset 0 0 12px ${c}77;`)} }
@keyframes igNeonDot { ${frames((c) => `background:${c}; box-shadow:0 0 10px ${c}, 0 0 20px ${c};`)} }
@keyframes igSide { ${frames((c) => `box-shadow:-14px 0 30px -8px ${c}aa, 14px 0 30px -8px ${c}aa, 0 25px 40px rgba(0,0,0,.55);`)} }
@keyframes igBurst {
  0% { transform: scale(0); opacity: 0; }
  15% { transform: scale(1.25); opacity: 1; }
  30% { transform: scale(0.95); opacity: 1; }
  45% { transform: scale(1); opacity: 1; }
  80% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.1); opacity: 0; }
}
@keyframes igHeartBounce { 0% { transform: scale(1); } 30% { transform: scale(1.35); } 60% { transform: scale(0.9); } 100% { transform: scale(1); } }
@keyframes igSlide { from { transform: translateY(-8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@keyframes igLogoIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
`;

// ---------- Instagram-style SVG icons ----------
const HeartIcon: React.FC<{ filled: boolean; size?: number }> = ({ filled, size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? '#ff3040' : 'none'}
    stroke={filled ? '#ff3040' : '#f8fafc'}
    strokeWidth={2}
    strokeLinejoin="round"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#f8fafc',
  strokeWidth: 2,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

const CommentIcon = () => (
  <svg {...iconProps}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const SendIcon = () => (
  <svg {...iconProps}>
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
    <line x1="22" y1="2" x2="11" y2="13" />
  </svg>
);

const BookmarkIcon = () => (
  <svg {...iconProps}>
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

// ---------- Typed 3D button (optional props with defaults) ----------
interface IgButtonProps {
  label: string;
  onPress: () => void;
  emoji?: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'pink';
  disabled?: boolean;
}

const BUTTON_COLORS: Record<NonNullable<IgButtonProps['color']>, { face: string; edge: string }> = {
  blue: { face: '#3b82f6', edge: '#1d4ed8' },
  green: { face: '#22c55e', edge: '#15803d' },
  orange: { face: '#fb923c', edge: '#c2410c' },
  red: { face: '#ef4444', edge: '#b91c1c' },
  purple: { face: '#a855f7', edge: '#6b21a8' },
  pink: { face: '#ec4899', edge: '#9d174d' },
};

const IgButton: React.FC<IgButtonProps> = ({
  label,
  onPress,
  emoji = '❤️',
  color = 'pink',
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
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        minWidth: '112px',
        padding: '10px 12px',
        border: 'none',
        borderRadius: '16px',
        background: `linear-gradient(160deg, ${face}, ${edge})`,
        color: disabled ? '#94a3b8' : '#ffffff',
        fontWeight: 800,
        fontSize: '12.5px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: down ? 'translateY(6px)' : 'translateY(0)',
        boxShadow: down
          ? `0 0 0 ${edge}, 0 3px 6px rgba(0,0,0,0.5)`
          : `0 6px 0 ${edge}, 0 12px 18px rgba(0,0,0,0.5)`,
        transition: 'transform 0.08s, box-shadow 0.08s',
      }}
    >
      <span style={{ fontSize: '24px', filter: 'drop-shadow(0 3px 2px rgba(0,0,0,0.4))' }}>{emoji}</span>
      <span>{label}</span>
    </button>
  );
};

// ---------- Neon Instagram logo (4 shades cycling, drawn with CSS) ----------
const NeonLogo: React.FC = () => (
  <div
    style={{
      position: 'relative',
      width: '132px',
      height: '132px',
      border: '6px solid',
      borderRadius: '38px',
      animation: 'igNeonBox 8s linear infinite, igLogoIn 0.6s ease-out',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '58px',
        height: '58px',
        marginTop: '-35px',
        marginLeft: '-35px',
        border: '6px solid',
        borderRadius: '50%',
        animation: 'igNeonBox 8s linear infinite',
      }}
    />
    <div
      style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        animation: 'igNeonDot 8s linear infinite',
      }}
    />
  </div>
);

// ---------- Composition container ({children}) ----------
interface PostBoxProps {
  username: string;
  burst: number;
  onDoubleTap: () => void;
  media: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
}

const PostBox: React.FC<PostBoxProps> = ({ username, burst, onDoubleTap, media, header, children }) => (
  <div
    style={{
      background: '#000000',
      borderRadius: '18px',
      overflow: 'hidden',
      border: '1px solid #262626',
      color: '#f8fafc',
      maxWidth: '520px',
      margin: '0 auto',
      animation: 'igSide 8s linear infinite',
    }}
  >
    <style>{IG_CSS}</style>

    {/* Post header */}
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px' }}>
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          padding: '2.5px',
          background: 'linear-gradient(45deg, #f59e0b, #ec4899, #8b5cf6)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: '#111',
            border: '2px solid #000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '17px',
          }}
        >
          🎓
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: '14px' }}>
          {username} <span style={{ color: '#3b9cff' }}>✔</span>
        </div>
        <div style={{ fontSize: '11.5px', opacity: 0.7 }}>SJBIT Campus · Reel</div>
      </div>
      <div style={{ fontSize: '20px', letterSpacing: '1px' }}>•••</div>
    </div>

    {/* Media area: reel first, neon logo after it ends. Double-tap to like. */}
    <div
      onDoubleClick={onDoubleTap}
      style={{
        position: 'relative',
        height: '420px',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0c',
        backgroundImage:
          'repeating-linear-gradient(0deg, transparent 0 38px, rgba(255,255,255,0.05) 38px 40px), repeating-linear-gradient(90deg, transparent 0 78px, rgba(255,255,255,0.04) 78px 80px)',
      }}
    >
      {media}
      {burst > 0 && (
        <svg
          key={burst}
          width="120"
          height="120"
          viewBox="0 0 24 24"
          fill="#ffffff"
          style={{
            position: 'absolute',
            animation: 'igBurst 0.9s ease-out forwards',
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.6))',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}
    </div>

    {header}

    <div style={{ padding: '4px 14px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {children}
    </div>
  </div>
);

// ---------- State types ----------
interface PostState {
  likes: number;
  liked: boolean;
  shares: number;
  comments: string[];
}

interface FeedItem {
  id: number;
  text: string;
}

const START_POST: PostState = { likes: 1204, liked: false, shares: 0, comments: [] };

// ---------- Parent: owns the state ----------
export const Mod03_StudentWorkspace: React.FC = () => {
  const [post, setPost] = useState<PostState>(START_POST);
  const [feed, setFeed] = useState<FeedItem[]>([{ id: 0, text: '📸 SJBIT Fest reel is live!' }]);
  const [burst, setBurst] = useState<number>(0);
  const [bounce, setBounce] = useState<number>(0);
  const [reelDone, setReelDone] = useState<boolean>(false); // false = reel playing, true = neon logo
  const [muted, setMuted] = useState<boolean>(true);
  const [draft, setDraft] = useState<string>('');
  const [playKey, setPlayKey] = useState<number>(0); // changing this remounts <video> so it replays
  const nextId = useRef(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Immutable array update: fresh array, newest first
  const addFeed = (text: string) => {
    const item: FeedItem = { id: nextId.current++, text };
    setFeed((prev) => [item, ...prev].slice(0, 8));
  };

  const toggleLike = () => {
    setPost((prev) => ({
      ...prev,
      liked: !prev.liked,
      likes: prev.liked ? prev.likes - 1 : prev.likes + 1,
    }));
    setBounce((b) => b + 1);
    addFeed(post.liked ? '💔 You unliked the post' : '❤️ You liked the post');
  };

  const doubleTapLike = () => {
    setBurst((b) => b + 1);
    if (!post.liked) {
      setPost((prev) => (prev.liked ? prev : { ...prev, liked: true, likes: prev.likes + 1 }));
      setBounce((b) => b + 1);
      addFeed('❤️ You liked the post (double-tap)');
    }
  };

  // ✅ +3 Batch (Fixed): each updater receives the latest state
  const batchFixed = () => {
    setPost((prev) => ({ ...prev, likes: prev.likes + 1 }));
    setPost((prev) => ({ ...prev, likes: prev.likes + 1 }));
    setPost((prev) => ({ ...prev, likes: prev.likes + 1 }));
    addFeed('✅ Fixed batch: 3 new likes (+3)');
  };

  // ⚠️ Buggy: all 3 calls read the SAME frozen snapshot, so only +1 happens
  const batchBuggy = () => {
    setPost({ ...post, likes: post.likes + 1 });
    setPost({ ...post, likes: post.likes + 1 });
    setPost({ ...post, likes: post.likes + 1 });
    addFeed('⚠️ Buggy batch: clicked x3 but only +1 counted!');
  };

  const share = () => {
    setPost((prev) => ({ ...prev, shares: prev.shares + 1 }));
    addFeed('📤 Post shared');
  };

  // Typed comment: immutable array inside an object
  const submitComment = () => {
    const text = draft.trim();
    if (!text) return;
    setPost((prev) => ({ ...prev, comments: [text, ...prev.comments] }));
    addFeed(`💬 You commented: ${text}`);
    setDraft('');
  };

  // Reset: everything back to start AND replay the reel from the beginning
  const reset = () => {
    setPost(START_POST);
    setBurst(0);
    setDraft('');
    setReelDone(false);
    setMuted(true);
    setPlayKey((k) => k + 1);
    setFeed([{ id: nextId.current++, text: '🔄 Reset: reel restarted' }]);
  };

  const toggleSound = () => {
    const v = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (v) v.muted = next;
  };

  // ----- media: reel plays once, then the neon logo appears -----
  const media = reelDone ? (
    <NeonLogo />
  ) : (
    <>
      <video
        key={playKey}
        ref={videoRef}
        src="/reel.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => {
          setReelDone(true);
          addFeed('🎬 Reel finished: neon logo unlocked');
        }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <button
        onClick={toggleSound}
        style={{
          position: 'absolute',
          right: '12px',
          bottom: '12px',
          background: 'rgba(0,0,0,0.6)',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          width: '36px',
          height: '36px',
          fontSize: '16px',
          cursor: 'pointer',
          zIndex: 6,
        }}
        aria-label="Toggle sound"
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </>
  );

  const actionRow = (
    <div style={{ padding: '10px 14px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={toggleLike}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
          aria-label="Like"
        >
          <span key={bounce} style={{ display: 'flex', animation: bounce > 0 ? 'igHeartBounce 0.35s ease-out' : undefined }}>
            <HeartIcon filled={post.liked} />
          </span>
        </button>
        <button
          onClick={() => inputRef.current?.focus()}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
          aria-label="Comment"
        >
          <CommentIcon />
        </button>
        <button onClick={share} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }} aria-label="Share">
          <SendIcon />
        </button>
        <div style={{ marginLeft: 'auto', display: 'flex' }}>
          <BookmarkIcon />
        </div>
      </div>

      <div style={{ fontWeight: 700, fontSize: '14px', marginTop: '10px' }}>
        {post.likes.toLocaleString()} likes
      </div>
      <div style={{ fontSize: '13.5px', marginTop: '4px' }}>
        <b>sjbit_official</b> SJBIT Fest 2026 is here! 🎉 Tag your friends. #SJBIT #CampusLife
      </div>
      <div style={{ fontSize: '12.5px', opacity: 0.6, marginTop: '4px' }}>
        View all {post.comments.length} comments · {post.shares} shares
      </div>
      {post.comments.slice(0, 4).map((c, i) => (
        <div key={`${c}-${post.comments.length - i}`} style={{ fontSize: '13.5px', marginTop: '4px', wordBreak: 'break-word' }}>
          <b>you</b> {c}
        </div>
      ))}

      {/* Add a comment box */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginTop: '10px',
          borderTop: '1px solid #262626',
          paddingTop: '10px',
        }}
      >
        <span style={{ fontSize: '20px' }}>😊</span>
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submitComment();
          }}
          placeholder="Add a comment..."
          maxLength={120}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#f8fafc',
            fontSize: '14px',
          }}
        />
        <button
          onClick={submitComment}
          disabled={!draft.trim()}
          style={{
            background: 'none',
            border: 'none',
            color: '#3b9cff',
            fontWeight: 700,
            fontSize: '14px',
            cursor: draft.trim() ? 'pointer' : 'default',
            opacity: draft.trim() ? 1 : 0.4,
          }}
        >
          Post
        </button>
      </div>
      <div style={{ fontSize: '10.5px', opacity: 0.5, marginTop: '6px', letterSpacing: '0.5px' }}>2 HOURS AGO</div>
    </div>
  );

  return (
    <PostBox
      username="sjbit_official"
      burst={burst}
      onDoubleTap={doubleTapLike}
      media={media}
      header={actionRow}
    >
      {/* Module 03 lab controls */}
      <div style={{ borderTop: '1px solid #262626', paddingTop: '14px', fontSize: '12px', opacity: 0.7 }}>
        🧪 Module 03 lab controls
      </div>
      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', paddingBottom: '8px' }}>
        <IgButton label="Like" onPress={toggleLike} />
        <IgButton emoji="✅" label="+3 Batch (Fixed)" color="green" onPress={batchFixed} />
        <IgButton emoji="⚠️" label="+3 Batch (Buggy)" color="purple" onPress={batchBuggy} />
        <IgButton emoji="🔄" label="Reset" color="red" onPress={reset} />
      </div>

      {/* Activity feed */}
      <div>
        <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '8px', opacity: 0.9 }}>
          📡 Activity Feed (updated via [newItem, ...prev]):
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {feed.map((item, idx) => (
            <div
              key={item.id}
              style={{
                background: idx === 0 ? 'rgba(236,72,153,0.18)' : 'rgba(255,255,255,0.06)',
                border: '1px solid #262626',
                borderRadius: '10px',
                padding: '7px 12px',
                fontSize: '13px',
                fontWeight: 600,
                animation: idx === 0 ? 'igSlide 0.25s ease-out' : undefined,
              }}
            >
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </PostBox>
  );
};

export default Mod03_StudentWorkspace;