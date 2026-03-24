export default function FounderHeroSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="founder-hero" id="hero">
      <div className="founder-hero-content">
        {content.image_url ? (
          <img src={content.image_url} alt={section.title || 'Dr. Jiyoung An'} className="founder-hero-photo" />
        ) : (
          <div className="founder-hero-photo">
            <span>Photo</span>
          </div>
        )}
        <div className="founder-hero-text">
          <h1 className="founder-hero-name">{section.title || 'Dr. Jiyoung An'}</h1>
          <p className="founder-hero-intro">
            {content.intro || ''}
          </p>
        </div>
      </div>
    </section>
  )
}
