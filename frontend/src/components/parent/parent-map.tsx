'use client'

import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Stop } from '@/data/mock-data'

interface ParentMapProps {
  busLocation: { lat: number; lng: number }
  studentStop?: Stop
}

export default function ParentMap({ busLocation, studentStop }: ParentMapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const busMarkerRef = useRef<L.Marker | null>(null)
  const stopMarkerRef = useRef<L.Marker | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Initialize map
  useEffect(() => {
    if (mapRef.current) return

    const map = L.map('parent-map', {
      center: [busLocation.lat || 12.9716, busLocation.lng || 77.5946],
      zoom: 14,
      zoomControl: false
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map)

    mapRef.current = map
    setIsInitialized(true)

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [busLocation.lat, busLocation.lng])

  // Update bus marker
  useEffect(() => {
    if (!mapRef.current || !isInitialized) return

    const busIcon = L.divIcon({
      html: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">
          <circle cx="20" cy="20" r="18" fill="#0F6E56" stroke="white" stroke-width="2"/>
          <path d="M12 14h16v10a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V14z" fill="white"/>
          <rect x="14" y="16" width="4" height="3" rx="0.5" fill="#0F6E56"/>
          <rect x="22" y="16" width="4" height="3" rx="0.5" fill="#0F6E56"/>
          <circle cx="15" cy="26" r="2" fill="white" stroke="#0F6E56"/>
          <circle cx="25" cy="26" r="2" fill="white" stroke="#0F6E56"/>
        </svg>
      `,
      className: 'bus-marker',
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    })

    if (busMarkerRef.current) {
      busMarkerRef.current.setLatLng([busLocation.lat, busLocation.lng])
    } else {
      busMarkerRef.current = L.marker([busLocation.lat, busLocation.lng], { icon: busIcon })
        .addTo(mapRef.current)
        .bindPopup('Bus Location')
    }

    // Center map on bus
    mapRef.current.setView([busLocation.lat, busLocation.lng], 14, { animate: true })
  }, [busLocation, isInitialized])

  // Add student stop marker
  useEffect(() => {
    if (!mapRef.current || !isInitialized || !studentStop) return

    const stopIcon = L.divIcon({
      html: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#185FA5" stroke="white" stroke-width="1"/>
          <circle cx="12" cy="9" r="3" fill="white"/>
        </svg>
      `,
      className: 'stop-marker',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    })

    if (stopMarkerRef.current) {
      stopMarkerRef.current.setLatLng([studentStop.lat, studentStop.lng])
    } else {
      stopMarkerRef.current = L.marker([studentStop.lat, studentStop.lng], { icon: stopIcon })
        .addTo(mapRef.current)
        .bindPopup(`Your Stop: ${studentStop.name}`)
    }
  }, [studentStop, isInitialized])

  return <div id="parent-map" className="w-full h-full" />
}
