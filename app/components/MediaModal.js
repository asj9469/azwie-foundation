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
  const [current, setCurrent] = useState(images.length > 1 ? 1 : 0)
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

  if (!item) return null

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[2000] bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="flex items-center justify-center min-h-full p-8">
      <div className="bg-white rounded-lg max-w-[560px] w-full shadow-[0_20px_60px_rgba(0,0,0,0.25)] relative animate-slideUp" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="absolute top-3 right-3 w-9 h-9 rounded-full border-none bg-black/35 text-white text-[1.4rem] cursor-pointer flex items-center justify-center transition-all duration-smooth ease-smooth z-10 hover:bg-black/55" onClick={onClose} aria-label="Close">&times;</button>

        {images.length > 0 && (
          <div className="relative w-full overflow-hidden rounded-t-lg bg-gradient-to-br from-cream to-cream-dark">
            <img
              key={current}
              src={images[current].image_url}
              alt={images[current].alt_text || item.title}
              className="w-full h-auto block animate-fadeIn"
            />
            {images.length > 1 && (
              <>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-[5]">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      className={`h-2 rounded-full border-none cursor-pointer transition-all duration-smooth ease-smooth p-0 ${i === current ? 'bg-white w-5 rounded' : 'bg-white/50 w-2'}`}
                      onClick={() => setCurrent(i)}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-2.5 pointer-events-none z-[5]">
                  <button className="w-10 h-10 rounded-full border-none bg-black/50 text-white cursor-pointer flex items-center justify-center text-[1.4rem] font-bold transition-all duration-smooth ease-smooth backdrop-blur-sm pointer-events-auto hover:bg-black/70 hover:scale-110 shadow-lg" onClick={prev} aria-label="Previous">&lsaquo;</button>
                  <button className="w-10 h-10 rounded-full border-none bg-black/50 text-white cursor-pointer flex items-center justify-center text-[1.4rem] font-bold transition-all duration-smooth ease-smooth backdrop-blur-sm pointer-events-auto hover:bg-black/70 hover:scale-110 shadow-lg" onClick={next} aria-label="Next">&rsaquo;</button>
                </div>
              </>
            )}
          </div>
        )}

        <div className="px-8 pt-6 pb-8">
          {item.date && <span className="inline-block text-[0.75rem] font-semibold text-gold uppercase tracking-[0.1em] mb-2">{item.date}</span>}
          <h3 className="font-display text-[1.3rem] font-semibold text-green-deep leading-tight mb-2.5">{item.title}</h3>
          {item.description && <p className="text-[0.92rem] text-text-secondary leading-[1.7] mb-3">{item.description}</p>}
          {item.link_url && (
            <a href={item.link_url} target="_blank" rel="noopener noreferrer" className="inline-block text-[0.88rem] font-semibold text-gold no-underline transition-colors duration-smooth ease-smooth hover:text-green-deep">
              View Source &rarr;
            </a>
          )}
        </div>
      </div>
      </div>
    </div>
  )
}
