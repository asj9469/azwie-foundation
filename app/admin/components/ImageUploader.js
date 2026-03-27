'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export default function ImageUploader({ onUpload, bucket = 'public-images' }) {
  const supabase = createClient()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef(null)

  const [showLibrary, setShowLibrary] = useState(false)
  const [libraryImages, setLibraryImages] = useState([])
  const [libraryLoading, setLibraryLoading] = useState(false)

  async function openLibrary() {
    setShowLibrary(true)
    setLibraryLoading(true)
    const { data } = await supabase
      .from('images')
      .select('*')
      .order('created_at', { ascending: false })
    setLibraryImages(data || [])
    setLibraryLoading(false)
  }

  function pickImage(image) {
    onUpload?.(image.public_url, image.storage_path)
    setShowLibrary(false)
  }

  async function uploadFile(file) {
    setError('')

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Only PNG, JPG, and WebP files are allowed.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('File must be under 5MB.')
      return
    }

    setUploading(true)
    const ext = file.name.split('.').pop()
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file)

    if (uploadError) {
      setError('Upload failed: ' + uploadError.message)
      setUploading(false)
      return
    }

    const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path)

    // Record in images table
    await supabase.from('images').insert({
      storage_path: path,
      public_url: publicUrl,
      alt_text: file.name,
      mime_type: file.type,
    })

    onUpload?.(publicUrl, path)
    setUploading(false)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) uploadFile(file)
  }

  function handleFileSelect(e) {
    const file = e.target.files[0]
    if (file) uploadFile(file)
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        {uploading ? (
          <p className="text-gray-500">Uploading...</p>
        ) : (
          <>
            <p className="text-gray-600 font-medium">Drop image here or click to browse</p>
            <p className="text-gray-400 text-sm mt-1">PNG, JPG, or WebP (max 5MB)</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
      <button
        type="button"
        onClick={openLibrary}
        className="mt-2 text-sm text-green-700 hover:text-green-900 underline"
      >
        Or pick from library
      </button>

      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

      {showLibrary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setShowLibrary(false)}
        >
          <div
            className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">Image Library</h3>
              <button
                onClick={() => setShowLibrary(false)}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
              >
                &times;
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              {libraryLoading ? (
                <p className="text-gray-500 text-center py-8">Loading images...</p>
              ) : libraryImages.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No images in library yet.</p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {libraryImages.map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => pickImage(img)}
                      className="group relative aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-green-500 transition-colors"
                    >
                      <img
                        src={img.public_url}
                        alt={img.alt_text || ''}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
