'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import AdminHeader from '../../components/AdminHeader'
import FormField from '../../components/FormField'
import ImageUploader from '../../components/ImageUploader'
import RichTextEditor from '../../components/RichTextEditor'
import StringListEditor from '../../components/StringListEditor'
import ObjectListEditor from '../../components/ObjectListEditor'
import { revalidatePublicPages } from '../../actions'

// Preferred display order for data keys
const dataKeyOrder = [
  'editorial_boards', 'committees', 'reviewer_journals',
  'books', 'lectures',
  'awards', 'fellowships',
  'appointments', 'global_experience',
  'items',
]

// Map data array keys to their heading keys in data
const dataKeyToHeadingKey = {
  editorial_boards: 'editorial_heading',
  committees: 'committees_heading',
  reviewer_journals: 'reviewer_heading',
  books: 'books_heading',
  lectures: 'lectures_heading',
  fellowships: 'fellowships_heading',
  awards: 'awards_heading',
  appointments: 'appointments_heading',
  global_experience: 'global_experience_heading',
}

// Fields that should use RichTextEditor instead of plain text/StringListEditor
const richTextFields = {
  about: { paragraphs: 'Paragraphs' },
  founder_teaser: { bio: 'Bio' },
  founder_hero: { intro: 'Intro' },
  contact: { description: 'Description' },
}

/** Load initial content for RichTextEditor, handling arrays and tiptap JSON */
function getRichTextContent(key, data) {
  if (!data) return ''
  if (data[`${key}_tiptap`]) return data[`${key}_tiptap`]
  const val = data[key]
  if (Array.isArray(val)) return val.map((p) => `<p>${p}</p>`).join('')
  return val || ''
}

const crudPageLinks = {
  awards: '/admin/awards',
  fellowships: '/admin/awards',
  books: '/admin/books',
  lectures: '/admin/books',
  editorial_boards: '/admin/service',
  reviewer_journals: '/admin/service',
  committees: '/admin/service',
  appointments: '/admin/appointments',
  global_experience: '/admin/appointments',
  categories: '/admin/community',
}

// For the generic 'items' key, map section slug to CRUD page
const itemsCrudLinks = {
  publications: '/admin/publications',
  grants: '/admin/grants',
  media: '/admin/media',
  education: '/admin/education',
}

