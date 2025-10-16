<template>
  <div class="fixed bottom-24 right-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg p-2 flex flex-col gap-2 z-30">
    <UButton
      icon="i-heroicons-plus"
      color="gray"
      variant="ghost"
      @click="$emit('zoom-in')"
      :disabled="!canZoomIn"
      size="sm"
    />
    <div class="w-8 h-px bg-gray-200 dark:bg-gray-800"></div>
    <UButton
      icon="i-heroicons-minus"
      color="gray"
      variant="ghost"
      @click="$emit('zoom-out')"
      :disabled="!canZoomOut"
      size="sm"
    />
    <div class="w-8 h-px bg-gray-200 dark:bg-gray-800"></div>
    <UButton
      icon="i-heroicons-arrow-path"
      color="gray"
      variant="ghost"
      @click="$emit('reset')"
      size="sm"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  canZoomIn: boolean
  canZoomOut: boolean
}>()

defineEmits<{
  'zoom-in': []
  'zoom-out': []
  'reset': []
}>()
</script>

