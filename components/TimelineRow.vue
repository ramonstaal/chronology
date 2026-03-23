<template>
  <div class="relative h-20 border-b border-gray-200 dark:border-gray-800">
    <!-- Vertical gridlines -->
    <div
      v-for="marker in yearMarkers"
      :key="marker.year"
      class="absolute top-0 bottom-0 w-px pointer-events-none"
      :class="{
        'bg-gray-300 dark:bg-gray-700': marker.size === 'large',
        'bg-gray-200 dark:bg-gray-800': marker.size === 'medium',
        'bg-gray-100 dark:bg-gray-850': marker.size === 'small'
      }"
      :style="{ left: `${marker.position}%` }"
    ></div>
    
    <!-- Timeline bar on top of gridlines -->
    <TimelineBar
      :timeline="timeline"
      :min-year="minYear"
      :max-year="maxYear"
      @edit="$emit('edit', timeline)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Timeline } from '~/types/timeline'

const props = defineProps<{
  timeline: Timeline
  minYear: number
  maxYear: number
  zoomLevel?: number
}>()

defineEmits<{
  edit: [timeline: Timeline]
}>()

const { generateYearMarkers, getAppropriateInterval } = useDateUtils()

const yearMarkers = computed(() => {
  const zoomLevel = props.zoomLevel || 1
  const interval = getAppropriateInterval(props.minYear, props.maxYear, zoomLevel)
  return generateYearMarkers(props.minYear, props.maxYear, interval)
})
</script>

