export default function MediaSection({ section, mediaItems }) {
  return (
    <section className="media" id="media">
      <div className="section-container reveal">
        <div className="section-title">{section.title || 'In the Spotlight'}</div>
      </div>
      <div className="media-grid">
        {(mediaItems || []).map((item) => (
          <div key={item.id} className="media-card reveal">
            <div className="media-card-image">
              {item.image_url ? (
                <img src={item.image_url} alt={item.title} />
              ) : (
                <span>Media Photo</span>
              )}
            </div>
            <div className="media-card-body">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="media-date">{item.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
