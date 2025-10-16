<template>
  <div class="relative h-16 bg-gray-50 dark:bg-gray-900 border-t-2 border-gray-300 dark:border-gray-700">
    <div
      v-for="marker in yearMarkers"
      :key="marker.year"
      class="absolute flex flex-col items-start"
      :style="{ left: `${marker.position}%` }"
    >
      <!-- Tick mark aligned to the left edge - size varies by importance -->
      <div 
        class="w-px bg-gray-400 dark:bg-gray-600"
        :class="{
          'h-6': marker.size === 'large',
          'h-4': marker.size === 'medium',
          'h-3': marker.size === 'small'
        }"
      ></div>
      <!-- Year label - font size varies by importance -->
      <div 
        class="mt-1 whitespace-nowrap select-none"
        :class="{
          'text-sm font-bold text-gray-900 dark:text-gray-100': marker.size === 'large',
          'text-xs font-medium text-gray-700 dark:text-gray-300': marker.size === 'medium',
          'text-xs font-normal text-gray-500 dark:text-gray-500': marker.size === 'small'
        }"
      >
        {{ marker.label }}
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

const { generateYearMarkers, getAppropriateInterval } = useDateUtils()

const yearMarkers = computed(() => {
  const zoomLevel = props.zoomLevel || 1
  const interval = getAppropriateInterval(props.minYear, props.maxYear, zoomLevel)
  return generateYearMarkers(props.minYear, props.maxYear, interval)
})
</script>

