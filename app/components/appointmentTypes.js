export const APPOINTMENT_TYPES = [
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
]

// Used only for entries saved before the admin area had a Type field
const FULL_TIME_BY_DEFAULT = ['new york university', 'rutgers', 'university of hawai', 'inje university']

export function getAppointmentType(item) {
  if (item.appointment_type) return item.appointment_type
  const name = (item.name || '').toLowerCase()
  return FULL_TIME_BY_DEFAULT.some((start) => name.startsWith(start)) ? 'full_time' : 'part_time'
}
