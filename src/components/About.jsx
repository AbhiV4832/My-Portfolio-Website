/* ──────────────────────────────────────────────
   About Section
   ────────────────────────────────────────────── */

const STATS = [
  { number: '5+', label: 'Years Experience' },
  { number: '200+', label: 'Projects Delivered' },
  { number: '50+', label: 'Happy Clients' },
  { number: '1M+', label: 'Views Generated' },
];

const SKILLS = [
  'Premiere Pro', 'After Effects', 'DaVinci Resolve',
  'Cinema 4D', 'Mocha Pro', 'Nuke',
  'Motion Graphics', 'Color Grading', 'Sound Design',
  'VFX Compositing', 'Thumbnail Design', 'Short-form Content',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full max-w-7xl mx-auto px-6 py-24"
    >
      {/* ── Section Title ── */}
      <div className="flex flex-col items-start mb-16">
        <span
          className="text-xs font-semibold tracking-widest uppercase mb-3"
          style={{ color: '#8BD7D2', fontFamily: "'Space Grotesk', sans-serif", opacity: 0.7 }}
        >
          ✦ About Me
        </span>
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{
            fontFamily: "'Outfit', sans-serif",
            background: 'linear-gradient(135deg, #F0F0F5 30%, #8BD7D2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          The Craftsman Behind<br />the Frame
        </h2>
        <div className="section-divider" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left — Bio */}
        <div className="flex flex-col gap-6">
          <p
            className="text-lg leading-relaxed"
            style={{ color: '#C8C8D8', fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}
          >
            I'm <span style={{ color: '#8BD7D2', fontWeight: 600 }}>Abhi</span>, a video editor
            with a passion for turning raw footage into cinematic experiences. From high-energy
            reels to atmospheric documentaries — I bring storytelling to life through every cut.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: '#9090A8', fontFamily: "'Outfit', sans-serif" }}
          >
            With over 5 years of professional editing experience across YouTube, social media,
            and commercial content, I specialise in creating videos that don't just look
            good — they perform. Every project is crafted with intention, precision, and
            an obsessive attention to detail.
          </p>

          {/* CTA */}
          <a
            href="#contact"
            id="about-cta"
            className="inline-flex items-center gap-3 self-start px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 mt-2"
            style={{
              background: 'linear-gradient(135deg, rgba(139,215,210,0.15), rgba(139,215,210,0.05))',
              border: '1px solid rgba(139,215,210,0.3)',
              color: '#8BD7D2',
              fontFamily: "'Space Grotesk', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(139,215,210,0.2)';
              e.currentTarget.style.borderColor = 'rgba(139,215,210,0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'rgba(139,215,210,0.3)';
            }}
          >
            Work With Me
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Right — Stats */}
        <div className="flex flex-col gap-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center py-6 px-4 rounded-xl"
                style={{
                  background: 'linear-gradient(145deg, rgba(30,30,42,0.8), rgba(22,22,31,0.8))',
                  border: '1px solid rgba(139,215,210,0.1)',
                }}
              >
                <span className="stat-number text-3xl font-extrabold">{stat.number}</span>
                <span
                  className="text-xs mt-1 text-center"
                  style={{ color: '#55556A', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, letterSpacing: '0.05em' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <span
              className="text-xs uppercase tracking-widest mb-3 block"
              style={{ color: '#8BD7D2', fontFamily: "'Space Grotesk', sans-serif", opacity: 0.6 }}
            >
              Core Skills
            </span>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span key={skill} className="tag-pill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
