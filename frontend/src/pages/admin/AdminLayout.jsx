import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  Calendar,
  ChartSpline,
  Grid2X2,
  List,
  LogOut,
  Settings,
  Wrench
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const sidebarSections = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', icon: Grid2X2, path: '/admin/dashboard' },
      { label: 'Schools', icon: List, path: '/admin/schools' }
    ]
  },
  {
    label: 'Revenue',
    items: [
      { label: 'Revenue', icon: ChartSpline, path: '/admin/revenue' },
      { label: 'Subscriptions', icon: Calendar, path: '/admin/subscriptions' }
    ]
  },
  {
    label: 'Tools',
    items: [
      { label: 'Notifications', icon: Bell, path: '/admin/notifications' },
      { label: 'Settings', icon: Settings, path: '/admin/settings' }
    ]
  }
]

const pageMeta = {
  '/admin/dashboard': {
    title: 'Admin dashboard',
    subtitle: 'Platform performance in the last 30 days'
  },
  '/admin/schools': {
    title: 'Schools',
    subtitle: 'Manage onboarding, plans, and account health'
  },
  '/admin/subscriptions': {
    title: 'Subscriptions',
    subtitle: 'Pricing plans and plan movement events'
  },
  '/admin/revenue': {
    title: 'Revenue analytics',
    subtitle: 'MRR, ARR and distribution insights'
  },
  '/admin/notifications': {
    title: 'Notifications',
    subtitle: 'Broadcast updates to school admins'
  },
  '/admin/settings': {
    title: 'Admin settings',
    subtitle: 'Global pricing and integration controls'
  }
}

function getPageMeta(pathname) {
  if (pathname.startsWith('/admin/schools/')) {
    return {
      title: 'School details',
      subtitle: 'Account, billing and operational overview'
    }
  }

  return pageMeta[pathname] || {
    title: 'Super admin panel',
    subtitle: 'SafeRoute platform operations'
  }
}

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const meta = getPageMeta(location.pathname)

  const handleLogout = () => {
    navigate('/admin/dashboard')
  }

  return (
    <div className="h-screen overflow-hidden bg-white">
      <div className="flex h-full">
        <aside className="w-[210px] shrink-0 border-r border-[#2d2d2b] bg-[#1a1a19] text-white">
          <div className="px-4 py-5 border-b border-[#2d2d2b]">
            <Link to="/admin/dashboard" className="block">
              <h1 className="text-xl font-semibold leading-tight">SafeRoute</h1>
              <p className="mt-1 text-xs text-[#9a978d]">Super admin panel</p>
            </Link>
          </div>

          <nav className="px-2 py-4 space-y-5">
            {sidebarSections.map((section) => (
              <div key={section.label}>
                <p className="px-2 pb-2 text-[11px] uppercase tracking-wide text-[#8f8c80]">{section.label}</p>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                          [
                            'flex items-center gap-2.5 rounded-md border-l-2 px-2.5 py-2 text-sm transition-colors',
                            isActive
                              ? 'border-l-[#185fa5] bg-[#2c2c2a] text-white'
                              : 'border-l-transparent text-[#c4c1b6] hover:bg-[#242422] hover:text-white'
                          ].join(' ')
                        }
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </NavLink>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="absolute bottom-0 w-[210px] border-t border-[#2d2d2b] px-3 py-4 bg-[#1a1a19]">
            <p className="truncate text-xs text-[#aaa69a]">superadmin@saferoute.in</p>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="mt-2 h-8 w-full justify-start px-2 text-[#dbd8ce] hover:bg-[#242422] hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col bg-white">
          <header className="flex h-16 items-center justify-between border-b border-[#e0ddd6] px-6">
            <div>
              <h2 className="text-lg font-semibold text-[#1f1f1d]">{meta.title}</h2>
              <p className="text-xs text-[#7f7a71]">{meta.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {location.pathname === '/admin/dashboard' && (
                <>
                  <Button variant="outline" className="border-[#e0ddd6]">Last 30 days</Button>
                  <Button className="bg-[#185fa5] hover:bg-[#11497f]">Export report</Button>
                </>
              )}
              {location.pathname === '/admin/schools' && (
                <>
                  <Button variant="outline" className="border-[#e0ddd6]">Export CSV</Button>
                  <Button className="bg-[#185fa5] hover:bg-[#11497f]">Onboard school</Button>
                </>
              )}
              {location.pathname === '/admin/revenue' && (
                <Button variant="outline" className="border-[#e0ddd6]">Download statement</Button>
              )}
              {location.pathname === '/admin/notifications' && (
                <Button className="bg-[#185fa5] hover:bg-[#11497f]">
                  <Wrench className="h-4 w-4" />
                  Notification templates
                </Button>
              )}
            </div>
          </header>

          <main className="flex-1 overflow-y-auto bg-white p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
