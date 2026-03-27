import { sectionContainer, sectionLabel, sectionTitle, sectionBgWhite, sectionBase } from './sectionClasses'

export default function AboutSection({ section, focusAreas }) {
  const content = section.static_content || {}
  const rawParagraphs = content.paragraphs || []
  const paragraphs = typeof rawParagraphs === 'string' ? rawParagraphs : (Array.isArray(rawParagraphs) ? rawParagraphs : [])
  const areas = Array.isArray(focusAreas) ? focusAreas : []

  return (
    <section className={`${sectionBgWhite} ${sectionBase}`} id={section.section_id}>
      <div className={sectionContainer}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={`${sectionTitle} reveal`} dangerouslySetInnerHTML={{
          __html: (section.title || '').replace(/\n/g, '<br />')
        }} />
      </div>
      <div className="grid grid-cols-2 gap-16 max-w-[1100px] mx-auto items-start max-md:grid-cols-1 max-md:gap-8">
        <div className="relative reveal">
          {section.static_content?.image_url ? (
            <img src={section.static_content.image_url} alt={section.title || 'Foundation Photo'} className="w-full aspect-[4/5] object-cover rounded-lg block" />
          ) : (
            <div className="w-full aspect-[4/5] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic relative overflow-hidden">
              <span>Foundation Photo</span>
            </div>
          )}
          <div className="absolute -top-5 -right-5 w-20 h-20 bg-gold-pale rounded-full opacity-60 -z-[1]" />
        </div>
        <div className="reveal [&_h3]:text-[1.6rem] [&_h3]:text-green-deep [&_h3]:mb-5 [&_p]:text-text-secondary [&_p]:mb-5 [&_p]:leading-[1.85] [&_p_strong]:text-text-primary">
          <h3>{content.mission_title || 'Our Mission'}</h3>
          {typeof paragraphs === 'string'
            ? <div dangerouslySetInnerHTML={{ __html: paragraphs }} />
            : paragraphs.map((p, i) => <p key={i}>{p}</p>)
          }
          {areas.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-8">
              {areas.map((area) => (
                <span key={area.id || area.name} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[0.85rem] font-medium bg-green-mist text-green-deep border border-green-pale transition-all duration-smooth ease-smooth hover:bg-green-mid hover:text-white hover:border-green-mid">
                  <span className="w-1.5 h-1.5 bg-green-light rounded-full" />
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
