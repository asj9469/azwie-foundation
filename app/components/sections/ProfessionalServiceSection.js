export default function ProfessionalServiceSection({ section, editorialBoards, reviewerJournals, committees }) {
  const bgStyle = section.background === 'white' ? { background: 'var(--white)' } : undefined

  return (
    <section className="academic" id="service" style={bgStyle}>
      <div className="section-container reveal">
        <div className="section-label">{section.label || 'Service'}</div>
        <div className="section-title">{section.title || 'Professional Service'}</div>
      </div>
      <div className="academic-content">
        <h4 className="service-subtitle reveal">{section.static_content?.editorial_heading || 'Editorial Boards'}</h4>
        <div className="editorial-grid">
          {(editorialBoards || []).map((eb, i) => (
            <div key={eb.id || i} className="editorial-card reveal">
              <span className="editorial-journal">{eb.journal}</span>
              <span className="editorial-period">{eb.period}</span>
            </div>
          ))}
        </div>

        <h4 className="service-subtitle reveal">{section.static_content?.reviewer_heading || 'Journal Reviewer'}</h4>
        <div className="service-pills reveal">
          {(reviewerJournals || []).map((j, i) => (
            <span key={j.id || i} className="focus-pill">
              <span className="focus-dot" />
              {j.name}
            </span>
          ))}
        </div>

        <h4 className="service-subtitle reveal">{section.static_content?.committees_heading || 'Committee Memberships'}</h4>
        <div className="lectures-list">
          {(committees || []).map((c, i) => (
            <div key={c.id || i} className="lecture-item reveal">
              <span className="lecture-year">{c.year}</span>
              <span className="lecture-title">{c.title}</span>
              <span className="lecture-venue">{c.org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
