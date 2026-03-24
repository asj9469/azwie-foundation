import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import FounderTeaserSection from './sections/FounderTeaserSection'
import CommunitySection from './sections/CommunitySection'
import PublicationsPreviewSection from './sections/PublicationsPreviewSection'
import MediaSection from './sections/MediaSection'
import ContactSection from './sections/ContactSection'
import FounderHeroSection from './sections/FounderHeroSection'
import EducationSection from './sections/EducationSection'
import AppointmentsSection from './sections/AppointmentsSection'
import PublicationsSection from './sections/PublicationsSection'
import GrantsSection from './sections/GrantsSection'
import AwardsSection from './sections/AwardsSection'
import BooksLecturesSection from './sections/BooksLecturesSection'
import ProfessionalServiceSection from './sections/ProfessionalServiceSection'
import CustomSection from './sections/CustomSection'

const componentMap = {
  hero: HeroSection,
  about: AboutSection,
  founder_teaser: FounderTeaserSection,
  community: CommunitySection,
  publications_preview: PublicationsPreviewSection,
  media: MediaSection,
  contact: ContactSection,
  founder_hero: FounderHeroSection,
  education: EducationSection,
  appointments: AppointmentsSection,
  publications: PublicationsSection,
  grants: GrantsSection,
  awards: AwardsSection,
  books_lectures: BooksLecturesSection,
  professional_service: ProfessionalServiceSection,
  custom: CustomSection,
}

/**
 * Normalize a website row into the shape section components expect.
 *
 * The `website` table stores all metadata inside the `data` JSONB column.
 * Section components were built expecting `section.label`, `section.background`,
 * `section.content_type`, `section.static_content`, etc. as top-level keys.
 * This function maps them back so components need zero changes.
 */
function normalizeSection(section) {
  const d = section.data || {}
  return {
    ...section,
    label: d.label || section.title,
    subtitle: d.subtitle,
    description: d.description,
    background: d.background || 'default',
    content_type: d.content_type || section.slug,
    component_style: d.component_style || 'default',
    static_content: d,
  }
}

export default function SectionRenderer({ section, data }) {
  const normalized = normalizeSection(section)
  const Component = componentMap[normalized.content_type] || CustomSection
  return <Component section={normalized} {...data} />
}
