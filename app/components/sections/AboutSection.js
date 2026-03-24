export default function AboutSection({ section, focusAreas }) {
  const content = section.static_content || {}
  const paragraphs = content.paragraphs || []

  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="section-label reveal">{section.label || 'About the Foundation'}</div>
        <div className="section-title reveal" dangerouslySetInnerHTML={{
          __html: (section.title || '').replace(/\n/g, '<br />')
        }} />
      </div>
      <div className="about-grid">
        <div className="about-image-wrapper reveal">
          {section.static_content?.image_url ? (
            <img src={section.static_content.image_url} alt={section.title || 'Foundation Photo'} className="about-image" />
          ) : (
            <div className="about-image-placeholder">
              <span>Foundation Photo</span>
            </div>
          )}
          <div className="about-accent-shape" />
        </div>
        <div className="about-text reveal">
          <h3>{content.mission_title || 'Our Mission'}</h3>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {focusAreas && focusAreas.length > 0 && (
            <div className="focus-areas">
              {focusAreas.map((area) => (
                <span key={area.id || area.name} className="focus-pill">
                  <span className="focus-dot" />
                  {area.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
