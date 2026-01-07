<template>
  <v-layout class="fill-height bg-grey-lighten-4">
    <!-- App Bar with Search -->
    <v-app-bar color="primary" elevation="2">
        <v-app-bar-title class="font-weight-bold">WeatherVue</v-app-bar-title>
        <v-spacer></v-spacer>
        <v-btn icon="mdi-theme-light-dark" @click="toggleTheme"></v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid class="fill-height pa-4">
        <v-row class="fill-height">
          <!-- Left Column: Current Weather & Forecast -->
          <v-col cols="12" md="4" lg="3" class="d-flex flex-column">
             <div class="overflow-y-auto pr-2" style="max-height: calc(100vh - 80px);">
                <WeatherCard />
                <ForecastList />
             </div>
          </v-col>

          <!-- Right Column: Map -->
          <v-col cols="12" md="8" lg="9" class="d-flex flex-column">
            
            <!-- Search Bar Centered Above Map -->
            <div class="d-flex justify-center w-100 mb-4">
                 <v-autocomplete
                    v-model="selectedCity"
                    :items="store.citySuggestions"
                    :loading="store.searchLoading"
                    item-title="name"
                    item-value="id"
                    label="Search Location"
                    placeholder="Type city name (e.g. Paris)..."
                    prepend-inner-icon="mdi-magnify"
                    variant="solo"
                    density="comfortable"
                    rounded="xl"
                    hide-details
                    return-object
                    style="max-width: 500px; width: 100%;"
                    @update:search="onSearchInput"
                    @update:model-value="onCitySelect"
                    no-filter
                    clearable
                >
                    <template v-slot:item="{ props, item }">
                        <v-list-item 
                            v-bind="props" 
                            :subtitle="getSubtitle(item.raw)"
                            prepend-icon="mdi-map-marker-outline"
                        ></v-list-item>
                    </template>
                </v-autocomplete>
            </div>

            <v-card elevation="4" rounded="xl" class="flex-grow-1 overflow-hidden" style="min-height: 400px;">
                <MapMap :lat="store.lat" :lon="store.lon" @update:location="handleMapClick" />
            </v-card>
          </v-col>
        </v-row>
      </v-container>

      <!-- Error Snackbar -->
      <v-snackbar v-model="hasError" color="error" location="top">
        {{ store.error }}
        <template v-slot:actions>
          <v-btn variant="text" @click="store.error = null">Close</v-btn>
        </template>
      </v-snackbar>
    </v-main>
  </v-layout>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useTheme } from 'vuetify'
import MapMap from '@/components/MapMap.vue'
import WeatherCard from '@/components/WeatherCard.vue'
import ForecastList from '@/components/ForecastList.vue'
import { useWeatherStore } from '@/stores/weatherStore'

const theme = useTheme()
const store = useWeatherStore()
const selectedCity = ref(null)
const hasError = ref(false)

watch(() => store.error, (val) => {
    if(val) hasError.value = true
})

function toggleTheme() {
  theme.change(theme.global.name.value === 'dark' ? 'light' : 'dark')
  }

function handleMapClick(coords) {
    store.updateLocation(coords.lat, coords.lon)
}

let debounceTimer = null
function onSearchInput(val) {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
        store.searchCitySuggestions(val)
    }, 500)
}

function onCitySelect(city) {
    if(city) {
        store.updateLocation(city.latitude, city.longitude)
    }
}

function getSubtitle(item) {
    return [item.admin1, item.country].filter(Boolean).join(', ')
}

onMounted(() => {
    store.updateLocation(store.lat, store.lon)
})
</script>

<style scoped>
/* Custom scrollbar for weather list container */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}
.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: rgba(0,0,0,0.2);
  border-radius: 4px;
}
.search-overlay {
    position: absolute;
    top: 0;
    left: 0;
}
</style>
