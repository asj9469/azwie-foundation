import ScrollLink from '../ScrollLink'

export default function HeroSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-cream via-green-mist to-cream-dark hero-orb-top hero-orb-bottom" id={section.section_id}>
      <div className="text-center z-[2] p-8 max-w-[800px] relative">
        <div className="w-44 h-44 mx-auto mb-8 opacity-0 animate-fadeDown [animation-delay:0.3s] max-xs:w-32 max-xs:h-32">
          <img src="/azwie_logo_brighter.png" alt="Azwie Foundation logo" width="512" height="512" className="w-full h-full object-contain" />
        </div>
        <h1 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-light text-green-deep tracking-tight leading-[1.1] mb-[0.3em] opacity-0 animate-fadeUp [animation-delay:0.5s] max-xs:text-[2.4rem]">
          <strong className="font-semibold">Azwie</strong> Foundation
        </h1>
        <p className="font-display text-[clamp(1.1rem,2.5vw,1.5rem)] text-text-secondary font-normal italic mb-4 opacity-0 animate-fadeUp [animation-delay:0.7s] max-xs:text-[1.1rem]">
          {content.tagline || 'Bridging Health, Culture, and Community'}
        </p>
        <div className="opacity-0 animate-fadeUp [animation-delay:1.1s]">
          <ScrollLink href={content.cta_href || '#about'}>
            <span className="inline-flex items-center gap-2 text-[0.8rem] font-medium tracking-[0.1em] uppercase text-green-mid no-underline transition-colors duration-smooth ease-smooth hover:text-green-deep">
              {content.cta_text || 'Explore Our Work'} <span className="inline-block animate-bounce">&darr;</span>
            </span>
          </ScrollLink>
        </div>
      </div>
    </section>
  )
}
