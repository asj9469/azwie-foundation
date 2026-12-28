'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const mainNavItems = [
  { label: 'About', href: '#about' },
  { label: 'Founder', href: '#founder' },
  { label: 'Community', href: '#community' },
  { label: 'Research', href: '#research' },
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

export default function Navbar({ variant = 'main', navItems }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      // Calculate scrollbar width
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = `${scrollbarWidth}px`
    } else {
      document.body.style.overflow = 'unset'
      document.body.style.paddingRight = '0px'
    }
    return () => {
      document.body.style.overflow = 'unset'
      document.body.style.paddingRight = '0px'
    }
  }, [mobileOpen])

  const scrollTo = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    // Wait a frame so a collapsed section can open first, then scroll using the new page height
    requestAnimationFrame(() => {
      if (window.lenis) {
        window.lenis.resize()
        window.lenis.scrollTo(el, { offset: -(parseFloat(getComputedStyle(el).scrollMarginTop) || 0) })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    })
  }

  const defaultItems = variant === 'main' ? mainNavItems : founderNavItems
  const hashItems = navItems && navItems.length > 0 ? navItems : defaultItems

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] px-12 py-4 flex items-center justify-center max-md:justify-end transition-all duration-smooth ease-smooth max-md:px-6 ${scrolled ? 'bg-[rgba(250,246,240,0.92)] backdrop-blur-[20px] shadow-[0_1px_20px_rgba(45,90,61,0.06)] py-[0.7rem]' : 'bg-transparent'}`}>
<ul className="hidden md:flex gap-9 list-none items-center">
          {variant === 'founder' && (
            <li>
              <Link href="/" className="!text-green-mid !font-semibold nav-link-underline no-underline text-[0.92rem] tracking-[0.04em] uppercase transition-colors duration-smooth ease-smooth hover:!text-green-deep">
                Home
              </Link>
            </li>
          )}

          {hashItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="nav-link-underline no-underline text-text-secondary text-[0.92rem] font-medium tracking-[0.04em] uppercase transition-colors duration-smooth ease-smooth hover:text-green-deep"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(item.href.replace('#', ''))
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="hidden max-md:block md:hidden bg-none border-none cursor-pointer p-2 z-[1001] relative"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-green-deep my-[5px] rounded-sm transition-all duration-smooth ease-smooth ${mobileOpen ? 'rotate-45 translate-x-[5px] translate-y-[5px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-green-deep my-[5px] rounded-sm transition-all duration-smooth ease-smooth ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-green-deep my-[5px] rounded-sm transition-all duration-smooth ease-smooth ${mobileOpen ? '-rotate-45 translate-x-[5px] -translate-y-[5px]' : ''}`} />
        </button>
      </nav>

      {mobileOpen && (
        <div className="flex fixed inset-0 bg-cream flex-col items-center justify-center gap-8 z-[1500] list-none" onClick={() => setMobileOpen(false)}>
          <button
            className="absolute top-4 right-6 bg-none border-none cursor-pointer w-7 h-7 p-0"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <span className="block w-6 h-0.5 bg-green-deep rounded-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45" />
            <span className="block w-6 h-0.5 bg-green-deep rounded-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45" />
          </button>
          <ul className="list-none flex flex-col items-center gap-8 p-0 m-0" onClick={(e) => e.stopPropagation()}>
            {variant === 'founder' && (
              <li>
                <Link href="/" className="!text-green-mid !font-semibold no-underline text-[1.2rem] tracking-[0.04em] uppercase transition-colors duration-smooth ease-smooth hover:text-green-deep" onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
              </li>
            )}

            {hashItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="no-underline text-text-secondary text-[1.2rem] font-medium tracking-[0.04em] uppercase transition-colors duration-smooth ease-smooth hover:text-green-deep"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.href.replace('#', ''))
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
