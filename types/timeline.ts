export interface Timeline {
  id?: string
  title: string
  description?: string
  type: 'person' | 'event'
  start_year: number
  start_month?: number | null
  start_day?: number | null
  end_year?: number | null
  end_month?: number | null
  end_day?: number | null
  color?: string
  image_url?: string
  created_at?: string
  updated_at?: string
}

export interface TimelineFormData {
  title: string
  description: string
  type: 'person' | 'event'
  start_year: number
  start_era: 'BC' | 'AD'
  end_year: number | null
  end_era: 'BC' | 'AD'
  color: string
}

