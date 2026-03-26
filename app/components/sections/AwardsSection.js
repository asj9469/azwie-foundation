'use client'

import { useState, useEffect } from 'react'

const MOBILE_LIMIT = 3
const DESKTOP_LIMIT = 6

export default function AwardsSection({ section, awards, fellowships }) {
  const [isMobile, setIsMobile] = useState(false)
  const [awardsVisible, setAwardsVisible] = useState(DESKTOP_LIMIT)
  const [fellowshipsVisible, setFellowshipsVisible] = useState(DESKTOP_LIMIT)

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)')
    const initial = mql.matches ? MOBILE_LIMIT : DESKTOP_LIMIT
    setIsMobile(mql.matches)
    setAwardsVisible(initial)
    setFellowshipsVisible(initial)
    const handler = (e) => {
      const limit = e.matches ? MOBILE_LIMIT : DESKTOP_LIMIT
      setIsMobile(e.matches)
      setAwardsVisible(limit)
      setFellowshipsVisible(limit)
    }
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  const allAwards = awards || []
  const allFellowships = fellowships || []
  const shownAwards = allAwards.slice(0, awardsVisible)
  const shownFellowships = allFellowships.slice(0, fellowshipsVisible)

  function handleViewMore(total, setter) {
    const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT
    setter((prev) => Math.min(prev + limit, total))
  }

  return (
    <section className="academic" id="awards">
      <div className="section-container reveal">
        <div className="section-label">{section.label || 'Recognition'}</div>
        <div className="section-title">{section.title || 'Awards & Honors'} <span className="section-count">{allAwards.length}</span></div>
      </div>
      <div className="academic-content">
        <div className="awards-grid">
          {shownAwards.map((a, i) => (
            <div key={a.id || i} className="award-card reveal">
              <div className="award-year">{a.year}</div>
              <div className="award-title">{a.title}</div>
              <div className="award-source">{a.source}</div>
            </div>
          ))}
        </div>
        {awardsVisible < allAwards.length && (
          <button className="show-more-btn" onClick={() => handleViewMore(allAwards.length, setAwardsVisible)}>
            View More
          </button>
        )}

        <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>
          {section.static_content?.fellowships_heading || 'Fellowships & Scholarships'} <span className="section-count">{allFellowships.length}</span>
        </h3>
        <div className="fellowships-list">
          {shownFellowships.map((f, i) => (
            <div key={f.id || i} className="fellowship-item reveal">
              <span className="fellowship-year">{f.year}</span>
              <span className="fellowship-title">{f.title}</span>
              <span className="fellowship-source">{f.source}</span>
            </div>
          ))}
        </div>
        {fellowshipsVisible < allFellowships.length && (
          <button className="show-more-btn" onClick={() => handleViewMore(allFellowships.length, setFellowshipsVisible)}>
            View More
          </button>
        )}
      </div>
    </section>
  )
}
