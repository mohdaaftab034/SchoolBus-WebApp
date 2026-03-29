'use client'

import { useState } from 'react'
import RouteMap from '@/components/dashboard/route-map'
import { Plus, Clock, MapPin, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { routes as initialRoutes, getBusById, type Route } from '@/data/mock-data'
import { cn } from '@/lib/utils'

export default function RoutesPage() {
  const [routes] = useState(initialRoutes)
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)

  const handleCreateRoute = () => {
    // In a real app, this would open a route creation modal/page
    alert('Route creation would open here')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-foreground">Routes</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage bus routes and stops</p>
        </div>
        <Button onClick={handleCreateRoute} className="gap-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          Create Route
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Route Cards */}
        <div className="w-full xl:w-80 space-y-3 shrink-0">
          {routes.map(route => {
            const bus = getBusById(route.busId)
            const isSelected = selectedRoute?.id === route.id
            
            return (
              <button
                key={route.id}
                onClick={() => setSelectedRoute(route)}
                className={cn(
                  'w-full text-left bg-card rounded-lg border p-4 transition-colors',
                  isSelected 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-foreground">{route.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {bus?.busNumber || 'No bus assigned'}
                    </p>
                  </div>
                  <ChevronRight className={cn(
                    'h-5 w-5 text-muted-foreground transition-transform',
                    isSelected && 'text-primary rotate-90'
                  )} />
                </div>
                
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {route.stops.length} stops
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {route.estimatedDuration} min
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Route Detail */}
        <div className="flex-1 bg-card rounded-lg border border-border overflow-hidden min-h-96">
          {selectedRoute ? (
            <div className="h-full flex flex-col">
              {/* Map */}
              <div className="h-64 sm:h-75">
                <RouteMap route={selectedRoute} />
              </div>
              
              {/* Stops List */}
              <div className="flex-1 p-4 overflow-y-auto">
                <h3 className="font-medium text-foreground mb-3">Route Stops</h3>
                <div className="space-y-1">
                  {selectedRoute.stops.map((stop, index) => (
                    <div key={stop.id} className="flex items-center gap-3">
                      {/* Timeline */}
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium',
                          index === 0 
                            ? 'bg-success text-success-foreground'
                            : index === selectedRoute.stops.length - 1
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                        )}>
                          {stop.order}
                        </div>
                        {index < selectedRoute.stops.length - 1 && (
                          <div className="w-0.5 h-6 bg-border" />
                        )}
                      </div>
                      
                      {/* Stop Info */}
                      <div className="flex-1 py-2">
                        <p className="font-medium text-foreground text-sm">{stop.name}</p>
                        <p className="text-xs text-muted-foreground">{stop.estimatedTime}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-80 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Select a route to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
