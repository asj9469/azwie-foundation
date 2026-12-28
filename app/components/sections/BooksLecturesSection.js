'use client'

import { useState } from 'react'
import BookCoverModal from '../BookCoverModal'
import CollapsibleSection from '../CollapsibleSection'
import { academicContent, serviceSubtitle } from './sectionClasses'

export default function BooksLecturesSection({ section, books, lectures }) {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <CollapsibleSection section={section}>
      <div className={academicContent}>
        <h4 className={`${serviceSubtitle} !mt-0 reveal`}>{section.static_content?.books_heading}</h4>
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {(books || []).map((b, i) => (
            <div
              key={b.id || i}
              className={`card-left-accent-gold bg-white rounded-md p-5 shadow-card border border-[rgba(45,90,61,0.06)] transition-all duration-smooth ease-smooth cursor-pointer hover:-translate-y-[3px] hover:shadow-medium hover:bg-[#FFFDF8] hover:border-gold-pale reveal`}
              onClick={() => setSelectedBook(b)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedBook(b) } }}
            >
              {b.cover_image && (
                <img className="block h-40 w-auto max-w-full object-contain rounded mb-4 shadow-[0_2px_8px_rgba(0,0,0,0.12)]" src={b.cover_image} alt={`Cover of ${b.title}`} />
              )}
              <div className="min-w-0">
                <div className="text-[0.72rem] font-semibold text-gold uppercase tracking-[0.1em] mb-1.5">{b.type}</div>
                <div className="font-display text-[0.95rem] font-semibold text-green-deep leading-snug mb-2">
                  {b.title}
                  {b.type === 'Book Chapter' && b.book_title && <>, {b.book_title}</>}
                </div>
                <div className="text-[0.85rem] text-text-muted italic">
                  {b.publisher && <>{b.publisher}</>}
                  {b.publisher && b.year && ', '}
                  {b.year}
                  {b.edition && <> ({b.edition} ed.)</>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <h4 className={`${serviceSubtitle} reveal mt-8`}>{section.static_content?.lectures_heading}</h4>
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
    </CollapsibleSection>
  )
}
