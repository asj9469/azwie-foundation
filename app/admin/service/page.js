'use client'

import { useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const tabConfig = {
  editorial: { dataKey: 'editorial_boards', label: 'Editorial Board', tabLabel: 'Editorial Boards', empty: { journal: '', period: '' } },
  committees: { dataKey: 'committees', label: 'Committee', tabLabel: 'Committees', empty: { year: '', title: '', org: '' } },
  reviewers: { dataKey: 'reviewer_journals', label: 'Journal Reviewer', tabLabel: 'Journal Reviewer', empty: { name: '' } },
}

export default function ServiceAdmin() {
  const [tab, setTab] = useState('editorial')
  const cur = tabConfig[tab]
  const crud = useSectionCrud({ page: 'founder', slug: 'service', dataKey: cur.dataKey, emptyForm: cur.empty })

  const columns = {
    editorial: [
      { key: 'journal', label: 'Journal' },
      { key: 'period', label: 'Period' },
    ],
    reviewers: [
      { key: 'name', label: 'Journal Name' },
    ],
    committees: [
      { key: 'year', label: 'Year' },
      { key: 'title', label: 'Title' },
      { key: 'org', label: 'Org' },
    ],
  }[tab]

  const formFields = (form, setField) => {
    if (tab === 'editorial') {
      return (
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
          <FormField label="Journal" name="journal" value={form.journal} onChange={setField} />
          <FormField label="Period" name="period" value={form.period} onChange={setField} />
        </div>
      )
    }
    if (tab === 'reviewers') {
      return <FormField label="Journal Name" name="name" value={form.name} onChange={setField} />
    }
    return (
      <>
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
          <FormField label="Year" name="year" value={form.year} onChange={setField} />
          <div className="md:col-span-2">
            <FormField label="Title" name="title" value={form.title} onChange={setField} />
          </div>
        </div>
        <FormField label="Organization" name="org" value={form.org} onChange={setField} />
      </>
    )
  }

  const buildPayload = (form) => {
    if (tab === 'editorial') return { journal: form.journal, period: form.period }
    if (tab === 'reviewers') return { name: form.name }
    return { year: form.year, title: form.title, org: form.org }
  }

  function switchTab(newTab) {
    setTab(newTab)
    crud.cancelForm()
  }

  const tabBar = (
    <div className="flex gap-2 mb-4">
      {Object.entries(tabConfig).map(([key, c]) => (
        <button
          key={key}
          onClick={() => switchTab(key)}
          className={`px-4 py-2 rounded text-sm font-medium ${tab === key ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}
        >
          {c.tabLabel} ({tab === key ? crud.items.length : (crud.sectionData?.[c.dataKey]?.length || 0)})
        </button>
      ))}
    </div>
  )

  return <CrudPage title="Professional Service" noun={cur.label} crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} tabBar={tabBar} />
}
