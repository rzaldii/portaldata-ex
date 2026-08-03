<script setup lang="ts">
import { onMounted, onUnmounted, watch, ref } from 'vue'
import type { UmkmPoint } from '@/types'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default marker icon
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

const props = defineProps<{
  points: UmkmPoint[]
  selectedPoint: UmkmPoint | null
}>()

const emit = defineEmits<{
  'select-point': [point: UmkmPoint]
}>()

const mapContainer = ref<HTMLElement | null>(null)
let map: L.Map | null = null
let markerGroup: L.LayerGroup | null = null

onMounted(() => {
  if (!mapContainer.value) return
  map = L.map(mapContainer.value, {
    center: [-8.0, 112.6],
    zoom: 11,
    zoomControl: true,
  })

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18,
  }).addTo(map)

  markerGroup = L.layerGroup().addTo(map)
  updateMarkers()
})

onUnmounted(() => {
  map?.remove()
})

watch(() => props.points, () => {
  updateMarkers()
})

watch(() => props.selectedPoint, (point) => {
  if (point) {
    focusOnPoint(point)
  }
})

function updateMarkers() {
  if (!markerGroup || !map) return
  markerGroup.clearLayers()

  for (const point of props.points) {
    const marker = L.marker([point.lat, point.lng])
    marker.bindPopup(`
      <div style="font-family: Inter, sans-serif; font-size: 13px; line-height: 1.6;">
        <strong>${point.name}</strong><br/>
        Jenis: ${point.jenisUsaha}<br/>
        Skala: ${point.skalaUsaha}<br/>
        Kecamatan: ${point.kecamatan}<br/>
        <em style="color: #868e96; font-size: 11px;">Data demonstrasi</em>
      </div>
    `)
    marker.on('click', () => { emit('select-point', point) })
    markerGroup.addLayer(marker)
  }

  if (props.points.length > 0) {
    const bounds = L.latLngBounds(props.points.map(p => [p.lat, p.lng] as L.LatLngTuple))
    map.fitBounds(bounds, { padding: [30, 30], maxZoom: 14 })
  }
}

function focusOnPoint(point: UmkmPoint) {
  if (!map) return
  map.setView([point.lat, point.lng], 15, { animate: true })

  markerGroup?.eachLayer((layer) => {
    const marker = layer as L.Marker
    if (marker.getLatLng().lat === point.lat && marker.getLatLng().lng === point.lng) {
      marker.openPopup()
    }
  })
}

defineExpose({ focusOnPoint })
</script>

<template>
  <div
    ref="mapContainer"
    class="rounded-xl overflow-hidden"
    style="height: 500px;"
    :style="{ border: '1px solid var(--border)' }"
  />
</template>
