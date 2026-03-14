'use client';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Academic', href: '#academic' },
  { label: 'Community', href: '#community' },
  { label: 'Media', href: '#media' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-cream-50/95 backdrop-blur-md shadow-sm border-b border-sage-200/50'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-forest-600 flex items-center justify-center transition-transform group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-cream-100" fill="currentColor">
                <path d="M12 2C8 2 6 6 6 10c0 2 .5 3.5 1.5 5C9 17 12 22 12 22s3-5 4.5-7c1-1.5 1.5-3 1.5-5 0-4-2-8-6-8zm0 3c.5 0 1 .2 1.4.6.8.8 1.1 2 .6 3.4-.3.8-.8 1.5-1.4 2.2l-.6.7-.6-.7c-.6-.7-1.1-1.4-1.4-2.2-.5-1.4-.2-2.6.6-3.4.4-.4.9-.6 1.4-.6z"/>
              </svg>
            </div>
            <div>
              <span className={`font-display text-lg font-semibold tracking-wide transition-colors ${
                scrolled ? 'text-forest-800' : 'text-white'
              }`}>
                Azwie Foundation
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-medium tracking-wide uppercase transition-colors ${
                  scrolled ? 'text-forest-800 hover:text-forest-600' : 'text-white/90 hover:text-white'
                } ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-forest-800' : 'text-white'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-cream-50/95 backdrop-blur-md border-t border-sage-200/50 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-forest-800 hover:text-forest-600 font-medium text-sm uppercase tracking-wide py-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
