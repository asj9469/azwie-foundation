export default function AppointmentsSection({ section, appointments, globalExperience }) {
  return (
    <section className="appointments-section" id="appointments">
      <div className="section-container reveal">
        <div className="section-title" dangerouslySetInnerHTML={{
          __html: (section.title || '').replace(/\n/g, '<br />')
        }} />
      </div>
      <div className="academic-cols">
        <div className="reveal">
          <h3 className="academic-col-title">Academic Appointments</h3>
          <div className="appointments-list">
            {(appointments || []).map((item) => (
              <div key={item.id} className="appointment-item">
                <div className="univ-icon">{item.icon}</div>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <h3 className="academic-col-title">Global Experience</h3>
          <div className="global-list">
            {(globalExperience || []).map((item) => (
              <div key={item.id} className="global-item">
                <div className="org-name">{item.name}</div>
                <div className="org-abbr">{item.abbr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
