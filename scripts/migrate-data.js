/**
 * Migration script: Seeds the `website` table from app/data/data.js
 *
 * Usage:
 *   1. Run schema.sql in Supabase SQL Editor first
 *   2. node scripts/migrate-data.js
 *
 * Requires: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars
 * (Use service role key for migration to bypass RLS)
 */

import { createClient } from '@supabase/supabase-js'
import { randomUUID } from 'crypto'
import {
  featuredPubs,
  morePubs,
  featuredGrants,
  moreGrants,
  awards,
  fellowships,
  books,
  lectures,
  professionalService,
  communityData,
  focusAreas,
  academicAppointments,
  globalExperience,
  educationData,
  mediaItems,
} from '../app/data/data.js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

/** Add a generated id to each item in an array */
function withIds(arr) {
  return arr.map((item) => ({ id: randomUUID(), ...item }))
}

async function migrate() {
  console.log('Starting migration to website table...\n')

  const rows = []

  // ── Main Page Sections (page='main') ──

  // 0: Hero
  rows.push({
    page: 'main',
    slug: 'hero',
    title: 'Azwie Foundation',
    sort_order: 0,
    is_visible: true,
    data: {
      content_type: 'hero',
      tagline: 'Bridging Health, Culture, and Community',
      cta_text: 'Explore Our Work',
      cta_href: '#about',
    },
  })

  // 1: About
  rows.push({
    page: 'main',
    slug: 'about',
    title: 'Advancing Global Health\nThrough Research & Service',
    sort_order: 1,
    is_visible: true,
    data: {
      content_type: 'about',
      label: 'About the Foundation',
      mission_title: 'Our Mission',
      paragraphs: [
        'The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by Dr. Jiyoung An, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.',
        "With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea's National Institute of Health.",
      ],
      focus_areas: withIds(focusAreas.map((name) => ({ name }))),
    },
  })

  // 2: Founder teaser
  rows.push({
    page: 'main',
    slug: 'founder',
    title: 'Meet the Founder',
    sort_order: 2,
    is_visible: true,
    data: {
      content_type: 'founder_teaser',
      name: 'Dr. Jiyoung An',
      credentials: 'PhD, MPH, BSN',
      bio: 'Health scientist, educator, and community advocate with a distinguished career spanning five major universities and global health organizations.',
      link_text: 'Full Academic Profile →',
      link_href: '/founder',
    },
  })

  // 3: Community
  rows.push({
    page: 'main',
    slug: 'community',
    title: 'Community Engagement',
    sort_order: 3,
    is_visible: true,
    data: {
      content_type: 'community',
      categories: communityData.map((cat) => ({
        id: randomUUID(),
        key: cat.key,
        icon: cat.icon,
        title: cat.title,
        description: cat.description,
        slides: withIds(cat.slides.map((s) => ({ placeholder: s.placeholder, image_url: s.image || null, alt_text: s.alt || null }))),
      })),
    },
  })

  // 4: Research / publications preview
  rows.push({
    page: 'main',
    slug: 'research',
    title: 'Selected Research',
    sort_order: 4,
    is_visible: true,
    data: {
      content_type: 'publications_preview',
      label: 'Research & Publications',
      subtitle: 'Azwie Foundation Affiliated Publications',
    },
  })

  // 5: Media
  rows.push({
    page: 'main',
    slug: 'media',
    title: 'In the Spotlight',
    sort_order: 5,
    is_visible: true,
    data: {
      content_type: 'media',
      items: withIds(mediaItems.map((m) => ({
        title: m.title,
        description: m.description,
        date: m.date,
        image_url: m.image || null,
        link_url: m.link || null,
      }))),
    },
  })

  // 6: Contact
  rows.push({
    page: 'main',
    slug: 'contact',
    title: 'Contact Us',
    sort_order: 6,
    is_visible: true,
    data: {
      content_type: 'contact',
      description: "Interested in our work or looking to collaborate? We'd love to hear from you.",
      email: 'Azwie.Foundation@gmail.com',
      address: 'Azwie Foundation · Mount Laurel, New Jersey, USA',
    },
  })

  // 7: Navigation (main)
  rows.push({
    page: 'main',
    slug: 'navigation',
    title: 'Navigation',
    sort_order: 7,
    is_visible: true,
    data: {
      content_type: 'navigation',
      items: withIds([
        { label: 'About', href: '#about' },
        { label: 'Founder', href: '#founder' },
        { label: 'Community', href: '#community' },
        { label: 'Research', href: '#research' },
        { label: 'Media', href: '#media' },
        { label: 'Contact', href: '#contact' },
      ]),
    },
  })

  // ── Founder Page Sections (page='founder') ──

  // 0: Hero
  rows.push({
    page: 'founder',
    slug: 'hero',
    title: 'Dr. Jiyoung An',
    sort_order: 0,
    is_visible: true,
    data: {
      content_type: 'founder_hero',
      intro: "A distinguished researcher and educator with decades of experience across five major universities and global health organizations including the WHO. Dr. An's work spans health informatics, public health, nursing science, and healthcare design.",
    },
  })

  // 1: Education
  rows.push({
    page: 'founder',
    slug: 'education',
    title: 'Academic Background',
    sort_order: 1,
    is_visible: true,
    data: {
      content_type: 'education',
      label: 'Education',
      items: withIds(educationData.map((e) => ({
        degree: e.degree,
        school: e.school,
        year: e.year,
        thesis: e.thesis || null,
        dissertation: e.dissertation || null,
        candidacy: e.candidacy || null,
        is_current: e.current || false,
      }))),
    },
  })

  // 2: Appointments
  rows.push({
    page: 'founder',
    slug: 'appointments',
    title: 'Academic Appointments\n& Global Experience',
    sort_order: 2,
    is_visible: true,
    data: {
      content_type: 'appointments',
      appointments: withIds(academicAppointments.map((a) => ({ icon: a.icon, name: a.name }))),
      global_experience: withIds(globalExperience.map((g) => ({ name: g.name, abbr: g.abbr }))),
    },
  })

  // 3: Publications
  const allPubs = [
    ...featuredPubs.map((p) => ({
      year: p.year,
      authors: p.authors,
      title: p.title,
      journal: p.journal,
      doi: p.doi || null,
      is_azwie: p.azwie || false,
      is_featured: true,
    })),
    ...morePubs.map((p) => ({
      year: p.year,
      authors: p.authors,
      title: p.title,
      journal: p.journal,
      doi: p.doi || null,
      is_azwie: p.azwie || false,
      is_featured: false,
    })),
  ]
  rows.push({
    page: 'founder',
    slug: 'publications',
    title: 'Publications',
    sort_order: 3,
    is_visible: true,
    data: {
      content_type: 'publications',
      label: 'Research & Publications',
      items: withIds(allPubs),
    },
  })

  // 4: Grants
  const allGrants = [
    ...featuredGrants.map((g) => ({
      role: g.role,
      title: g.title,
      source: g.source,
      period: g.period,
      type: g.type || null,
      is_featured: true,
    })),
    ...moreGrants.map((g) => ({
      role: g.role,
      title: g.title,
      source: g.source,
      period: g.period,
      type: g.type || null,
      is_featured: false,
    })),
  ]
  rows.push({
    page: 'founder',
    slug: 'grants',
    title: 'Research Grants',
    sort_order: 4,
    is_visible: true,
    data: {
      content_type: 'grants',
      label: 'Research Funding',
      background: 'white',
      items: withIds(allGrants),
    },
  })

  // 5: Awards & Fellowships
  rows.push({
    page: 'founder',
    slug: 'awards',
    title: 'Awards & Honors',
    sort_order: 5,
    is_visible: true,
    data: {
      content_type: 'awards',
      label: 'Recognition',
      awards: withIds(awards.map((a) => ({ year: a.year, title: a.title, source: a.source }))),
      fellowships: withIds(fellowships.map((f) => ({ year: f.year, title: f.title, source: f.source }))),
    },
  })

  // 6: Books & Lectures
  rows.push({
    page: 'founder',
    slug: 'lectures',
    title: 'Books & Invited Lectures',
    sort_order: 6,
    is_visible: true,
    data: {
      content_type: 'books_lectures',
      books: withIds(books.map((b) => ({ year: b.year, title: b.title, publisher: b.publisher, type: b.type }))),
      lectures: withIds(lectures.map((l) => ({ year: l.year, title: l.title, venue: l.venue }))),
    },
  })

  // 7: Professional Service
  rows.push({
    page: 'founder',
    slug: 'service',
    title: 'Professional Service',
    sort_order: 7,
    is_visible: true,
    data: {
      content_type: 'professional_service',
      label: 'Service',
      background: 'white',
      editorial_boards: withIds(professionalService.editorialBoards.map((eb) => ({ journal: eb.journal, period: eb.period }))),
      reviewer_journals: withIds(professionalService.reviewerJournals.map((name) => ({ name }))),
      committees: withIds(professionalService.committees.map((c) => ({ year: c.year, title: c.title, org: c.org }))),
    },
  })

  // 8: Navigation (founder)
  rows.push({
    page: 'founder',
    slug: 'navigation',
    title: 'Navigation',
    sort_order: 8,
    is_visible: true,
    data: {
      content_type: 'navigation',
      items: withIds([
        { label: 'Education', href: '#education' },
        { label: 'Appointments', href: '#appointments' },
        { label: 'Publications', href: '#publications' },
        { label: 'Grants', href: '#grants' },
        { label: 'Awards', href: '#awards' },
        { label: 'Service', href: '#service' },
      ]),
    },
  })

  // ── Insert all rows ──
  console.log(`Inserting ${rows.length} rows into website table...`)
  const { data, error } = await supabase.from('website').insert(rows).select()

  if (error) {
    console.error('Error inserting rows:', error.message)
    process.exit(1)
  }

  console.log(`  ✓ website: ${data.length} rows inserted`)

  // Summary
  const mainRows = data.filter((r) => r.page === 'main')
  const founderRows = data.filter((r) => r.page === 'founder')
  console.log(`\n  Main page: ${mainRows.length} sections`)
  console.log(`  Founder page: ${founderRows.length} sections`)

  console.log('\n✅ Migration complete!')
}

migrate().catch((err) => {
  console.error('Migration failed:', err)
  process.exit(1)
})
