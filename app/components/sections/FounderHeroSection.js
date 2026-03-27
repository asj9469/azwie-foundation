import { sectionLabel } from './sectionClasses'

export default function FounderHeroSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-cream via-green-mist to-cream-dark py-32 px-12 max-md:px-6" id={section.section_id}>
      <div className="grid grid-cols-[240px_1fr] gap-12 max-w-[900px] items-center max-md:grid-cols-1 max-md:text-center">
        {content.image_url ? (
          <img src={content.image_url} alt={section.title || 'Dr. Jiyoung An'} className="w-full aspect-square bg-gradient-to-br from-green-pale to-cream-dark rounded-full flex items-center justify-center text-green-mid font-display text-[1.1rem] italic border-4 border-[rgba(74,124,46,0.15)] object-cover max-md:max-w-[180px] max-md:mx-auto" />
        ) : (
          <div className="w-full aspect-square bg-gradient-to-br from-green-pale to-cream-dark rounded-full flex items-center justify-center text-green-mid font-display text-[1.1rem] italic border-4 border-[rgba(74,124,46,0.15)] max-md:max-w-[180px] max-md:mx-auto">
            <span>Photo</span>
          </div>
        )}
        <div>
          <div className={`${sectionLabel} reveal`}>{section.label}</div>
          <h1 className="font-display text-[clamp(2.4rem,5vw,3.5rem)] font-medium text-green-deep leading-[1.1] mb-1">{section.title}</h1>
          <div className="text-text-secondary leading-[1.8] text-[1.05rem] [&_p]:mb-4" dangerouslySetInnerHTML={{ __html: content.intro || '' }} />
        </div>
      </div>
    </section>
  )
}
