'use client'

import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  MapPin, 
  Bus, 
  Users, 
  GraduationCap, 
  Route, 
  BarChart3, 
  Settings,
  LogOut,
  Menu
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tracking', label: 'Live Tracking', icon: MapPin },
  { href: '/dashboard/buses', label: 'Buses', icon: Bus },
  { href: '/dashboard/drivers', label: 'Drivers', icon: Users },
  { href: '/dashboard/students', label: 'Students', icon: GraduationCap },
  { href: '/dashboard/routes', label: 'Routes', icon: Route },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const pathname = useLocation().pathname
  const navigate = useNavigate()

  const handleLogout = () => {
    setMobileNavOpen(false)
    navigate('/admin/dashboard')
  }

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <div className="flex items-center gap-2 px-4 py-5 border-b border-border">
        <Bus className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold text-foreground">SafeRoute</span>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href))

          return (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={() => {
                if (mobile) {
                  setMobileNavOpen(false)
                }
              }}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary border-l-2 border-primary -ml-0.5 pl-3.5'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <div className="px-3 py-2 mb-2">
          <p className="text-sm font-medium text-foreground truncate">
            School Name
          </p>
          <p className="text-xs text-muted-foreground truncate">
            admin@school.edu.in
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </>
  )

  return (
    <>
      <header className="md:hidden sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bus className="h-5 w-5 text-primary" />
          <span className="font-semibold text-foreground">SafeRoute</span>
        </div>
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-65 p-0">
            <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
            <div className="h-full bg-card border-r border-border flex flex-col">
              <SidebarContent mobile />
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <aside className="hidden md:flex fixed left-0 top-0 z-40 h-screen w-50 bg-card border-r border-border flex-col">
        <SidebarContent />
      </aside>
    </>
  )
}
