'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidatePublicPages } from '../actions'
import {
  fetchSectionData,
  updateSectionData,
  addItem,
  updateItem,
  removeItem,
} from './websiteHelpers'

/**
 * Reusable hook for CRUD operations on a website section's data array.
 *
 * @param {Object} opts
 * @param {string} opts.page      – website row `page` (e.g. 'founder', 'main')
 * @param {string} opts.slug      – website row `slug` (e.g. 'grants', 'publications')
 * @param {string} opts.dataKey   – key inside `data` that holds the array (e.g. 'items', 'awards')
 * @param {Object} opts.emptyForm – default empty form object for "Add" action
 */
export function useSectionCrud({ page, slug, dataKey, emptyForm = {} }) {
  const supabase = createClient()

  const [sectionData, setSectionData] = useState(null)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [message, setMessage] = useState(null)

  // Auto-dismiss messages after 4 seconds
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 4000)
    return () => clearTimeout(timer)
  }, [message])

  // Load data on mount
  useEffect(() => {
    load()
  }, [])

  // Keep items in sync when dataKey changes (tabbed pages)
  useEffect(() => {
    if (sectionData) {
      setItems(sectionData[dataKey] || [])
    }
  }, [dataKey, sectionData])

  async function load() {
    setLoading(true)
    const { row, error } = await fetchSectionData(supabase, page, slug)
    if (error || !row) {
      setMessage({ type: 'error', text: 'Failed to load data.' })
    } else {
      setSectionData(row.data)
      setItems(row.data?.[dataKey] || [])
    }
    setLoading(false)
  }

  function startAdd(overrideEmpty) {
    setForm({ ...(overrideEmpty || emptyForm) })
    setEditingId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function startEdit(row) {
    setForm({ ...row })
    setEditingId(row.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelForm() {
    setForm(null)
    setEditingId(null)
  }

  /**
   * Save the current form. Caller should pass `payload` — the clean object to persist.
   * If omitted, uses the raw form object (minus `id`).
   */
  async function handleSave(payload) {
    const data = payload || (() => {
      const { id, ...rest } = form
      return rest
    })()

    let newItems
    if (editingId) {
      newItems = updateItem(items, editingId, data)
    } else {
      newItems = addItem(items, data)
    }

    const newSectionData = { ...sectionData, [dataKey]: newItems }
    const { error } = await updateSectionData(supabase, page, slug, newSectionData)

    if (error) {
      setMessage({ type: 'error', text: 'Failed to save.' })
      return false
    }

    setItems(newItems)
    setSectionData(newSectionData)
    setForm(null)
    setEditingId(null)
    setMessage({ type: 'success', text: editingId ? 'Updated successfully.' : 'Added successfully.' })
    await revalidatePublicPages()
    return true
  }

  function handleDeleteClick(row) {
    setConfirmDelete(row)
  }

  async function handleDeleteConfirm() {
    if (!confirmDelete) return
    const newItems = removeItem(items, confirmDelete.id)
    const newSectionData = { ...sectionData, [dataKey]: newItems }
    const { error } = await updateSectionData(supabase, page, slug, newSectionData)

    if (error) {
      setMessage({ type: 'error', text: 'Failed to delete.' })
    } else {
      setItems(newItems)
      setSectionData(newSectionData)
      setMessage({ type: 'success', text: 'Deleted successfully.' })
      await revalidatePublicPages()
    }
    setConfirmDelete(null)
  }

  async function handleReorder(newItems) {
    const newSectionData = { ...sectionData, [dataKey]: newItems }
    const { error } = await updateSectionData(supabase, page, slug, newSectionData)
    if (error) {
      setMessage({ type: 'error', text: 'Failed to reorder.' })
    } else {
      setItems(newItems)
      setSectionData(newSectionData)
      await revalidatePublicPages()
    }
  }

  const setField = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }, [])

  return {
    sectionData,
    items,
    loading,
    message,
    form,
    editingId,
    confirmDelete,
    setForm,
    setField,
    startAdd,
    startEdit,
    cancelForm,
    handleSave,
    handleDeleteClick,
    handleDeleteConfirm,
    handleReorder,
  }
}
