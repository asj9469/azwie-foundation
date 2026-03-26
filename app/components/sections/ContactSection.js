export default function ContactSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className="contact" id="contact">
      <div className="section-container reveal">
        <div className="section-label reveal">{section.label}</div>
        <div className="section-title">{section.title || 'Contact Us'}</div>
        <p className="section-desc">
          {content.description || "Interested in our work or looking to collaborate? We'd love to hear from you."}
        </p>
      </div>
      <div className="contact-inner reveal">
        <a href={`mailto:${content.email || 'Azwie.Foundation@gmail.com'}`} className="contact-email">
          ✉ {content.email || 'Azwie.Foundation@gmail.com'}
        </a>
        <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          {content.address || 'Azwie Foundation · Mount Laurel, New Jersey, USA'}
        </p>
      </div>
    </section>
  )
}
