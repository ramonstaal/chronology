<template>
  <UModal v-model="isOpen" :ui="{ width: 'sm:max-w-2xl' }">
    <UCard>
      <template #header>
        <h3 class="text-lg font-semibold">
          {{ isEdit ? 'Edit Timeline' : 'Add New Timeline' }}
        </h3>
      </template>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Title -->
        <UFormGroup label="Title" required>
          <UInput
            v-model="formData.title"
            placeholder="e.g., Alexander the Great, World War II"
            :disabled="loading"
          />
        </UFormGroup>

        <!-- Description -->
        <UFormGroup label="Description">
          <UTextarea
            v-model="formData.description"
            placeholder="Optional description..."
            :rows="3"
            :disabled="loading"
          />
        </UFormGroup>

        <!-- Type -->
        <UFormGroup label="Type" required>
          <USelectMenu
            v-model="selectedType"
            :options="typeOptions"
            :disabled="loading"
          />
        </UFormGroup>

        <!-- Parents (only for persons) -->
        <div v-if="formData.type === 'person'" class="space-y-3">
          <div class="text-sm font-medium text-gray-700 dark:text-gray-300">Parents</div>
          
          <!-- Father -->
          <UFormGroup label="Father">
            <USelectMenu
              v-model="selectedFather"
              :options="personOptions"
              placeholder="Select father (optional)"
              :disabled="loading"
              searchable
            >
              <template #leading v-if="selectedFather">
                <UIcon name="i-heroicons-user" class="w-4 h-4" />
              </template>
            </USelectMenu>
          </UFormGroup>

          <!-- Mother -->
          <UFormGroup label="Mother">
            <USelectMenu
              v-model="selectedMother"
              :options="personOptions"
              placeholder="Select mother (optional)"
              :disabled="loading"
              searchable
            >
              <template #leading v-if="selectedMother">
                <UIcon name="i-heroicons-user" class="w-4 h-4" />
              </template>
            </USelectMenu>
          </UFormGroup>
        </div>

        <!-- Start Date -->
        <UFormGroup label="Start Date" required>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Year*</label>
              <UInput
                v-model.number="formData.start_year"
                type="number"
                placeholder="Year"
                :min="-9999"
                :max="9999"
                :disabled="loading"
              />
            </div>
            <div>
              <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Month</label>
              <UInput
                :model-value="formData.start_month ?? undefined"
                @update:model-value="(val) => formData.start_month = val ? Number(val) : null"
                type="number"
                placeholder="MM"
                :min="1"
                :max="12"
                :disabled="loading"
              />
            </div>
            <div>
              <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Day</label>
              <UInput
                :model-value="formData.start_day ?? undefined"
                @update:model-value="(val) => formData.start_day = val ? Number(val) : null"
                type="number"
                placeholder="DD"
                :min="1"
                :max="31"
                :disabled="loading"
              />
            </div>
          </div>
          <template #hint>
            <span class="text-xs text-gray-500">
              Year is required. Use negative numbers for BC dates (e.g., -356 for 356 BC). Month and day are optional.
            </span>
          </template>
        </UFormGroup>

        <!-- End Date -->
        <UFormGroup label="End Date">
          <div class="space-y-3">
            <UCheckbox
              v-model="hasEndDate"
              label="Has end date"
              :disabled="loading"
            />
            <div v-if="hasEndDate" class="grid grid-cols-3 gap-2">
              <div>
                <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Year*</label>
                <UInput
                  v-model.number="formData.end_year!"
                  type="number"
                  placeholder="Year"
                  :min="-9999"
                  :max="9999"
                  :disabled="loading"
                />
              </div>
            <div>
              <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Month</label>
              <UInput
                :model-value="formData.end_month ?? undefined"
                @update:model-value="(val) => formData.end_month = val ? Number(val) : null"
                type="number"
                placeholder="MM"
                :min="1"
                :max="12"
                :disabled="loading"
              />
            </div>
            <div>
              <label class="text-xs text-gray-600 dark:text-gray-400 mb-1 block">Day</label>
              <UInput
                :model-value="formData.end_day ?? undefined"
                @update:model-value="(val) => formData.end_day = val ? Number(val) : null"
                type="number"
                placeholder="DD"
                :min="1"
                :max="31"
                :disabled="loading"
              />
            </div>
            </div>
          </div>
          <template #hint v-if="hasEndDate && formData.end_year !== null">
            <span class="text-xs" :class="isDateRangeValid ? 'text-gray-500' : 'text-red-500'">
              <span v-if="!isDateRangeValid">
                ⚠️ End date must be after start date
              </span>
              <span v-else>
                Leave unchecked if ongoing. Month and day are optional.
              </span>
            </span>
          </template>
        </UFormGroup>

        <!-- Color -->
        <UFormGroup label="Color">
          <div class="flex gap-2 flex-wrap">
            <button
              v-for="color in colorOptions"
              :key="color"
              type="button"
              class="w-10 h-10 rounded-lg border-2 transition-all hover:scale-110"
              :class="formData.color === color ? 'border-gray-900 dark:border-white ring-2 ring-offset-2 ring-gray-900 dark:ring-white' : 'border-gray-300 dark:border-gray-700'"
              :style="{ backgroundColor: color }"
              @click="formData.color = color"
              :disabled="loading"
            />
          </div>
        </UFormGroup>

        <!-- Image Upload -->
        <UFormGroup label="Image">
          <div class="space-y-3">
            <!-- Current Image Preview -->
            <div v-if="imagePreview || formData.image_url" class="flex items-center gap-3">
              <img 
                :src="imagePreview || formData.image_url" 
                alt="Timeline image"
                class="w-16 h-16 rounded-full object-cover border-2 border-gray-300 dark:border-gray-700"
              />
              <UButton
                color="red"
                variant="ghost"
                size="sm"
                icon="i-heroicons-x-mark"
                @click="removeImage"
                :disabled="loading || uploading"
              >
                Remove
              </UButton>
            </div>
            
            <!-- Upload Button -->
            <div>
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleFileSelect"
                :disabled="loading || uploading"
              />
              <UButton
                color="gray"
                variant="outline"
                icon="i-heroicons-photo"
                @click="fileInput?.click()"
                :loading="uploading"
                :disabled="loading || uploading"
              >
                {{ imagePreview || formData.image_url ? 'Change Image' : 'Upload Image' }}
              </UButton>
            </div>
          </div>
          <template #hint>
            <span class="text-xs text-gray-500">
              Optional. Image will appear as a circular thumbnail at the timeline start.
            </span>
          </template>
        </UFormGroup>

        <!-- Error message -->
        <UAlert
          v-if="error"
          color="red"
          variant="soft"
          title="Error"
          :description="error"
        />
      </form>

      <template #footer>
        <div class="flex justify-between">
          <UButton
            v-if="isEdit"
            color="red"
            variant="ghost"
            @click="handleDelete"
            :loading="loading"
            :disabled="loading"
          >
            Delete
          </UButton>
          <div class="flex gap-2 ml-auto">
            <UButton
              color="gray"
              variant="ghost"
              @click="close"
              :disabled="loading"
            >
              Cancel
            </UButton>
            <UButton
              @click="handleSubmit"
              :loading="loading"
              :disabled="loading || !isFormValid"
            >
              {{ isEdit ? 'Update' : 'Create' }}
            </UButton>
          </div>
        </div>
      </template>
    </UCard>
  </UModal>
