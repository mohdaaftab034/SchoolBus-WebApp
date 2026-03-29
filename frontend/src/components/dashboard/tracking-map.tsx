'use client'

import { useEffect, useState, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Bus } from '@/data/mock-data'
import { getDriverByBusId } from '@/data/mock-data'

interface TrackingMapProps {
  buses: Bus[]
  selectedBus: Bus | null
}

// Custom bus icon
const createBusIcon = (status: string, isSelected: boolean) => {
  const color = status === 'active' ? '#0F6E56' : status === 'delayed' ? '#D85A30' : '#888780'
  const size = isSelected ? 48 : 40
  const borderWidth = isSelected ? 3 : 2
  
  return L.divIcon({
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size}" height="${size}">
        <circle cx="20" cy="20" r="18" fill="${color}" stroke="white" stroke-width="${borderWidth}"/>
        <path d="M12 14h16v10a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14z" fill="white"/>
        <rect x="14" y="16" width="4" height="3" rx="0.5" fill="${color}"/>
        <rect x="22" y="16" width="4" height="3" rx="0.5" fill="${color}"/>
        <circle cx="15" cy="26" r="2" fill="white" stroke="${color}"/>
        <circle cx="25" cy="26" r="2" fill="white" stroke="${color}"/>
      </svg>
    `,
    className: `bus-marker ${isSelected ? 'selected' : ''}`,
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
    popupAnchor: [0, -size/2]
  })
}

export default function TrackingMap({ buses, selectedBus }: TrackingMapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize map
  useEffect(() => {
    if (mapRef.current) return

    const map = L.map('tracking-map', {
      center: [12.9716, 77.5946],
      zoom: 12,
      zoomControl: true
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map)

    mapRef.current = map
    setIsInitialized(true)

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Update markers when buses change
  useEffect(() => {
    if (!mapRef.current || !isInitialized) return

    const map = mapRef.current

    // Update or create markers
    buses.forEach(bus => {
      const driver = getDriverByBusId(bus.id)
      const isSelected = selectedBus?.id === bus.id
      const existingMarker = markersRef.current.get(bus.id)

      if (existingMarker) {
        // Update position
        existingMarker.setLatLng([bus.currentLocation.lat, bus.currentLocation.lng])
        existingMarker.setIcon(createBusIcon(bus.status, isSelected))
      } else {
        // Create new marker
        const marker = L.marker(
          [bus.currentLocation.lat, bus.currentLocation.lng],
          { icon: createBusIcon(bus.status, isSelected) }
        ).addTo(map)

        marker.bindPopup(`
          <div style="min-width: 120px;">
            <p style="font-weight: 600; margin: 0 0 4px 0;">${bus.busNumber}</p>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">Driver: ${driver?.name || 'Unassigned'}</p>
            <p style="color: #666; font-size: 12px; margin: 0 0 4px 0;">${bus.studentCount} students</p>
            <p style="font-size: 11px; text-transform: capitalize; color: ${
              bus.status === 'active' ? '#0F6E56' : 
              bus.status === 'delayed' ? '#D85A30' : '#888780'
            }; margin: 0;">
              ${bus.status}
            </p>
          </div>
        `)

        markersRef.current.set(bus.id, marker)
      }
    })
  }, [buses, selectedBus, isInitialized])

  // Center on selected bus
  useEffect(() => {
    if (!mapRef.current || !selectedBus) return
    
    mapRef.current.setView(
      [selectedBus.currentLocation.lat, selectedBus.currentLocation.lng],
      14,
      { animate: true }
    )
    
    // Open popup for selected bus
    const marker = markersRef.current.get(selectedBus.id)
    if (marker) {
      marker.openPopup()
    }
  }, [selectedBus])

  return <div id="tracking-map" className="w-full h-full" />
}
