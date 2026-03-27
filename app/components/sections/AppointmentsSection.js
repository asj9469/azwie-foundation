import { sectionBase, sectionBgCream, sectionContainer, sectionLabel, sectionTitle } from './sectionClasses'

export default function AppointmentsSection({ section, appointments, globalExperience }) {
  return (
    <section className={`${sectionBgCream} ${sectionBase}`} id="appointments">
      <div className={`${sectionContainer} reveal`}>
        <div className={`${sectionLabel} reveal`}>{section.label}</div>
        <div className={sectionTitle} dangerouslySetInnerHTML={{
          __html: (section.title || '').replace(/\n/g, '<br />')
        }} />
      </div>
      <div className="grid grid-cols-2 gap-12 max-w-[1100px] mx-auto max-md:grid-cols-1">
        <div className="reveal">
          <h3 className="font-display text-[1.3rem] text-green-deep mb-5">{section.static_content?.appointments_heading || 'Academic Appointments'}</h3>
          <div className="flex flex-col gap-4">
            {(appointments || []).map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-md shadow-card transition-all duration-smooth ease-smooth hover:translate-x-1 hover:shadow-medium">
                <div className="w-10 h-10 min-w-[40px] rounded-[10px] bg-green-mist flex items-center justify-center text-base">{item.icon}</div>
                <span className="font-medium text-[0.95rem]">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <h3 className="font-display text-[1.3rem] text-green-deep mb-5">{section.static_content?.global_experience_heading || 'Global Experience'}</h3>
          <div className="flex flex-col gap-4">
            {(globalExperience || []).map((item) => (
              <div key={item.id} className="p-4 bg-white rounded-md border-l-[3px] border-l-green-light shadow-card transition-all duration-smooth ease-smooth hover:translate-x-1 hover:shadow-medium">
                <div className="font-semibold text-[0.95rem] text-text-primary">{item.name}</div>
                <div className="text-[0.8rem] text-text-muted mt-0.5">{item.abbr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
