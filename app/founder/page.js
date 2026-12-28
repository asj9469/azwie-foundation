import { createClient } from '@/lib/supabase/server'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ClientAnimations from '../components/ClientAnimations'
import SectionRenderer from '../components/SectionRenderer'
import { withAlternatingBackgrounds } from '../components/sections/sectionClasses'

// Fallback imports
import {
  academicAppointments as staticAppointments,
  globalExperience as staticGlobalExp,
  educationData as staticEducation,
  featuredPubs,
  morePubs,
  featuredGrants,
  moreGrants,
  awards as staticAwards,
  fellowships as staticFellowships,
  books as staticBooks,
  lectures as staticLectures,
  professionalService as staticService,
} from '../data/data'

async function getFounderData() {
  try {
    const supabase = createClient()

    // Single query for all founder page sections
    const { data: sections } = await supabase
      .from('website')
      .select('*')
      .eq('page', 'founder')
      .eq('is_visible', true)
      .order('sort_order')

    if (!sections || sections.length === 0) return null

    // Separate navigation from content sections
    const navRow = sections.find((s) => s.slug === 'navigation')
    const contentSections = sections.filter((s) => s.slug !== 'navigation')

    return {
      sections: contentSections,
      navItems: navRow?.data?.items || [],
    }
  } catch {
    return null
  }
}

function getDataForSection(section) {
  const d = section.data || {}
  switch (d.content_type) {
    case 'education':
      return { education: d.items || [] }
    case 'appointments':
      return { appointments: d.appointments || [], globalExperience: d.global_experience || [] }
    case 'publications':
      return { publications: d.items || [] }
    case 'grants':
      return { grants: d.items || [] }
    case 'awards':
      return { awards: d.awards || [], fellowships: d.fellowships || [] }
    case 'books_lectures':
      return { books: d.books || [], lectures: d.lectures || [] }
    case 'professional_service':
      return {
        editorialBoards: d.editorial_boards || [],
        reviewerJournals: d.reviewer_journals || [],
        committees: d.committees || [],
      }
    default:
      return {}
  }
}

export default async function FounderPage() {
  const data = await getFounderData()

  if (!data) {
    return <StaticFallback />
  }

  return (
    <ClientAnimations>
      <Navbar
        variant="founder"
        navItems={data.navItems.map((n) => ({ label: n.label, href: n.href }))}
      />
      {withAlternatingBackgrounds(data.sections).map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          data={getDataForSection(section)}
        />
      ))}
      <Footer />
    </ClientAnimations>
  )
}

// Fallback renders the original static page content
function StaticFallback() {
  const FounderHeroSection = require('../components/sections/FounderHeroSection').default
  const EducationSection = require('../components/sections/EducationSection').default
  const AppointmentsSection = require('../components/sections/AppointmentsSection').default
  const PublicationsSection = require('../components/sections/PublicationsSection').default
  const GrantsSection = require('../components/sections/GrantsSection').default
  const AwardsSection = require('../components/sections/AwardsSection').default
  const BooksLecturesSection = require('../components/sections/BooksLecturesSection').default
  const ProfessionalServiceSection = require('../components/sections/ProfessionalServiceSection').default

  const allPubs = [...featuredPubs.map(p => ({ ...p, is_azwie: p.azwie })), ...morePubs]
  const allGrants = [...featuredGrants, ...moreGrants]

  return (
    <ClientAnimations>
      <Navbar variant="founder" />
      <FounderHeroSection section={{
        title: 'Dr. Jiyoung An',
        content_type: 'founder_hero',
        static_content: {
          intro: "A distinguished researcher and educator with decades of experience across five major universities and global health organizations including the WHO. Dr. An's work spans health informatics, public health, nursing science, and healthcare design.",
        },
      }} />
      <EducationSection
        section={{ label: 'Education', title: 'Academic Background', content_type: 'education', background: 'white' }}
        education={staticEducation.map((e, i) => ({ ...e, id: i, is_current: e.current }))}
      />
      <AppointmentsSection
        section={{ title: 'Academic Appointments\n& Global Experience', content_type: 'appointments', background: 'cream' }}
        appointments={staticAppointments.map((a, i) => ({ ...a, id: i }))}
        globalExperience={staticGlobalExp.map((g, i) => ({ ...g, id: i }))}
      />
      <PublicationsSection
        section={{ label: 'Research & Publications', title: 'Publications', content_type: 'publications', background: 'white' }}
        publications={allPubs.map((p, i) => ({ ...p, id: i }))}
      />
      <GrantsSection
        section={{ label: 'Research Funding', title: 'Research Grants', content_type: 'grants', background: 'cream' }}
        grants={allGrants.map((g, i) => ({ ...g, id: i }))}
      />
      <AwardsSection
        section={{ label: 'Recognition', title: 'Awards & Honors', content_type: 'awards', background: 'white' }}
        awards={staticAwards.map((a, i) => ({ ...a, id: i }))}
        fellowships={staticFellowships.map((f, i) => ({ ...f, id: i }))}
      />
      <BooksLecturesSection
        section={{ title: 'Books & Invited Lectures', content_type: 'books_lectures', background: 'cream' }}
        books={staticBooks.map((b, i) => ({ ...b, id: i }))}
        lectures={staticLectures.map((l, i) => ({ ...l, id: i }))}
      />
      <ProfessionalServiceSection
        section={{ label: 'Service', title: 'Professional Service', content_type: 'professional_service', background: 'white' }}
        editorialBoards={staticService.editorialBoards.map((eb, i) => ({ ...eb, id: i }))}
        reviewerJournals={staticService.reviewerJournals.map((name, i) => ({ name, id: i }))}
        committees={staticService.committees.map((c, i) => ({ ...c, id: i }))}
      />
      <Footer />
    </ClientAnimations>
  )
}
