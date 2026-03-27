import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, academicContent, serviceSubtitle } from './sectionClasses'

export default function ProfessionalServiceSection({ section, editorialBoards, reviewerJournals, committees }) {
  return (
    <section className={`${section.background === 'white' ? 'bg-white' : sectionBgCream} ${sectionBase}`} id="service">
      <div className={`${sectionContainer} reveal`}>
        <div className={sectionLabel}>{section.label || 'Service'}</div>
        <div className={sectionTitle}>{section.title || 'Professional Service'}</div>
      </div>
      <div className={academicContent}>
        <h4 className={`${serviceSubtitle} reveal`}>{section.static_content?.editorial_heading || 'Editorial Boards'}</h4>
        <div className="grid grid-cols-3 gap-5 mb-6 max-md:grid-cols-1">
          {(editorialBoards || []).map((eb, i) => (
            <div key={eb.id || i} className="card-left-accent-gold flex flex-col justify-between bg-white rounded-md p-6 shadow-card border border-[rgba(45,90,61,0.06)] transition-all duration-smooth ease-smooth hover:-translate-y-[3px] hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal">
              <span className="font-display text-[1.1rem] font-semibold text-green-deep leading-snug mb-2">{eb.journal}</span>
              <span className="block text-[0.85rem] text-text-muted italic mt-auto pt-2">{eb.period}</span>
            </div>
          ))}
        </div>

        <h4 className={`${serviceSubtitle} reveal`}>{section.static_content?.reviewer_heading || 'Journal Reviewer'}</h4>
        <div className="flex flex-wrap gap-2.5 mb-4 reveal">
          {(reviewerJournals || []).map((j, i) => (
            <span key={j.id || i} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[0.85rem] font-medium bg-green-mist text-green-deep border border-green-pale transition-all duration-smooth ease-smooth hover:bg-green-mid hover:text-white hover:border-green-mid">
              <span className="w-1.5 h-1.5 bg-green-light rounded-full" />
              {j.name}
            </span>
          ))}
        </div>

        <h4 className={`${serviceSubtitle} reveal`}>{section.static_content?.committees_heading || 'Committee Memberships'}</h4>
        <div className="flex flex-col gap-2.5">
          {(committees || []).map((c, i) => (
            <div key={c.id || i} className="flex items-baseline gap-4 py-3 px-5 bg-white rounded-sm border border-[rgba(45,90,61,0.05)] transition-all duration-smooth ease-smooth hover:border-gold-pale hover:bg-[#FFFDF8] max-md:flex-col max-md:gap-1 reveal">
              <span className="text-[0.78rem] font-semibold text-gold whitespace-nowrap min-w-[50px]">{c.year}</span>
              <span className="font-medium text-[0.95rem] text-text-primary flex-1">{c.title}</span>
              <span className="text-[0.85rem] text-text-muted whitespace-nowrap max-md:whitespace-normal">{c.org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
