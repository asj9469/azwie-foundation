'use client'

import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const emptyForm = { role: '', title: '', source: '', period: '', type: '', is_featured: false }

const truncate = (str, max) => {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '...' : str
}

const boolBadge = (val) => (
  <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${val ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
    {val ? 'Yes' : 'No'}
  </span>
)

export default function GrantsAdmin() {
  const crud = useSectionCrud({ page: 'founder', slug: 'grants', dataKey: 'items', emptyForm })

  const columns = [
    { key: 'role', label: 'Role' },
    { key: 'title', label: 'Title', render: (v) => truncate(v, 50) },
    { key: 'period', label: 'Period' },
    { key: 'is_featured', label: 'Featured', render: boolBadge },
  ]

  const formFields = (form, setField) => (
    <>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Role" name="role" value={form.role} onChange={setField} />
        <FormField label="Period" name="period" value={form.period} onChange={setField} />
      </div>
      <FormField label="Title" name="title" value={form.title} onChange={setField} />
      <FormField label="Source" name="source" value={form.source} onChange={setField} />
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Type" name="type" value={form.type} onChange={setField} />
        <FormField label="Featured" name="is_featured" type="checkbox" value={form.is_featured} onChange={setField} />
      </div>
    </>
  )

  const buildPayload = (form) => ({
    role: form.role,
    title: form.title,
    source: form.source,
    period: form.period,
    type: form.type,
    is_featured: form.is_featured,
  })

  return <CrudPage title="Grants" noun="Grant" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} />
}
