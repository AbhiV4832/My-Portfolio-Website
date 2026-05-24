import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-glass py-3' : 'py-5'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          id="nav-logo"
          className="flex items-center gap-2 group"
          aria-label="Abhi Portfolio Home"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 group-hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #8BD7D2, #6bc4bf)',
              boxShadow: '0 0 16px rgba(139, 215, 210, 0.4)',
              color: '#0A0A0F',
            }}
          >
            A
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ fontFamily: "'Outfit', sans-serif", color: '#F0F0F5' }}
          >
            Abhi<span style={{ color: '#8BD7D2' }}>.</span>
          </span>
        </a>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {['Work', 'Styles', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                id={`nav-${item.toLowerCase()}`}
                className="text-sm font-medium transition-all duration-200"
                style={{ color: '#9090A8', fontFamily: "'Space Grotesk', sans-serif" }}
                onMouseEnter={(e) => (e.target.style.color = '#8BD7D2')}
                onMouseLeave={(e) => (e.target.style.color = '#9090A8')}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          id="nav-cta"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105"
          style={{
            background: 'rgba(139, 215, 210, 0.1)',
            border: '1px solid rgba(139, 215, 210, 0.3)',
            color: '#8BD7D2',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(139, 215, 210, 0.2)';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(139, 215, 210, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(139, 215, 210, 0.1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Hire Me
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
