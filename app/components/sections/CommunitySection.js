import Carousel from '../Carousel'

export default function CommunitySection({ section, categories }) {
  return (
    <section className="community" id="community">
      <div className="section-container reveal">
        <div className="section-label reveal">{section.label}</div>
        <div className="section-title">{section.title}</div>
      </div>
      <div className="community-content">
        <div className="community-categories">
          {(categories || []).map((cat) => (
            <div key={cat.id || cat.key} className="community-card reveal">
              <div className="community-card-header">
                <div className="community-card-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
              </div>
              <Carousel
                slides={(cat.slides || []).map((s) => ({
                  image: s.image_url || undefined,
                  alt: s.alt_text || undefined,
                  placeholder: s.placeholder || undefined,
                }))}
                interval={4500 + Math.random() * 1500}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
