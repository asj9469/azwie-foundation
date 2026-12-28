'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { sectionBg, sectionCompact, sectionLabel, sectionTitle } from './sections/sectionClasses'

// Sent when a section opens, so the others close and at most one is open
const OPENED_EVENT = 'collapsible-section-opened'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Founder page section whose content opens and closes from its header.
 * Starts closed. Opens by itself when a menu link or URL (#publications) points to it.
 */
export default function CollapsibleSection({ section, title, children }) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const topBeforeToggle = useRef(null)
  const contentId = useId()
  const id = section.section_id

  const openSection = () => {
    setOpen(true)
    window.dispatchEvent(new CustomEvent(OPENED_EVENT, { detail: contentId }))
  }

  useEffect(() => {
    const closeIfOther = (e) => {
      if (e.detail !== contentId) setOpen(false)
    }
    window.addEventListener(OPENED_EVENT, closeIfOther)
    return () => window.removeEventListener(OPENED_EVENT, closeIfOther)
  }, [contentId])

  // When a section above closes, the page gets shorter. Keep the clicked header where it was on screen.
  useIsomorphicLayoutEffect(() => {
    if (topBeforeToggle.current === null) return
    const shift = buttonRef.current.getBoundingClientRect().top - topBeforeToggle.current
    topBeforeToggle.current = null
    if (Math.abs(shift) < 1) return
    const target = window.scrollY + shift
    if (window.lenis) {
      window.lenis.resize()
      window.lenis.scrollTo(target, { immediate: true, force: true })
    } else {
      window.scrollTo({ top: target, behavior: 'instant' })
    }
  }, [open])

  const handleToggle = () => {
    if (open) {
      setOpen(false)
      return
    }
    topBeforeToggle.current = buttonRef.current.getBoundingClientRect().top
    openSection()
  }

  useEffect(() => {
    if (!id) return
    const openIfTargeted = () => {
      if (window.location.hash === `#${id}`) openSection()
    }
    const onClick = (e) => {
      const link = e.target.closest?.('a[href*="#"]')
      if (link && link.getAttribute('href').split('#')[1] === id) openSection()
    }
    openIfTargeted()
    window.addEventListener('hashchange', openIfTargeted)
    // Capture phase, because the mobile menu stops clicks from bubbling up
    document.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('hashchange', openIfTargeted)
      document.removeEventListener('click', onClick, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return (
    <section className={`${sectionBg(section)} ${sectionCompact} scroll-mt-10`} id={id}>
      <div className="max-w-[1100px] mx-auto reveal">
        <h2 className="font-body">
          <button
            ref={buttonRef}
            type="button"
            className="group w-full flex items-center justify-between gap-6 text-left cursor-pointer bg-transparent border-none p-0"
            aria-expanded={open}
            aria-controls={contentId}
            onClick={handleToggle}
          >
            <span className="min-w-0">
              {section.label && <span className={sectionLabel}>{section.label}</span>}
              <span className={`${sectionTitle} !mb-0 !text-[clamp(1.45rem,2.4vw,1.9rem)]`}>{title || section.title}</span>
            </span>
            <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-green-deep/20 text-green-mid transition-colors duration-smooth ease-smooth group-hover:bg-green-deep group-hover:text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-smooth ease-smooth ${open ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>
        </h2>
      </div>
      <div id={contentId} className={open ? 'pt-6' : 'hidden'}>
        {children}
      </div>
    </section>
  )
}
