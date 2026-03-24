import { redirect } from 'next/navigation'
import { createClient } from '../../lib/supabase/server'
import AdminSidebar from './components/AdminSidebar'

export const metadata = {
  title: 'Admin | Azwie Foundation',
}

export default async function AdminLayout({ children }) {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  // No session: either login page (allowed by middleware) or a protected page.
  // Middleware handles redirecting unauthenticated users away from protected
  // pages, so if we reach here without a session it's the login page.
  // Render children without the sidebar chrome.
  if (!session) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar userEmail={session.user.email} />
      <main className="flex-1 lg:ml-64 min-h-screen">
        {children}
      </main>
    </div>
  )
}
