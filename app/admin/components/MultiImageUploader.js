'use client'

import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export default function MultiImageUploader({ images = [], onChange, bucket = 'public-images' }) {
  const supabase = createClient()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [fileDragging, setFileDragging] = useState(false)
  const [dragOverIndex, setDragOverIndex] = useState(null)
  const inputRef = useRef(null)
  const dragSrcIndex = useRef(null)

  async function uploadFiles(files) {
    const fileArray = Array.from(files)
    if (!fileArray.length) return
    setUploading(true)
    setError('')

    const urls = []
    for (const file of fileArray) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError('Only PNG, JPG, and WebP files are allowed.')
        setUploading(false)
        return
      }
      if (file.size > MAX_SIZE) {
        setError('File must be under 5MB.')
        setUploading(false)
        return
      }

      const ext = file.name.split('.').pop()
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file)
      if (uploadError) {
        setError('Upload failed: ' + uploadError.message)
        setUploading(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path)

      await supabase.from('images').insert({
        storage_path: path,
        public_url: publicUrl,
        alt_text: file.name,
        mime_type: file.type,
      })

      urls.push(publicUrl)
    }

    onChange([...images, ...urls])
    setUploading(false)
  }

  function handleZoneDragOver(e) {
    e.preventDefault()
    if (e.dataTransfer.types.includes('Files')) setFileDragging(true)
  }

  function handleZoneDragLeave() {
    setFileDragging(false)
  }

  function handleZoneDrop(e) {
    e.preventDefault()
    setFileDragging(false)
    if (!uploading && e.dataTransfer.types.includes('Files')) {
      uploadFiles(e.dataTransfer.files)
    }
  }

  function handleFileChange(e) {
    if (e.target.files) uploadFiles(e.target.files)
    e.target.value = ''
  }

  function removeImage(index) {
    onChange(images.filter((_, i) => i !== index))
  }

  // Thumbnail reorder via drag
  function handleThumbDragStart(e, index) {
    dragSrcIndex.current = index
    e.dataTransfer.effectAllowed = 'move'
  }

  function handleThumbDragOver(e, index) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverIndex(index)
  }

  function handleThumbDragLeave() {
    setDragOverIndex(null)
  }

  function handleThumbDrop(e, index) {
    e.preventDefault()
    e.stopPropagation()
    setDragOverIndex(null)
    const src = dragSrcIndex.current
    if (src === null || src === index) return

    const reordered = [...images]
    const [moved] = reordered.splice(src, 1)
    reordered.splice(index, 0, moved)
    onChange(reordered)
    dragSrcIndex.current = null
  }

  function handleThumbDragEnd() {
    dragSrcIndex.current = null
    setDragOverIndex(null)
  }

  return (
    <div>
      {images.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-3">
          {images.map((url, i) => (
            <div
              key={url + i}
              className={`relative group w-24 h-24 rounded-lg overflow-hidden border-2 transition-all cursor-grab ${
                dragOverIndex === i ? 'border-green-500 scale-105' : 'border-gray-200'
              }`}
              draggable
              onDragStart={(e) => handleThumbDragStart(e, i)}
              onDragOver={(e) => handleThumbDragOver(e, i)}
              onDragLeave={handleThumbDragLeave}
              onDrop={(e) => handleThumbDrop(e, i)}
              onDragEnd={handleThumbDragEnd}
            >
              <img src={url} alt={`Image ${i + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                &times;
              </button>
              <span className="absolute bottom-1 left-1 text-white text-[10px] font-bold bg-black/50 rounded px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {i + 1}
              </span>
            </div>
          ))}
        </div>
      )}

      <div
        onDragOver={handleZoneDragOver}
        onDragLeave={handleZoneDragLeave}
        onDrop={handleZoneDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          fileDragging ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        {uploading ? (
          <p className="text-gray-500">Uploading...</p>
        ) : (
          <>
            <p className="text-gray-600 font-medium text-sm">Drop images here or click to browse</p>
            <p className="text-gray-400 text-xs mt-1">PNG, JPG, or WebP (max 5MB each) &middot; Drag thumbnails to reorder</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  )
}
