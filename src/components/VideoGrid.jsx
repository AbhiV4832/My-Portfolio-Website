import { useState, useEffect, useRef } from 'react';
import STYLES from '../data/styles';

/* ──────────────────────────────────────────────────────────────
   VideoGrid — fully centered, style-synced YouTube embed grid
   Uses inline styles throughout to guarantee centering.
   ────────────────────────────────────────────────────────────── */

export default function VideoGrid({ selectedId, onSelect }) {
  const [animKey, setAnimKey] = useState(0);
  const [visible, setVisible] = useState(false);
  const prevId  = useRef(selectedId);
  const ref     = useRef(null);

  // Re-animate grid on style change
  useEffect(() => {
    if (prevId.current !== selectedId) {
      setAnimKey(k => k + 1);
      prevId.current = selectedId;
    }
  }, [selectedId]);

  // Fade in on first scroll into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const style = STYLES.find(s => s.id === selectedId);
  if (!style) return null;

  return (
    <div
      ref={ref}
      style={{
        width:      '100%',
        paddingTop: '24px', // Tightened to keep videos right below style bar
        // Entrance animation
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(36px)',
        transition: 'opacity 0.75s cubic-bezier(0.4,0,0.2,1), transform 0.75s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* ── Video grid ── */}
      <div
        key={`grid-${selectedId}-${animKey}`}
        style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap:                 '20px',
          width:               '100%',
          maxWidth:            '1280px',
          margin:              '0 auto',
          padding:             '0 24px',
          animation:           'gridSwap 0.4s cubic-bezier(0.4,0,0.2,1) both',
        }}
      >
        {style.videos.map((videoId, index) => (
          <VideoCard
            key={`${selectedId}-${videoId}-${index}`}
            videoId={videoId}
            index={index}
            style={style}
          />
        ))}
      </div>

      {/* ── Software tags ── */}
      <div
        style={{
          display:        'flex',
          flexWrap:       'wrap',
          justifyContent: 'center',
          alignItems:     'center',
          gap:            '10px',
          marginTop:      '48px',
          marginBottom:   '80px',
          padding:        '0 24px',
        }}
      >
        <span
          style={{
            color:         '#3E3E58',
            fontSize:      '0.65rem',
            fontFamily:    "'Space Grotesk', sans-serif",
            fontWeight:    600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          Tools Used:
        </span>
        {style.software.map(sw => (
          <span
            key={sw}
            style={{
              background:    'rgba(139,215,210,0.06)',
              border:        '1px solid rgba(139,215,210,0.16)',
              color:         style.color,
              borderRadius:  '99px',
              padding:       '4px 12px',
              fontSize:      '0.7rem',
              fontWeight:    500,
              fontFamily:    "'Space Grotesk', sans-serif",
              letterSpacing: '0.06em',
            }}
          >
            {sw}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Individual video card ── */
function VideoCard({ videoId, index, style }) {
  const [loaded,  setLoaded]  = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        background:    'var(--bg-card, #111118)',
        border:        `1px solid ${hovered ? style.borderColor : 'rgba(139,215,210,0.07)'}`,
        borderRadius:  '12px',
        overflow:      'hidden',
        transition:    'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform:     hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow:     hovered
          ? `0 14px 44px ${style.glowColor.replace('0.4', '0.18')}, 0 4px 20px rgba(0,0,0,0.5)`
          : '0 4px 20px rgba(0,0,0,0.4)',
        animationDelay: `${index * 55}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Loading skeleton */}
      <div style={{ position: 'relative' }}>
        {!loaded && (
          <div
            style={{
              position:     'absolute',
              inset:        0,
              display:      'flex',
              alignItems:   'center',
              justifyContent:'center',
              background:   'linear-gradient(135deg, #111118, #16161F)',
              aspectRatio:  '16/9',
              zIndex:       1,
            }}
          >
            <div
              style={{
                width:       '36px',
                height:      '36px',
                borderRadius:'50%',
                border:      `2px solid ${style.color}30`,
                borderTopColor: style.color,
                animation:   'spin 0.9s linear infinite',
              }}
            />
          </div>
        )}

        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&color=white&autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0`}
          title={`${style.name} — ${style.label} #${index + 1}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ width: '100%', aspectRatio: '16/9', border: 'none', display: 'block' }}
        />
      </div>
    </div>
  );
}
