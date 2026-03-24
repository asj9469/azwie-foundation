'use client'

import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'
import ImageUploader from '../components/ImageUploader'

const emptyForm = { title: '', description: '', date: '', image_url: '', link_url: '' }

const truncate = (str, max) => {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

export default function MediaAdmin() {
  const crud = useSectionCrud({ page: 'main', slug: 'media', dataKey: 'items', emptyForm })

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'date', label: 'Date' },
    { key: 'description', label: 'Description', render: (v) => truncate(v, 50) },
  ]

  const formFields = (form, setField) => (
    <>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Title" name="title" value={form.title} onChange={setField} />
        <FormField label="Date" name="date" value={form.date} onChange={setField} />
      </div>
      <FormField label="Description" name="description" type="textarea" value={form.description} onChange={setField} />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
        {form.image_url ? (
          <div className="flex items-center gap-4 mb-2">
            <img src={form.image_url} alt="Preview" className="w-24 h-16 object-cover rounded shadow" />
            <button type="button" onClick={() => setField({ target: { name: 'image_url', value: '' } })} className="text-sm text-red-600 hover:text-red-800">Remove</button>
          </div>
        ) : (
          <ImageUploader onUpload={(url) => setField({ target: { name: 'image_url', value: url } })} />
        )}
      </div>
      <FormField label="Link URL" name="link_url" value={form.link_url} onChange={setField} />
    </>
  )

  const buildPayload = (form) => ({
    title: form.title,
    description: form.description,
    date: form.date,
    image_url: form.image_url || null,
    link_url: form.link_url || null,
  })

  return <CrudPage title="Media Items" noun="Media Item" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} />
}