</template>

<script setup lang="ts">
import type { Timeline, TimelineFormData } from '~/types/timeline'

const props = defineProps<{
  modelValue: boolean
  timeline?: Timeline | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: []
  delete: [id: string]
}>()

const { addTimeline, updateTimeline, deleteTimeline, timelines } = useTimelines()
const { getParents, setParents } = useRelationships()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const isEdit = computed(() => !!props.timeline)
const loading = ref(false)
const error = ref<string | null>(null)
const hasEndDate = ref(false)

const typeOptions = [
  { label: 'Person', value: 'person' },
  { label: 'Event', value: 'event' }
]

const selectedType = computed({
  get: () => typeOptions.find(opt => opt.value === formData.value.type) || typeOptions[0],
  set: (option) => {
    if (option) {
      formData.value.type = option.value as 'person' | 'event'
    }
  }
})

const colorOptions = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#14b8a6', // teal
  '#f97316', // orange
  '#6366f1', // indigo
  '#06b6d4', // cyan
]

const formData = ref({
  title: '',
  description: '',
  type: 'person' as 'person' | 'event',
  start_year: 0,
  start_month: null as number | null,
  start_day: null as number | null,
  end_year: null as number | null,
  end_month: null as number | null,
  end_day: null as number | null,
  color: '#3b82f6',
  image_url: '' as string | undefined
})

