'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminHeader from '../components/AdminHeader'
import ImageUploader from '../components/ImageUploader'
import ConfirmDialog from '../components/ConfirmDialog'

export default function ImagesAdmin() {
  const supabase = createClient()
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [copied, setCopied] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    const { data } = await supabase.from('images').select('*').order('created_at', { ascending: false })
    setImages(data || [])
    setLoading(false)
  }

  async function handleDelete() {
    const img = images.find((i) => i.id === deleteTarget)
    if (img) {
      await supabase.storage.from('public-images').remove([img.storage_path])
      await supabase.from('images').delete().eq('id', deleteTarget)
    }
    setDeleteTarget(null)
    load()
  }

  function copyUrl(url) {
    navigator.clipboard.writeText(url)
    setCopied(url)
    setTimeout(() => setCopied(null), 2000)
  }

  if (loading) return <div className="p-8"><AdminHeader title="Images" />Loading...</div>

  return (
    <div>
      <AdminHeader title="Image Library" />
      <div className="p-6">
        <div className="mb-6">
          <ImageUploader onUpload={() => load()} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map((img) => (
            <div key={img.id} className="border rounded-lg overflow-hidden group">
              <div className="aspect-square bg-gray-100 relative">
                <img src={img.public_url} alt={img.alt_text || ''} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => copyUrl(img.public_url)}
                    className="px-2 py-1 bg-white text-gray-800 text-xs rounded hover:bg-gray-100"
                  >
                    {copied === img.public_url ? 'Copied!' : 'Copy URL'}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(img.id)}
                    className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-500 truncate">{img.alt_text || img.storage_path}</p>
              </div>
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <p className="text-center text-gray-400 py-12">No images uploaded yet.</p>
        )}

        <ConfirmDialog open={!!deleteTarget} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} title="Delete Image" message="This will permanently delete the image from storage." />
      </div>
    </div>
  )
}
