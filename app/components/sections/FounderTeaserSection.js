import Link from 'next/link'

export default function FounderTeaserSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="founder-teaser" id="founder">
      <div className="section-container">
        <div className="section-title reveal">{content.name || 'Dr. Jiyoung An'}</div>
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
            {content.bio || 'Dr. Jiyoung An is a distinguished researcher and educator whose career spans five major universities, global health organizations including the WHO, and over 50 peer-reviewed publications. Her interdisciplinary work bridges health informatics, public health, nursing science, and healthcare design.'}
          </p>
          <p>
            {content.bio_line2 || "With academic appointments at NYU, Stanford, Rutgers, Seoul National University, and the University of Hawai'i, Dr. An brings a uniquely global perspective to health research and community service."}
          </p>
          <Link href={content.link_href || '/founder'} className="founder-cta-btn">
            {content.link_text || 'View Full Profile →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
