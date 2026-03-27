'use client'

import { useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'
import ImageUploader from '../components/ImageUploader'

const emptyBook = {
  year: '', title: '', publisher: '', type: 'Book',
  authors: '', editors: '', book_title: '', isbn: '', location: '', pages: '', edition: '',
  cover_image: ''
}
const emptyLecture = { year: '', title: '', venue: '', date: '' }

function truncate(str, len = 50) {
  if (!str) return ''
  return str.length > len ? str.slice(0, len) + '…' : str
}

export default function BooksAdmin() {
  const [tab, setTab] = useState('books')
  const isBooks = tab === 'books'
  const dataKey = isBooks ? 'books' : 'lectures'
  const crud = useSectionCrud({ page: 'founder', slug: 'lectures', dataKey, emptyForm: isBooks ? emptyBook : emptyLecture })

  const columns = isBooks
    ? [
        { key: 'year', label: 'Year' },
        { key: 'authors', label: 'Authors', render: (v) => truncate(v, 40) },
        { key: 'title', label: 'Title', render: (v) => truncate(v) },
        { key: 'publisher', label: 'Publisher' },
      ]
    : [
        { key: 'year', label: 'Year' },
        { key: 'date', label: 'Date' },
        { key: 'title', label: 'Title', render: (v) => truncate(v) },
        { key: 'venue', label: 'Venue', render: (v) => truncate(v) },
      ]

  const formFields = (form, setField) => {
    const isChapter = form.type === 'Book Chapter'

    if (!isBooks) {
      return (
        <>
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
            <FormField label="Year" name="year" value={form.year} onChange={setField} />
            <FormField label="Date" name="date" value={form.date} onChange={setField} placeholder="e.g. July 1, 2016" />
          </div>
          <FormField label="Title" name="title" value={form.title} onChange={setField} />
          <FormField label="Venue" name="venue" value={form.venue} onChange={setField} placeholder="Full venue details" />
        </>
      )
    }

    return (
      <>
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
          <FormField label="Year" name="year" value={form.year} onChange={setField} />
          <FormField
            label="Type" name="type" type="select" value={form.type} onChange={setField}
            options={['Book', 'Book Chapter']}
          />
        </div>
        <FormField label="Authors" name="authors" value={form.authors} onChange={setField} placeholder="e.g. An, J.Y., Paik, J.K." />
        <FormField label="Title" name="title" value={form.title} onChange={setField} />
        {isChapter && (
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
            <FormField label="Book Title" name="book_title" value={form.book_title} onChange={setField} placeholder="Parent book title" />
            <FormField label="Edition" name="edition" value={form.edition} onChange={setField} placeholder="e.g. 4th" />
          </div>
        )}
        {isChapter && (
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
            <FormField label="Editors" name="editors" value={form.editors} onChange={setField} placeholder="e.g. Haider, M." />
            <FormField label="Pages" name="pages" value={form.pages} onChange={setField} placeholder="e.g. 301-302" />
          </div>
        )}
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
          <FormField label="Publisher" name="publisher" value={form.publisher} onChange={setField} />
          <FormField label="Location" name="location" value={form.location} onChange={setField} placeholder="e.g. St. Louis, Missouri" />
        </div>
        <FormField label="ISBN" name="isbn" value={form.isbn} onChange={setField} placeholder="e.g. 978-953-51-6229-2" />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image</label>
          {form.cover_image ? (
            <div className="flex items-center gap-4 mb-2">
              <img src={form.cover_image} alt="Cover preview" className="w-16 h-20 object-cover rounded shadow" />
              <button type="button" onClick={() => setField({ target: { name: 'cover_image', value: '' } })} className="text-sm text-red-600 hover:text-red-800">Remove</button>
            </div>
          ) : (
            <ImageUploader onUpload={(url) => setField({ target: { name: 'cover_image', value: url } })} />
          )}
        </div>
      </>
    )
  }

  const buildPayload = (form) =>
    isBooks
      ? {
          year: form.year, title: form.title, publisher: form.publisher, type: form.type,
          authors: form.authors, editors: form.editors, book_title: form.book_title,
          isbn: form.isbn, location: form.location, pages: form.pages, edition: form.edition,
          cover_image: form.cover_image,
        }
      : { year: form.year, title: form.title, venue: form.venue, date: form.date }

  const noun = isBooks ? 'Book' : 'Lecture'

  function switchTab(newTab) {
    setTab(newTab)
    crud.cancelForm()
  }

  const tabBar = (
    <div className="flex gap-2 mb-4">
      <button onClick={() => switchTab('books')} className={`px-4 py-2 rounded text-sm font-medium ${isBooks ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Books ({isBooks ? crud.items.length : (crud.sectionData?.books?.length || 0)})
      </button>
      <button onClick={() => switchTab('lectures')} className={`px-4 py-2 rounded text-sm font-medium ${!isBooks ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Invited Lectures ({!isBooks ? crud.items.length : (crud.sectionData?.lectures?.length || 0)})
      </button>
    </div>
  )

  return <CrudPage title="Books & Invited Lectures" noun={noun} crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} tabBar={tabBar} />
}
