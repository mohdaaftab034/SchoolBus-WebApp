'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Bus, MapPin, Clock, Gauge, Navigation, Check, Circle } from 'lucide-react'
import ParentMap from '@/components/parent/parent-map'
import { 
  getStudentByToken, 
  getBusById, 
  getRouteById,
  school,
  type Student,
  type Bus as BusType,
  type Route
} from '@/data/mock-data'
import { cn } from '@/lib/utils'
import { formatTime } from '@/lib/format'

interface TimelineEvent {
  id: string
  label: string
  time: string | null
  status: 'completed' | 'current' | 'pending'
}

export default function TrackingPage() {
  const params = useParams()
  const token = params.token as string
  
  const [student, setStudent] = useState<Student | null>(null)
  const [bus, setBus] = useState<BusType | null>(null)
  const [route, setRoute] = useState<Route | null>(null)
  const [busLocation, setBusLocation] = useState({ lat: 0, lng: 0 })
  const [eta, setEta] = useState(12)
  const [distance, setDistance] = useState(2.4)
  const [speed, setSpeed] = useState(28)

  // Load data
  useEffect(() => {
    const studentData = getStudentByToken(token)
    if (studentData) {
      setStudent(studentData)
      const busData = getBusById(studentData.busId)
      if (busData) {
        setBus(busData)
        setBusLocation(busData.currentLocation)
        const routeData = getRouteById(busData.routeId)
        if (routeData) {
          setRoute(routeData)
        }
      }
    }
  }, [token])

  // Simulate real-time updates
  useEffect(() => {
    if (!bus) return

    const interval = setInterval(() => {
      // Simulate bus moving
      setBusLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.002,
        lng: prev.lng + (Math.random() - 0.5) * 0.002
      }))
      
      // Update ETA
      setEta(prev => Math.max(1, prev - (Math.random() > 0.7 ? 1 : 0)))
      setDistance(prev => Math.max(0.1, prev - (Math.random() * 0.1)))
      setSpeed(20 + Math.floor(Math.random() * 20))
    }, 5000)

    return () => clearInterval(interval)
  }, [bus])

  if (!student || !bus) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Invalid tracking link or student not found</p>
        </div>
      </div>
    )
  }

  // Get student's stop
  const studentStop = route?.stops.find(s => s.id === student.stopId)

  // Generate timeline events
  const timeline: TimelineEvent[] = [
    {
      id: 'nearby',
      label: 'Bus nearby',
      time: student.status === 'picked-up' ? '7:00 AM' : null,
      status: student.status === 'picked-up' ? 'completed' : 'pending'
    },
    {
      id: 'boarded',
      label: 'Boarded',
      time: student.status === 'picked-up' ? '7:02 AM' : null,
      status: student.status === 'picked-up' ? 'completed' : 'pending'
    },
    {
      id: 'enroute',
      label: 'En route to school',
      time: student.status === 'picked-up' ? '7:05 AM' : null,
      status: student.status === 'picked-up' ? 'current' : 'pending'
    },
    {
      id: 'arrived',
      label: 'Arrived at school',
      time: student.status === 'dropped-off' ? '7:45 AM' : null,
      status: student.status === 'dropped-off' ? 'completed' : 'pending'
    }
  ]

  // Notification history
  const notifications = [
    { id: '1', message: 'Bus is approaching your stop', time: '7:00 AM' },
    { id: '2', message: `${student.name} has boarded the bus`, time: '7:02 AM' },
    { id: '3', message: 'Bus is on the way to school', time: '7:05 AM' }
  ].filter(() => student.status === 'picked-up')

  // Status banner
  const getStatusBanner = () => {
    if (student.status === 'picked-up') {
      return { color: 'bg-success', text: 'On Bus - En Route to School' }
    }
    if (student.status === 'dropped-off') {
      return { color: 'bg-primary', text: 'Arrived at School' }
    }
    if (student.status === 'absent') {
      return { color: 'bg-destructive', text: 'Marked Absent Today' }
    }
    return { color: 'bg-muted', text: 'Waiting for Pickup' }
  }

  const statusBanner = getStatusBanner()

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed container for mobile */}
      <div className="max-w-[420px] mx-auto w-full">
        {/* Dark Header */}
        <header className="bg-foreground text-background px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bus className="h-5 w-5" />
              <span className="font-semibold">SafeRoute</span>
              <span className="text-background/60">·</span>
              <span className="text-background/80 text-sm">{school.name}</span>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-sm text-background/70">{student.className}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-background/70">Bus</p>
              <p className="font-medium">{bus.busNumber}</p>
            </div>
          </div>
        </header>

        {/* Status Banner */}
        <div className={cn('px-4 py-2 text-center text-white font-medium', statusBanner.color)}>
          {statusBanner.text}
        </div>

        {/* Map */}
        <div className="h-[200px]">
          <ParentMap 
            busLocation={busLocation} 
            studentStop={studentStop}
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 border-b border-border">
          <div className="flex flex-col items-center justify-center py-3 border-r border-border">
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Clock className="h-4 w-4" />
              <span className="text-xs">ETA</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{eta} min</p>
          </div>
          <div className="flex flex-col items-center justify-center py-3 border-r border-border">
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Navigation className="h-4 w-4" />
              <span className="text-xs">Distance</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{distance.toFixed(1)} km</p>
          </div>
          <div className="flex flex-col items-center justify-center py-3">
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Gauge className="h-4 w-4" />
              <span className="text-xs">Speed</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{speed} km/h</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="px-4 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground mb-3">Today&apos;s Journey</h3>
          <div className="space-y-0">
            {timeline.map((event, index) => (
              <div key={event.id} className="flex items-start gap-3">
                {/* Icon */}
                <div className="flex flex-col items-center">
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center',
                    event.status === 'completed' && 'bg-success text-success-foreground',
                    event.status === 'current' && 'bg-primary text-primary-foreground',
                    event.status === 'pending' && 'bg-muted text-muted-foreground'
                  )}>
                    {event.status === 'completed' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : event.status === 'current' ? (
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    ) : (
                      <Circle className="h-3 w-3" />
                    )}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className={cn(
                      'w-0.5 h-8',
                      event.status !== 'pending' ? 'bg-success' : 'bg-border'
                    )} />
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-4">
                  <p className={cn(
                    'text-sm font-medium',
                    event.status === 'pending' ? 'text-muted-foreground' : 'text-foreground'
                  )}>
                    {event.label}
                  </p>
                  {event.time && (
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notification History */}
        <div className="px-4 py-4">
          <h3 className="font-semibold text-foreground mb-3">Notifications</h3>
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No notifications yet today
            </p>
          ) : (
            <div className="space-y-2">
              {notifications.map(notification => (
                <div 
                  key={notification.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border"
                >
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-4 text-center border-t border-border">
          <p className="text-xs text-muted-foreground">
            Powered by SafeRoute · Real-time tracking updates every 5 seconds
          </p>
        </div>
      </div>
    </div>
  )
}
