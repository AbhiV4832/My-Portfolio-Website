import { useState } from 'react';

/* ──────────────────────────────────────────────
   Contact Section
   ────────────────────────────────────────────── */

const CONTACT_LINKS = [
  {
    id: 'contact-instagram',
    label: 'Instagram',
    handle: '@abhiii.editsss',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
    color: '#E1306C',
    href: 'https://www.instagram.com/abhiii.editsss',
  },
  {
    id: 'contact-email',
    label: 'Email',
    handle: 'abhiverma4832@gmail.com',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-10 7L2 7"/>
      </svg>
    ),
    color: '#8BD7D2',
    href: 'mailto:abhiverma4832@gmail.com',
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('abhiverma4832@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(139,215,210,0.03) 50%, transparent)' }}
    >
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px', width: '100%' }}>
        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-16">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#8BD7D2', fontFamily: "'Space Grotesk', sans-serif", opacity: 0.7 }}
          >
            ✦ Let's Create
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
            Ready to Elevate<br />Your Content?
          </h2>
          <p style={{ color: '#9090A8', fontFamily: "'Outfit', sans-serif", maxWidth: '480px', lineHeight: 1.7 }}>
            Whether you have a project in mind or just want to explore what's possible —
            drop me a message and let's make something exceptional.
          </p>
        </div>

        {/* ── Contact Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.id}
              id={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card flex items-center gap-4 p-5"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${link.color}15`,
                  border: `1px solid ${link.color}30`,
                  color: link.color,
                }}
              >
                {link.icon}
              </div>
              <div className="flex flex-col">
                <span
                  style={{
                    color: '#F0F0F5',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.95rem',
                  }}
                >
                  {link.label}
                </span>
                <span
                  style={{
                    color: link.color,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '0.8rem',
                    opacity: 0.8,
                  }}
                >
                  {link.handle}
                </span>
              </div>
              <div className="ml-auto">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#55556A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* ── Copy Email CTA ── */}
        <div className="flex justify-center">
          <button
            id="copy-email-btn"
            onClick={copyEmail}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{
              background: copied
                ? 'linear-gradient(135deg, rgba(139,215,210,0.25), rgba(139,215,210,0.1))'
                : 'linear-gradient(135deg, rgba(139,215,210,0.15), rgba(139,215,210,0.05))',
              border: `1px solid ${copied ? 'rgba(139,215,210,0.6)' : 'rgba(139,215,210,0.25)'}`,
              color: '#8BD7D2',
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: copied ? '0 0 30px rgba(139,215,210,0.2)' : 'none',
              cursor: 'pointer',
            }}
          >
            {copied ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied to Clipboard!
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy Email Address
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
