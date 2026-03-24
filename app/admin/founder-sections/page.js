'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminHeader from '../components/AdminHeader'
import { revalidatePublicPages } from '../actions'
import SortableList from '../components/SortableList'

export default function FounderSectionsPage() {
  const supabase = createClient()
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadSections()
  }, [])

  async function loadSections() {
    const { data } = await supabase
      .from('website')
      .select('*')
      .eq('page', 'founder')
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

  async function toggleVisibility(section) {
    const newVal = !section.is_visible
    await supabase.from('website').update({ is_visible: newVal }).eq('id', section.id)
    await revalidatePublicPages()
    setSections((prev) =>
      prev.map((s) => (s.id === section.id ? { ...s, is_visible: newVal } : s))
    )
  }

  if (loading) return <div className="p-8"><AdminHeader title="Founder Page Sections" />Loading...</div>

  return (
    <div>
      <AdminHeader title="Founder Page Sections" />
      <div className="p-6">
        {saving && <p className="text-sm text-gray-500 mb-2">Saving order...</p>}
        <SortableList
          items={sections}
          onReorder={handleReorder}
          renderItem={(section) => (
            <div className="flex items-center justify-between w-full">
              <div>
                <span className="font-medium text-gray-900">{section.title || section.slug}</span>
                <span className="ml-2 text-xs text-gray-400">{section.data?.content_type || section.slug}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); toggleVisibility(section) }}
                  className={`px-2 py-1 text-xs rounded ${section.is_visible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
                >
                  {section.is_visible ? 'Visible' : 'Hidden'}
                </button>
                <a
                  href={`/admin/founder-sections/${section.id}`}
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
