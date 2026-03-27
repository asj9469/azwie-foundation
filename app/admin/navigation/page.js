'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import AdminHeader from '../components/AdminHeader'
import DataTable from '../components/DataTable'
import FormField from '../components/FormField'
import ConfirmDialog from '../components/ConfirmDialog'
import { revalidatePublicPages } from '../actions'
import { fetchSectionData, updateSectionData, addItem, updateItem, removeItem } from '../helpers/websiteHelpers'

const emptyForm = { label: '', href: '#' }

export default function NavigationAdmin() {
  const supabase = createClient()
  const [tab, setTab] = useState('main')
  const [mainData, setMainData] = useState(null)
  const [founderData, setFounderData] = useState(null)
  const [mainItems, setMainItems] = useState([])
  const [founderItems, setFounderItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [message, setMessage] = useState(null)

  useEffect(() => { load() }, [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 4000)
    return () => clearTimeout(timer)
  }, [message])

  async function load() {
    const [{ row: mainRow }, { row: founderRow }] = await Promise.all([
      fetchSectionData(supabase, 'main', 'navigation'),
      fetchSectionData(supabase, 'founder', 'navigation'),
    ])
    if (mainRow) { setMainData(mainRow.data); setMainItems(mainRow.data?.items || []) }
    if (founderRow) { setFounderData(founderRow.data); setFounderItems(founderRow.data?.items || []) }
    setLoading(false)
  }

  const items = tab === 'main' ? mainItems : founderItems
  const curData = tab === 'main' ? mainData : founderData
  const curPage = tab === 'main' ? 'main' : 'founder'

  function setField(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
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

  async function handleSave(e) {
    e?.preventDefault()
    const payload = { label: form.label, href: form.href }
    let newItems
    if (editingId) {
      newItems = updateItem(items, editingId, payload)
    } else {
      newItems = addItem(items, payload)
    }
    const newData = { ...curData, items: newItems }
    const { error } = await updateSectionData(supabase, curPage, 'navigation', newData)
    if (error) { setMessage({ type: 'error', text: 'Failed to save.' }); return }
    if (tab === 'main') { setMainItems(newItems); setMainData(newData) }
    else { setFounderItems(newItems); setFounderData(newData) }
    cancelForm()
    setMessage({ type: 'success', text: editingId ? 'Updated successfully.' : 'Added successfully.' })
    await revalidatePublicPages()
  }

  function handleDeleteClick(row) {
    setConfirmDelete(row)
  }

  async function handleDeleteConfirm() {
    if (!confirmDelete) return
    const newItems = removeItem(items, confirmDelete.id)
    const newData = { ...curData, items: newItems }
    const { error } = await updateSectionData(supabase, curPage, 'navigation', newData)
    if (error) {
      setMessage({ type: 'error', text: 'Failed to delete.' })
    } else {
      if (tab === 'main') { setMainItems(newItems); setMainData(newData) }
      else { setFounderItems(newItems); setFounderData(newData) }
      setMessage({ type: 'success', text: 'Deleted successfully.' })
      await revalidatePublicPages()
    }
    setConfirmDelete(null)
  }

  async function handleReorder(newItems) {
    const newData = { ...curData, items: newItems }
    if (tab === 'main') { setMainItems(newItems); setMainData(newData) }
    else { setFounderItems(newItems); setFounderData(newData) }
    const { error } = await updateSectionData(supabase, curPage, 'navigation', newData)
    if (error) { setMessage({ type: 'error', text: 'Failed to reorder.' }); return }
    setMessage({ type: 'success', text: 'Order updated.' })
    await revalidatePublicPages()
  }

  const columns = [
    { key: 'label', label: 'Label' },
    { key: 'href', label: 'Href' },
  ]

  return (
    <div>
      <AdminHeader title="Navigation" />
      <div className="p-6">
        {message && (
          <div className={`mb-4 rounded-md px-4 py-3 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message.text}
          </div>
        )}

        <div className="flex gap-2 mb-4">
          <button onClick={() => { setTab('main'); cancelForm() }} className={`px-4 py-2 rounded text-sm font-medium ${tab === 'main' ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
            Main Page ({mainItems.length})
          </button>
          <button onClick={() => { setTab('founder'); cancelForm() }} className={`px-4 py-2 rounded text-sm font-medium ${tab === 'founder' ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
            Founder Page ({founderItems.length})
          </button>
        </div>

        <div className="mb-4">
          <button
            onClick={() => { if (form) { cancelForm() } else { setForm({ ...emptyForm }); setEditingId(null) } }}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${form ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' : 'bg-[#2D5016] text-white hover:bg-[#3d6b1e]'}`}
          >
            {form ? (editingId ? 'Cancel Editing' : 'Cancel') : '+ Add Nav Item'}
          </button>
        </div>

        {form && (
          <form onSubmit={handleSave} className="mb-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {editingId ? 'Edit Nav Item' : 'Add New Nav Item'}
            </h2>
            <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
              <FormField label="Label" name="label" value={form.label} onChange={setField} />
              <FormField label="Href" name="href" value={form.href} onChange={setField} />
            </div>
            <div className="mt-2 flex gap-3">
              <button type="submit" className="rounded-md bg-[#2D5016] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3d6b1e]">
                {editingId ? 'Update Nav Item' : 'Add Nav Item'}
              </button>
              <button type="button" onClick={cancelForm} className="rounded-md border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : (
          <DataTable columns={columns} data={items} onEdit={startEdit} onDelete={handleDeleteClick} onReorder={handleReorder} />
        )}
      </div>

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Nav Item"
        message="Are you sure you want to delete this nav item? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  )
}
