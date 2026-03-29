import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/dashboard/sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="md:ml-50 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
