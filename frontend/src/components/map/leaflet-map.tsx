'use client'

import { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, Polyline, TileLayer } from 'react-leaflet'

interface MapProps {
  center: [number, number]
  zoom?: number
  className?: string
  children?: React.ReactNode
}

export function LeafletMap({ center, zoom = 13, className, children }: MapProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className={`${className} bg-muted flex items-center justify-center`}>
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    )
  }

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className={className}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {children}
    </MapContainer>
  )
}

export { Marker, Popup, Polyline }
