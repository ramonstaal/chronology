<template>
  <div>
    <!-- Timeline Bar -->
    <div
      class="absolute h-12 rounded-lg cursor-pointer transition-all duration-200 hover:h-14 hover:z-10 hover:shadow-xl group"
      :style="{
        left: `${startPosition}%`,
        width: `${width}%`,
        backgroundColor: timeline.color || '#3b82f6',
        top: '50%',
        transform: 'translateY(-50%)'
      }"
      @click="$emit('edit', timeline)"
    >
      <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 rounded-lg transition-opacity"></div>
      <div class="absolute inset-0 ring-2 ring-white/0 group-hover:ring-white/30 rounded-lg transition-all"></div>
      <div class="flex items-center h-full px-3 relative z-10">
        <div class="flex-1 min-w-0">
          <div class="text-white font-semibold text-sm truncate drop-shadow-sm">
            {{ timeline.title }}
          </div>
          <div class="text-white/90 text-xs truncate drop-shadow-sm">
            {{ formatDateRange }}
          </div>
        </div>
        <UIcon
          v-if="timeline.type === 'person'"
          name="i-heroicons-user"
          class="w-5 h-5 text-white/90 ml-2 flex-shrink-0 drop-shadow-sm"
        />
        <UIcon
          v-else
          name="i-heroicons-star"
          class="w-5 h-5 text-white/90 ml-2 flex-shrink-0 drop-shadow-sm"
        />
      </div>
      
      <!-- Tooltip on hover -->
      <div
        v-if="timeline.description"
        class="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none min-w-[200px] max-w-[300px] z-20"
      >
        {{ timeline.description }}
      </div>
    </div>
    
    <!-- Circular Image Thumbnail at Start -->
    <div
      v-if="timeline.image_url"
      class="absolute w-16 h-16 rounded-full border-4 border-white dark:border-gray-800 shadow-lg overflow-hidden cursor-pointer transition-all duration-200 hover:w-20 hover:h-20 hover:border-[5px] hover:z-20 group"
      :style="{
        left: `${startPosition}%`,
        top: '50%',
        transform: 'translate(-50%, -50%)'
      }"
      @click="$emit('edit', timeline)"
    >
      <img
        :src="timeline.image_url"
        :alt="timeline.title"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Timeline } from '~/types/timeline'

const props = defineProps<{
  timeline: Timeline
  minYear: number
  maxYear: number
}>()

defineEmits<{
  edit: [timeline: Timeline]
}>()

const { getYearPosition, formatFullDate } = useDateUtils()

const startPosition = computed(() => {
  return getYearPosition(props.timeline.start_year, props.minYear, props.maxYear)
})

const endPosition = computed(() => {
  const endYear = props.timeline.end_year ?? props.maxYear
  return getYearPosition(endYear, props.minYear, props.maxYear)
})

const width = computed(() => {
  return Math.max(endPosition.value - startPosition.value, 0.5) // Minimum 0.5% width
})

const formatDateRange = computed(() => {
  const start = formatFullDate(
    props.timeline.start_year,
    props.timeline.start_month,
    props.timeline.start_day
  )
  if (props.timeline.end_year === null || props.timeline.end_year === undefined) {
    return `${start} - Present`
  }
  const end = formatFullDate(
    props.timeline.end_year,
    props.timeline.end_month,
    props.timeline.end_day
  )
  return `${start} - ${end}`
})
</script>