export default function EditSectionPage() {
  const { id } = useParams()
  const router = useRouter()
  const supabase = createClient()
  const [section, setSection] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadSection()
  }, [id])

  async function loadSection() {
    const { data } = await supabase.from('website').select('*').eq('id', id).single()
    setSection(data)
    setLoading(false)
  }

  function handleChange(field, value) {
    setSection((prev) => ({ ...prev, [field]: value }))
  }

  function handleDataChange(field, value) {
    setSection((prev) => ({
      ...prev,
      data: { ...(prev.data || {}), [field]: value },
    }))
  }

  async function handleSave() {
    setSaving(true)
    setMessage('')
    const { error } = await supabase
      .from('website')
      .update({
        title: section.title,
        is_visible: section.is_visible,
        data: section.data,
      })
      .eq('id', id)

    if (error) {
      setMessage('Error saving: ' + error.message)
    } else {
      setMessage('Saved successfully!')
      await revalidatePublicPages()
    }
    setSaving(false)
  }

  if (loading) return <div className="p-8"><AdminHeader title="Edit Section" />Loading...</div>
  if (!section) return <div className="p-8"><AdminHeader title="Edit Section" />Section not found</div>

  const contentType = section.data?.content_type || section.slug

  return (
    <div>
      <AdminHeader title={`Edit: ${section.title || section.slug}`} />
      <div className="p-6 max-w-2xl">
        {message && (
          <div className={`mb-4 p-3 rounded text-sm ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            {message}
          </div>
        )}

        <div className="space-y-4">
          <FormField label="Title" name="title" type="textarea" value={section.title || ''} onChange={(e) => handleChange('title', e.target.value)} />

          <FormField label="Label" name="label" value={section.data?.label || ''} onChange={(e) => handleDataChange('label', e.target.value)} />

          <FormField label="Subtitle" name="subtitle" value={section.data?.subtitle || ''} onChange={(e) => handleDataChange('subtitle', e.target.value)} />

          <FormField
            label="Background"
            name="background"
            type="select"
            value={section.data?.background || 'default'}
            onChange={(e) => handleDataChange('background', e.target.value)}
            options={[
              { value: 'default', label: 'Default' },
              { value: 'white', label: 'White' },
              { value: 'cream', label: 'Cream' },
            ]}
          />

          <FormField
            label="Visible"
            name="is_visible"
            type="checkbox"
            value={section.is_visible}
            onChange={(e) => handleChange('is_visible', e.target.checked)}
          />

          {/* Section Photo */}
          {['about', 'founder_teaser'].includes(contentType) && (
            <div className="mt-6 border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Section Photo</h3>
              {section.data?.image_url ? (
                <div className="flex items-start gap-4 mb-2">
                  <img src={section.data.image_url} alt="Section photo" className="w-32 h-40 object-cover rounded-lg shadow" />
                  <div className="flex flex-col gap-2">
                    <button type="button" onClick={() => handleDataChange('image_url', '')} className="text-sm text-red-600 hover:text-red-800">Remove photo</button>
                  </div>
                </div>
              ) : (
                <ImageUploader onUpload={(url) => handleDataChange('image_url', url)} />
              )}
            </div>
          )}

          {/* Rich text editor for custom sections */}
          {contentType === 'custom' && (
            <div className="mt-6 border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Content</h3>
              <RichTextEditor
                content={section.data?.tiptap || section.data?.html || ''}
                onChange={({ json, html }) => {
                  setSection((prev) => ({
                    ...prev,
                    data: { ...(prev.data || {}), tiptap: json, html },
                  }))
                }}
                placeholder="Write your section content..."
              />
            </div>
          )}

          {/* Rich text fields (bio, paragraphs, intro, description, etc.) */}
          {richTextFields[contentType] && (
            <div className="mt-6 border-t pt-4">
              {Object.entries(richTextFields[contentType]).map(([key, label]) => (
                <div key={key} className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">{label}</h3>
                  <RichTextEditor
                    content={getRichTextContent(key, section.data)}
                    onChange={({ json, html }) => {
                      setSection((prev) => ({
                        ...prev,
                        data: { ...(prev.data || {}), [key]: html, [`${key}_tiptap`]: json },
                      }))
                    }}
                    placeholder={`Write ${label.toLowerCase()}...`}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Show editable data fields for non-custom sections */}
          {contentType !== 'custom' && section.data && typeof section.data === 'object' && (
            <div className="mt-6 border-t pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Section Data</h3>
              {Object.entries(section.data)
                .sort(([a], [b]) => {
                  const ai = dataKeyOrder.indexOf(a), bi = dataKeyOrder.indexOf(b)
                  if (ai !== -1 && bi !== -1) return ai - bi
                  if (ai !== -1) return -1
                  if (bi !== -1) return 1
                  return 0
                })
                .filter(([key]) => {
                  const skip = ['content_type', 'label', 'subtitle', 'background', 'component_style', 'image_url', 'bio_line2', 'section_id']
                  Object.values(dataKeyToHeadingKey).forEach((hk) => skip.push(hk))
                  const rtFields = richTextFields[contentType] || {}
                  Object.keys(rtFields).forEach((k) => skip.push(k, `${k}_tiptap`))
                  return !skip.includes(key)
                })
                .map(([key, value]) => {
                  const prettyLabel = key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

                  // CRUD-managed arrays → editable heading + item count + link
                  const crudLink = key === 'items'
                    ? itemsCrudLinks[section.slug]
                    : crudPageLinks[key]
                  if (Array.isArray(value) && crudLink) {
                    const headingKey = dataKeyToHeadingKey[key]
                    return (
                      <div key={key} className="mb-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        {headingKey && (
                          <div className="mb-2">
                            <input
                              className="w-full px-2 py-1 text-sm font-semibold text-gray-900 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-400"
                              value={section.data?.[headingKey] || ''}
                              placeholder={prettyLabel}
                              onChange={(e) => handleDataChange(headingKey, e.target.value)}
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            {value.length} item{value.length !== 1 ? 's' : ''}
                          </span>
                          <Link
                            href={crudLink}
                            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Edit in {prettyLabel} page &rarr;
                          </Link>
                        </div>
                      </div>
                    )
                  }

                  // String arrays → StringListEditor
                  if (Array.isArray(value) && value.every((v) => typeof v === 'string')) {
                    return (
                      <div key={key} className="mb-3">
                        <StringListEditor
                          label={prettyLabel}
                          items={value}
                          onChange={(newArr) => handleDataChange(key, newArr)}
                        />
                      </div>
                    )
                  }

                  // Object arrays → ObjectListEditor
                  if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'object') {
                    return (
                      <div key={key} className="mb-3">
                        <ObjectListEditor
                          label={prettyLabel}
                          items={value}
                          onChange={(newArr) => handleDataChange(key, newArr)}
                        />
                      </div>
                    )
                  }

                  // Simple values → FormField (unchanged)
                  return (
                    <div key={key} className="mb-3">
                      <FormField
                        label={prettyLabel}
                        name={`data_${key}`}
                        type={typeof value === 'string' && value.length > 100 ? 'textarea' : 'text'}
                        value={typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                        onChange={(e) => {
                          let val = e.target.value
                          if (typeof value === 'object') {
                            try { val = JSON.parse(val) } catch { return }
                          }
                          handleDataChange(key, val)
                        }}
                      />
                    </div>
                  )
                })}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
