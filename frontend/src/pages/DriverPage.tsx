'use client'

import { useState, useEffect, useCallback } from 'react'
import { Bus, MapPin, AlertTriangle, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  buses, 
  students as initialStudents, 
  routes, 
  getDriverByBusId,
  type Student 
} from '@/data/mock-data'
import { useSocket } from '@/context/socket-context'
import { cn } from '@/lib/utils'
import { formatTime } from '@/lib/format'

type TripType = 'pickup' | 'dropoff'

export default function DriverPage() {
  // Using bus-1 as the current driver's bus
  const bus = buses[0]
  const driver = getDriverByBusId(bus.id)
  const route = routes.find(r => r.busId === bus.id)
  
  const [tripType, setTripType] = useState<TripType>('pickup')
  const [students, setStudents] = useState<Student[]>(
    initialStudents.filter(s => s.busId === bus.id)
  )
  const [actionTimestamps, setActionTimestamps] = useState<Record<string, string>>({})
  
  const { emitDriverLocation, emitPickup, emitDropoff, emitSOS } = useSocket()

  // Simulate GPS - emit location every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate moving location
      const lat = bus.currentLocation.lat + (Math.random() - 0.5) * 0.001
      const lng = bus.currentLocation.lng + (Math.random() - 0.5) * 0.001
      emitDriverLocation(bus.id, lat, lng)
    }, 5000)

    return () => clearInterval(interval)
  }, [bus.id, bus.currentLocation, emitDriverLocation])

  const handleAction = useCallback((studentId: string, action: 'pickup' | 'dropoff' | 'absent') => {
    const student = students.find(s => s.id === studentId)
    if (!student) return

    const timestamp = formatTime(new Date())

    setStudents(prev => prev.map(s => 
      s.id === studentId 
        ? { 
            ...s, 
            status: action === 'absent' ? 'absent' : 
                   action === 'pickup' ? 'picked-up' : 'dropped-off'
          }
        : s
    ))

    setActionTimestamps(prev => ({ ...prev, [studentId]: timestamp }))

    if (action === 'pickup') {
      emitPickup(studentId, student.name, bus.id)
    } else if (action === 'dropoff') {
      emitDropoff(studentId, student.name, bus.id)
    }
  }, [students, bus.id, emitPickup, emitDropoff])

  const handleSOS = () => {
    if (confirm('Are you sure you want to send an SOS alert? This will notify the school administration immediately.')) {
      emitSOS(bus.id, driver?.name || 'Driver')
    }
  }

  // Calculate progress
  const completedCount = students.filter(s => 
    tripType === 'pickup' 
      ? s.status === 'picked-up' || s.status === 'absent'
      : s.status === 'dropped-off' || s.status === 'absent'
  ).length
  const totalCount = students.length
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  // Get stop name for a student
  const getStopName = (stopId: string) => {
    const stop = route?.stops.find(s => s.id === stopId)
    return stop?.name || 'Unknown stop'
  }

  // Sort students by stop order
  const sortedStudents = [...students].sort((a, b) => {
    const stopA = route?.stops.find(s => s.id === a.stopId)
    const stopB = route?.stops.find(s => s.id === b.stopId)
    return (stopA?.order || 0) - (stopB?.order || 0)
  })

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Fixed container for mobile */}
      <div className="max-w-[420px] mx-auto w-full flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-card border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bus className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">{bus.busNumber}</h1>
                <p className="text-sm text-muted-foreground">{route?.name || 'No route'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-success text-sm">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              GPS Active
            </div>
          </div>
        </header>

        {/* Trip Type Toggle */}
        <div className="px-4 py-3 bg-card border-b border-border">
          <Tabs value={tripType} onValueChange={(v) => setTripType(v as TripType)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="pickup">Morning Pickup</TabsTrigger>
              <TabsTrigger value="dropoff">Afternoon Drop-off</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Progress */}
        <div className="px-4 py-3 bg-card border-b border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">
              {completedCount} of {totalCount} students
            </span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Student List */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {sortedStudents.map(student => {
            const isCompleted = student.status === 'picked-up' || student.status === 'dropped-off'
            const isAbsent = student.status === 'absent'
            const timestamp = actionTimestamps[student.id]

            return (
              <div 
                key={student.id}
                className={cn(
                  'flex items-center gap-3 rounded-lg border p-3 transition-colors',
                  isCompleted && 'border-success bg-success/5',
                  isAbsent && 'border-destructive bg-destructive/5 opacity-60',
                  !isCompleted && !isAbsent && 'border-border bg-card'
                )}
              >
                {/* Avatar */}
                <div 
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium shrink-0',
                    isCompleted ? 'bg-success text-success-foreground' : 'bg-primary/10 text-primary'
                  )}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : getInitials(student.name)}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{student.name}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate">{getStopName(student.stopId)}</span>
                  </div>
                </div>

                {/* Action */}
                {isCompleted ? (
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-success">
                      {tripType === 'pickup' ? 'Picked Up' : 'Dropped Off'}
                    </p>
                    {timestamp && (
                      <p className="text-xs text-muted-foreground">{timestamp}</p>
                    )}
                  </div>
                ) : isAbsent ? (
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-destructive">Absent</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleAction(student.id, 'absent')}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      Absent
                    </button>
                    <Button
                      size="sm"
                      onClick={() => handleAction(student.id, tripType)}
                      className={cn(
                        'h-8',
                        tripType === 'pickup' 
                          ? 'bg-primary hover:bg-primary/90' 
                          : 'bg-success hover:bg-success/90'
                      )}
                    >
                      {tripType === 'pickup' ? 'Pick Up' : 'Drop Off'}
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* SOS Button - using sticky positioning in flex container */}
        <div className="sticky bottom-0 p-4 bg-background border-t border-border">
          <Button
            variant="destructive"
            className="w-full h-12 text-base font-semibold gap-2"
            onClick={handleSOS}
          >
            <AlertTriangle className="h-5 w-5" />
            SOS Emergency
          </Button>
        </div>
      </div>
    </div>
  )
}
