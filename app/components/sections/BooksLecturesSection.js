'use client'

import { useState } from 'react'
import BookCoverModal from '../BookCoverModal'
import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle, academicContent, subsectionTitle } from './sectionClasses'

export default function BooksLecturesSection({ section, books, lectures }) {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id="lectures">
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={sectionTitle}>{section.title || 'Books & Invited Lectures'}</div>
      </div>
      <div className={academicContent}>
        <h3 className={`${subsectionTitle} reveal`}>{section.static_content?.books_heading || 'Books & Book Chapters'}</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 max-md:grid-cols-1">
          {(books || []).map((b, i) => (
            <div
              key={b.id || i}
              className={`card-left-accent-gold bg-white rounded-md p-6 shadow-card border border-[rgba(45,90,61,0.06)] transition-all duration-smooth ease-smooth cursor-pointer hover:-translate-y-[3px] hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal ${b.cover_image ? 'flex items-start gap-4' : ''}`}
              onClick={() => setSelectedBook(b)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedBook(b) } }}
            >
              <div className="flex-1 min-w-0">
                <div className="text-[0.72rem] font-semibold text-gold uppercase tracking-[0.1em] mb-1.5">{b.type}</div>
                <div className="font-display text-[1.1rem] font-semibold text-green-deep leading-snug mb-2">
                  {b.title}
                  {b.type === 'Book Chapter' && b.book_title && <>, {b.book_title}</>}
                  {b.edition && <> ({b.edition} ed.)</>}
                </div>
                <div className="text-[0.85rem] text-text-muted italic">
                  {b.publisher && <>{b.publisher}</>}
                  {b.publisher && b.year && ', '}
                  {b.year}
                </div>
              </div>
              {b.cover_image && (
                <img className="w-[60px] h-20 object-cover rounded flex-shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.12)]" src={b.cover_image} alt={`Cover of ${b.title}`} />
              )}
            </div>
          ))}
        </div>

        <h3 className={`${subsectionTitle} reveal mt-12`}>{section.static_content?.lectures_heading || 'Invited Lectures'}</h3>
        <div className="flex flex-col gap-2.5">
          {(lectures || []).map((l, i) => (
            <div key={l.id || i} className="flex items-baseline gap-4 py-3 px-5 bg-white rounded-sm border border-[rgba(45,90,61,0.05)] transition-all duration-smooth ease-smooth hover:border-gold-pale hover:bg-[#FFFDF8] max-md:flex-col max-md:gap-1 reveal">
              <span className="text-[0.78rem] font-semibold text-gold whitespace-nowrap min-w-[50px]">{l.date || l.year}</span>
              <span className="font-medium text-[0.95rem] text-text-primary flex-1">{l.title}</span>
              <span className="text-[0.85rem] text-text-muted whitespace-nowrap max-md:whitespace-normal">{l.venue}</span>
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
