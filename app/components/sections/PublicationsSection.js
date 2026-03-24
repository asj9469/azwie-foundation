'use client'

import { useState, useEffect } from 'react'

const MOBILE_LIMIT = 3
const DESKTOP_LIMIT = 6

export default function PublicationsSection({ section, publications }) {
  const [isMobile, setIsMobile] = useState(false)
  const [visible, setVisible] = useState(DESKTOP_LIMIT)

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)')
    setIsMobile(mql.matches)
    setVisible(mql.matches ? MOBILE_LIMIT : DESKTOP_LIMIT)
    const handler = (e) => {
      setIsMobile(e.matches)
      setVisible(e.matches ? MOBILE_LIMIT : DESKTOP_LIMIT)
    }
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  const allPubs = publications || []
  const shown = allPubs.slice(0, visible)

  function handleViewMore() {
    const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT
    setVisible((prev) => Math.min(prev + limit, allPubs.length))
  }

  return (
    <section className="academic" id="publications">
      <div className="section-container reveal">
        <div className="section-label">{section.label || 'Research & Publications'}</div>
        <div className="section-title">{section.title || 'Publications'} <span className="section-count">{allPubs.length}</span></div>
      </div>
      <div className="academic-content">
        <ul className="pub-list">
          {shown.map((pub, i) => (
            <li key={pub.id || `${pub.year}-${i}`} className={`pub-list-item reveal${pub.is_azwie ? ' pub-list-item--azwie' : ''}`}>
              <span className="pub-item-year">{pub.year}</span>
              <span className="pub-item-authors">{pub.authors}</span>
              <span className="pub-item-title">{pub.title}</span>
              <span className="pub-item-journal">{pub.journal}</span>
              {pub.is_azwie && <span className="azwie-badge">Azwie Foundation</span>}
            </li>
          ))}
        </ul>
        {visible < allPubs.length && (
          <button className="show-more-btn" onClick={handleViewMore}>
            View More
          </button>
        )}
      </div>
    </section>
  )
}
