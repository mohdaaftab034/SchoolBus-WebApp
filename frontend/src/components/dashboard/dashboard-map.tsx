'use client'

import { useEffect, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Bus } from '@/data/mock-data'
import { getDriverByBusId } from '@/data/mock-data'

interface DashboardMapProps {
  buses: Bus[]
}

// Custom bus icon SVG
const createBusIcon = (status: string) => {
  const color = status === 'active' ? '#0F6E56' : status === 'delayed' ? '#D85A30' : '#888780'
  return L.divIcon({
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">
        <circle cx="20" cy="20" r="18" fill="${color}" stroke="white" stroke-width="2"/>
        <path d="M12 14h16v10a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14z" fill="white"/>
        <rect x="14" y="16" width="4" height="3" rx="0.5" fill="${color}"/>
        <rect x="22" y="16" width="4" height="3" rx="0.5" fill="${color}"/>
        <circle cx="15" cy="26" r="2" fill="white" stroke="${color}"/>
        <circle cx="25" cy="26" r="2" fill="white" stroke="${color}"/>
      </svg>
    `,
    className: 'bus-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  })
}

export default function DashboardMap({ buses }: DashboardMapProps) {
  const [map, setMap] = useState<L.Map | null>(null)
  const [markers, setMarkers] = useState<L.Marker[]>([])

  useEffect(() => {
    // Initialize map
    const mapInstance = L.map('dashboard-map', {
      center: [12.9716, 77.5946], // Bangalore
      zoom: 12,
      zoomControl: true
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapInstance)

    setMap(mapInstance)

    return () => {
      mapInstance.remove()
    }
  }, [])

  useEffect(() => {
    if (!map) return

    // Clear existing markers
    markers.forEach(marker => marker.remove())

    // Add new markers
    const newMarkers = buses.map(bus => {
      const driver = getDriverByBusId(bus.id)
      const marker = L.marker(
        [bus.currentLocation.lat, bus.currentLocation.lng],
        { icon: createBusIcon(bus.status) }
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

      return marker
    })

    setMarkers(newMarkers)

    // Fit bounds if there are buses
    if (buses.length > 0) {
      const bounds = L.latLngBounds(
        buses.map(bus => [bus.currentLocation.lat, bus.currentLocation.lng])
      )
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [map, buses])

  return <div id="dashboard-map" className="w-full h-full" />
}
