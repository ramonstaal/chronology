<template>
  <div class="flex flex-col h-full bg-white dark:bg-gray-950">
    <!-- Scrollable timeline area -->
    <div class="flex-1 overflow-auto" ref="scrollContainer">
      <div class="min-w-full relative" :style="{ width: `${timelineWidth}px` }">
        <!-- Background grid -->
        <TimelineGrid :min-year="minYear" :max-year="maxYear" :zoom-level="zoomLevel" />
        
        <!-- Timeline rows -->
        <div v-if="timelines.length === 0" class="flex items-center justify-center h-64 text-gray-500 relative z-10">
          <div class="text-center">
            <UIcon name="i-heroicons-clock" class="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p class="text-lg">No timelines yet</p>
            <p class="text-sm">Click "Add Timeline" to get started</p>
          </div>
        </div>
        <TransitionGroup name="timeline-list" tag="div" class="relative z-10">
          <TimelineRow
            v-for="timeline in timelines"
            :key="timeline.id"
            :timeline="timeline"
            :min-year="minYear"
            :max-year="maxYear"
            :zoom-level="zoomLevel"
            @edit="$emit('edit', timeline)"
            @filter="$emit('filter', timeline)"
          />
        </TransitionGroup>
        
        <!-- Year ruler at bottom (scrolls with content) -->
        <div class="relative z-10 mt-8">
          <TimelineYearRuler :min-year="minYear" :max-year="maxYear" :zoom-level="zoomLevel" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Timeline } from '~/types/timeline'
import { timelineConfig } from '~/config/timeline.config'

const props = defineProps<{
  timelines: Timeline[]
}>()

defineEmits<{
  edit: [timeline: Timeline]
  filter: [timeline: Timeline]
}>()

const scrollContainer = ref<HTMLElement>()
const zoomLevel = ref(timelineConfig.zoom.initial)
const MIN_ZOOM = timelineConfig.zoom.min
const MAX_ZOOM = timelineConfig.zoom.max

// Timeline configuration from config file
const minYear = timelineConfig.yearRange.min
const maxYear = timelineConfig.yearRange.max

// Calculate timeline width based on year range and zoom level
const timelineWidth = computed(() => {
  const yearRange = maxYear - minYear
  const baseWidth = Math.max(
    yearRange * timelineConfig.width.pixelsPerYear, 
    timelineConfig.width.minWidth
  )
  return baseWidth * zoomLevel.value
})

const canZoomIn = computed(() => zoomLevel.value < MAX_ZOOM)
const canZoomOut = computed(() => zoomLevel.value > MIN_ZOOM)

// Helper function to get the year at the center of the viewport
const getCenterYear = () => {
  if (!scrollContainer.value) return 0
  
  const scrollLeft = scrollContainer.value.scrollLeft
  const viewportWidth = scrollContainer.value.clientWidth
  const centerX = scrollLeft + (viewportWidth / 2)
  
  // Calculate which year is at the center
  const yearRange = maxYear - minYear
  const yearAtCenter = minYear + (centerX / timelineWidth.value) * yearRange
  
  return yearAtCenter
}

// Helper function to scroll to a specific year at the center
const scrollToYearCenter = (year: number) => {
  if (!scrollContainer.value) return
  
  const yearRange = maxYear - minYear
  const yearPosition = ((year - minYear) / yearRange) * timelineWidth.value
  const viewportWidth = scrollContainer.value.clientWidth
  
  scrollContainer.value.scrollLeft = yearPosition - (viewportWidth / 2)
}

const handleZoomIn = () => {
  if (!canZoomIn.value) return
  
  // Get the year at the center before zooming
  const centerYear = getCenterYear()
  
  // Update zoom level using config step
  zoomLevel.value = Math.min(zoomLevel.value * timelineConfig.zoom.step, MAX_ZOOM)
  
  // Wait for DOM update, then re-center on the same year
  nextTick(() => {
    scrollToYearCenter(centerYear)
  })
}

const handleZoomOut = () => {
  if (!canZoomOut.value) return
  
  // Get the year at the center before zooming
  const centerYear = getCenterYear()
  
  // Update zoom level using config step
  zoomLevel.value = Math.max(zoomLevel.value / timelineConfig.zoom.step, MIN_ZOOM)
  
  // Wait for DOM update, then re-center on the same year
  nextTick(() => {
    scrollToYearCenter(centerYear)
  })
}

const handleZoomReset = () => {
  // Get the year at the center before resetting
  const centerYear = getCenterYear()
  
  // Reset zoom level
  zoomLevel.value = 1
  
  // Wait for DOM update, then re-center on the same year
  nextTick(() => {
    scrollToYearCenter(centerYear)
  })
}

// Focus on specific timeline(s) - center and adjust zoom
const focusOnTimelines = (timelines: Timeline[]) => {
  if (!scrollContainer.value || timelines.length === 0) return

  const firstTimeline = timelines[0]
  if (!firstTimeline) return

  // Find the earliest start and latest end among the timelines
  let earliestStart = firstTimeline.start_year
  let latestEnd = firstTimeline.end_year ?? timelineConfig.yearRange.currentYear

  timelines.forEach(timeline => {
    earliestStart = Math.min(earliestStart, timeline.start_year)
    const endYear = timeline.end_year ?? timelineConfig.yearRange.currentYear
    latestEnd = Math.max(latestEnd, endYear)
  })

  // Calculate the span of years we need to display
  const yearSpan = latestEnd - earliestStart
  
  // Get viewport width
  const viewportWidth = scrollContainer.value.clientWidth
  
  // Calculate desired zoom level so the timeline(s) take up max 50% of viewport width
  // Formula: We want yearSpan to be 50% of viewport at the new zoom level
  // pixelsNeeded = yearSpan * pixelsPerYear * zoom
  // We want: pixelsNeeded = viewportWidth * 0.5
  // So: zoom = (viewportWidth * 0.5) / (yearSpan * pixelsPerYear)
  const basePixelsPerYear = timelineConfig.width.pixelsPerYear
  const desiredZoom = (viewportWidth * 0.5) / (yearSpan * basePixelsPerYear)
  
  // Clamp zoom level to min/max
  const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, desiredZoom))
  
  // Set the new zoom level
  zoomLevel.value = newZoom
  
  // Wait for DOM to update with new zoom
  nextTick(() => {
    // Calculate the center point of the timeline(s)
    const centerYear = earliestStart + (yearSpan / 2)
    scrollToYearCenter(centerYear)
  })
}

defineExpose({
  zoomLevel,
  canZoomIn,
  canZoomOut,
  handleZoomIn,
  handleZoomOut,
  handleZoomReset,
  focusOnTimelines
})

// Scroll to a sensible position on mount (around year 0 or current year if there are modern timelines)
onMounted(() => {
  if (scrollContainer.value) {
    // Calculate position for year 0 (or current year - 50 for better visibility)
    const targetYear = props.timelines.some(t => t.start_year > 1900) 
      ? maxYear - 100  // If we have modern timelines, show recent history
      : 0               // Otherwise center on year 0
    
    const yearRange = maxYear - minYear
    const targetPosition = ((targetYear - minYear) / yearRange) * timelineWidth.value
    
    // Center the target year in the viewport
    scrollContainer.value.scrollLeft = targetPosition - (window.innerWidth / 2)
  }
})
</script>

<style scoped>
.timeline-list-enter-active,
.timeline-list-leave-active {
  transition: all 0.3s ease;
}

.timeline-list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.timeline-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>

