import type { Timeline } from '~/types/timeline'

// Global state - shared across all instances
const timelines = ref<Timeline[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useTimelines = () => {
  const client = useSupabaseClient()

  const fetchTimelines = async () => {
    loading.value = true
    error.value = null
    try {
      const { data, error: fetchError } = await client
        .from('timelines')
        .select('*')
        .order('start_year', { ascending: true })

      if (fetchError) throw fetchError
      timelines.value = data || []
    } catch (e: any) {
      error.value = e.message
      console.error('Error fetching timelines:', e)
    } finally {
      loading.value = false
    }
  }

  const addTimeline = async (timeline: Omit<Timeline, 'id' | 'created_at' | 'updated_at'>) => {
    loading.value = true
    error.value = null
    try {
      const { data, error: insertError } = await client
        .from('timelines')
        .insert(timeline)
        .select()
        .single()

      if (insertError) throw insertError
      if (data) {
        timelines.value.push(data)
        timelines.value.sort((a, b) => a.start_year - b.start_year)
      }
      return { success: true, data }
    } catch (e: any) {
      error.value = e.message
      console.error('Error adding timeline:', e)
      return { success: false, error: e.message }
    } finally {
      loading.value = false
    }
  }

  const updateTimeline = async (id: string, updates: Partial<Timeline>) => {
    loading.value = true
    error.value = null
    try {
      const { data, error: updateError } = await client
        .from('timelines')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (updateError) throw updateError
      if (data) {
        const index = timelines.value.findIndex(t => t.id === id)
        if (index !== -1) {
          timelines.value[index] = data
          timelines.value.sort((a, b) => a.start_year - b.start_year)
        }
      }
      return { success: true, data }
    } catch (e: any) {
      error.value = e.message
      console.error('Error updating timeline:', e)
      return { success: false, error: e.message }
    } finally {
      loading.value = false
    }
  }

  const deleteTimeline = async (id: string) => {
    loading.value = true
    error.value = null
    try {
      const { error: deleteError } = await client
        .from('timelines')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      timelines.value = timelines.value.filter(t => t.id !== id)
      return { success: true }
    } catch (e: any) {
      error.value = e.message
      console.error('Error deleting timeline:', e)
      return { success: false, error: e.message }
    } finally {
      loading.value = false
    }
  }

  return {
    timelines,
    loading,
    error,
    fetchTimelines,
    addTimeline,
    updateTimeline,
    deleteTimeline
  }
}

