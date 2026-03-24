'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminHeader from '../components/AdminHeader'
import { revalidatePublicPages } from '../actions'
import ConfirmDialog from '../components/ConfirmDialog'
import ImageUploader from '../components/ImageUploader'
import { fetchSectionData, updateSectionData, addItem, updateItem, removeItem } from '../helpers/websiteHelpers'

export default function CommunityAdmin() {
  const supabase = createClient()
  const [sectionData, setSectionData] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)
  const [editing, setEditing] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [slideForm, setSlideForm] = useState(null)
  const [editingSlide, setEditingSlide] = useState(null)
  const [deleteSlide, setDeleteSlide] = useState(null)
  const [expandedCat, setExpandedCat] = useState(null)
  const [message, setMessage] = useState('')
  const dragSrcSlide = useRef(null)
  const [dragOverSlide, setDragOverSlide] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    const { row } = await fetchSectionData(supabase, 'main', 'community')
    if (row) {
      setSectionData(row.data)
      setCategories(row.data?.categories || [])
    }
    setLoading(false)
  }

  const emptyCategory = { key: '', icon: '', title: '', description: '' }
  const emptySlide = { image_url: '', alt_text: '', placeholder: '' }

  async function saveCategories(newCategories) {
    const newData = { ...sectionData, categories: newCategories }
    const { error } = await updateSectionData(supabase, 'main', 'community', newData)
    if (error) { setMessage('Error: ' + error.message); return false }
    setCategories(newCategories)
    setSectionData(newData)
    await revalidatePublicPages()
    return true
  }

  async function handleSaveCategory() {
    setMessage('')
    const payload = { key: form.key, icon: form.icon, title: form.title, description: form.description }
    let newCategories
    if (editing) {
      newCategories = updateItem(categories, editing, { ...payload, slides: categories.find((c) => c.id === editing)?.slides || [] })
    } else {
      newCategories = addItem(categories, { ...payload, slides: [] })
    }
    if (await saveCategories(newCategories)) {
      setForm(null); setEditing(null); setMessage('Saved!')
    }
  }

  async function handleDeleteCategory() {
    const newCategories = removeItem(categories, deleteTarget)
    if (await saveCategories(newCategories)) {
      setDeleteTarget(null)
    }
  }

  async function handleSaveSlide() {
    setMessage('')
    const payload = { image_url: slideForm.image_url || null, alt_text: slideForm.alt_text || null, placeholder: slideForm.placeholder || null }
    const cat = categories.find((c) => c.id === expandedCat)
    if (!cat) return

    let newSlides
    if (editingSlide) {
      newSlides = updateItem(cat.slides || [], editingSlide, payload)
    } else {
      newSlides = addItem(cat.slides || [], payload)
    }
    const newCategories = updateItem(categories, expandedCat, { slides: newSlides })
    if (await saveCategories(newCategories)) {
      setSlideForm(null); setEditingSlide(null); setMessage('Saved!')
    }
  }

  async function handleDeleteSlide() {
    const cat = categories.find((c) => c.id === expandedCat)
    if (!cat) return
    const newSlides = removeItem(cat.slides || [], deleteSlide)
    const newCategories = updateItem(categories, expandedCat, { slides: newSlides })
    if (await saveCategories(newCategories)) {
      setDeleteSlide(null)
    }
  }

  async function handleBulkAddSlides(urls) {
    const cat = categories.find((c) => c.id === expandedCat)
    if (!cat) return
    const newSlides = [...(cat.slides || [])]
    for (const url of urls) {
      newSlides.push({ id: crypto.randomUUID(), image_url: url, alt_text: '', placeholder: '' })
    }
    const newCategories = updateItem(categories, expandedCat, { slides: newSlides })
    await saveCategories(newCategories)
    setMessage('Images added!')
  }

  async function reorderSlides(catId, fromIndex, toIndex) {
    const cat = categories.find((c) => c.id === catId)
    if (!cat) return
    const reordered = [...(cat.slides || [])]
    const [moved] = reordered.splice(fromIndex, 1)
    reordered.splice(toIndex, 0, moved)
    const newCategories = updateItem(categories, catId, { slides: reordered })
    await saveCategories(newCategories)
  }

  if (loading) return <div className="p-8"><AdminHeader title="Community" />Loading...</div>

  return (
    <div>
      <AdminHeader title="Community Categories & Slides" />
      <div className="p-6">
        {message && <div className={`mb-4 p-3 rounded text-sm ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>{message}</div>}

        <button onClick={() => { setForm({ ...emptyCategory }); setEditing(null) }} className="mb-4 px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800">+ Add Category</button>

        {form && (
          <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Key</label>
                <input className="w-full px-3 py-2 border rounded" value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Icon (emoji)</label>
                <input className="w-full px-3 py-2 border rounded" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input className="w-full px-3 py-2 border rounded" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea className="w-full px-3 py-2 border rounded" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="flex gap-2">
              <button onClick={handleSaveCategory} className="px-4 py-2 bg-green-700 text-white rounded">{editing ? 'Update' : 'Create'}</button>
              <button onClick={() => { setForm(null); setEditing(null) }} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.id} className="border rounded-lg">
              <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50" onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="font-medium">{cat.title}</span>
                  <span className="text-xs text-gray-400">{cat.slides?.length || 0} slides</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={(e) => { e.stopPropagation(); setForm({ ...cat }); setEditing(cat.id) }} className="text-blue-600 text-sm hover:underline">Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(cat.id) }} className="text-red-600 text-sm hover:underline">Delete</button>
                  <span className="text-gray-400">{expandedCat === cat.id ? '▼' : '▶'}</span>
                </div>
              </div>

              {expandedCat === cat.id && (
                <div className="border-t p-4 bg-gray-50">
                  <div className="flex gap-2 mb-3">
                    <button onClick={() => { setSlideForm({ ...emptySlide }); setEditingSlide(null) }} className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">+ Add Slide</button>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Quick Add Images (drag &amp; drop or click)</label>
                    <ImageUploader onUpload={(url) => handleBulkAddSlides([url])} />
                  </div>

                  {slideForm && (
                    <div className="mb-4 p-3 border rounded bg-white space-y-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Image</label>
                        {slideForm.image_url ? (
                          <div className="flex items-center gap-3 mb-2">
                            <img src={slideForm.image_url} alt="Preview" className="w-20 h-14 object-cover rounded shadow" />
                            <button type="button" onClick={() => setSlideForm({ ...slideForm, image_url: '' })} className="text-xs text-red-600 hover:text-red-800">Remove</button>
                          </div>
                        ) : (
                          <ImageUploader onUpload={(url) => setSlideForm({ ...slideForm, image_url: url })} />
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div><label className="block text-xs font-medium text-gray-700 mb-1">Placeholder Text</label>
                          <input className="w-full px-2 py-1.5 border rounded text-sm" value={slideForm.placeholder || ''} onChange={(e) => setSlideForm({ ...slideForm, placeholder: e.target.value })} /></div>
                        <div><label className="block text-xs font-medium text-gray-700 mb-1">Alt Text</label>
                          <input className="w-full px-2 py-1.5 border rounded text-sm" value={slideForm.alt_text || ''} onChange={(e) => setSlideForm({ ...slideForm, alt_text: e.target.value })} /></div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={handleSaveSlide} className="px-3 py-1.5 bg-green-700 text-white text-sm rounded">{editingSlide ? 'Update' : 'Add'}</button>
                        <button onClick={() => { setSlideForm(null); setEditingSlide(null) }} className="px-3 py-1.5 border text-sm rounded">Cancel</button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    {cat.slides?.map((slide, idx) => (
                      <div
                        key={slide.id}
                        className={`flex items-center justify-between py-2 px-2 border rounded cursor-grab transition-all ${
                          dragOverSlide === idx ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'
                        }`}
                        draggable
                        onDragStart={() => { dragSrcSlide.current = idx }}
                        onDragOver={(e) => { e.preventDefault(); setDragOverSlide(idx) }}
                        onDragLeave={() => setDragOverSlide(null)}
                        onDrop={(e) => { e.preventDefault(); setDragOverSlide(null); if (dragSrcSlide.current !== null && dragSrcSlide.current !== idx) { reorderSlides(cat.id, dragSrcSlide.current, idx) } dragSrcSlide.current = null }}
                        onDragEnd={() => { dragSrcSlide.current = null; setDragOverSlide(null) }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-gray-400 text-xs select-none">⠿</span>
                          {slide.image_url && <img src={slide.image_url} alt="" className="w-12 h-8 object-cover rounded" />}
                          <span className="text-sm text-gray-600">{slide.placeholder || slide.alt_text || slide.image_url || 'Slide'}</span>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => { setSlideForm({ ...slide }); setEditingSlide(slide.id) }} className="text-blue-600 text-xs hover:underline">Edit</button>
                          <button onClick={() => setDeleteSlide(slide.id)} className="text-red-600 text-xs hover:underline">Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <ConfirmDialog open={!!deleteTarget} onConfirm={handleDeleteCategory} onCancel={() => setDeleteTarget(null)} title="Delete Category" message="This will also delete all slides. Continue?" />
        <ConfirmDialog open={!!deleteSlide} onConfirm={handleDeleteSlide} onCancel={() => setDeleteSlide(null)} title="Delete Slide" message="Are you sure?" />
      </div>
    </div>
  )
}
