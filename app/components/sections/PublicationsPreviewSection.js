import Link from 'next/link'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, academicContent, subsectionTitle } from './sectionClasses'

export default function PublicationsPreviewSection({ section, publications }) {
  const featured = (publications || []).filter((p) => p.is_featured)

  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id="research">
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={sectionTitle}>{section.title || 'Research & Publications'}</div>
      </div>
      <div className={academicContent}>
        <h3 className={`${subsectionTitle} reveal`}>{section.static_content?.affiliated_heading || 'Azwie Foundation Affiliated Publications'}</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6 mb-12">
          {featured.map((pub, i) => (
            <div key={pub.id || i} className="card-left-accent-green bg-white rounded-md p-7 shadow-card transition-all duration-smooth ease-smooth border border-[rgba(45,90,61,0.06)] flex flex-col hover:-translate-y-1 hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-[0.78rem] font-semibold text-gold tracking-[0.1em] uppercase mb-2">{pub.year}</div>
              <div className="font-display text-[1.15rem] font-semibold text-green-deep mb-2.5 leading-snug">{pub.title}</div>
              <div className="text-[0.88rem] text-text-muted italic">{pub.journal}</div>
              {pub.is_azwie && (
                <span className="inline-flex self-start items-center gap-1 bg-gold-pale text-brown px-3 py-1 rounded-xl text-[0.75rem] font-semibold mt-auto tracking-[0.04em]">Azwie Foundation</span>
              )}
            </div>
          ))}
          <Link href="/founder#publications" className="rounded-md p-7 flex items-center justify-center no-underline text-green-deep font-body font-semibold text-[0.95rem] tracking-[0.03em] border-2 border-dashed border-[rgba(45,90,61,0.2)] bg-transparent hover:bg-[rgba(45,90,61,0.12)] hover:border-solid reveal">
            <span>View all publications &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
