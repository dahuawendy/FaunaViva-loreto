import { useEffect, useRef } from 'react'
import L from 'leaflet'

const LORETO_OVERVIEW_CENTER = [-3.775, -73.285]
const LORETO_OVERVIEW_ZOOM = 12

function LoretoMap({ locations, selectedLocation, onSelectLocation }) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef({})

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return

    const map = L.map(mapContainerRef.current, {
      center: LORETO_OVERVIEW_CENTER,
      zoom: LORETO_OVERVIEW_ZOOM,
      attributionControl: false,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(map)

    locations.forEach((loc) => {
      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: 9,
        color: '#0c3b2e',
        weight: 2.5,
        fillColor: '#e85d04',
        fillOpacity: 0.9,
      }).addTo(map)

      marker.on('click', () => {
        onSelectLocation(loc.id)
      })

      markersRef.current[loc.id] = marker
    })

    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
      markersRef.current = {}
    }
  }, [locations, onSelectLocation])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    locations.forEach((loc) => {
      const marker = markersRef.current[loc.id]
      if (!marker) return
      const isSelected = selectedLocation?.id === loc.id
      marker.setStyle({
        radius: isSelected ? 12 : 9,
        color: isSelected ? '#ffffff' : '#0c3b2e',
        weight: isSelected ? 3 : 2.5,
        fillColor: isSelected ? '#1b7a5a' : '#e85d04',
        fillOpacity: 0.95,
      })
    })

    if (selectedLocation) {
      map.flyTo([selectedLocation.lat, selectedLocation.lng], 15, {
        duration: 0.8,
      })
    } else {
      map.setView(LORETO_OVERVIEW_CENTER, LORETO_OVERVIEW_ZOOM)
    }
  }, [locations, selectedLocation])

  return <div ref={mapContainerRef} className="leaflet-map-box" aria-label="Mapa interactivo de Loreto" />
}

export default LoretoMap
