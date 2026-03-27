import Link from 'next/link'
import { sectionBase, sectionBgWhite, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

export default function FounderTeaserSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className={`${sectionBgWhite} ${sectionBase}`} id={section.section_id}>
      <div className={sectionContainer}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={`${sectionTitle} reveal`}>{section.title || content.name || 'Dr. Jiyoung An'}</div>
      </div>
      <div className="grid grid-cols-[280px_1fr] gap-12 max-w-[1100px] mx-auto items-center max-md:grid-cols-1 max-md:text-center reveal">
        {content.image_url ? (
          <img src={content.image_url} alt={content.name || 'Founder'} className="w-full aspect-[3/4] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic object-cover max-md:max-w-[220px] max-md:mx-auto" />
        ) : (
          <div className="w-full aspect-[3/4] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic max-md:max-w-[220px] max-md:mx-auto">
            <span>Photo</span>
          </div>
        )}
        <div className="[&_p]:text-text-secondary [&_p]:mb-5 [&_p]:leading-[1.85]">
          <div dangerouslySetInnerHTML={{ __html: content.bio || '' }} />
          <Link href={content.link_href || '/founder'} className="inline-flex items-center gap-2 py-3.5 px-8 bg-green-deep text-white font-body text-[0.9rem] font-semibold tracking-[0.06em] uppercase no-underline rounded-xl transition-all duration-smooth ease-smooth mt-2 hover:bg-green-mid hover:-translate-y-0.5 hover:shadow-medium">
            {content.link_text || 'View Full Profile →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
