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

  return (
    <ClientAnimations>
      <Navbar variant="main" />

      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-tree">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="28" r="22" fill="#C5D9A4" opacity="0.5" />
              <circle cx="30" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
              <circle cx="50" cy="24" r="12" fill="#7BAF4C" opacity="0.6" />
              <circle cx="40" cy="18" r="12" fill="#4A7C2E" opacity="0.5" />
              <rect x="38" y="38" width="4" height="22" rx="2" fill="#6B5B4A" />
              <ellipse cx="40" cy="62" rx="10" ry="3" fill="#C5D9A4" opacity="0.3" />
            </svg>
          </div>
          <h1><strong>Azwie</strong> Foundation</h1>
          <p className="hero-tagline">Bridging Health, Culture, and Community</p>
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-container">
          <div className="section-label reveal">About the Foundation</div>
          <div className="section-title reveal">Advancing Global Health<br />Through Research &amp; Service</div>
        </div>
        <div className="about-grid">
          <div className="about-image-wrapper reveal">
            <div className="about-image-placeholder"><span>Foundation Photo</span></div>
            <div className="about-accent-shape" />
          </div>
          <div className="about-text reveal">
            <h3>Our Mission</h3>
            <p>The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by <strong>Dr. Jiyoung An</strong>, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.</p>
            <p>With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea&apos;s National Institute of Health.</p>
            <div className="focus-areas">
              {focusAreas.map((area) => (
                <span key={area} className="focus-pill"><span className="focus-dot" />{area}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="founder-teaser" id="founder">
        <div className="section-container">
          <div className="section-title reveal">Dr. Jiyoung An</div>
        </div>
        <div className="founder-teaser-grid reveal">
          <div className="founder-teaser-photo"><span>Photo</span></div>
          <div className="founder-teaser-text">
            <p>Dr. Jiyoung An is a distinguished researcher and educator whose career spans five major universities, global health organizations including the WHO, and over 50 peer-reviewed publications.</p>
            <p>With academic appointments at NYU, Stanford, Rutgers, Seoul National University, and the University of Hawai&apos;i, Dr. An brings a uniquely global perspective to health research and community service.</p>
            <Link href="/founder" className="founder-cta-btn">View Full Profile &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="community" id="community">
        <div className="section-container reveal">
          <div className="section-title">Community Engagement</div>
        </div>
        <div className="community-content">
          <div className="community-categories">
            {communityData.map((cat) => (
              <div key={cat.key} className="community-card reveal">
                <div className="community-card-header">
                  <div className="community-card-icon">{cat.icon}</div>
                  <h3>{cat.title}</h3>
                </div>
                <Carousel slides={cat.slides} interval={4500 + Math.random() * 1500} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="academic" id="research">
        <div className="section-container reveal">
          <div className="section-title">Research &amp; Publications</div>
        </div>
        <div className="academic-content">
          <h3 className="subsection-title reveal">Azwie Foundation Affiliated Publications</h3>
          <div className="pub-featured">
            {featuredPubs.map((pub, i) => (
              <div key={i} className="pub-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="pub-year">{pub.year}</div>
                <div className="pub-title">{pub.title}</div>
                <div className="pub-journal">{pub.journal}</div>
                {pub.azwie && <span className="azwie-badge">Azwie Foundation</span>}
              </div>
            ))}
            <Link href="/founder#publications" className="pub-card pub-card--more reveal">
              <span>View all publications &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="media" id="media">
        <div className="section-container reveal">
          <div className="section-title">In the Spotlight</div>
        </div>
        <div className="media-grid">
          {mediaItems.map((item, i) => (
            <div key={i} className="media-card reveal">
              <div className="media-card-image"><span>Media Photo</span></div>
              <div className="media-card-body">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="media-date">{item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-container reveal">
          <div className="section-title">Contact Us</div>
          <p className="section-desc">Interested in our work or looking to collaborate? We&apos;d love to hear from you.</p>
        </div>
        <div className="contact-inner reveal">
          <a href="mailto:Azwie.Foundation@gmail.com" className="contact-email">✉ Azwie.Foundation@gmail.com</a>
          <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>Azwie Foundation · Mount Laurel, New Jersey, USA</p>
        </div>
      </section>

      <Footer />
    </ClientAnimations>
  )
}
