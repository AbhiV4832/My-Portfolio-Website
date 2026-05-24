/* ──────────────────────────────────────────────
   Ticker — scrolling marquee band
   ────────────────────────────────────────────── */

const TICKER_ITEMS = [
  '🎬 Cinematic Editing',
  '✦',
  '⚡ Dynamic Reels',
  '✦',
  '🎨 Color Grading',
  '✦',
  '🎵 Sound Design',
  '✦',
  '✨ Motion Graphics',
  '✦',
  '🌀 VFX Compositing',
  '✦',
  '📱 Short-form Content',
  '✦',
  '🏆 Premium Quality',
  '✦',
];

export default function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="w-full overflow-hidden py-4 my-8"
      style={{
        borderTop: '1px solid rgba(139,215,210,0.08)',
        borderBottom: '1px solid rgba(139,215,210,0.08)',
        background: 'rgba(139,215,210,0.02)',
      }}
      aria-hidden="true"
    >
      <div className="ticker-inner">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="mx-6 text-xs font-semibold uppercase tracking-widest whitespace-nowrap"
            style={{
              color: item === '✦' ? '#8BD7D2' : '#55556A',
              fontFamily: "'Space Grotesk', sans-serif",
              opacity: item === '✦' ? 0.6 : 0.5,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
