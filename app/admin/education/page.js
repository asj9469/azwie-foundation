'use client'

import { useSectionCrud } from '../helpers/useSectionCrud'
import CrudPage from '../components/CrudPage'
import FormField from '../components/FormField'

const emptyForm = { degree: '', school: '', year: '', thesis: '', dissertation: '', candidacy: '', is_current: false }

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
  })

  return <CrudPage title="Education" noun="Education" crud={crud} columns={columns} formFields={formFields} buildPayload={buildPayload} onReorder={crud.handleReorder} />
}
