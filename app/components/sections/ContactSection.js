import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitleCenter, sectionDesc } from './sectionClasses'

export default function ContactSection({ section }) {
  const content = section.static_content || {}

  return (
    <section className={`${sectionBgCream} ${sectionBase} text-center`} id="contact">
      <div className={`${sectionContainer} text-center reveal`}>
        <div className={`${sectionLabel} text-center reveal`}>{section.label}</div>
        <div className={`${sectionTitleCenter}`}>{section.title || 'Contact Us'}</div>
        <div className={`${sectionDesc} mx-auto`} dangerouslySetInnerHTML={{
          __html: content.description || "Interested in our work or looking to collaborate? We'd love to hear from you."
        }} />
      </div>
      <div className="max-w-[600px] mx-auto reveal">
        <a href={`mailto:${content.email || 'Azwie.Foundation@gmail.com'}`} className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[clamp(1rem,4vw,1.4rem)] text-green-deep no-underline py-4 px-8 border-2 border-green-deep rounded-xl transition-all duration-smooth ease-smooth mt-6 hover:bg-green-deep hover:text-white">
          ✉ {content.email || 'Azwie.Foundation@gmail.com'}
        </a>
        <p className="mt-6 text-text-muted text-[0.95rem]">
          {content.address || 'Azwie Foundation · Mount Laurel, New Jersey, USA'}
        </p>
      </div>
    </section>
  )
}
