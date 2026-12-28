'use client'

import { useState } from 'react'
import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'
import ImageUploader from '../components/ImageUploader'
import { APPOINTMENT_TYPES, getAppointmentType } from '../../components/appointmentTypes'

const emptyAppt = { logo_url: '', name: '', appointment_type: '' }
const emptyGlobal = { name: '', abbr: '', logo_url: '' }

export default function AppointmentsAdmin() {
  const [tab, setTab] = useState('appointments')
  const isAppt = tab === 'appointments'
  const dataKey = isAppt ? 'appointments' : 'global_experience'
  const crud = useSectionCrud({ page: 'founder', slug: 'appointments', dataKey, emptyForm: isAppt ? emptyAppt : emptyGlobal })

  const columns = isAppt
    ? [
        { key: 'logo_url', label: 'Logo', render: (v) => v ? <img src={v} alt="" className="w-8 h-8 object-contain rounded border bg-white p-0.5" /> : '—' },
        { key: 'name', label: 'Name' },
        { key: 'appointment_type', label: 'Type', render: (_, row) => APPOINTMENT_TYPES.find((t) => t.value === getAppointmentType(row || {}))?.label },
      ]
    : [
        { key: 'logo_url', label: 'Logo', render: (v) => v ? <img src={v} alt="" className="w-8 h-8 object-contain rounded border bg-white p-0.5" /> : '—' },
        { key: 'abbr', label: 'Abbr' },
        { key: 'name', label: 'Name' },
      ]

  const formFields = (form, setField) => {
    if (!isAppt) {
      return (
        <>
          <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
            <FormField label="Abbreviation" name="abbr" value={form.abbr} onChange={setField} />
            <FormField label="Name" name="name" value={form.name} onChange={setField} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
            {form.logo_url ? (
              <div className="flex items-center gap-4 mb-2">
                <img src={form.logo_url} alt="Logo preview" className="w-12 h-12 object-contain rounded border bg-white p-1" />
                <button type="button" onClick={() => setField({ target: { name: 'logo_url', value: '' } })} className="text-sm text-red-600 hover:text-red-800">Remove</button>
              </div>
            ) : (
              <ImageUploader onUpload={(url) => setField({ target: { name: 'logo_url', value: url } })} />
            )}
          </div>
        </>
      )
    }
    return (
      <>
        <FormField label="Name" name="name" value={form.name} onChange={setField} />
        <FormField label="Type" name="appointment_type" type="select" value={getAppointmentType(form)} onChange={setField} options={APPOINTMENT_TYPES} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
          {form.logo_url ? (
            <div className="flex items-center gap-4 mb-2">
              <img src={form.logo_url} alt="Logo preview" className="w-12 h-12 object-contain rounded border bg-white p-1" />
              <button type="button" onClick={() => setField({ target: { name: 'logo_url', value: '' } })} className="text-sm text-red-600 hover:text-red-800">Remove</button>
            </div>
          ) : (
            <ImageUploader onUpload={(url) => setField({ target: { name: 'logo_url', value: url } })} />
          )}
        </div>
      </>
    )
  }

  const buildPayload = (form) =>
    isAppt ? { logo_url: form.logo_url || null, name: form.name, appointment_type: getAppointmentType(form) } : { name: form.name, abbr: form.abbr, logo_url: form.logo_url || null }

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
