/* ──────────────────────────────────────────────
   Footer
   ────────────────────────────────────────────── */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full py-8 px-6"
      style={{ borderTop: '1px solid rgba(139,215,210,0.08)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #8BD7D2, #6bc4bf)', color: '#0A0A0F' }}
          >
            A
          </div>
          <span style={{ color: '#55556A', fontSize: '0.8rem', fontFamily: "'Outfit', sans-serif" }}>
            Abhi<span style={{ color: '#8BD7D2' }}>.</span> — Video Editor
          </span>
        </div>

        {/* Copyright */}
        <p
          style={{
            color: '#3A3A50',
            fontSize: '0.75rem',
            fontFamily: "'Space Grotesk', sans-serif",
            textAlign: 'center',
          }}
        >
          © {year} Abhi. All rights reserved. Crafted with precision & passion.
        </p>

        {/* Accent dot */}
        <div
          className="w-2 h-2 rounded-full hidden md:block"
          style={{ background: '#8BD7D2', boxShadow: '0 0 8px rgba(139,215,210,0.5)' }}
        />
      </div>
    </footer>
  );
}
