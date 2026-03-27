'use client'

import { useState, useEffect } from 'react'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, sectionCount, academicContent, showMoreBtn, subsectionTitle } from './sectionClasses'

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
    <section className={`${sectionBgCream} ${sectionBase}`} id="awards">
      <div className={`${sectionContainer} reveal`}>
        <div className={sectionLabel}>{section.label || 'Recognition'}</div>
        <div className={sectionTitle}>{section.title || 'Awards & Honors'} <span className={sectionCount}>{allAwards.length}</span></div>
      </div>
      <div className={academicContent}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
          {shownAwards.map((a, i) => (
            <div key={a.id || i} className="bg-white rounded-md py-5 px-6 shadow-card border border-[rgba(45,90,61,0.06)] border-l-4 border-l-gold transition-all duration-smooth ease-smooth hover:-translate-y-[3px] hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale hover:border-l-gold reveal">
              <div className="text-[0.75rem] font-semibold text-gold uppercase tracking-[0.1em] mb-1">{a.year}</div>
              <div className="font-display text-[1.05rem] font-semibold text-green-deep leading-snug mb-1">{a.title}</div>
              <div className="text-[0.85rem] text-text-muted">{a.source}</div>
            </div>
          ))}
        </div>
        {awardsVisible < allAwards.length && (
          <button className={showMoreBtn} onClick={() => handleViewMore(allAwards.length, setAwardsVisible)}>
            View More
          </button>
        )}

        <h3 className={`${subsectionTitle} reveal mt-12`}>
          {section.static_content?.fellowships_heading || 'Fellowships & Scholarships'} <span className={sectionCount}>{allFellowships.length}</span>
        </h3>
        <div className="flex flex-col gap-2.5">
          {shownFellowships.map((f, i) => (
            <div key={f.id || i} className="flex items-baseline gap-4 py-3 px-5 bg-white rounded-sm border border-[rgba(45,90,61,0.05)] transition-all duration-smooth ease-smooth hover:border-gold-pale hover:bg-[#FFFDF8] max-md:flex-col max-md:gap-1 reveal">
              <span className="text-[0.78rem] font-semibold text-gold whitespace-nowrap min-w-[70px]">{f.year}</span>
              <span className="font-medium text-[0.95rem] text-text-primary flex-1">{f.title}</span>
              <span className="text-[0.85rem] text-text-muted whitespace-nowrap max-md:whitespace-normal">{f.source}</span>
            </div>
          ))}
        </div>
        {fellowshipsVisible < allFellowships.length && (
          <button className={showMoreBtn} onClick={() => handleViewMore(allFellowships.length, setFellowshipsVisible)}>
            View More
          </button>
        )}
      </div>
    </section>
  )
}
