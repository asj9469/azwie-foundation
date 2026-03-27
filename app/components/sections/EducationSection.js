import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

export default function EducationSection({ section, education }) {
  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id="education">
      <div className={`${sectionContainer} reveal`}>
        <div className={sectionLabel}>{section.label || 'Education'}</div>
        <div className={sectionTitle}>{section.title || 'Academic Background'}</div>
      </div>
      <div className="edu-timeline-line max-w-[700px] mx-auto reveal">
        {(education || []).map((edu) => (
          <div key={edu.id} className={`edu-dot pb-8 ${edu.is_current ? 'edu-dot-current' : ''}`}>
            {edu.logo_url && (
              <img src={edu.logo_url} alt={`${edu.school} logo`} className="edu-logo" />
            )}
            <div className="font-semibold text-[0.95rem] text-text-primary">{edu.degree}</div>
            <div className="font-display text-[1.1rem] text-green-deep font-medium">{edu.school}</div>
            <div className="text-[0.8rem] text-text-muted mt-0.5">{edu.year}</div>
            {edu.note && <div className="text-[0.8rem] text-text-secondary italic mt-1">{edu.note}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}
