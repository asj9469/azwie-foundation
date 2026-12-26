'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export default function Carousel({ slides, autoPlay = true, interval = 3000 }) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (autoPlay && slides.length > 1) {
      timerRef.current = setInterval(next, interval)
      return () => clearInterval(timerRef.current)
    }
  }, [autoPlay, interval, next, slides.length])

  const handleManual = (fn) => {
    clearInterval(timerRef.current)
    fn()
    if (autoPlay) {
      timerRef.current = setInterval(next, interval)
    }
  }

  return (
    <div className="carousel-container relative w-full overflow-hidden rounded-b-lg">
      <div className="flex transition-transform duration-[600ms] ease-smooth" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={i} className="min-w-full aspect-video bg-gradient-to-br from-green-mist to-cream-dark flex items-center justify-center font-display text-green-mid text-base italic relative">
            {slide.image ? (
              <img src={slide.image} alt={slide.alt || ''} className="w-full h-full object-cover" />
            ) : (
              <span>{slide.placeholder || `Photo ${i + 1}`}</span>
            )}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-[5]">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`h-2 rounded-full border-none cursor-pointer transition-all duration-smooth ease-smooth p-0 ${i === current ? 'bg-white w-5 rounded' : 'bg-white/50 w-2'}`}
                onClick={(e) => { e.stopPropagation(); handleManual(() => setCurrent(i)) }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="absolute bottom-3 right-3 flex gap-1.5 z-[5]">
            <button className="w-8 h-8 rounded-full border-none bg-white/85 text-green-deep cursor-pointer flex items-center justify-center text-[0.85rem] transition-all duration-smooth ease-smooth backdrop-blur-sm hover:bg-white hover:scale-110" onClick={(e) => { e.stopPropagation(); handleManual(prev) }} aria-label="Previous">&lsaquo;</button>
            <button className="w-8 h-8 rounded-full border-none bg-white/85 text-green-deep cursor-pointer flex items-center justify-center text-[0.85rem] transition-all duration-smooth ease-smooth backdrop-blur-sm hover:bg-white hover:scale-110" onClick={(e) => { e.stopPropagation(); handleManual(next) }} aria-label="Next">&rsaquo;</button>
          </div>
        </>
      )}
    </div>
  )
}
