import Carousel from '../Carousel'
import { sectionBase, sectionBgWhite, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

export default function CommunitySection({ section, categories }) {
  return (
    <section className={`${sectionBgWhite} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={sectionTitle}>{section.title}</div>
      </div>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
          {(categories || []).map((cat) => (
            <div key={cat.id || cat.key} className="bg-cream rounded-lg overflow-hidden transition-all duration-smooth ease-smooth border border-[rgba(45,90,61,0.06)] hover:shadow-medium reveal">
              <div className="px-7 pt-6 pb-3">
                <h3 className="font-display text-[1.5rem] font-semibold text-green-deep mb-1">{cat.title}</h3>
                <div className="w-10 h-[3px] bg-gradient-to-r from-gold to-gold-light rounded-sm mb-2" />
                {cat.description && <p className="text-[0.95rem] text-text-secondary leading-normal mt-1">{cat.description}</p>}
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
