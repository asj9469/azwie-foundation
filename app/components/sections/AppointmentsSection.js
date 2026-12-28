import CollapsibleSection from '../CollapsibleSection'
import { APPOINTMENT_TYPES, getAppointmentType } from '../appointmentTypes'
import { serviceSubtitle } from './sectionClasses'

export default function AppointmentsSection({ section, appointments, globalExperience }) {
  const heading = section.static_content?.appointments_heading || 'Academic Appointments'
  const groups = APPOINTMENT_TYPES.map((type) => ({
    ...type,
    items: (appointments || []).filter((item) => getAppointmentType(item) === type.value),
  })).filter((group) => group.items.length > 0)

  return (
    <CollapsibleSection
      section={section}
      title={<span dangerouslySetInnerHTML={{ __html: (section.title || '').replace(/\n/g, '<br />') }} />}
    >
      <div className="grid grid-cols-2 gap-12 max-w-[1100px] mx-auto max-md:grid-cols-1">
        <div className="reveal">
          {groups.map((group, i) => (
            <div key={group.value} className={i > 0 ? 'mt-8' : ''}>
              <h3 className={`${serviceSubtitle} !mt-0`}>{group.label} {heading}</h3>
              <div className="flex flex-col gap-4">
                {group.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-md shadow-card transition-all duration-smooth ease-smooth hover:translate-x-1 hover:shadow-medium">
                    {item.logo_url ? (
                      <img src={item.logo_url} alt="" className="w-10 h-10 min-w-[40px] object-contain rounded-[10px] border border-gray-200 bg-white p-0.5" />
                    ) : (
                      <div className="w-10 h-10 min-w-[40px] rounded-[10px] bg-green-mist flex items-center justify-center text-base">{item.icon}</div>
                    )}
                    <span className="font-medium text-[0.95rem]">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="reveal">
          <h3 className={`${serviceSubtitle} !mt-0`}>{section.static_content?.global_experience_heading || 'Global Experiences'}</h3>
          <div className="flex flex-col gap-4">
            {(globalExperience || []).map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-md border-l-[3px] border-l-green-light shadow-card transition-all duration-smooth ease-smooth hover:translate-x-1 hover:shadow-medium">
                {item.logo_url && (
                  <img src={item.logo_url} alt="" className="w-10 h-10 min-w-[40px] object-contain rounded-[10px] border border-gray-200 bg-white p-0.5" />
                )}
                <div>
                  <div className="font-semibold text-[0.95rem] text-text-primary">{item.name}</div>
                  <div className="text-[0.8rem] text-text-muted mt-0.5">{item.abbr}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CollapsibleSection>
  )
}
