import { useState } from 'react';
import STYLES from '../data/styles';

/* ═══════════════════════════════════════════════════════════════════
   RadialWheel  v6  — Slightly smaller, thinner border, bg glow
   ───────────────────────────────────────────────────────────────────
    SVG geometry:
      W = 1000  H = 480
      CX = 500, CY = 480   (centre at SVG bottom edge)
      OUTER_R = 460         top of arch at y = 480-460 = 20
      INNER_R = 360         ring thickness = 100;

   Coordinate system (polarToCartesian):
     0° = top | 90° = right | 180° = bottom | 270° = left

   Upper semi-circle:  START=270° → END=450° (through 0°/top)
     4 × 45° segments
═══════════════════════════════════════════════════════════════════ */

// ── Geometry ─────────────────────────────────────────────────────

function ptc(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx, cy, outerR, innerR, startDeg, endDeg) {
  const os = ptc(cx, cy, outerR, endDeg);
  const oe = ptc(cx, cy, outerR, startDeg);
  const is = ptc(cx, cy, innerR, endDeg);
  const ie = ptc(cx, cy, innerR, startDeg);
  const lg = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${os.x} ${os.y} A ${outerR} ${outerR} 0 ${lg} 0 ${oe.x} ${oe.y}
          L ${ie.x} ${ie.y} A ${innerR} ${innerR} 0 ${lg} 1 ${is.x} ${is.y} Z`;
}

function openArc(cx, cy, r, startDeg, endDeg) {
  const p1 = ptc(cx, cy, r, startDeg);
  const p2 = ptc(cx, cy, r, endDeg);
  const lg = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${lg} 1 ${p2.x} ${p2.y}`;
}

// ── Constants ─────────────────────────────────────────────────────

const W = 1000;
const H = 480;
const CX = W / 2;
const CY = H;

const OUTER_R = 460;
const INNER_R = 360;
const TEXT_R = Math.round((OUTER_R + INNER_R) / 2) + 5; // 425

const START = 270;
const GAP = 2.5;

const SEGS = STYLES.map((style, i) => {
  const sweep = 180 / STYLES.length;
  const start = START + i * sweep + GAP / 2;
  const end = START + (i + 1) * sweep - GAP / 2;
  return { style, start, end, midDeg: (start + end) / 2 };
});

// ── Component ─────────────────────────────────────────────────────

