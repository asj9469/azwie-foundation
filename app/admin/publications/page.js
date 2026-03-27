'use client'

import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const emptyForm = {
  year: '',
  authors: '',
  title: '',
  journal: '',
  doi: '',
  is_featured: false,
  is_azwie: false,
}

const truncate = (str, max) => {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

const boolBadge = (val) => (
  <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${val ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
    {val ? 'Yes' : 'No'}
  </span>
)

export default function PublicationsPage() {
  const crud = useSectionCrud({ page: 'founder', slug: 'publications', dataKey: 'items', emptyForm })

  const columns = [
    { key: 'year', label: 'Year' },
    { key: 'title', label: 'Title', render: (v) => truncate(v, 60) },
    { key: 'authors', label: 'Authors', render: (v) => truncate(v, 40) },
    { key: 'journal', label: 'Journal' },
    { key: 'is_featured', label: 'Featured', render: boolBadge },
    { key: 'is_azwie', label: 'Azwie', render: boolBadge },
  ]

  const formFields = (form, setField) => (
    <>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Year" name="year" value={form.year} onChange={setField} placeholder="e.g. 2024" required />
        <FormField label="Journal" name="journal" value={form.journal} onChange={setField} placeholder="Journal name" />
      </div>
      <FormField label="Title" name="title" value={form.title} onChange={setField} placeholder="Publication title" required />
      <FormField label="Authors" name="authors" type="textarea" value={form.authors} onChange={setField} placeholder="Author names" required />
      <FormField label="DOI" name="doi" value={form.doi} onChange={setField} placeholder="e.g. 10.1000/xyz123" />
      <div className="flex gap-6">
        <FormField label="Featured" name="is_featured" type="checkbox" value={form.is_featured} onChange={setField} />
        <FormField label="Azwie Affiliated" name="is_azwie" type="checkbox" value={form.is_azwie} onChange={setField} />
      </div>
    </>
  )

  const buildPayload = (form) => ({
    year: form.year,
    authors: (form.authors || '').trim(),
    title: (form.title || '').trim(),
    journal: (form.journal || '').trim(),
    doi: (form.doi || '').trim() || null,
    is_featured: !!form.is_featured,
    is_azwie: !!form.is_azwie,
  })

  return <CrudPage title="Publications" noun="Publication" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} />
}
