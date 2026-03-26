'use client'

import { useState } from 'react'
import BookCoverModal from '../BookCoverModal'

export default function BooksLecturesSection({ section, books, lectures }) {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <section className="academic" id="lectures">
      <div className="section-container reveal">
        <div className="section-label reveal">{section.label}</div>
        <div className="section-title">{section.title || 'Books & Invited Lectures'}</div>
      </div>
      <div className="academic-content">
        <h3 className="subsection-title reveal">{section.static_content?.books_heading || 'Books & Book Chapters'}</h3>
        <div className="books-grid">
          {(books || []).map((b, i) => (
            <div
              key={b.id || i}
              className={`book-card reveal${b.cover_image ? ' book-card--has-cover' : ''}`}
              onClick={() => setSelectedBook(b)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedBook(b) } }}
            >
              <div className="book-card-content">
                <div className="book-type">{b.type}</div>
                <div className="book-title">
                  {b.title}
                  {b.type === 'Book Chapter' && b.book_title && <>, {b.book_title}</>}
                  {b.edition && <> ({b.edition} ed.)</>}
                </div>
                <div className="book-publisher">
                  {b.publisher && <>{b.publisher}</>}
                  {b.publisher && b.year && ', '}
                  {b.year}
                </div>
              </div>
              {b.cover_image && (
                <img className="book-card-thumb" src={b.cover_image} alt={`Cover of ${b.title}`} />
              )}
            </div>
          ))}
        </div>

        <h3 className="subsection-title reveal" style={{ marginTop: '3rem' }}>{section.static_content?.lectures_heading || 'Invited Lectures'}</h3>
        <div className="lectures-list">
          {(lectures || []).map((l, i) => (
            <div key={l.id || i} className="lecture-item reveal">
              <span className="lecture-year">{l.date || l.year}</span>
              <span className="lecture-title">{l.title}</span>
              <span className="lecture-venue">{l.venue}</span>
            </div>
          ))}
        </div>
      </div>

      {selectedBook && (
        <BookCoverModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </section>
  )
}
