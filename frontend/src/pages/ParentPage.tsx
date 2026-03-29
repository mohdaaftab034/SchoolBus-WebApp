import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Bus, Check, Clock, Gauge, LogOut, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getBusById, getRouteById, school, students } from '@/data/mock-data'
import { cn } from '@/lib/utils'

interface NotificationItem {
  id: string
  title: string
  detail: string
  time: string
  channel: string
  highlight: boolean
}

export default function ParentPage() {
  const navigate = useNavigate()
  const demoParent = students[0]

  const trackedStudent = useMemo(() => {
    return (
      students.find((student) => student.id === demoParent.id) ||
      students.find((student) => student.parentEmail === demoParent.parentEmail) ||
      students[0]
    )
  }, [demoParent.id, demoParent.parentEmail])

  const trackedBus = trackedStudent ? getBusById(trackedStudent.busId) : undefined
  const trackedRoute = trackedBus ? getRouteById(trackedBus.routeId) : undefined
  const trackedStop = trackedStudent
    ? trackedRoute?.stops.find((stop) => stop.id === trackedStudent.stopId)
    : undefined

  const [eta, setEta] = useState(8)
  const [distance, setDistance] = useState(2.3)
  const [speed, setSpeed] = useState(34)
  const [activeTab, setActiveTab] = useState<'bus' | 'notifications'>('bus')

  useEffect(() => {
    if (!trackedBus) return

    const interval = setInterval(() => {
      setEta((prev) => Math.max(1, prev - (Math.random() > 0.6 ? 1 : 0)))
      setDistance((prev) => Math.max(0.2, Number((prev - Math.random() * 0.08).toFixed(1))))
      setSpeed(28 + Math.floor(Math.random() * 12))
    }, 5000)

    return () => clearInterval(interval)
  }, [trackedBus])

  const notifications: NotificationItem[] = [
    {
      id: '1',
      title: `Bus nearby - ${eta} min away`,
      detail: `Please be at ${trackedStop?.name || 'your stop'}`,
      time: '7:38 AM',
      channel: 'Push notification',
      highlight: true
    },
    {
      id: '2',
      title: `${trackedStudent?.name || 'Student'} boarded the bus`,
      detail: `${trackedBus?.busNumber || 'Bus 01'} - ${trackedStop?.name || 'Sector 10 stop'} - 7:42 AM`,
      time: '7:42 AM',
      channel: 'Push + SMS',
      highlight: true
    },
    {
      id: '3',
      title: 'Bus left school',
      detail: 'Afternoon route started - 3:10 PM',
      time: 'Expected',
      channel: '3:10 PM',
      highlight: false
    },
    {
      id: '4',
      title: `${trackedStudent?.name?.split(' ')[0] || 'Student'} dropped safely`,
      detail: `${trackedStop?.name || 'Sector 10'} - estimated 3:48 PM`,
      time: 'Upcoming',
      channel: 'today',
      highlight: false
    }
  ]

  const handleLogout = () => {
    navigate('/admin/dashboard')
  }

  if (!trackedStudent || !trackedBus) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">No parent tracking data available.</p>
      </div>
    )
  }

  const busProgress = Math.min(100, Math.max(0, (8 - eta) * 12.5))

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="max-w-105 mx-auto w-full flex flex-col min-h-screen">
        <header className="bg-card border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bus className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">{trackedStudent.name}&apos;s bus</h1>
                <p className="text-sm text-muted-foreground">{trackedBus.busNumber} · {trackedRoute?.name || school.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-success text-sm">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              Live
            </div>
          </div>
        </header>

        <div className="px-4 py-3 bg-card border-b border-border">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'bus' | 'notifications')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="bus">Bus</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {activeTab === 'bus' ? (
          <>
            <div className="px-4 py-3 bg-card border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Trip Progress</span>
                <span className="text-sm text-muted-foreground">ETA {eta} min</span>
              </div>
              <Progress value={busProgress} className="h-2" />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
              <div className="flex items-center gap-3 rounded-lg border p-3 border-success bg-success/5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success text-success-foreground shrink-0">
                  <Check className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{trackedStudent.name} boarded the bus</p>
                  <p className="text-sm text-muted-foreground truncate">Today at 7:42 AM · {trackedStop?.name || 'Your stop'}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-border bg-card p-3 text-center">
                  <div className="mx-auto mb-1 flex items-center justify-center text-primary">
                    <Clock className="h-4 w-4" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">{eta}</p>
                  <p className="text-xs text-muted-foreground">min ETA</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 text-center">
                  <div className="mx-auto mb-1 flex items-center justify-center text-primary">
                    <Navigation className="h-4 w-4" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">{distance.toFixed(1)}</p>
                  <p className="text-xs text-muted-foreground">km away</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 text-center">
                  <div className="mx-auto mb-1 flex items-center justify-center text-primary">
                    <Gauge className="h-4 w-4" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">{speed}</p>
                  <p className="text-xs text-muted-foreground">km/h</p>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-3">
                <p className="text-sm font-medium text-foreground mb-3">Today&apos;s activity</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success" />
                      Boarded bus at {trackedStop?.name || 'Your stop'}
                    </span>
                    <span className="text-muted-foreground">7:42</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success" />
                      Bus departed stop
                    </span>
                    <span className="text-muted-foreground">7:44</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-border" />
                      Arrived at school
                    </span>
                    <span>est. 8:05</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
            {notifications.map((item) => (
              <article
                key={item.id}
                className={cn(
                  'rounded-lg border p-3 transition-colors',
                  item.highlight ? 'border-success bg-success/5' : 'border-border bg-card'
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full shrink-0',
                    item.highlight ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                  )}>
                    <Bell className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time} · {item.channel}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="sticky bottom-0 p-4 bg-background border-t border-border">
          <Button
            variant="outline"
            className="w-full h-12 text-base font-semibold gap-2"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  )
}
