'use client'

import { useState, useEffect } from 'react'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, academicContent, showMoreBtn } from './sectionClasses'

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
    <section className={`${sectionBgCream} ${sectionBase}`} id={section.section_id}>
      <div className={`${sectionContainer} reveal`}>
        <div className={sectionLabel}>{section.label}</div>
        <div className={sectionTitle}>{section.title}</div>
      </div>
      <div className={academicContent}>
        <ul className="list-none grid gap-3">
          {shown.map((pub, i) => (
            <li key={pub.id || `${pub.year}-${i}`} className={`bg-white py-5 px-6 rounded-sm border border-[rgba(45,90,61,0.05)] transition-all duration-smooth ease-smooth text-[0.95rem] text-text-secondary leading-relaxed flex items-center justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3 hover:border-gold-pale hover:bg-[#FFFDF8] hover:shadow-soft reveal ${pub.is_azwie ? 'bg-gradient-to-br from-[rgba(197,217,164,0.08)] to-[rgba(197,217,164,0.04)] border-l-[3px] border-l-green-light' : ''}`}>
              <div className="min-w-0">
                <span className="text-[0.78rem] font-semibold text-gold tracking-[0.05em] mr-2">{pub.year}</span>
                <span className="text-[0.88rem] text-text-secondary">{pub.authors}</span>
                <span className="block font-display text-[1.05rem] font-semibold text-green-deep my-1 leading-snug">{pub.title}</span>
                <span className="block text-[0.85rem] text-text-muted italic">{pub.journal}</span>
              </div>
              {pub.is_azwie && <span className="inline-flex shrink-0 items-center whitespace-nowrap bg-gold-pale text-brown px-3 py-1 rounded-xl text-[0.75rem] font-semibold tracking-[0.04em]">Azwie Foundation</span>}
            </li>
          ))}
        </ul>
        {visible < allPubs.length && (
          <button className={showMoreBtn} onClick={handleViewMore}>
            View More
          </button>
        )}
      </div>
    </section>
  )
}
