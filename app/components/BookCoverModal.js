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
    <div className="book-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="book-modal" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="book-modal-close" onClick={onClose} aria-label="Close">&times;</button>

        {book.cover_image && (
          <div className="book-modal-image">
            <img src={book.cover_image} alt={`Cover of ${book.title}`} />
          </div>
        )}

        <div className="book-modal-info">
          {book.type && <span className="book-modal-type">{book.type}</span>}
          <h3 className="book-modal-title">{book.title}</h3>
          {book.authors && <p className="book-modal-authors">{book.authors}</p>}
          {book.publisher && (
            <p className="book-modal-publisher">
              {book.location && <>{book.location}: </>}{book.publisher}
            </p>
          )}
          {book.year && <p className="book-modal-year">{book.year}</p>}
          {book.isbn && <p className="book-modal-isbn">ISBN: {book.isbn}</p>}
        </div>
      </div>
    </div>
  )
}
