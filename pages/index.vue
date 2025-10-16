<template>
  <div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex-shrink-0">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <UIcon name="i-heroicons-clock" class="w-8 h-8 text-primary" />
          <div>
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              Chronology
            </h1>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Interactive Historical Timeline (4025 BC - Present)
            </p>
          </div>
        </div>
        
        <div class="flex items-center gap-3">
          <!-- Stats -->
          <div class="text-sm text-gray-600 dark:text-gray-400 mr-4">
            <span class="font-semibold">{{ timelines.length }}</span> 
            {{ timelines.length === 1 ? 'timeline' : 'timelines' }}
          </div>

          <!-- Add Timeline Button -->
          <UButton
            icon="i-heroicons-plus"
            @click="openAddModal"
            :loading="loading"
            size="lg"
          >
            Add Timeline
            <kbd class="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded">
              ⌘K
            </kbd>
          </UButton>

          <!-- Color mode toggle -->
          <ClientOnly>
            <UButton
              :icon="isDark ? 'i-heroicons-moon' : 'i-heroicons-sun'"
              color="gray"
              variant="ghost"
              @click="toggleColorMode"
              size="lg"
            />
          </ClientOnly>
        </div>
      </div>
    </header>

    <!-- Timeline Viewer -->
    <main class="flex-1 overflow-hidden">
      <div v-if="loading && timelines.length === 0" class="flex items-center justify-center h-full">
        <div class="text-center">
          <UIcon name="i-heroicons-arrow-path" class="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p class="text-gray-600 dark:text-gray-400">Loading timelines...</p>
        </div>
      </div>

      <div v-else-if="error" class="flex items-center justify-center h-full">
        <UAlert
          color="red"
          variant="soft"
          title="Error loading timelines"
          :description="error"
        />
      </div>

      <TimelineViewer
        v-else
        ref="timelineViewerRef"
        :timelines="timelines"
        @edit="openEditModal"
      />
      
      <!-- Zoom Controls -->
      <TimelineZoomControls
        v-if="!loading && timelines.length > 0"
        :can-zoom-in="timelineViewerRef?.canZoomIn ?? false"
        :can-zoom-out="timelineViewerRef?.canZoomOut ?? false"
        @zoom-in="timelineViewerRef?.handleZoomIn()"
        @zoom-out="timelineViewerRef?.handleZoomOut()"
        @reset="timelineViewerRef?.handleZoomReset()"
      />
    </main>

    <!-- Form Modal -->
    <TimelineFormModal
      v-model="isModalOpen"
      :timeline="selectedTimeline"
      @submit="handleFormSubmit"
      @delete="handleDelete"
    />

    <!-- Toast notifications -->
    <UNotifications />
  </div>
</template>

<script setup lang="ts">
import type { Timeline } from '~/types/timeline'

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

const toggleColorMode = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const { timelines, loading, error, fetchTimelines } = useTimelines()
const toast = useToast()

const isModalOpen = ref(false)
const selectedTimeline = ref<Timeline | null>(null)
const timelineViewerRef = ref<any>(null)

// Fetch timelines on mount
onMounted(async () => {
  await fetchTimelines()
})

// Keyboard shortcuts
onMounted(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    // Cmd/Ctrl + K to open add modal
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      openAddModal()
    }
    // Escape to close modal
    if (e.key === 'Escape' && isModalOpen.value) {
      isModalOpen.value = false
    }
  }
  
  window.addEventListener('keydown', handleKeyDown)
  
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
  })
})

const openAddModal = () => {
  selectedTimeline.value = null
  isModalOpen.value = true
}

const openEditModal = (timeline: Timeline) => {
  selectedTimeline.value = timeline
  isModalOpen.value = true
}

const handleFormSubmit = () => {
  const action = selectedTimeline.value ? 'updated' : 'added'
  toast.add({
    title: 'Success',
    description: `Timeline ${action} successfully`,
    color: 'green'
  })
}

const handleDelete = () => {
  toast.add({
    title: 'Success',
    description: 'Timeline deleted successfully',
    color: 'green'
  })
}

// Set page metadata
useHead({
  title: 'Chronology - Interactive Historical Timeline',
  meta: [
    {
      name: 'description',
      content: 'An interactive horizontal timeline from 4025 BC to present day'
    }
  ]
})
</script>

