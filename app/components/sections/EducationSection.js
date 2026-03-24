export default function EducationSection({ section, education }) {
  return (
    <section className="education" id="education">
      <div className="section-container reveal">
        <div className="section-label">{section.label || 'Education'}</div>
        <div className="section-title">{section.title || 'Academic Background'}</div>
      </div>
      <div className="edu-timeline reveal">
        {(education || []).map((edu) => (
          <div key={edu.id} className={`edu-item${edu.is_current ? ' edu-item--current' : ''}`}>
            <div className="edu-degree">{edu.degree}</div>
            <div className="edu-school">{edu.school}</div>
            <div className="edu-year">{edu.year}</div>
            {edu.note && <div className="edu-note">{edu.note}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}
