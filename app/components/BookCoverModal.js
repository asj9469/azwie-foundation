'use client'

import { useEffect, useRef } from 'react'

export default function BookCoverModal({ book, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  if (!book) return null

  return (
    <div className="fixed inset-0 z-[2000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-8 animate-fadeIn max-md:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="bg-white rounded-lg max-w-[480px] w-full max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,0,0,0.25)] relative animate-slideUp max-md:max-w-full" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="absolute top-3 right-3 w-9 h-9 rounded-full border-none bg-black/[0.06] text-text-secondary text-[1.4rem] cursor-pointer flex items-center justify-center transition-all duration-smooth ease-smooth z-[1] hover:bg-black/[0.12] hover:text-text-primary" onClick={onClose} aria-label="Close">&times;</button>

        {book.cover_image && (
          <div className="bg-gradient-to-br from-cream to-cream-dark p-8 flex items-center justify-center rounded-t-lg max-md:p-6">
            <img src={book.cover_image} alt={`Cover of ${book.title}`} className="max-h-80 max-w-full object-contain rounded shadow-[0_4px_20px_rgba(0,0,0,0.15)] max-md:max-h-60" />
          </div>
        )}

        <div className="px-8 pt-6 pb-8 max-md:px-6 max-md:pt-5 max-md:pb-6">
          {book.type && <span className="inline-block text-[0.72rem] font-semibold text-gold uppercase tracking-[0.1em] mb-2">{book.type}</span>}
          <h3 className="font-display text-[1.3rem] font-semibold text-green-deep leading-tight mb-2.5">{book.title}</h3>
          {book.authors && <p className="text-[0.92rem] text-text-primary font-medium mb-1">{book.authors}</p>}
          {book.publisher && (
            <p className="text-[0.88rem] text-text-secondary mb-1">
              {book.location && <>{book.location}: </>}{book.publisher}
            </p>
          )}
          {book.year && <p className="text-[0.85rem] text-text-muted mb-1">{book.year}</p>}
          {book.isbn && <p className="text-[0.82rem] text-text-muted italic">ISBN: {book.isbn}</p>}
        </div>
      </div>
    </div>
  )
}
