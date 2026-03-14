'use client'

import { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import Link from 'next/link'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Carousel from './components/Carousel'
import {
  featuredPubs,
  morePubs,
  featuredGrants,
  focusAreas,
  communityData,
  mediaItems,
} from './data/academic'

export default function Home() {
  const [showAllPubs, setShowAllPubs] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis()
    lenisRef.current = lenis
    window.lenis = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      window.lenis = null
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [showAllPubs])

  return (
    <>
      <Navbar variant="main" />

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-tree">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="28" r="22" fill="#C5D9A4" opacity="0.5"/>
              <circle cx="30" cy="24" r="12" fill="#7BAF4C" opacity="0.6"/>
              <circle cx="50" cy="24" r="12" fill="#7BAF4C" opacity="0.6"/>
              <circle cx="40" cy="18" r="12" fill="#4A7C2E" opacity="0.5"/>
              <rect x="38" y="38" width="4" height="22" rx="2" fill="#6B5B4A"/>
              <ellipse cx="40" cy="62" rx="10" ry="3" fill="#C5D9A4" opacity="0.3"/>
            </svg>
          </div>
          <h1><strong>Azwie</strong> Foundation</h1>
          <p className="hero-tagline">Bridging Health, Culture, and Community</p>
          <p className="hero-tagline-kr">건강, 문화, 그리고 지역사회를 연결합니다</p>
          <div className="hero-scroll-hint">
            <a href="#about" onClick={(e) => { e.preventDefault(); lenisRef.current ? lenisRef.current.scrollTo('#about') : document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Explore Our Work <span className="scroll-arrow">&darr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="section-container">
          <div className="section-label reveal">About the Foundation</div>
          <div className="section-title reveal">Advancing Global Health<br />Through Research &amp; Service</div>
        </div>
        <div className="about-grid">
          <div className="about-image-wrapper reveal">
            <div className="about-image-placeholder">
              <span>Foundation Photo</span>
            </div>
            <div className="about-accent-shape" />
          </div>
          <div className="about-text reveal">
            <h3>Our Mission</h3>
            <p>
              The Azwie Foundation is dedicated to improving health outcomes through interdisciplinary research, education, and community engagement. Founded by <strong>Dr. Ji-Young An, PhD, MPH, BSN</strong>, the Foundation bridges academic expertise with real-world impact — particularly for immigrant communities, multicultural families, and underserved populations.
            </p>
            <p>
              With deep roots in both Korean and American public health systems, the Foundation draws on decades of academic experience at institutions including New York University, Stanford University, Seoul National University, and Rutgers University, as well as global partnerships with organizations such as the WHO, KOICA, and Korea&apos;s National Institute of Health.
            </p>
            {/* <p>
              Clinical services will be provided after licensure. The Foundation is currently pursuing a Master&apos;s in Mental Health Counseling at the University of Pennsylvania (Summer 2026–).
            </p> */}
            <div className="focus-areas">
              {focusAreas.map(area => (
                <span key={area} className="focus-pill">
                  <span className="focus-dot" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="credentials-section" id="credentials">
        <div className="section-container">
          <div className="section-label reveal">Credentials</div>
          <div className="section-title reveal">Founded on Decades<br />of Research &amp; Service</div>
        </div>
        <div className="credentials-grid reveal">
          <div className="credential-card">
            <div className="card-icon">🎓</div>
            <h4>Education</h4>
            <p>PhD — NYU<br />MPH — Seoul National<br />{/* MS — UPenn<br /> */}BSN — Korea University</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">📚</div>
            <h4>Publications</h4>
            <p>50+ peer-reviewed articles in international journals</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">🌍</div>
            <h4>Global Reach</h4>
            <p>WHO, KOICA, KNIH, KDCA, KIHASA</p>
          </div>
          <div className="credential-card">
            <div className="card-icon">🏛</div>
            <h4>Academic Posts</h4>
            <p>NYU, Stanford, Rutgers, Seoul National, UH</p>
          </div>
        </div>
      </section>

      {/* FOUNDER TEASER */}
      <section className="founder-teaser" id="founder-teaser">
        <div className="section-container">
          <div className="section-label reveal">Our Founder</div>
          <div className="section-title reveal">Dr. Ji-Young An</div>
        </div>
        <div className="founder-teaser-grid reveal">
          <div className="founder-teaser-photo">
            <span>Photo</span>
          </div>
          <div className="founder-teaser-text">
            <p>
              Dr. Ji-Young An is a distinguished researcher and educator whose career spans five major universities, global health organizations including the WHO, and over 50 peer-reviewed publications. Her interdisciplinary work bridges health informatics, public health, nursing science, and healthcare design.
            </p>
            <p>
              With academic appointments at NYU, Stanford, Rutgers, Seoul National University, and the University of Hawai&apos;i, Dr. An brings a uniquely global perspective to health research and community service.
            </p>
            <Link href="/founder" className="founder-cta-btn">
              View Full Profile &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* RESEARCH & PUBLICATIONS */}
      <section className="academic" id="research">
        <div className="section-container reveal">
          <div className="section-label">Research &amp; Publications</div>
          <div className="section-title">Peer-Reviewed Research</div>
          <p className="section-desc">
            A body of peer-reviewed scholarship spanning health informatics, public health, nursing science, and healthcare design.
          </p>
        </div>

        <div className="academic-content">
          <h3 className="subsection-title reveal">Featured Publications — Azwie Foundation Affiliated</h3>
          <div className="pub-featured">
            {featuredPubs.map((pub, i) => (
              <div key={i} className="pub-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="pub-year">{pub.year}</div>
                <div className="pub-authors">{pub.authors}</div>
                <div className="pub-title">{pub.title}</div>
                <div className="pub-journal">{pub.journal}</div>
                {pub.azwie && (
                  <span className="azwie-badge">Azwie Foundation</span>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h3 className="subsection-title reveal">Additional Publications</h3>
            <ul className="pub-list">
              {morePubs.slice(0, 3).map((pub, i) => (
                <li key={`${pub.year}-${pub.title.substring(0,20)}`} className="pub-list-item reveal">
                  <span className="pub-item-year">{pub.year}</span>
                  <span className="pub-item-authors">{pub.authors}</span>
                  <span className="pub-item-title">{pub.title}</span>
                  <span className="pub-item-journal">{pub.journal}</span>
                </li>
              ))}
              {showAllPubs && morePubs.slice(3).map((pub, i) => (
                <li key={`${pub.year}-${pub.title.substring(0,20)}-${i}`} className="pub-list-item reveal">
                  <span className="pub-item-year">{pub.year}</span>
                  <span className="pub-item-authors">{pub.authors}</span>
                  <span className="pub-item-title">{pub.title}</span>
                  <span className="pub-item-journal">{pub.journal}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            className="show-more-btn reveal"
            onClick={() => setShowAllPubs(!showAllPubs)}
          >
            {showAllPubs ? 'Show Less' : `Show ${morePubs.length - 3} More`}
          </button>

          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Featured Research Grants</h3>
          <div className="grants-grid">
            {featuredGrants.map((g, i) => (
              <div key={i} className="grant-card reveal">
                <div className="grant-role">{g.role}</div>
                <div className="grant-title">{g.title}</div>
                <div className="grant-source">{g.source}</div>
                <div className="grant-period">{g.period}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="community" id="community">
        <div className="section-container reveal">
          <div className="section-label">Community Engagement</div>
          <div className="section-title">Making a Difference</div>
          <p className="section-desc">
            From cultural exchange programs to youth wellness initiatives, the Azwie Foundation brings research into action across four pillars of community engagement.
          </p>
        </div>
        <div className="community-content">
          <div className="community-categories">
            {communityData.map((cat) => (
              <div key={cat.key} className="community-card reveal">
                <div className="community-card-header">
                  <div className="community-card-icon">{cat.icon}</div>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
                <Carousel slides={cat.slides} interval={4500 + Math.random() * 1500} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="media" id="media">
        <div className="section-container reveal">
          <div className="section-label">Media Expos&eacute;s</div>
          <div className="section-title">In the Spotlight</div>
          <p className="section-desc">
            Media coverage, interviews, and public appearances highlighting the foundation&apos;s impact and mission.
          </p>
        </div>
        <div className="media-grid">
          {mediaItems.map((item, i) => (
            <div key={i} className="media-card reveal">
              <div className="media-card-image">
                <span>Media Photo</span>
              </div>
              <div className="media-card-body">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="media-date">{item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="section-container reveal">
          <div className="section-label">Get in Touch</div>
          <div className="section-title">Contact Us</div>
          <p className="section-desc">
            Interested in our work or looking to collaborate? We&apos;d love to hear from you.
          </p>
        </div>
        <div className="contact-inner reveal">
          <a href="mailto:Azwie.Foundation@gmail.com" className="contact-email">
            ✉ Azwie.Foundation@gmail.com
          </a>
          <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Azwie Foundation · Mount Laurel, New Jersey, USA
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
