'use client'

import { useState, useEffect } from 'react'

const MOBILE_LIMIT = 3
const DESKTOP_LIMIT = 6

export default function GrantsSection({ section, grants }) {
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

  const allGrants = (grants || []).sort((a, b) => {
    const partsA = a.period.split('–').map((p) => p.trim())
    const partsB = b.period.split('–').map((p) => p.trim())
    const yearA = parseInt(partsA[partsA.length - 1])
    const yearB = parseInt(partsB[partsB.length - 1])
    return yearB - yearA
  })
  const shown = allGrants.slice(0, visible)

  const bgStyle = section.background === 'white' ? { background: 'var(--white)' } : undefined

  return (
    <section className="academic" id="grants" style={bgStyle}>
      <div className="section-container reveal">
        <div className="section-label">{section.label || 'Research Funding'}</div>
        <div className="section-title">{section.title || 'Research Grants'} <span className="section-count">{allGrants.length}</span></div>
      </div>
      <div className="academic-content">
        <div className="grants-grid">
          {shown.map((g, i) => (
            <div key={g.id || i} className="grant-card reveal">
              <div className="grant-role">{g.role}</div>
              <div className="grant-title">{g.title}</div>
              <div className="grant-source">{g.source}</div>
              <div className="grant-period">{g.period}</div>
            </div>
          ))}
        </div>
        {visible < allGrants.length && (
          <button className="show-more-btn" onClick={() => {
            const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT
            setVisible((prev) => Math.min(prev + limit, allGrants.length))
          }}>
            View More
          </button>
        )}
      </div>
    </section>
  )
}
