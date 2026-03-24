import ScrollLink from '../ScrollLink'

export default function HeroSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-tree">
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="28" r="22" fill="#C5D9A4" opacity="0.5" />
            <circle cx="30" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
            <circle cx="50" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
            <circle cx="40" cy="18" r="12" fill="#4A7C2E" opacity="0.5" />
            <rect x="38" y="38" width="4" height="22" rx="2" fill="#6B5B4A" />
            <ellipse cx="40" cy="62" rx="10" ry="3" fill="#C5D9A4" opacity="0.3" />
          </svg>
        </div>
        <h1><strong>Azwie</strong> Foundation</h1>
        <p className="hero-tagline">{content.tagline || 'Bridging Health, Culture, and Community'}</p>
        <div className="hero-scroll-hint">
          <ScrollLink href={content.cta_href || '#about'}>
            {content.cta_text || 'Explore Our Work'} <span className="scroll-arrow">&darr;</span>
          </ScrollLink>
        </div>
      </div>
    </section>
  )
}
