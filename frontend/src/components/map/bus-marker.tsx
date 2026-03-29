'use client'

import { useEffect, useState } from 'react'
import L from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import type { Bus, Driver } from '@/data/mock-data'

interface BusMarkerProps {
  bus: Bus
  driver?: Driver
}

// Custom bus icon SVG
const busIconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#F59E0B" width="32" height="32">
  <rect x="3" y="6" width="18" height="12" rx="2" fill="#F59E0B" stroke="#1A1A19" stroke-width="1"/>
  <rect x="5" y="8" width="4" height="3" rx="0.5" fill="#87CEEB"/>
  <rect x="10" y="8" width="4" height="3" rx="0.5" fill="#87CEEB"/>
  <rect x="15" y="8" width="4" height="3" rx="0.5" fill="#87CEEB"/>
  <circle cx="7" cy="18" r="2" fill="#1A1A19"/>
  <circle cx="17" cy="18" r="2" fill="#1A1A19"/>
  <rect x="3" y="12" width="18" height="1" fill="#1A1A19"/>
</svg>
`

export function BusMarker({ bus, driver }: BusMarkerProps) {
  const [icon, setIcon] = useState<L.DivIcon | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const busIcon = L.divIcon({
        html: busIconSvg,
        className: 'bus-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      })
      setIcon(busIcon)
    }
  }, [])

  if (!icon) return null

  return (
    <Marker position={[bus.currentLocation.lat, bus.currentLocation.lng]} icon={icon}>
      <Popup>
        <div className="p-1">
          <p className="font-semibold">{bus.busNumber}</p>
          {driver && <p className="text-sm text-muted-foreground">Driver: {driver.name}</p>}
          <p className="text-sm text-muted-foreground">{bus.studentCount} students</p>
          <p className="text-xs capitalize mt-1">
            Status: <span className={
              bus.status === 'active' ? 'text-success' :
              bus.status === 'delayed' ? 'text-warning' :
              'text-muted-foreground'
            }>{bus.status}</span>
          </p>
        </div>
      </Popup>
    </Marker>
  )
}
