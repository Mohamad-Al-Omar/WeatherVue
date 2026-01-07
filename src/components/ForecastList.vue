<template>
  <v-card class="mt-4" elevation="2" rounded="xl">
    <v-card-item title="7-Day Forecast">
      <template v-slot:prepend>
        <v-icon icon="mdi-calendar-week" color="primary"></v-icon>
      </template>
    </v-card-item>

    <div v-if="loading" class="pa-4">
        <v-skeleton-loader type="list-item@7"></v-skeleton-loader>
    </div>

    <v-list class="py-0" v-else>
      <v-list-item
        v-for="(day, index) in forecast"
        :key="index"
        :value="day"
        lines="one"
      >
        <template v-slot:prepend>
           <div style="width: 50px" class="text-caption font-weight-bold">
             {{ formatDate(day.date) }}
           </div>
        </template>

        <template v-slot:append>
            <div class="d-flex align-center">
                <span class="text-body-2 mr-2">{{ Math.round(day.maxTemp) }}&deg; / {{ Math.round(day.minTemp) }}&deg;</span>
            </div>
        </template>

        <v-list-item-title class="d-flex align-center">
            <v-icon :icon="day.icon" class="mx-2" size="small"></v-icon>
            <span class="text-caption text-medium-emphasis">{{ day.description }}</span>
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useWeatherStore } from '@/stores/weatherStore'
import { storeToRefs } from 'pinia'

const store = useWeatherStore()
const { forecast, loading } = storeToRefs(store)

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'short' });
}
</script>
