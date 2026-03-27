'use client'

import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'
import ImageUploader from '../components/ImageUploader'

const emptyForm = { degree: '', school: '', year: '', thesis: '', dissertation: '', candidacy: '', is_current: false, logo_url: '' }

export default function EducationAdmin() {
  const crud = useSectionCrud({ page: 'founder', slug: 'education', dataKey: 'items', emptyForm })

  const columns = [
    { key: 'degree', label: 'Degree' },
    { key: 'school', label: 'School', render: (v) => v?.slice(0, 40) || '' },
    { key: 'year', label: 'Year' },
  ]

  const formFields = (form, setField) => (
    <>
      <FormField label="Degree" name="degree" value={form.degree} onChange={setField} />
      <FormField label="School" name="school" value={form.school} onChange={setField} />
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <FormField label="Year" name="year" value={form.year} onChange={setField} />
        <FormField label="Currently enrolled" name="is_current" type="checkbox" value={form.is_current} onChange={setField} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">School Logo</label>
        {form.logo_url ? (
          <div className="flex items-center gap-4 mb-2">
            <img src={form.logo_url} alt="Logo preview" className="w-12 h-12 object-contain rounded border bg-white p-1" />
            <button type="button" onClick={() => setField({ target: { name: 'logo_url', value: '' } })} className="text-sm text-red-600 hover:text-red-800">Remove</button>
          </div>
        ) : (
          <ImageUploader onUpload={(url) => setField({ target: { name: 'logo_url', value: url } })} />
        )}
      </div>
      <FormField label="Thesis" name="thesis" value={form.thesis} onChange={setField} />
      <FormField label="Dissertation" name="dissertation" type="textarea" value={form.dissertation} onChange={setField} />
      <FormField label="Candidacy" name="candidacy" value={form.candidacy} onChange={setField} />
    </>
  )

  const buildPayload = (form) => ({
    degree: form.degree,
    school: form.school,
    year: form.year,
    thesis: form.thesis || null,
    dissertation: form.dissertation || null,
    candidacy: form.candidacy || null,
    is_current: form.is_current,
    logo_url: form.logo_url || null,
  })

  return <CrudPage title="Education" noun="Education" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} onReorder={crud.handleReorder} />
}
