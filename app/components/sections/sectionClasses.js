// Shared Tailwind class strings used across section components

export const sectionBase = 'py-24 px-12 md:px-12 max-md:py-16 max-md:px-6'
// Tighter vertical spacing, used by the Founder page's collapsible sections
export const sectionCompact = 'py-9 px-12 max-md:py-6 max-md:px-6'
// Section backgrounds alternate white / cream automatically, based on order on the page.
// Hero banners keep their own gradient and are not counted.
const HERO_TYPES = ['hero', 'founder_hero']

export function withAlternatingBackgrounds(sections) {
  let count = 0
  return sections.map((section) => {
    const type = section.data?.content_type || section.slug
    if (HERO_TYPES.includes(type)) return section
    return { ...section, background: count++ % 2 === 0 ? 'white' : 'cream' }
  })
}

export const sectionBg = (section) => (section.background === 'white' ? 'bg-white' : 'bg-cream')
// Tinted cards use the opposite color so they stand out from their section
export const cardBg = (section) => (section.background === 'white' ? 'bg-cream' : 'bg-white')

export const sectionContainer = 'max-w-[1100px] mx-auto mb-12'
export const sectionHeader = 'text-center mb-16'

export const sectionLabel = 'text-[0.85rem] font-semibold tracking-[0.15em] uppercase text-gold mb-3 block'

export const sectionTitle = 'font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4 flex items-baseline justify-between flex-wrap gap-2'

export const sectionTitleCenter = 'font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4 flex items-baseline justify-center flex-wrap gap-2'


export const sectionDesc = 'text-[1.1rem] text-text-secondary max-w-[650px] leading-[1.8]'

export const sectionDivider = 'w-[60px] h-[3px] bg-gradient-to-r from-gold to-gold-light mx-auto mt-5 rounded-sm'

export const showMoreBtn = 'block mx-auto mt-8 px-8 py-3 bg-transparent border-2 border-green-deep text-green-deep font-body text-[0.9rem] font-semibold tracking-[0.06em] uppercase rounded-xl cursor-pointer transition-all duration-smooth ease-smooth hover:bg-green-deep hover:text-white'

export const subsectionTitle = 'font-display text-[1.4rem] text-green-deep mb-5 text-center font-medium'

export const serviceSubtitle = 'font-body text-[0.85rem] font-semibold uppercase tracking-[0.1em] text-text-muted mt-6 mb-3'

export const academicContent = 'max-w-[1100px] mx-auto'
