'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminHeader from '../components/AdminHeader'
import { revalidatePublicPages } from '../actions'
import SortableList from '../components/SortableList'

export default function SectionsPage() {
  const supabase = createClient()
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newSection, setNewSection] = useState({ title: '', content_type: 'custom' })

  useEffect(() => {
    loadSections()
  }, [])

  async function loadSections() {
    const { data } = await supabase
      .from('website')
      .select('*')
      .eq('page', 'main')
      .order('sort_order')
    setSections(data || [])
    setLoading(false)
  }

  async function handleReorder(newItems) {
    setSections(newItems)
    setSaving(true)
    for (let i = 0; i < newItems.length; i++) {
      await supabase.from('website').update({ sort_order: i }).eq('id', newItems[i].id)
    }
    await revalidatePublicPages()
    setSaving(false)
  }

  function getSectionId(section) {
    const defaultIds = {
      hero: 'hero', about: 'about', founder_teaser: 'founder', community: 'community',
      publications_preview: 'research', media: 'media', contact: 'contact',
      founder_hero: 'hero', education: 'education', appointments: 'appointments',
      publications: 'publications', grants: 'grants', awards: 'awards',
      books_lectures: 'lectures', professional_service: 'service',
    }
    const ct = section.data?.content_type || section.slug
    return section.data?.section_id || defaultIds[ct] || section.slug
  }

  async function saveSectionId(section, newId) {
    const cleaned = newId.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/(^-|-$)/g, '')
    if (!cleaned) return
    const newData = { ...section.data, section_id: cleaned }
    await supabase.from('website').update({ data: newData }).eq('id', section.id)
    await revalidatePublicPages()
    setSections((prev) =>
      prev.map((s) => (s.id === section.id ? { ...s, data: newData } : s))
    )
  }

  async function toggleVisibility(section) {
    const newVal = !section.is_visible
    await supabase.from('website').update({ is_visible: newVal }).eq('id', section.id)
    await revalidatePublicPages()
    setSections((prev) =>
      prev.map((s) => (s.id === section.id ? { ...s, is_visible: newVal } : s))
    )
  }

  async function handleAddSection() {
    const slug = newSection.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const { error } = await supabase.from('website').insert({
      page: 'main',
      slug: slug || `custom-${Date.now()}`,
      title: newSection.title,
      sort_order: sections.length,
      is_visible: true,
      data: { content_type: newSection.content_type },
    })
    if (!error) {
      await revalidatePublicPages()
      setShowNewForm(false)
      setNewSection({ title: '', content_type: 'custom' })
      loadSections()
    }
  }

  if (loading) return <div className="p-8"><AdminHeader title="Main Page Sections" />Loading...</div>

  return (
    <div>
      <AdminHeader title="Main Page Sections" />
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <div>{saving && <p className="text-sm text-gray-500">Saving order...</p>}</div>
          <button onClick={() => setShowNewForm(!showNewForm)} className="px-4 py-2 bg-green-700 text-white text-sm rounded hover:bg-green-800">
            + Add Section
          </button>
        </div>

        {showNewForm && (
          <div className="mb-4 p-4 border rounded-lg bg-gray-50 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input className="w-full px-3 py-2 border rounded" value={newSection.title} onChange={(e) => setNewSection({ ...newSection, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content Type</label>
                <select className="w-full px-3 py-2 border rounded" value={newSection.content_type} onChange={(e) => setNewSection({ ...newSection, content_type: e.target.value })}>
                  <option value="custom">Custom (Rich Text)</option>
                  <option value="custom_list">Custom List (JSONB)</option>
                  <option value="publications_preview">Publications Preview</option>
                  <option value="media">Media</option>
                  <option value="contact">Contact</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAddSection} className="px-4 py-2 bg-green-700 text-white text-sm rounded">Create</button>
              <button onClick={() => setShowNewForm(false)} className="px-4 py-2 border text-sm rounded">Cancel</button>
            </div>
          </div>
        )}

        <SortableList
          items={sections}
          onReorder={handleReorder}
          renderItem={(section) => (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-gray-900 truncate">{section.title || section.slug}</span>
                <span className="text-xs text-gray-400 shrink-0">{section.data?.content_type || section.slug}</span>
                <span className="text-gray-300 shrink-0">|</span>
                <span className="text-xs text-gray-400 shrink-0">#</span>
                <input
                  className="text-xs text-green-700 bg-green-50 border border-green-200 rounded px-1.5 py-0.5 w-28 focus:outline-none focus:ring-1 focus:ring-green-400"
                  defaultValue={getSectionId(section)}
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur() }}
                  onBlur={(e) => {
                    const newVal = e.target.value.trim()
                    if (newVal && newVal !== getSectionId(section)) saveSectionId(section, newVal)
                  }}
                />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); toggleVisibility(section) }}
                  className={`px-2 py-1 text-xs rounded ${section.is_visible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                >
                  {section.is_visible ? 'Visible' : 'Hidden'}
                </button>
                <a
                  href={`/admin/sections/${section.id}`}
                  className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100"
                  onClick={(e) => e.stopPropagation()}
                >
                  Edit
                </a>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  )
}
