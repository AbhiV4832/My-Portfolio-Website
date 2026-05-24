import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import RadialWheel from './components/RadialWheel';
import VideoGrid from './components/VideoGrid';
import Contact from './components/Contact';
import Footer from './components/Footer';
import STYLES from './data/styles';

/*
  ──────────────────────────────────────────────────────────────────
  PAGE ARCHITECTURE
  ──────────────────────────────────────────────────────────────────

  ┌─ HERO ZONE (height: 200vh) ───────────────────────────────────┐
  │  ┌─ STICKY HERO (position:sticky top:0, height:100vh) ──────┐ │
  │  │  [Navbar  — fixed, always on top]                        │ │
  │  │  [Micro header  — pill + H1, minimal vertical space]     │ │
  │  │  [GIANT WHEEL  — flex:1, fills remaining height]         │ │
  │  │  [STYLE BAR  — 4 buttons, pinned to hero bottom]         │ │
  │  └──────────────────────────────────────────────────────────┘ │
  │  (user scrolls through the 200vh zone — hero stays sticky)   │
  └───────────────────────────────────────────────────────────────┘

  ┌─ VIDEO ZONE (z-index:20, slides up OVER the hero) ────────────┐
  │  [Top gradient bleed — seamlessly continues background]       │
  │  [VIDEO GRID — centered, style-synced]                        │
  │  [Contact + Footer]                                           │
  └───────────────────────────────────────────────────────────────┘

  Scroll mechanics:
    - Hero opacity: 1 → 0 as scrollY goes 0 → window.innerHeight
    - Hero translateY: 0 → -60px (subtle upward drift)
    - Video section: slides in from below naturally (normal flow)
    - Top of video section has gradient overlay for seamless blend
  ──────────────────────────────────────────────────────────────── */

export default function App() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = STYLES.find(s => s.id === selectedId);

  return (
    <div style={{ background: '#0A0A0F', width: '100%', overflowX: 'hidden' }}>

      {/* ── Fixed ambient layers (always behind everything) ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {/* Reactive colour orb removed as requested */}
        {/* Grid */}
        <div
          style={{
            position:        'absolute',
            inset:           0,
            backgroundImage: `
              linear-gradient(rgba(139,215,210,0.022) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139,215,210,0.022) 1px, transparent 1px)
            `,
            backgroundSize:  '72px 72px',
            maskImage:       'radial-gradient(ellipse 70% 50% at 50% 0%, black 10%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 0%, black 10%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Page content ── */}
      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* FIXED navbar sits on top of everything */}
        <Navbar />

        {/* ══════════════════════════════════════════════════════
            HERO ZONE — flows naturally into the next section
        ══════════════════════════════════════════════════════ */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              minHeight:      '100vh',
              width:          '100%',
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              overflow:       'hidden',
            }}
          >
            {/* ── Micro header ── */}
            <div
              style={{
                display:       'flex',
                flexDirection: 'column',
                alignItems:    'center',
                textAlign:     'center',
                paddingTop:    'clamp(58px, 7.5vh, 76px)',
                paddingBottom: '6px',
                width:         '100%',
                flexShrink:    0,
              }}
            >
              <h1
                style={{
                  fontFamily:    "'Outfit', sans-serif",
                  fontSize:      'clamp(1.5rem, 2.5vw, 2.2rem)',
                  fontWeight:    800,
                  lineHeight:    1.05,
                  letterSpacing: '-0.02em',
                  margin:        0,
                  color:         '#EEEEF5'
                }}
              >
                Your Vision, <span style={{ color: selected?.color ?? '#8BD7D2', transition: 'color 0.8s ease' }}>My Craft</span>
              </h1>

            </div>

            {/* ── GIANT WHEEL — fills all remaining hero height ── */}
            <div
              style={{
                flex:           1,
                width:          '100%',
                display:        'flex',
                alignItems:     'flex-end',
                justifyContent: 'center',
                minHeight:      0,
                overflow:       'hidden',
              }}
            >
              <RadialWheel selectedId={selectedId} onSelect={setSelectedId} />
            </div>

            {/* ── STYLE BAR — pinned at hero bottom ── */}
            <StyleBar selectedId={selectedId} onSelect={setSelectedId} />

            {/* Bottom gradient bleed — smaller to not obscure videos */}
            <div
              style={{
                position:   'absolute',
                bottom:     '52px',  // sits just above the style bar
                left:       0,
                right:      0,
                height:     '30px',
                background: 'linear-gradient(to top, #0A0A0F 0%, transparent 100%)',
                pointerEvents: 'none',
                zIndex:     5,
              }}
            />
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            VIDEO ZONE — starts right after the hero zone.
            z-index:20 means it slides OVER the (sticky) hero
            as the user scrolls through, creating a seamless
            "one continuous page" effect.
        ══════════════════════════════════════════════════════ */}
        <div
          id="work"
          style={{
            position:   'relative',
            zIndex:     20,
            background: '#0A0A0F',
            width:      '100%',
          }}
        >
          {/* Top gradient bleed — minimal */}
          <div
            style={{
              position:   'absolute',
              top:        0,
              left:       0,
              right:      0,
              height:     '30px',
              background: 'linear-gradient(to bottom, #0A0A0F 0%, transparent 100%)',
              pointerEvents: 'none',
              zIndex:     1,
            }}
          />

          <VideoGrid selectedId={selectedId} onSelect={setSelectedId} />

          <Contact />
          <Footer />
        </div>

      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STYLE BAR — 4 synced buttons at the bottom of the hero
   Looks like a HUD panel anchored to the wheel's baseline
══════════════════════════════════════════════════════════════════ */
function StyleBar({ selectedId, onSelect }) {
  return (
    <div
      style={{
        width:           '100%',
        flexShrink:      0,
        height:          '52px',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        gap:             '8px',
        padding:         '0 20px',
        background:      'rgba(10,10,15,0.75)',
        backdropFilter:  'blur(20px)',
        borderTop:       '1px solid rgba(139,215,210,0.07)',
        zIndex:          10,
        position:        'relative',
      }}
    >
      {STYLES.map(style => {
        const active = style.id === selectedId;
        return (
          <button
            key={style.id}
            id={`stylebar-${style.id}`}
            onClick={() => onSelect(style.id)}
            style={{
              display:      'inline-flex',
              alignItems:   'center',
              gap:          '6px',
              padding:      '6px 18px',
              borderRadius: '8px',
              background:   active ? style.bgColor : 'transparent',
              border:       `1px solid ${active ? style.borderColor : 'rgba(255,255,255,0.06)'}`,
              color:        active ? style.color : '#3C3C54',
              fontFamily:   "'Space Grotesk', sans-serif",
              fontSize:     '0.75rem',
              fontWeight:   600,
              letterSpacing:'0.04em',
              cursor:       'pointer',
              transition:   'all 0.22s cubic-bezier(0.4,0,0.2,1)',
              boxShadow:    active ? `0 0 18px ${style.glowColor}` : 'none',
              outline:      'none',
              whiteSpace:   'nowrap',
            }}
            onMouseEnter={e => {
              if (!active) {
                e.currentTarget.style.color = style.color;
                e.currentTarget.style.borderColor = style.borderColor;
                e.currentTarget.style.background = `${style.bgColor}`;
              }
            }}
            onMouseLeave={e => {
              if (!active) {
                e.currentTarget.style.color = '#3C3C54';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '0.85em' }}>{style.icon}</span>
            {style.name}
          </button>
        );
      })}
    </div>
  );
}
