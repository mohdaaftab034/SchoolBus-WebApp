'use client'

import { useEffect, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Route } from '@/data/mock-data'

interface RouteMapProps {
  route: Route
}

export default function RouteMap({ route }: RouteMapProps) {
  const [map, setMap] = useState<L.Map | null>(null)

  useEffect(() => {
    // Initialize map
    const mapInstance = L.map(`route-map-${route.id}`, {
      center: [route.stops[0].lat, route.stops[0].lng],
      zoom: 13,
      zoomControl: true
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapInstance)

    setMap(mapInstance)

    return () => {
      mapInstance.remove()
    }
  }, [route.id])

  useEffect(() => {
    if (!map) return

    // Clear existing layers
    map.eachLayer(layer => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer)
      }
    })

    // Add markers for each stop
    route.stops.forEach((stop, index) => {
      const isFirst = index === 0
      const isLast = index === route.stops.length - 1

      const icon = L.divIcon({
        html: `
          <div style="
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background: ${isFirst ? '#0F6E56' : isLast ? '#185FA5' : '#888780'};
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: 600;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          ">
            ${stop.order}
          </div>
        `,
        className: 'stop-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })

      const marker = L.marker([stop.lat, stop.lng], { icon }).addTo(map)
      marker.bindPopup(`
        <div style="min-width: 100px;">
          <p style="font-weight: 600; margin: 0 0 4px 0;">${stop.name}</p>
          <p style="color: #666; font-size: 12px; margin: 0;">ETA: ${stop.estimatedTime}</p>
        </div>
      `)
    })

    // Draw polyline connecting stops
    const latlngs = route.stops.map(stop => [stop.lat, stop.lng] as [number, number])
    L.polyline(latlngs, {
      color: '#185FA5',
      weight: 3,
      opacity: 0.8,
      dashArray: '10, 10'
    }).addTo(map)

    // Fit bounds
    const bounds = L.latLngBounds(latlngs)
    map.fitBounds(bounds, { padding: [30, 30] })
  }, [map, route])

  return <div id={`route-map-${route.id}`} className="w-full h-full" />
}
