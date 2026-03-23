<template>
  <div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
    <!-- Header -->
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex-shrink-0">
      <div class="flex items-center justify-between mb-4">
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
            <span class="font-semibold">{{ filteredTimelines.length }}</span> 
            {{ filteredTimelines.length === 1 ? 'timeline' : 'timelines' }}
            <span v-if="selectedTimeline || showContemporaries" class="text-gray-400 dark:text-gray-500">
              ({{ timelines.length }} total)
            </span>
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

      <!-- Search and Filters Row -->
      <div class="flex items-center gap-4">
        <!-- Search Select with Autocomplete -->
        <div class="flex-1 max-w-md">
          <UInputMenu
            v-model="selectedTimeline"
            :options="timelineSearchOptions"
            placeholder="Search and select a timeline..."
            by="id"
            size="lg"
            :ui-menu="{ option: { base: 'cursor-pointer', padding: 'p-2' } }"
          >
            <template #leading>
              <UIcon name="i-heroicons-magnifying-glass" class="w-5 h-5 text-gray-400" />
            </template>
            <template #trailing>
              <UButton
                v-show="selectedTimeline"
                color="gray"
                variant="link"
                icon="i-heroicons-x-mark-20-solid"
                :padded="false"
                @click="clearSearch"
              />
            </template>
            <template #default="{ open }">
              <span v-if="selectedTimeline">{{ selectedTimeline.title }}</span>
              <span v-else class="text-gray-400">Search and select a timeline...</span>
            </template>
            <template #option="{ option }">
              <div class="flex items-center justify-between w-full gap-2">
                <div class="flex items-center gap-2 flex-1 min-w-0">
                  <UIcon 
                    :name="option.type === 'person' ? 'i-heroicons-user' : 'i-heroicons-star'"
                    class="w-4 h-4 flex-shrink-0"
                    :class="option.type === 'person' ? 'text-blue-500' : 'text-yellow-500'"
                  />
                  <span class="truncate">{{ option.title }}</span>
                </div>
                <span class="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {{ option.yearRange }}
                </span>
              </div>
            </template>
            <template #option-empty="{ query }">
              <div class="text-sm text-gray-500 dark:text-gray-400">
                No timelines found for "{{ query }}"
              </div>
            </template>
          </UInputMenu>
        </div>

        <!-- Show Contemporaries Checkbox - shows when a timeline is selected -->
        <div v-if="selectedTimeline" class="flex items-center gap-3">
          <UCheckbox
            v-model="showContemporaries"
            :label="selectedTimeline.type === 'person' 
              ? `Show contemporaries of ${selectedTimeline.title}` 
              : `Show people during ${selectedTimeline.title}`"
          />
          <UTooltip :text="selectedTimeline.type === 'person' 
            ? 'Show people and events that occurred during the same time period'
            : 'Show people and events that occurred during this event'">
            <UIcon name="i-heroicons-information-circle" class="w-4 h-4 text-gray-400" />
          </UTooltip>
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
        :timelines="filteredTimelines"
        @edit="openEditModal"
        @filter="handleFilterClick"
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
      :timeline="selectedTimelineForEdit"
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
const selectedTimelineForEdit = ref<Timeline | null>(null)
const timelineViewerRef = ref<any>(null)

// Search and filter state
const selectedTimeline = ref<any>(null)
const showContemporaries = ref(false)

// Helper function to format year range
const { formatYear } = useDateUtils()

// Create search options with formatted year ranges
const timelineSearchOptions = computed(() => {
  return timelines.value.map(timeline => {
    const startYear = formatYear(timeline.start_year)
    const endYear = timeline.end_year 
      ? formatYear(timeline.end_year)
      : 'Present'
    
    return {
      id: timeline.id,
      title: timeline.title,
      type: timeline.type,
      description: timeline.description,
      yearRange: `${startYear} - ${endYear}`,
      label: timeline.title,
      timeline: timeline
    }
  }).sort((a, b) => a.title.localeCompare(b.title))
})

// Computed filtered timelines
const filteredTimelines = computed(() => {
  let filtered = timelines.value

  // If a timeline is selected, filter accordingly
  if (selectedTimeline.value?.timeline) {
    const selected = selectedTimeline.value.timeline
    
    // Apply contemporaries filter if enabled
    if (showContemporaries.value) {
      const selectedStart = selected.start_year
      const selectedEnd = selected.end_year ?? new Date().getFullYear()

      filtered = timelines.value.filter(timeline => {
        // Always include the selected timeline
        if (timeline.id === selected.id) return true

        const timelineStart = timeline.start_year
        const timelineEnd = timeline.end_year ?? new Date().getFullYear()

        // Check if timelines overlap (lived/occurred at the same time)
        const overlaps = timelineStart <= selectedEnd && timelineEnd >= selectedStart
        
        // Show both people and events that overlap
        return overlaps
      })
    } else {
      // Just show the selected timeline
      filtered = [selected]
    }

    // Put the selected timeline first (on top)
    filtered = [
      selected,
      ...filtered.filter(t => t.id !== selected.id)
    ]
  }

  return filtered
})

// Clear search and filters
const clearSearch = () => {
  selectedTimeline.value = null
  showContemporaries.value = false
  // Reset zoom to default view
  timelineViewerRef.value?.handleZoomReset()
}

// Watch for changes in filtered timelines to auto-focus
watch(filteredTimelines, (newTimelines, oldTimelines) => {
  // Only auto-focus if:
  // 1. We have a timeline selected or contemporaries filter active
  // 2. The filtered results have changed
  // 3. We have results to show
  if ((selectedTimeline.value || showContemporaries.value) && 
      newTimelines.length > 0 && 
      newTimelines !== oldTimelines) {
    // Wait a bit for the DOM to update
    nextTick(() => {
      setTimeout(() => {
        timelineViewerRef.value?.focusOnTimelines(newTimelines)
      }, 100)
    })
  }
}, { deep: false })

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
  selectedTimelineForEdit.value = null
  isModalOpen.value = true
}

const openEditModal = (timeline: Timeline) => {
  selectedTimelineForEdit.value = timeline
  isModalOpen.value = true
}

const handleFormSubmit = () => {
  const action = selectedTimelineForEdit.value ? 'updated' : 'added'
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

const handleFilterClick = (timeline: Timeline) => {
  // Find the matching option in the search options
  const option = timelineSearchOptions.value.find(opt => opt.id === timeline.id)
  if (option) {
    selectedTimeline.value = option
    // If checkbox was already checked, keep it checked
    // This allows quick filtering through multiple timelines with contemporaries
  }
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