const fileInput = ref<HTMLInputElement | null>(null)
const imagePreview = ref<string | null>(null)
const uploading = ref(false)
const selectedFile = ref<File | null>(null)

// Parent selection
const selectedFather = ref<{ label: string; value: string } | undefined>(undefined)
const selectedMother = ref<{ label: string; value: string } | undefined>(undefined)

// Get list of persons for parent selection (excluding the current person being edited)
const personOptions = computed(() => {
  const persons = timelines.value.filter(t => 
    t.type === 'person' && 
    (!props.timeline || t.id !== props.timeline.id) // Exclude current person from parent options
  )
  return [
    { label: 'None', value: '' },
    ...persons.map(p => ({
      label: `${p.title} (${p.start_year} - ${p.end_year || 'present'})`,
      value: p.id
    }))
  ]
})

const isDateRangeValid = computed(() => {
  if (!hasEndDate.value || formData.value.end_year === null) return true
  return formData.value.end_year >= formData.value.start_year
})

const isFormValid = computed(() => {
  if (!formData.value.title.trim()) return false
  if (formData.value.start_year === null || formData.value.start_year === undefined) return false
  if (!isDateRangeValid.value) return false
  return true
})

// Initialize form when timeline prop changes
watch(() => props.timeline, async (timeline) => {
  if (timeline) {
    formData.value = {
      title: timeline.title,
      description: timeline.description || '',
      type: timeline.type,
      start_year: timeline.start_year,
      start_month: timeline.start_month ?? null,
      start_day: timeline.start_day ?? null,
      end_year: timeline.end_year ?? null,
      end_month: timeline.end_month ?? null,
      end_day: timeline.end_day ?? null,
      color: timeline.color || '#3b82f6',
      image_url: timeline.image_url
    }
    hasEndDate.value = timeline.end_year !== null && timeline.end_year !== undefined
    imagePreview.value = null
    selectedFile.value = null
    
    // Load parent relationships if this is a person
    if (timeline.type === 'person' && timeline.id) {
      const parents = await getParents(timeline.id)
      
      if (parents.father && parents.father.parent_id) {
        const fatherTimeline = timelines.value.find(t => t.id === parents.father!.parent_id)
        if (fatherTimeline && fatherTimeline.id) {
          selectedFather.value = {
            label: `${fatherTimeline.title} (${fatherTimeline.start_year} - ${fatherTimeline.end_year || 'present'})`,
            value: fatherTimeline.id
          }
        }
      } else {
        selectedFather.value = undefined
      }
      
      if (parents.mother && parents.mother.parent_id) {
        const motherTimeline = timelines.value.find(t => t.id === parents.mother!.parent_id)
        if (motherTimeline && motherTimeline.id) {
          selectedMother.value = {
            label: `${motherTimeline.title} (${motherTimeline.start_year} - ${motherTimeline.end_year || 'present'})`,
            value: motherTimeline.id
          }
        }
      } else {
        selectedMother.value = undefined
      }
    }
  }
}, { immediate: true })

