import Link from 'next/link'

export default function PublicationsPreviewSection({ section, publications }) {
  const featured = (publications || []).filter((p) => p.is_featured)

  return (
    <section className="academic" id="research">
      <div className="section-container reveal">
        <div className="section-label reveal">{section.label}</div>
        <div className="section-title">{section.title || 'Research & Publications'}</div>
      </div>
      <div className="academic-content">
        <h3 className="subsection-title reveal">{section.static_content?.affiliated_heading || 'Azwie Foundation Affiliated Publications'}</h3>
        <div className="pub-featured">
          {featured.map((pub, i) => (
            <div key={pub.id || i} className="pub-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="pub-year">{pub.year}</div>
              <div className="pub-title">{pub.title}</div>
              <div className="pub-journal">{pub.journal}</div>
              {pub.is_azwie && (
                <span className="azwie-badge">Azwie Foundation</span>
              )}
            </div>
          ))}
          <Link href="/founder#publications" className="pub-card pub-card--more reveal">
            <span>View all publications &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
