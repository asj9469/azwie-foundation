'use client'

import { useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const emptyAppt = { icon: '', name: '' }
const emptyGlobal = { name: '', abbr: '' }

export default function AppointmentsAdmin() {
  const [tab, setTab] = useState('appointments')
  const isAppt = tab === 'appointments'
  const dataKey = isAppt ? 'appointments' : 'global_experience'
  const crud = useSectionCrud({ page: 'founder', slug: 'appointments', dataKey, emptyForm: isAppt ? emptyAppt : emptyGlobal })

  const columns = isAppt
    ? [
        { key: 'icon', label: 'Icon' },
        { key: 'name', label: 'Name' },
      ]
    : [
        { key: 'abbr', label: 'Abbr' },
        { key: 'name', label: 'Name' },
      ]

  const formFields = (form, setField) => (
    <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
      <FormField
        label={isAppt ? 'Icon (emoji)' : 'Abbreviation'}
        name={isAppt ? 'icon' : 'abbr'}
        value={isAppt ? form.icon : form.abbr}
        onChange={setField}
      />
      <FormField label="Name" name="name" value={form.name} onChange={setField} />
    </div>
  )

  const buildPayload = (form) =>
    isAppt ? { icon: form.icon, name: form.name } : { name: form.name, abbr: form.abbr }

  const noun = isAppt ? 'Appointment' : 'Experience'

  function switchTab(newTab) {
    setTab(newTab)
    crud.cancelForm()
  }

  const tabBar = (
    <div className="flex gap-2 mb-4">
      <button onClick={() => switchTab('appointments')} className={`px-4 py-2 rounded text-sm font-medium ${isAppt ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Academic Appointments ({isAppt ? crud.items.length : (crud.sectionData?.appointments?.length || 0)})
      </button>
      <button onClick={() => switchTab('global')} className={`px-4 py-2 rounded text-sm font-medium ${!isAppt ? 'bg-[#2D5016] text-white' : 'border hover:bg-gray-50'}`}>
        Global Experiences ({!isAppt ? crud.items.length : (crud.sectionData?.global_experience?.length || 0)})
      </button>
    </div>
  )

  return <CrudPage title="Academic Appointments & Global Experiences" noun={noun} crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} tabBar={tabBar} />
}
