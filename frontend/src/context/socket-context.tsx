'use client'

import React, { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { toast } from 'sonner'

// Mock socket events - in production would use real socket.io
interface BusLocation {
  busId: string
  lat: number
  lng: number
  timestamp: string
}

interface StudentEvent {
  studentId: string
  studentName: string
  busId: string
  timestamp: string
}

interface BusAlert {
  id: string
  type: 'delay' | 'sos' | 'geofence' | 'speed' | 'info'
  message: string
  busId: string
  timestamp: string
}

interface SocketContextType {
  isConnected: boolean
  busLocations: Map<string, BusLocation>
  emitDriverLocation: (busId: string, lat: number, lng: number) => void
  emitPickup: (studentId: string, studentName: string, busId: string) => void
  emitDropoff: (studentId: string, studentName: string, busId: string) => void
  emitSOS: (busId: string, driverName: string) => void
  onBusLocationUpdate: (callback: (location: BusLocation) => void) => () => void
  onStudentPickup: (callback: (event: StudentEvent) => void) => () => void
  onStudentDropoff: (callback: (event: StudentEvent) => void) => () => void
  onBusAlert: (callback: (alert: BusAlert) => void) => () => void
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export function SocketProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [busLocations, setBusLocations] = useState<Map<string, BusLocation>>(new Map())
  
  // Event listeners storage
  const [locationListeners] = useState<Set<(location: BusLocation) => void>>(new Set())
  const [pickupListeners] = useState<Set<(event: StudentEvent) => void>>(new Set())
  const [dropoffListeners] = useState<Set<(event: StudentEvent) => void>>(new Set())
  const [alertListeners] = useState<Set<(alert: BusAlert) => void>>(new Set())

  // Simulate connection
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true)
      console.log('[SafeRoute Socket] Connected to mock server')
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Simulate periodic bus location updates
  useEffect(() => {
    if (!isConnected) return

    const interval = setInterval(() => {
      // Simulate slight movement for active buses
      setBusLocations(prev => {
        const newLocations = new Map(prev)
        
        // Simulate bus-1 moving
        const current = newLocations.get('bus-1') || { busId: 'bus-1', lat: 12.9716, lng: 77.5946, timestamp: '' }
        const newLocation: BusLocation = {
          busId: 'bus-1',
          lat: current.lat + (Math.random() - 0.5) * 0.001,
          lng: current.lng + (Math.random() - 0.5) * 0.001,
          timestamp: new Date().toISOString()
        }
        newLocations.set('bus-1', newLocation)
        
        // Notify listeners
        locationListeners.forEach(listener => listener(newLocation))
        
        return newLocations
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [isConnected, locationListeners])

  const emitDriverLocation = useCallback((busId: string, lat: number, lng: number) => {
    const location: BusLocation = {
      busId,
      lat,
      lng,
      timestamp: new Date().toISOString()
    }
    
    setBusLocations(prev => {
      const newLocations = new Map(prev)
      newLocations.set(busId, location)
      return newLocations
    })
    
    locationListeners.forEach(listener => listener(location))
    console.log('[SafeRoute Socket] Emitted driver:location', location)
  }, [locationListeners])

  const emitPickup = useCallback((studentId: string, studentName: string, busId: string) => {
    const event: StudentEvent = {
      studentId,
      studentName,
      busId,
      timestamp: new Date().toISOString()
    }
    
    pickupListeners.forEach(listener => listener(event))
    toast.success(`${studentName} picked up`, {
      description: `Student boarded the bus at ${new Date().toLocaleTimeString()}`
    })
    console.log('[SafeRoute Socket] Emitted driver:pickup', event)
  }, [pickupListeners])

  const emitDropoff = useCallback((studentId: string, studentName: string, busId: string) => {
    const event: StudentEvent = {
      studentId,
      studentName,
      busId,
      timestamp: new Date().toISOString()
    }
    
    dropoffListeners.forEach(listener => listener(event))
    toast.success(`${studentName} dropped off`, {
      description: `Student dropped off at ${new Date().toLocaleTimeString()}`
    })
    console.log('[SafeRoute Socket] Emitted driver:dropoff', event)
  }, [dropoffListeners])

  const emitSOS = useCallback((busId: string, driverName: string) => {
    const alert: BusAlert = {
      id: `sos-${Date.now()}`,
      type: 'sos',
      message: `SOS Alert from ${driverName} on ${busId}`,
      busId,
      timestamp: new Date().toISOString()
    }
    
    alertListeners.forEach(listener => listener(alert))
    toast.error('SOS Emergency Alert!', {
      description: alert.message,
      duration: 10000
    })
    console.log('[SafeRoute Socket] Emitted SOS alert', alert)
  }, [alertListeners])

  const onBusLocationUpdate = useCallback((callback: (location: BusLocation) => void) => {
    locationListeners.add(callback)
    return () => locationListeners.delete(callback)
  }, [locationListeners])

  const onStudentPickup = useCallback((callback: (event: StudentEvent) => void) => {
    pickupListeners.add(callback)
    return () => pickupListeners.delete(callback)
  }, [pickupListeners])

  const onStudentDropoff = useCallback((callback: (event: StudentEvent) => void) => {
    dropoffListeners.add(callback)
    return () => dropoffListeners.delete(callback)
  }, [dropoffListeners])

  const onBusAlert = useCallback((callback: (alert: BusAlert) => void) => {
    alertListeners.add(callback)
    return () => alertListeners.delete(callback)
  }, [alertListeners])

  return (
    <SocketContext.Provider value={{
      isConnected,
      busLocations,
      emitDriverLocation,
      emitPickup,
      emitDropoff,
      emitSOS,
      onBusLocationUpdate,
      onStudentPickup,
      onStudentDropoff,
      onBusAlert
    }}>
      {children}
    </SocketContext.Provider>
  )
}

export function useSocket() {
  const context = useContext(SocketContext)
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider')
  }
  return context
}
