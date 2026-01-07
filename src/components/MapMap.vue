<template>
  <div style="height: 100%; width: 100%">
    <l-map
      v-model:zoom="zoom"
      :center="[lat, lon]"
      :use-global-leaflet="false"
      @click="onMapClick"
    >
      <l-tile-layer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        layer-type="base"
        name="OpenStreetMap"
      ></l-tile-layer>
      
      <!-- Marker for selected location -->
       <l-marker :lat-lng="[lat, lon]"></l-marker>
    </l-map>
  </div>
</template>

<script setup>
import { ref, watch, toRefs } from 'vue'
import { LMap, LTileLayer, LMarker } from "@vue-leaflet/vue-leaflet";

const props = defineProps({
  lat: { type: Number, required: true },
  lon: { type: Number, required: true }
})

const emit = defineEmits(['update:location'])

const { lat, lon } = toRefs(props)
const zoom = ref(10)

function onMapClick(e) {
  // e.latlng contains the clicked coordinates
  emit('update:location', { lat: e.latlng.lat, lon: e.latlng.lng })
}
</script>

<style scoped>
/* Ensure map container has height */
</style>