// Reset form when modal is opened without a timeline
watch(isOpen, (value) => {
  if (value && !props.timeline) {
    formData.value = {
      title: '',
      description: '',
      type: 'person',
      start_year: new Date().getFullYear(),
      start_month: null,
      start_day: null,
      end_year: null,
      end_month: null,
      end_day: null,
      color: '#3b82f6',
      image_url: undefined
    }
    hasEndDate.value = false
    error.value = null
    imagePreview.value = null
    selectedFile.value = null
    selectedFather.value = undefined
    selectedMother.value = undefined
  }
})

// Image handling functions
const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (file) {
    if (!file.type.startsWith('image/')) {
      error.value = 'Please select an image file'
      return
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      error.value = 'Image size must be less than 5MB'
      return
    }
    
    selectedFile.value = file
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
    
    error.value = null
  }
}

const removeImage = () => {
  formData.value.image_url = undefined
  imagePreview.value = null
  selectedFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const uploadImage = async (): Promise<string | null> => {
  if (!selectedFile.value) return formData.value.image_url || null
  
  const client = useSupabaseClient()
  uploading.value = true
  
  try {
    const fileExt = selectedFile.value.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}`
    
    const { data, error: uploadError } = await client.storage
      .from('timeline-images')
      .upload(filePath, selectedFile.value, {
        cacheControl: '3600',
        upsert: false
      })
    
    if (uploadError) throw uploadError
    
    const { data: { publicUrl } } = client.storage
      .from('timeline-images')
      .getPublicUrl(filePath)
    
    return publicUrl
  } catch (e: any) {
    console.error('Error uploading image:', e)
    error.value = 'Failed to upload image: ' + e.message
    return null
  } finally {
    uploading.value = false
  }
}

const handleSubmit = async () => {
  if (!isFormValid.value) return

  loading.value = true
  error.value = null

  try {
    // Upload image first if there's a new file selected
    let imageUrl = formData.value.image_url
    if (selectedFile.value) {
      const uploadedUrl = await uploadImage()
      if (!uploadedUrl && error.value) {
        loading.value = false
        return
      }
      imageUrl = uploadedUrl || undefined
    }
    
    const timelineData = {
      title: formData.value.title.trim(),
      description: formData.value.description.trim() || undefined,
      type: formData.value.type,
      start_year: formData.value.start_year,
      start_month: formData.value.start_month || null,
      start_day: formData.value.start_day || null,
      end_year: hasEndDate.value && formData.value.end_year !== null
        ? formData.value.end_year
        : null,
      end_month: hasEndDate.value && formData.value.end_month ? formData.value.end_month : null,
      end_day: hasEndDate.value && formData.value.end_day ? formData.value.end_day : null,
      color: formData.value.color,
      image_url: imageUrl
    }

    console.log('Timeline data being sent:', timelineData)

    let result: { success: boolean; data?: any; error?: string }
    let timelineId: string | undefined
    
    if (isEdit.value && props.timeline?.id) {
      result = await updateTimeline(props.timeline.id, timelineData)
      timelineId = props.timeline.id
    } else {
      result = await addTimeline(timelineData)
      // Get the ID of the newly created timeline
      if (result.success && result.data) {
        timelineId = result.data.id
      }
    }

    if (result.success && timelineId) {
      // Save parent relationships if this is a person
      if (formData.value.type === 'person') {
        const fatherId = selectedFather.value?.value || undefined
        const motherId = selectedMother.value?.value || undefined
        
        await setParents(
          timelineId,
          fatherId && fatherId !== '' ? fatherId : undefined,
          motherId && motherId !== '' ? motherId : undefined
        )
      }
      
      emit('submit')
      close()
    } else {
      error.value = result.error || 'An error occurred'
    }
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const handleDelete = async () => {
  if (!props.timeline?.id) return

  const confirmed = confirm('Are you sure you want to delete this timeline?')
  if (!confirmed) return

  loading.value = true
  error.value = null

  try {
    const result = await deleteTimeline(props.timeline.id)
    if (result.success) {
      emit('delete', props.timeline.id)
      close()
    } else {
      error.value = result.error || 'An error occurred'
    }
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const close = () => {
  isOpen.value = false
}
</script>

