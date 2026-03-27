import Link from 'next/link'
import { createClient } from '../../lib/supabase/server'
import AdminHeader from './components/AdminHeader'

const contentSections = [
  { key: 'publications', label: 'Publications', page: 'founder', slug: 'publications', dataKey: 'items', href: '/admin/publications', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { key: 'grants', label: 'Grants', page: 'founder', slug: 'grants', dataKey: 'items', href: '/admin/grants', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { key: 'awards', label: 'Awards', page: 'founder', slug: 'awards', dataKey: 'awards', href: '/admin/awards', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { key: 'books', label: 'Books & Invited Lectures', page: 'founder', slug: 'lectures', dataKey: 'books', href: '/admin/books', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { key: 'service', label: 'Professional Service', page: 'founder', slug: 'service', dataKey: 'editorial_boards', href: '/admin/service', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { key: 'community', label: 'Community', page: 'main', slug: 'community', dataKey: 'categories', href: '/admin/community', color: 'bg-teal-50 text-teal-700 border-teal-200' },
  { key: 'media', label: 'Media', page: 'main', slug: 'media', dataKey: 'items', href: '/admin/media', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { key: 'education', label: 'Education', page: 'founder', slug: 'education', dataKey: 'items', href: '/admin/education', color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { key: 'appointments', label: 'Academic Appointments', page: 'founder', slug: 'appointments', dataKey: 'appointments', href: '/admin/appointments', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
]

export default async function AdminDashboard() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch all website rows for counting
  const { data: rows } = await supabase.from('website').select('page, slug, data')

  const counts = {}
  contentSections.forEach((section) => {
    const row = rows?.find((r) => r.page === section.page && r.slug === section.slug)
    if (row?.data) {
      const arr = row.data[section.dataKey]
      counts[section.key] = Array.isArray(arr) ? arr.length : null
    } else {
      counts[section.key] = null
    }
  })

  const firstName = user?.user_metadata?.first_name || user?.email?.split('@')[0] || 'Admin'

  return (
    <>
      <AdminHeader title="Dashboard" />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Welcome banner */}
        <div className="bg-[#2D5016] rounded-xl p-6 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-1">
            Welcome back, {firstName}
          </h2>
          <p className="text-white/70 text-sm">
            Manage content for the Azwie Foundation website from this dashboard.
          </p>
        </div>

        {/* Content count cards */}
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Content Overview
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {contentSections.map((section) => {
            const count = counts[section.key]
            return (
              <Link
                key={section.key}
                href={section.href}
                prefetch={false}
                className="group bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${section.color}`}>
                    {section.label}
                  </span>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-[#2D5016] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {count !== null && count !== undefined ? count : '--'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {count !== null && count !== undefined ? 'total entries' : 'no data yet'}
                </p>
              </Link>
            )
          })}
        </div>

        {/* Quick links */}
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 mt-10">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/admin/sections"
            prefetch={false}
            className="group flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
          >
            <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-[#2D5016]/10 transition-colors">
              <svg className="w-5 h-5 text-gray-600 group-hover:text-[#2D5016] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5h16M4 10h16M4 15h16M4 20h16" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-gray-900">Edit Sections</p>
              <p className="text-sm text-gray-500">Reorder and manage page sections</p>
            </div>
          </Link>

          <Link
            href="/admin/images"
            prefetch={false}
            className="group flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
          >
            <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-[#2D5016]/10 transition-colors">
              <svg className="w-5 h-5 text-gray-600 group-hover:text-[#2D5016] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-gray-900">Manage Images</p>
              <p className="text-sm text-gray-500">Upload and organize media files</p>
            </div>
          </Link>

          <Link
            href="/admin/navigation"
            prefetch={false}
            className="group flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all"
          >
            <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-[#2D5016]/10 transition-colors">
              <svg className="w-5 h-5 text-gray-600 group-hover:text-[#2D5016] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-gray-900">Site Navigation</p>
              <p className="text-sm text-gray-500">Configure menu links and order</p>
            </div>
          </Link>
        </div>
      </div>
    </>
  )
}
