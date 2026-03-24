'use client'

export default function ScrollLink({ href, className, children, style }) {
  const handleClick = (e) => {
    e.preventDefault()
    const target = href.replace('#', '')
    const el = document.getElementById(target)
    if (!el) return
    if (window.lenis) {
      window.lenis.scrollTo(el)
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className} style={style}>
      {children}
    </a>
  )
}
