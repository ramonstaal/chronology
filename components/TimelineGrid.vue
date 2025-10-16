<template>
  <div class="absolute inset-0 pointer-events-none">
    <!-- Vertical grid lines for major eras -->
    <div
      v-for="gridLine in gridLines"
      :key="gridLine.year"
      class="absolute top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800 opacity-30"
      :style="{ left: `${gridLine.position}%` }"
    >
      <div
        v-if="gridLine.label"
        class="absolute top-2 left-2 text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap pointer-events-auto"
      >
        {{ gridLine.label }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  minYear: number
  maxYear: number
  zoomLevel?: number
}>()

const { getYearPosition, getAppropriateInterval, generateYearMarkers } = useDateUtils()

const gridLines = computed(() => {
  const lines: { year: number; position: number; label?: string }[] = []
  const zoomLevel = props.zoomLevel || 1
  
  // Get the appropriate interval based on zoom level
  const interval = getAppropriateInterval(props.minYear, props.maxYear, zoomLevel)
  
  // Generate markers using the same logic as the year ruler
  const markers = generateYearMarkers(props.minYear, props.maxYear, interval)
  
  // Only show grid lines for major markers (large and some medium markers)
  markers.forEach(marker => {
    if (marker.size === 'large' || (marker.size === 'medium' && marker.isMajor)) {
      lines.push({
        year: marker.year,
        position: marker.position,
        label: marker.size === 'large' ? marker.label : undefined
      })
    }
  })
  
  return lines
})
</script>

