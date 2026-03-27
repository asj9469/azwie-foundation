import { createClient } from '@/lib/supabase/server'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ClientAnimations from './components/ClientAnimations'
import SectionRenderer from './components/SectionRenderer'

// Fallback imports for when Supabase is not configured
import {
  featuredPubs,
  focusAreas,
  communityData,
  mediaItems,
} from './data/data'

async function getPageData() {
  try {
    const supabase = createClient()

    // Single query for all main page sections
    const { data: sections } = await supabase
      .from('website')
      .select('*')
      .eq('page', 'main')
      .eq('is_visible', true)
      .order('sort_order')

    if (!sections || sections.length === 0) return null

    // Separate navigation from content sections
    const navRow = sections.find((s) => s.slug === 'navigation')
    const contentSections = sections.filter((s) => s.slug !== 'navigation')

    // Cross-page fetch: get featured publications from founder page for the research preview
    const { data: pubsRow } = await supabase
      .from('website')
      .select('data')
      .eq('page', 'founder')
      .eq('slug', 'publications')
      .single()

    return {
      sections: contentSections,
      navItems: navRow?.data?.items || [],
      publications: pubsRow?.data?.items || [],
    }
  } catch {
    return null
  }
}

function getDataForSection(section, data) {
  const d = section.data || {}
  switch (d.content_type) {
    case 'about':
      return { focusAreas: d.focus_areas || [] }
    case 'community':
      return { categories: d.categories || [] }
    case 'publications_preview':
      return { publications: data.publications }
    case 'media':
      return { mediaItems: d.items || [] }
    default:
      return {}
  }
}

export default async function Home() {
  const data = await getPageData()

  // If Supabase is not set up, render with static data
  if (!data) {
    return <StaticFallback />
  }

  return (
    <ClientAnimations>
      <Navbar
        variant="main"
        navItems={data.navItems.map((n) => ({ label: n.label, href: n.href }))}
      />
      {data.sections.map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          data={getDataForSection(section, data)}
        />
      ))}
      <Footer />
    </ClientAnimations>
  )
}

