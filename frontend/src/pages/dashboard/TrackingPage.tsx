'use client'

import { useState, useEffect } from 'react'
import TrackingMap from '@/components/dashboard/tracking-map'
import { buses, getDriverByBusId, type Bus } from '@/data/mock-data'
import { StatusBadge } from '@/components/status-badge'
import { useSocket } from '@/context/socket-context'
import { cn } from '@/lib/utils'

export default function TrackingPage() {
  const { isConnected } = useSocket()
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null)
  const [busData, setBusData] = useState(buses)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBusData(prev => prev.map(bus => ({
        ...bus,
        currentLocation: {
          lat: bus.currentLocation.lat + (Math.random() - 0.5) * 0.002,
          lng: bus.currentLocation.lng + (Math.random() - 0.5) * 0.002
        }
      })))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Live Tracking</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Real-time bus location tracking</p>
        </div>
        <div className={cn(
          'w-fit flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium',
          isConnected 
            ? 'bg-success/10 text-success' 
            : 'bg-muted text-muted-foreground'
        )}>
          <span className={cn(
            'w-2 h-2 rounded-full',
            isConnected ? 'bg-success animate-pulse' : 'bg-muted-foreground'
          )} />
          {isConnected ? 'Live' : 'Connecting...'}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Bus List */}
        <div className="w-full xl:w-70 bg-card rounded-lg border border-border overflow-hidden shrink-0">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="font-semibold text-foreground">All Buses</h2>
          </div>
          <div className="p-2 space-y-2 overflow-y-auto max-h-72 xl:max-h-128">
            {busData.map(bus => {
              const driver = getDriverByBusId(bus.id)
              const isSelected = selectedBus?.id === bus.id
              
              return (
                <button
                  key={bus.id}
                  onClick={() => setSelectedBus(isSelected ? null : bus)}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left',
                    isSelected 
                      ? 'bg-primary/10 border border-primary' 
                      : 'hover:bg-accent border border-transparent'
                  )}
                >
                  <div className={cn(
                    'w-3 h-3 rounded-full',
                    bus.status === 'active' ? 'bg-success' :
                    bus.status === 'delayed' ? 'bg-warning' :
                    'bg-muted-foreground'
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{bus.busNumber}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {driver?.name || 'No driver'}
                    </p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={bus.status} type="bus" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {bus.studentCount} students
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 bg-card rounded-lg border border-border overflow-hidden h-80 sm:h-96 xl:h-128">
          <TrackingMap buses={busData} selectedBus={selectedBus} />
        </div>
      </div>
    </div>
  )
}
