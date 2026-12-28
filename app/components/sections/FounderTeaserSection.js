import Link from 'next/link'
import ResearchProfileLinks from '../ResearchProfileLinks'
import { sectionBase, sectionBgWhite, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

export default function FounderTeaserSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className={`${sectionBgWhite} ${sectionBase}`} id={section.section_id}>
      <div className={sectionContainer}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={`${sectionTitle} reveal`}>{section.title || content.name || 'Dr. Jiyoung An'}</div>
      </div>
      <div className="grid grid-cols-[280px_1fr] gap-12 max-w-[1100px] mx-auto items-center max-md:grid-cols-1 reveal">
        {content.image_url ? (
          <img src={content.image_url} alt={content.name || 'Founder'} className="w-full aspect-[3/4] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic object-cover max-md:max-w-[220px] max-md:mx-auto" />
        ) : (
          <div className="w-full aspect-[3/4] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic max-md:max-w-[220px] max-md:mx-auto">
            <span>Photo</span>
          </div>
        )}
        <div className="[&_p]:text-text-secondary [&_p]:mb-5 [&_p]:leading-[1.85]">
          <div dangerouslySetInnerHTML={{ __html: content.bio || '' }} />
          <div className="flex items-center flex-wrap gap-3 mt-2">
            <Link href={content.link_href || '/founder'} className="inline-flex items-center gap-2 py-3.5 px-8 bg-green-deep text-white font-body text-[0.9rem] font-semibold tracking-[0.06em] uppercase no-underline rounded-xl transition-all duration-smooth ease-smooth hover:bg-green-mid hover:-translate-y-0.5 hover:shadow-medium">
              {content.link_text || 'View Full Profile →'}
            </Link>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/jiyoung-ellie-an/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center w-[48px] h-[48px] rounded-full border-2 border-[#0077B5] text-[#0077B5] transition-all duration-smooth ease-smooth hover:bg-[#0077B5] hover:text-white hover:-translate-y-0.5 hover:shadow-medium"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <ResearchProfileLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
