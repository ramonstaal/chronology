<template>
  <div class="relative h-20 border-b border-gray-200 dark:border-gray-800">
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

defineProps<{
  timeline: Timeline
  minYear: number
  maxYear: number
}>()

defineEmits<{
  edit: [timeline: Timeline]
}>()
</script>

