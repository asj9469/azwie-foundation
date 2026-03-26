'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export default function Carousel({ slides, autoPlay = true, interval = 4000 }) {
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
    <div className="carousel-container">
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={i} className="carousel-slide">
            {slide.image ? (
              <img src={slide.image} alt={slide.alt || ''} />
            ) : (
              <span>{slide.placeholder || `Photo ${i + 1}`}</span>
            )}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <div className="carousel-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); handleManual(() => setCurrent(i)) }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={(e) => { e.stopPropagation(); handleManual(prev) }} aria-label="Previous">&lsaquo;</button>
            <button className="carousel-btn" onClick={(e) => { e.stopPropagation(); handleManual(next) }} aria-label="Next">&rsaquo;</button>
          </div>
        </>
      )}
    </div>
  )
}
