import Link from 'next/link'

export default function FounderTeaserSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="founder-teaser" id="founder">
      <div className="section-container">
        <div className="section-label reveal">{section.label}</div>
        <div className="section-title reveal">{section.title || content.name || 'Dr. Jiyoung An'}</div>
      </div>
      <div className="founder-teaser-grid reveal">
        {content.image_url ? (
          <img src={content.image_url} alt={content.name || 'Founder'} className="founder-teaser-photo" />
        ) : (
          <div className="founder-teaser-photo">
            <span>Photo</span>
          </div>
        )}
        <div className="founder-teaser-text">
          <p>
            {content.bio}
          </p>
          <p>
            {content.bio_line2}
          </p>
          <Link href={content.link_href || '/founder'} className="founder-cta-btn">
            {content.link_text || 'View Full Profile →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