export default function RadialWheel({ selectedId, onSelect }) {
  const [hovId, setHovId] = useState(null);
  const selected = STYLES.find(s => s.id === selectedId);

  const dl = ptc(CX, CY, INNER_R, 270);
  const dr = ptc(CX, CY, INNER_R, 450);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        margin: '0 auto',
        aspectRatio: `${W} / ${H}`,
        overflow: 'visible',
        userSelect: 'none',
        flexShrink: 0,
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax meet"
        style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}
        aria-label="Style selection wheel"
        role="radiogroup"
      >
        <defs>
          {STYLES.map(s => (
            <radialGradient key={s.id} id={`rg-${s.id}`} cx="50%" cy="100%" r="65%">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.75" />
              <stop offset="45%" stopColor={s.color} stopOpacity="0.25" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0.05" />
            </radialGradient>
          ))}

          <radialGradient id="dome-bg" cx="50%" cy="75%" r="85%">
            <stop offset="0%" stopColor="#161622" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0A0A0F" stopOpacity="1.00" />
          </radialGradient>

          {/* Big backdrop glow gradient centered at the wheel's core (bottom center) */}
          <radialGradient id="bg-glow" cx="50%" cy="100%" r="90%">
            <stop offset="0%" stopColor={selected?.color ?? '#8BD7D2'} stopOpacity="0.3" />
            <stop offset="70%" stopColor={selected?.color ?? '#8BD7D2'} stopOpacity="0.05" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="28" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {SEGS.map(({ style, start, end }) => (
            <path
              key={`tpd-${style.id}`}
              id={`arc-tp-${style.id}`}
              d={openArc(CX, CY, TEXT_R, start, end)}
              fill="none"
              stroke="none"
            />
          ))}
        </defs>

        {/* 0 ── New Backdrop glow behind the wheel */}
        <circle
          cx={CX} cy={CY} r={OUTER_R + 350}
          fill="url(#bg-glow)"
          style={{ pointerEvents: 'none', transition: 'fill 0.8s ease' }}
        />

        {/* 1 ── Ghost ring background */}
        <path
          d={arcPath(CX, CY, OUTER_R + 10, INNER_R - 10, 270, 450)}
          fill="rgba(139,215,210,0.015)"
          stroke="rgba(139,215,210,0.05)"
          strokeWidth="1"
          style={{ pointerEvents: 'none' }}
        />

        {/* 2 ── Inner dome fill */}
        <path
          d={`M ${dl.x} ${dl.y} A ${INNER_R} ${INNER_R} 0 0 1 ${dr.x} ${dr.y}
              L ${CX + INNER_R + 1} ${CY + 1} L ${CX - INNER_R - 1} ${CY + 1} Z`}
          fill="url(#dome-bg)"
          style={{ pointerEvents: 'none' }}
        />

        {/* 3 ── Guide arcs */}
        <path
          d={`M ${ptc(CX, CY, OUTER_R, 270).x} ${ptc(CX, CY, OUTER_R, 270).y}
              A ${OUTER_R} ${OUTER_R} 0 0 1
              ${ptc(CX, CY, OUTER_R, 450).x} ${ptc(CX, CY, OUTER_R, 450).y}`}
          fill="none" stroke="rgba(139,215,210,0.15)" strokeWidth="0.75"
          style={{ pointerEvents: 'none' }}
        />
        <path
          d={`M ${dl.x} ${dl.y} A ${INNER_R} ${INNER_R} 0 0 1 ${dr.x} ${dr.y}`}
          fill="none" stroke="rgba(139,215,210,0.25)" strokeWidth="1"
          style={{ pointerEvents: 'none' }}
        />

        {/* 4+5+6 ── Segments */}
        {SEGS.map(({ style, start, end }) => {
          const isSel = style.id === selectedId;
          const isHov = style.id === hovId;
          const active = isSel || isHov;

          return (
            <g key={style.id}>
              {/* Main fill */}
              <path
                d={arcPath(CX, CY, OUTER_R, INNER_R, start, end)}
                fill={active ? `url(#rg-${style.id})` : 'rgba(20,20,30,0.7)'}
                stroke={isSel ? style.color : isHov ? `${style.color}90` : 'rgba(139,215,210,0.1)'}
                strokeWidth={isSel ? 1.2 : 0.5}
                style={{ cursor: 'pointer', transition: 'all 0.3s ease', outline: 'none' }}
                onClick={() => onSelect(style.id)}
                onMouseEnter={() => setHovId(style.id)}
                onMouseLeave={() => setHovId(null)}
                onFocus={() => setHovId(style.id)}
                onBlur={() => setHovId(null)}
                role="radio"
                aria-checked={isSel}
                aria-label={`${style.name} — ${style.label}`}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onSelect(style.id)}
              />

              {/* Divider spokes */}
              {[start, end].map((angle, ti) => {
                const p1 = ptc(CX, CY, OUTER_R, angle);
                const p2 = ptc(CX, CY, INNER_R, angle);
                return (
                  <line key={ti}
                    x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                    stroke={active ? `${style.color}60` : 'rgba(139,215,210,0.12)'}
                    strokeWidth={0.5}
                    opacity={active ? 0.5 : 0.3}
                    style={{ pointerEvents: 'none' }}
                  />
                );
              })}
            </g>
          );
        })}

        {/* 7 ── textPath labels */}
        {SEGS.map(({ style, start, end }) => {
          const isSel = style.id === selectedId;
          const isHov = style.id === hovId;
          const active = isSel || isHov;

          return (
            <g
              key={`lbl-${style.id}`}
              onClick={() => onSelect(style.id)}
              onMouseEnter={() => setHovId(style.id)}
              onMouseLeave={() => setHovId(null)}
              style={{ cursor: 'pointer' }}
            >
              <text
                fontSize={isSel ? 15 : 13}
                fontWeight={isSel ? '700' : '500'}
                fontFamily="'Space Grotesk', sans-serif"
                fill={active ? style.color : '#656585'}
                style={{ transition: 'fill 0.25s ease', pointerEvents: 'none' }}
              >
                <textPath
                  href={`#arc-tp-${style.id}`}
                  startOffset="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {style.label}
                </textPath>
              </text>
            </g>
          );
        })}

        {/* ── Baseline ── */}
        <line
          x1={CX - OUTER_R - 20} y1={CY}
          x2={CX + OUTER_R + 20} y2={CY}
          stroke="rgba(139,215,210,0.15)"
          strokeWidth="1"
          style={{ pointerEvents: 'none' }}
        />

        {/* ── Tick marks ── */}
        {Array.from({ length: 13 }, (_, i) => {
          const x = CX - OUTER_R + (i * OUTER_R * 2) / 12;
          const h = i === 6 ? 18 : i % 3 === 0 ? 10 : 5;
          return (
            <line key={i}
              x1={x} y1={CY - h} x2={x} y2={CY}
              stroke="rgba(139,215,210,0.2)"
              strokeWidth="0.8"
              opacity={i === 6 ? 1 : 0.5}
              style={{ pointerEvents: 'none' }}
            />
          );
        })}

        {/* ── Centre baseline label ── */}
        <text
          x={CX} y={CY - 8}
          textAnchor="middle"
          fontSize="6.5"
          fill="rgba(139,215,210,0.3)"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          letterSpacing="0.28em"
          style={{ pointerEvents: 'none' }}
        >
          SELECT STYLE
        </text>

      </svg>

      {/* ════════════ HTML DOME PANEL ════════════ */}
      <DomePanel selected={selected} />
    </div>
  );
}

