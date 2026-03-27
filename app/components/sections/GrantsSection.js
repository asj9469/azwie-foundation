'use client'

import { useState, useEffect } from 'react'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, sectionCount, academicContent, showMoreBtn } from './sectionClasses'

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

  return (
    <section className={`${section.background === 'white' ? 'bg-white' : sectionBgCream} ${sectionBase}`} id="grants">
      <div className={`${sectionContainer} reveal`}>
        <div className={sectionLabel}>{section.label || 'Research Funding'}</div>
        <div className={sectionTitle}>{section.title || 'Research Grants'} <span className={sectionCount}>{allGrants.length}</span></div>
      </div>
      <div className={academicContent}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 mt-8">
          {shown.map((g, i) => (
            <div key={g.id || i} className="bg-white rounded-md p-6 shadow-card border border-[rgba(45,90,61,0.06)] transition-all duration-smooth ease-smooth hover:-translate-y-[3px] hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal">
              <div className="text-[0.75rem] font-semibold text-gold uppercase tracking-[0.1em] mb-1.5">{g.role}</div>
              <div className="font-display text-[1.1rem] font-semibold text-green-deep mb-2 leading-snug">{g.title}</div>
              <div className="text-[0.88rem] text-text-muted">{g.source}</div>
              <div className="text-[0.82rem] text-text-muted mt-1.5">{g.period}</div>
            </div>
          ))}
        </div>
        {visible < allGrants.length && (
          <button className={showMoreBtn} onClick={() => {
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
