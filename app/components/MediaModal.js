'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

function getImages(item) {
  if (item.images && item.images.length > 0) return item.images
  if (item.image_url) return [{ image_url: item.image_url, alt_text: item.title }]
  return []
}

export default function MediaModal({ item, onClose }) {
  const closeRef = useRef(null)
  const images = getImages(item)
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % images.length)
  }, [images.length])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    function handleKey(e) {
      if (e.key === 'Escape') onClose()
      if (images.length > 1) {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') prev()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose, images.length, next, prev])

  useEffect(() => {
    if (images.length > 1) {
      timerRef.current = setInterval(next, 5000)
      return () => clearInterval(timerRef.current)
    }
  }, [images.length, next])

  const handleManual = (fn) => {
    clearInterval(timerRef.current)
    fn()
    if (images.length > 1) {
      timerRef.current = setInterval(next, 5000)
    }
  }

  if (!item) return null

  return (
    <div className="media-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="media-modal" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="media-modal-close" onClick={onClose} aria-label="Close">&times;</button>

        {images.length > 0 && (
          <div className="media-modal-carousel">
            <div className="media-modal-track" style={{ transform: `translateX(-${current * 100}%)` }}>
              {images.map((img, i) => (
                <div key={i} className="media-modal-slide">
                  <img src={img.image_url} alt={img.alt_text || item.title} />
                </div>
              ))}
            </div>
            {images.length > 1 && (
              <>
                <div className="media-modal-dots">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      className={`media-modal-dot ${i === current ? 'active' : ''}`}
                      onClick={() => handleManual(() => setCurrent(i))}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="media-modal-nav">
                  <button className="media-modal-nav-btn" onClick={() => handleManual(prev)} aria-label="Previous">&lsaquo;</button>
                  <button className="media-modal-nav-btn" onClick={() => handleManual(next)} aria-label="Next">&rsaquo;</button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="media-modal-info">
          {item.date && <span className="media-modal-date">{item.date}</span>}
          <h3 className="media-modal-title">{item.title}</h3>
          {item.description && <p className="media-modal-desc">{item.description}</p>}
          {item.link_url && (
            <a href={item.link_url} target="_blank" rel="noopener noreferrer" className="media-modal-link">
              View Source &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