// Fallback for when Supabase tables don't exist yet
function StaticFallback() {
  const Link = require('next/link').default
  const Carousel = require('./components/Carousel').default
  const MediaSectionComp = require('./components/sections/MediaSection').default

  return (
    <ClientAnimations>
      <Navbar variant="main" />

      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-cream via-green-mist to-cream-dark hero-orb-top hero-orb-bottom" id="hero">
        <div className="text-center z-[2] p-8 max-w-[800px] relative">
          <div className="w-20 h-20 mx-auto mb-8 opacity-0 animate-fadeDown [animation-delay:0.3s]">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <circle cx="40" cy="28" r="22" fill="#C5D9A4" opacity="0.5" />
              <circle cx="30" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
              <circle cx="50" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
              <circle cx="40" cy="18" r="12" fill="#4A7C2E" opacity="0.5" />
              <rect x="38" y="38" width="4" height="22" rx="2" fill="#6B5B4A" />
              <ellipse cx="40" cy="62" rx="10" ry="3" fill="#C5D9A4" opacity="0.3" />
            </svg>
          </div>
          <h1 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-light text-green-deep tracking-tight leading-[1.1] mb-[0.3em] opacity-0 animate-fadeUp [animation-delay:0.5s] max-xs:text-[2.4rem]">
            <strong className="font-semibold">Azwie</strong> Foundation
          </h1>
          <p className="font-display text-[clamp(1.1rem,2.5vw,1.5rem)] text-text-secondary font-normal italic mb-4 opacity-0 animate-fadeUp [animation-delay:0.7s]">
            Bridging Health, Culture, and Community
          </p>
        </div>
      </section>

      <section className="bg-white py-24 px-12 max-md:py-16 max-md:px-6" id="about">
        <div className="max-w-[1100px] mx-auto mb-12">
          <div className="text-[0.85rem] font-semibold tracking-[0.15em] uppercase text-gold mb-3 block reveal">About the Foundation</div>
          <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4 reveal">Advancing Global Health<br />Through Research &amp; Service</div>
        </div>
        <div className="grid grid-cols-2 gap-16 max-w-[1100px] mx-auto items-start max-md:grid-cols-1 max-md:gap-8">
          <div className="relative reveal">
            <div className="w-full aspect-[4/5] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic relative overflow-hidden"><span>Foundation Photo</span></div>
            <div className="absolute -top-5 -right-5 w-20 h-20 bg-gold-pale rounded-full opacity-60 -z-[1]" />
          </div>
          <div className="reveal [&_h3]:text-[1.6rem] [&_h3]:text-green-deep [&_h3]:mb-5 [&_p]:text-text-secondary [&_p]:mb-5 [&_p]:leading-[1.85] [&_p_strong]:text-text-primary">
            <h3>Our Mission</h3>
            <p>The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by <strong>Dr. Jiyoung An</strong>, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.</p>
            <p>With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea&apos;s National Institute of Health.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              {focusAreas.map((area) => (
                <span key={area} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[0.85rem] font-medium bg-green-mist text-green-deep border border-green-pale transition-all duration-smooth ease-smooth hover:bg-green-mid hover:text-white hover:border-green-mid">
                  <span className="w-1.5 h-1.5 bg-green-light rounded-full" />{area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-12 max-md:py-16 max-md:px-6" id="founder">
        <div className="max-w-[1100px] mx-auto mb-12">
          <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4 reveal">Dr. Jiyoung An</div>
        </div>
        <div className="grid grid-cols-[280px_1fr] gap-12 max-w-[1100px] mx-auto items-center max-md:grid-cols-1 max-md:text-center reveal">
          <div className="w-full aspect-[3/4] bg-gradient-to-br from-green-mist to-green-pale rounded-lg flex items-center justify-center text-green-mid font-display text-[1.1rem] italic max-md:max-w-[220px] max-md:mx-auto"><span>Photo</span></div>
          <div className="[&_p]:text-text-secondary [&_p]:mb-5 [&_p]:leading-[1.85]">
            <p>Dr. Jiyoung An is a distinguished researcher and educator whose career spans five major universities, global health organizations including the WHO, and over 50 peer-reviewed publications.</p>
            <p>With academic appointments at NYU, Stanford, Rutgers, Seoul National University, and the University of Hawai&apos;i, Dr. An brings a uniquely global perspective to health research and community service.</p>
            <Link href="/founder" className="inline-flex items-center gap-2 py-3.5 px-8 bg-green-deep text-white font-body text-[0.9rem] font-semibold tracking-[0.06em] uppercase no-underline rounded-xl transition-all duration-smooth ease-smooth mt-2 hover:bg-green-mid hover:-translate-y-0.5 hover:shadow-medium">View Full Profile &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-12 max-md:py-16 max-md:px-6" id="community">
        <div className="max-w-[1100px] mx-auto mb-12 reveal">
          <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4">Community Engagement</div>
        </div>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            {communityData.map((cat) => (
              <div key={cat.key} className="bg-cream rounded-lg overflow-hidden transition-all duration-smooth ease-smooth border border-[rgba(45,90,61,0.06)] hover:shadow-medium reveal">
                <div className="px-7 pt-6 pb-3">
                  <h3 className="font-display text-[1.5rem] font-semibold text-green-deep mb-1">{cat.title}</h3>
                  <div className="w-10 h-[3px] bg-gradient-to-r from-gold to-gold-light rounded-sm mb-2" />
                </div>
                <Carousel slides={cat.slides} interval={4500 + Math.random() * 1500} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 px-12 max-md:py-16 max-md:px-6" id="research">
        <div className="max-w-[1100px] mx-auto mb-12 reveal">
          <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4">Research &amp; Publications</div>
        </div>
        <div className="max-w-[1100px] mx-auto">
          <h3 className="font-display text-[1.4rem] text-green-deep mb-5 text-center font-medium reveal">Azwie Foundation Affiliated Publications</h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6 mb-12">
            {featuredPubs.map((pub, i) => (
              <div key={i} className="card-left-accent-green bg-white rounded-md p-7 shadow-card transition-all duration-smooth ease-smooth border border-[rgba(45,90,61,0.06)] flex flex-col hover:-translate-y-1 hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-[0.78rem] font-semibold text-gold tracking-[0.1em] uppercase mb-2">{pub.year}</div>
                <div className="font-display text-[1.15rem] font-semibold text-green-deep mb-2.5 leading-snug">{pub.title}</div>
                <div className="text-[0.88rem] text-text-muted italic">{pub.journal}</div>
                {pub.azwie && <span className="inline-flex self-start items-center gap-1 bg-gold-pale text-brown px-3 py-1 rounded-xl text-[0.75rem] font-semibold mt-auto tracking-[0.04em]">Azwie Foundation</span>}
              </div>
            ))}
            <Link href="/founder#publications" className="rounded-md p-7 flex items-center justify-center no-underline text-green-deep font-body font-semibold text-[0.95rem] tracking-[0.03em] border-2 border-dashed border-[rgba(45,90,61,0.2)] bg-transparent hover:bg-[rgba(45,90,61,0.12)] hover:border-solid reveal">
              <span>View all publications &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <MediaSectionComp section={{ title: 'In the Spotlight' }} mediaItems={mediaItems} />

      <section className="bg-cream py-24 px-12 max-md:py-16 max-md:px-6 text-center" id="contact">
        <div className="max-w-[1100px] mx-auto mb-12 text-center reveal">
          <div className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-normal text-green-deep leading-tight mb-4 flex items-baseline justify-center">Contact Us</div>
          <p className="text-[1.1rem] text-text-secondary max-w-[650px] leading-[1.8] mx-auto">Interested in our work or looking to collaborate? We&apos;d love to hear from you.</p>
        </div>
        <div className="max-w-[600px] mx-auto reveal">
          <a href="mailto:Azwie.Foundation@gmail.com" className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-[clamp(1rem,4vw,1.4rem)] text-green-deep no-underline py-4 px-8 border-2 border-green-deep rounded-xl transition-all duration-smooth ease-smooth mt-6 hover:bg-green-deep hover:text-white">✉ Azwie.Foundation@gmail.com</a>
          <p className="mt-6 text-text-muted text-[0.95rem]">Azwie Foundation · Mount Laurel, New Jersey, USA</p>
        </div>
      </section>

      <Footer />
    </ClientAnimations>
  )
}
