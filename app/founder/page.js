'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  academicAppointments,
  globalExperience,
  educationData,
  featuredPubs,
  morePubs,
  featuredGrants,
  moreGrants,
  awards,
  fellowships,
  books,
  lectures,
  professionalService,
} from '../data/academic'

const MOBILE_LIMIT = 3
const DESKTOP_LIMIT = 6

export default function FounderPage() {
  const [isMobile, setIsMobile] = useState(false)
  const [pubsVisible, setPubsVisible] = useState(DESKTOP_LIMIT)
  const [grantsVisible, setGrantsVisible] = useState(DESKTOP_LIMIT)
  const [awardsVisible, setAwardsVisible] = useState(DESKTOP_LIMIT)
  const [fellowshipsVisible, setFellowshipsVisible] = useState(DESKTOP_LIMIT)

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)')
    const isMobileInitial = mql.matches
    setIsMobile(isMobileInitial)

    // Reset visible counts based on initial viewport
    const initialLimit = isMobileInitial ? MOBILE_LIMIT : DESKTOP_LIMIT
    setPubsVisible(initialLimit)
    setGrantsVisible(initialLimit)
    setAwardsVisible(initialLimit)
    setFellowshipsVisible(initialLimit)

    const handler = (e) => {
      setIsMobile(e.matches)
      const newLimit = e.matches ? MOBILE_LIMIT : DESKTOP_LIMIT
      setPubsVisible(newLimit)
      setGrantsVisible(newLimit)
      setAwardsVisible(newLimit)
      setFellowshipsVisible(newLimit)
    }
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const lenis = new Lenis()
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

    // Only observe elements that don't already have the 'visible' class
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pubsVisible, grantsVisible, awardsVisible, fellowshipsVisible])

  const allPubs = [...featuredPubs, ...morePubs]
  const allGrants = [...featuredGrants, ...moreGrants].sort((a, b) => {
    const partsA = a.period.split('–').map(p => p.trim())
    const partsB = b.period.split('–').map(p => p.trim())
    const yearA = parseInt(partsA[partsA.length - 1])
    const yearB = parseInt(partsB[partsB.length - 1])
    return yearB - yearA
  })

  const shownPubs = allPubs.slice(0, pubsVisible)
  const shownGrants = allGrants.slice(0, grantsVisible)
  const shownAwards = awards.slice(0, awardsVisible)
  const shownFellowships = fellowships.slice(0, fellowshipsVisible)

  function handleViewMore(total, current, setter) {
    const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT
    setter((prev) => Math.min(prev + limit, total))
  }

  function remaining(total, current) {
    const left = total - current
    return total > 10 ? Math.min(MOBILE_LIMIT, left) : left
  }

  return (
    <>
      <Navbar variant="founder" />

      {/* FOUNDER HERO */}
      <section className="founder-hero" id="hero">
        <div className="founder-hero-content">
          <div className="founder-hero-photo">
            <span>Photo</span>
          </div>
          <div className="founder-hero-text">
            <div className="section-label">Our Founder</div>
            <h1 className="founder-hero-name">Dr. Ji-Young An</h1>
            <p className="founder-hero-title">PhD, MPH, BSN</p>
            <p className="founder-hero-intro">
              A distinguished researcher and educator with decades of experience across five major universities and global health organizations including the WHO. Dr. An&apos;s work spans health informatics, public health, nursing science, and healthcare design.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education" id="education">
        <div className="section-container reveal">
          <div className="section-label">Education</div>
          <div className="section-title">Academic Background</div>
        </div>
        <div className="edu-timeline reveal">
          {educationData.map((edu, i) => (
            <div key={i} className={`edu-item${edu.current ? ' edu-item--current' : ''}`}>
              <div className="edu-degree">{edu.degree}</div>
              <div className="edu-school">{edu.school}</div>
              <div className="edu-year">{edu.year}</div>
              {edu.note && <div className="edu-note">{edu.note}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ACADEMIC APPOINTMENTS & GLOBAL EXPERIENCE */}
      <section className="appointments-section" id="appointments">
        <div className="section-container reveal">
          <div className="section-label">Academic Activities</div>
          <div className="section-title">Academic Appointments<br />&amp; Global Experience</div>
        </div>
        <div className="academic-cols">
          <div className="reveal">
            <h3 className="academic-col-title">Academic Appointments</h3>
            <div className="appointments-list">
              {academicAppointments.map((item, i) => (
                <div key={i} className="appointment-item">
                  <div className="univ-icon">{item.icon}</div>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal">
            <h3 className="academic-col-title">Global Experience</h3>
            <div className="global-list">
              {globalExperience.map((item, i) => (
                <div key={i} className="global-item">
                  <div className="org-name">{item.name}</div>
                  <div className="org-abbr">{item.abbr}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section className="academic" id="publications">
        <div className="section-container reveal">
          <div className="section-label">Research &amp; Publications</div>
          <div className="section-title">Publications <span className="section-count">{allPubs.length}</span></div>
        </div>
        <div className="academic-content">
          <ul className="pub-list">
            {shownPubs.map((pub, i) => (
              <li key={`${pub.year}-${pub.title.substring(0,20)}-${i}`} className={`pub-list-item reveal${pub.azwie ? ' pub-list-item--azwie' : ''}`}>
                <span className="pub-item-year">{pub.year}</span>
                <span className="pub-item-authors">{pub.authors}</span>
                <span className="pub-item-title">{pub.title}</span>
                <span className="pub-item-journal">{pub.journal}</span>
                {pub.azwie && <span className="azwie-badge">Azwie Foundation</span>}
              </li>
            ))}
          </ul>
          {pubsVisible < allPubs.length && (
            <button className="show-more-btn" onClick={() => handleViewMore(allPubs.length, pubsVisible, setPubsVisible)}>
              View More
            </button>
          )}
        </div>
      </section>

      {/* RESEARCH GRANTS */}
      <section className="academic" id="grants" style={{ background: 'var(--white)' }}>
        <div className="section-container reveal">
          <div className="section-label">Research Funding</div>
          <div className="section-title">Research Grants <span className="section-count">{allGrants.length}</span></div>
        </div>
        <div className="academic-content">
          <div className="grants-grid">
            {shownGrants.map((g, i) => (
              <div key={i} className="grant-card reveal">
                <div className="grant-role">{g.role}</div>
                <div className="grant-title">{g.title}</div>
                <div className="grant-source">{g.source}</div>
                <div className="grant-period">{g.period}</div>
              </div>
            ))}
          </div>
          {grantsVisible < allGrants.length && (
            <button className="show-more-btn" onClick={() => handleViewMore(allGrants.length, grantsVisible, setGrantsVisible)}>
              View More
            </button>
          )}
        </div>
      </section>

      {/* AWARDS & HONORS */}
      <section className="academic" id="awards">
        <div className="section-container reveal">
          <div className="section-label">Recognition</div>
          <div className="section-title">Awards &amp; Honors <span className="section-count">{awards.length}</span></div>
        </div>
        <div className="academic-content">
          <div className="awards-grid">
            {shownAwards.map((a, i) => (
              <div key={i} className="award-card reveal">
                <div className="award-year">{a.year}</div>
                <div className="award-title">{a.title}</div>
                <div className="award-source">{a.source}</div>
              </div>
            ))}
          </div>
          {awardsVisible < awards.length && (
            <button className="show-more-btn" onClick={() => handleViewMore(awards.length, awardsVisible, setAwardsVisible)}>
              View More
            </button>
          )}

          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Fellowships &amp; Scholarships <span className="section-count">{fellowships.length}</span></h3>
          <div className="fellowships-list">
            {shownFellowships.map((f, i) => (
              <div key={i} className="fellowship-item reveal">
                <span className="fellowship-year">{f.year}</span>
                <span className="fellowship-title">{f.title}</span>
                <span className="fellowship-source">{f.source}</span>
              </div>
            ))}
          </div>
          {fellowshipsVisible < fellowships.length && (
            <button className="show-more-btn" onClick={() => handleViewMore(fellowships.length, fellowshipsVisible, setFellowshipsVisible)}>
              View More
            </button>
          )}
        </div>
      </section>

      {/* BOOKS & INVITED LECTURES */}
      <section className="academic" id="lectures">
        <div className="section-container reveal">
          <div className="section-label">Scholarship</div>
          <div className="section-title">Books &amp; Invited Lectures</div>
        </div>
        <div className="academic-content">
          <h3 className="subsection-title reveal">Books &amp; Book Chapters</h3>
          <div className="books-grid">
            {books.map((b, i) => (
              <div key={i} className="book-card reveal">
                <div className="book-type">{b.type}</div>
                <div className="book-title">{b.title}</div>
                <div className="book-publisher">{b.publisher}, {b.year}</div>
              </div>
            ))}
          </div>

          <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>Invited Lectures</h3>
          <div className="lectures-list">
            {lectures.map((l, i) => (
              <div key={i} className="lecture-item reveal">
                <span className="lecture-year">{l.year}</span>
                <span className="lecture-title">{l.title}</span>
                <span className="lecture-venue">{l.venue}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL SERVICE */}
      <section className="academic" id="service" style={{ background: 'var(--white)' }}>
        <div className="section-container reveal">
          <div className="section-label">Service</div>
          <div className="section-title">Professional Service</div>
        </div>
        <div className="academic-content">
          <h4 className="service-subtitle reveal">Editorial Boards</h4>
          <div className="service-boards">
            {professionalService.editorialBoards.map((eb, i) => (
              <div key={i} className="fellowship-item reveal">
                <span className="fellowship-title">{eb.journal}</span>
                <span className="fellowship-source">{eb.period}</span>
              </div>
            ))}
          </div>

          <h4 className="service-subtitle reveal">Journal Reviewer</h4>
          <div className="service-pills reveal">
            {professionalService.reviewerJournals.map((j, i) => (
              <span key={i} className="focus-pill">
                <span className="focus-dot" />
                {j}
              </span>
            ))}
          </div>

          <h4 className="service-subtitle reveal">Committee Memberships</h4>
          <div className="lectures-list">
            {professionalService.committees.map((c, i) => (
              <div key={i} className="lecture-item reveal">
                <span className="lecture-year">{c.year}</span>
                <span className="lecture-title">{c.title}</span>
                <span className="lecture-venue">{c.org}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
