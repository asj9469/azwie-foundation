'use client'

import { useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const emptyForm = { year: '', title: '', source: '' }

export default function AwardsAdmin() {
  const [tab, setTab] = useState('awards')
  const dataKey = tab === 'awards' ? 'awards' : 'fellowships'
  const crud = useSectionCrud({ page: 'founder', slug: 'awards', dataKey, emptyForm })

  const columns = [
    { key: 'year', label: 'Year' },
    { key: 'title', label: 'Title' },
    { key: 'source', label: 'Source' },
  ]

  const formFields = (form, setField) => (
    <>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
        <FormField label="Year" name="year" value={form.year} onChange={setField} />
        <div className="md:col-span-2">
          <FormField label="Title" name="title" value={form.title} onChange={setField} />
        </div>
      </div>
      <FormField label="Source" name="source" value={form.source} onChange={setField} />
    </>
  )

  const buildPayload = (form) => ({ year: form.year, title: form.title, source: form.source })

  const noun = tab === 'awards' ? 'Award' : 'Fellowship'

  const tabBar = (
    <div className="flex gap-2 mb-4">
      <button onClick={() => { setTab('awards'); crud.cancelForm() }} className={`px-4 py-2 rounded text-sm font-medium ${tab === 'awards' ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Awards ({(crud.items && tab === 'awards') ? crud.items.length : (crud.sectionData?.awards?.length || 0)})
      </button>
      <button onClick={() => { setTab('fellowships'); crud.cancelForm() }} className={`px-4 py-2 rounded text-sm font-medium ${tab === 'fellowships' ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Fellowships ({(crud.items && tab === 'fellowships') ? crud.items.length : (crud.sectionData?.fellowships?.length || 0)})
      </button>
    </div>
  )

  return <CrudPage title="Awards & Fellowships" noun={noun} crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} tabBar={tabBar} />
}
