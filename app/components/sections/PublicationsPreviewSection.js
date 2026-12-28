import ResearchProfileLinks from '../ResearchProfileLinks'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, academicContent, subsectionTitle } from './sectionClasses'

export default function PublicationsPreviewSection({ section, publications }) {
  const featured = (publications || []).filter((p) => p.is_featured)

  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className="flex items-center flex-wrap gap-x-6 gap-y-3 mb-4">
          <div className={`${sectionTitle} !mb-0`}>{section.title}</div>
          <ResearchProfileLinks />
        </div>
      </div>
      <div className={academicContent}>
        <h3 className={`${subsectionTitle} reveal`}>{section.static_content?.affiliated_heading}</h3>
        <div className="flex flex-col gap-4 mb-12">
          {featured.map((pub, i) => (
            <div key={pub.id || i} className="card-left-accent-green bg-white rounded-md py-6 px-7 shadow-card transition-all duration-smooth ease-smooth border border-[rgba(45,90,61,0.06)] flex items-center justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3 hover:-translate-y-1 hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="min-w-0">
                <div className="text-[0.78rem] font-semibold text-gold tracking-[0.1em] uppercase mb-2">{pub.year}</div>
                <div className="font-display text-[1.15rem] font-semibold text-green-deep mb-1.5 leading-snug">{pub.title}</div>
                <div className="text-[0.88rem] text-text-muted italic">{pub.journal}</div>
              </div>
              {pub.is_azwie && (
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap bg-gold-pale text-brown px-3 py-1 rounded-xl text-[0.75rem] font-semibold tracking-[0.04em]">Azwie Foundation</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
