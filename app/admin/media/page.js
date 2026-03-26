'use client'

import { useRef, useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'
import ImageUploader from '../components/ImageUploader'

const emptyForm = { title: '', description: '', date: '', images: [], link_url: '' }

const truncate = (str, max) => {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

/** Normalize legacy image_url to images array when editing */
function normalizeForm(form) {
  if (form.images && form.images.length > 0) return form
  if (form.image_url) {
    return { ...form, images: [{ image_url: form.image_url, alt_text: '' }] }
  }
  return { ...form, images: form.images || [] }
}

function MediaImages({ form, setForm }) {
  const dragSrc = useRef(null)
  const [dragOver, setDragOver] = useState(null)
  const images = form.images || []

  function addImage(url) {
    setForm((prev) => ({
      ...prev,
      images: [...(prev.images || []), { image_url: url, alt_text: '' }],
    }))
  }

  function removeImage(idx) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }))
  }

  function reorder(fromIndex, toIndex) {
    setForm((prev) => {
      const reordered = [...(prev.images || [])]
      const [moved] = reordered.splice(fromIndex, 1)
      reordered.splice(toIndex, 0, moved)
      return { ...prev, images: reordered }
    })
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Images ({images.length})
      </label>

      {images.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-3">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative group w-28 h-20 rounded-lg overflow-hidden border-2 cursor-grab transition-all ${
                dragOver === idx ? 'border-green-500 bg-green-50' : 'border-gray-200'
              }`}
              draggable
              onDragStart={() => { dragSrc.current = idx }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(idx) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => {
                e.preventDefault()
                setDragOver(null)
                if (dragSrc.current !== null && dragSrc.current !== idx) {
                  reorder(dragSrc.current, idx)
                }
                dragSrc.current = null
              }}
              onDragEnd={() => { dragSrc.current = null; setDragOver(null) }}
            >
              <img src={img.image_url} alt={img.alt_text || ''} className="w-full h-full object-cover" />
              {idx === 0 && (
                <span className="absolute top-1 left-1 bg-green-700 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">Cover</span>
              )}
              <button
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}

      <ImageUploader onUpload={(url) => addImage(url)} />
      {images.length > 1 && (
        <p className="text-xs text-gray-400 mt-1">Drag images to reorder. First image is the cover.</p>
      )}
    </div>
  )
}

export default function MediaAdmin() {
  const crud = useSectionCrud({ page: 'main', slug: 'media', dataKey: 'items', emptyForm })

  // Wrap startEdit to normalize legacy image_url
  const originalStartEdit = crud.startEdit
  crud.startEdit = (row) => {
    const normalized = normalizeForm(row)
    originalStartEdit(normalized)
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'date', label: 'Date' },
    {
      key: 'images',
      label: 'Images',
      render: (v, row) => {
        const count = (row.images && row.images.length) || (row.image_url ? 1 : 0)
        return `${count} image${count !== 1 ? 's' : ''}`
      },
    },
    { key: 'description', label: 'Description', render: (v) => truncate(v, 50) },
  ]

  const formFields = (form, setField) => (
    <>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Title" name="title" value={form.title} onChange={setField} />
        <FormField label="Date" name="date" value={form.date} onChange={setField} />
      </div>
      <FormField label="Description" name="description" type="textarea" value={form.description} onChange={setField} />
      <MediaImages form={form} setForm={crud.setForm} />
      <FormField label="Link URL" name="link_url" value={form.link_url} onChange={setField} />
    </>
  )

  const buildPayload = (form) => ({
    title: form.title,
    description: form.description,
    date: form.date,
    images: form.images || [],
    image_url: form.images?.[0]?.image_url || null,
    link_url: form.link_url || null,
  })

  return <CrudPage title="Media Items" noun="Media Item" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} onReorder={crud.handleReorder} />
}
