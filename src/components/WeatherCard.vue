<template>
  <v-card class="mx-auto" elevation="4" rounded="xl" v-if="weather || loading">
    <v-card-item title="Current Weather">
      <template v-slot:subtitle>
        <span v-if="!loading">
            <v-icon icon="mdi-map-marker" size="18" color="error" class="me-1 pb-1"></v-icon>
            {{ locationName || 'Unknown Location' }}
        </span>
        <v-skeleton-loader v-else type="text" width="150" class="py-1"></v-skeleton-loader>
      </template>
    </v-card-item>

    <div v-if="loading" class="pa-4">
        <v-skeleton-loader type="image, list-item-two-line"></v-skeleton-loader>
    </div>

    <div v-else>
        <v-card-text class="py-0">
        <v-row align="center" no-gutters>
            <v-col class="text-h2" cols="6">
            {{ Math.round(weather.temp) }}&deg;C
            </v-col>

            <v-col cols="6" class="text-right">
            <v-icon
                :icon="weather.icon"
                size="88"
                color="primary"
                class="ms-auto"
            ></v-icon>
            </v-col>
        </v-row>
        </v-card-text>

        <div class="d-flex py-3 justify-space-between">
        <v-list-item density="compact" prepend-icon="mdi-weather-windy">
            <v-list-item-subtitle>{{ weather.wind_speed }} km/h</v-list-item-subtitle>
        </v-list-item>

        <v-list-item density="compact" prepend-icon="mdi-water-percent">
            <v-list-item-subtitle>{{ weather.humidity }}%</v-list-item-subtitle>
        </v-list-item>
        </div>
        
        <v-expand-transition>
        <div v-if="weather">
            <v-divider></v-divider>
            <v-list density="compact">
            <v-list-item title="Feels Like">
                <template v-slot:append>{{ Math.round(weather.feels_like) }}&deg;C</template>
            </v-list-item>
            <v-list-item title="Pressure">
                <template v-slot:append>{{ weather.pressure }} hPa</template>
            </v-list-item>
            <v-list-item title="Condition">
                <template v-slot:append class="text-capitalize">{{ weather.description }}</template>
            </v-list-item>
            </v-list>
        </div>
        </v-expand-transition>
    </div>
  </v-card>
  
  <v-alert v-else type="info" variant="tonal">
    Click on the map to see weather details.
  </v-alert>
</template>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useWeatherStore } from '@/stores/weatherStore'

const store = useWeatherStore()
const { currentWeather: weather, locationInfo, loading } = storeToRefs(store)

const locationName = computed(() => {
    if (locationInfo.value && locationInfo.value.address) {
        // Construct a nice name
        const addr = locationInfo.value.address
        return addr.city || addr.town || addr.village || addr.county || 'Start Location'
    }
    return locationInfo.value?.display_name?.split(',')[0]
})
</script>
