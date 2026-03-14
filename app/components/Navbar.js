'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import TreeIcon from './TreeIcon'

const mainNavItems = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Community', href: '#community' },
  { label: 'Media', href: '#media' },
  { label: 'Contact', href: '#contact' },
]

const founderNavItems = [
  { label: 'Education', href: '#education' },
  { label: 'Appointments', href: '#appointments' },
  { label: 'Publications', href: '#publications' },
  { label: 'Grants', href: '#grants' },
  { label: 'Awards', href: '#awards' },
  { label: 'Service', href: '#service' },
]

export default function Navbar({ variant = 'main' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [mobileOpen])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    if (window.lenis) {
      window.lenis.scrollTo(el)
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const hashItems = variant === 'main' ? mainNavItems : founderNavItems

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {variant === 'main' ? (
        <a href="#hero" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
          Azwie Foundation
        </a>
      ) : (
        <Link href="/" className="nav-logo">
          Azwie Foundation
        </Link>
      )}

      <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        {variant === 'founder' && (
          <li>
            <Link href="/" className="back-link" onClick={() => setMobileOpen(false)}>
              &larr; Foundation Home
            </Link>
          </li>
        )}

        {hashItems.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(item.href.replace('#', ''))
              }}
            >
              {item.label}
            </a>
          </li>
        ))}

        {variant === 'main' && (
          <li>
            <Link href="/founder" className="founder-nav-link" onClick={() => setMobileOpen(false)}>
              Our Founder &rarr;
            </Link>
          </li>
        )}
      </ul>

      <button
        className="mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span style={mobileOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
        <span style={mobileOpen ? { opacity: 0 } : {}} />
        <span style={mobileOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
      </button>
    </nav>
  )
}