function DomePanel({ selected }) {
  if (!selected) return null;

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 10,
        left: '50%',
        transform: 'translateX(-50%)',
        top: '29%', // Adjusted for thinner border (dome is larger)
        bottom: '2%',
        width: 'clamp(280px, 70%, 720px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        padding: '18px 24px',
        pointerEvents: 'none',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      {/* Icon */}
      <div style={{ fontSize: '3.4rem', filter: `drop-shadow(0 0 14px ${selected.color}90)`, lineHeight: 1 }}>
        {selected.icon}
      </div>

      {/* Name + subtitle */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
            fontWeight: 700,
            color: selected.color,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            filter: `drop-shadow(0 0 10px ${selected.color}50)`,
          }}
        >
          {selected.label}
        </span>
        <span
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)',
            fontWeight: 300,
            color: 'rgba(180,180,215,0.6)',
          }}
        >
          {selected.subtitle}
        </span>
      </div>

      {/* Divider */}
      <div style={{
        width: '55%',
        height: '1px',
        background: `linear-gradient(90deg, transparent, ${selected.color}55, transparent)`,
      }} />

      {/* Info rows */}
      <div style={{ width: '100%', maxWidth: '380px', display: 'flex', flexDirection: 'column', gap: '11px' }}>
        <Row label="Price" value={selected.priceRange} color={selected.color} />
        <Row label="Turnaround" value={selected.turnaround} color={selected.color} />
        <Row label="Software" value={selected.software.slice(0, 2).join(' · ')} color={selected.color} />
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(0.85rem, 1.2vw, 1.05rem)',
          fontWeight: 300,
          color: 'rgba(150,150,185,0.6)',
          textAlign: 'center',
          lineHeight: 1.65,
          maxWidth: '80%',
        }}
      >
        {selected.description}
      </p>
    </div>
  );
}

function Row({ label, value, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
      <span style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 'clamp(0.75rem, 1vw, 0.9rem)',
        fontWeight: 600,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: `${color}80`,
        flexShrink: 0,
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: 'clamp(0.95rem, 1.3vw, 1.15rem)',
        fontWeight: 500,
        color: '#E8E8F5',
        textAlign: 'right',
      }}>
        {value}
      </span>
    </div>
  );
}
