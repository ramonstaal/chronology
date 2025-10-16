import { timelineConfig } from '~/config/timeline.config'

export const useDateUtils = () => {
  /**
   * Convert a year and era to a numeric year value
   * BC years are stored as negative numbers
   * @param year - The absolute year value
   * @param era - 'BC' or 'AD'
   * @returns The numeric year (negative for BC)
   */
  const toNumericYear = (year: number, era: 'BC' | 'AD'): number => {
    if (era === 'BC') {
      return -Math.abs(year)
    }
    return Math.abs(year)
  }

  /**
   * Convert a numeric year to year and era
   * @param numericYear - The numeric year (negative for BC)
   * @returns Object with year and era
   */
  const fromNumericYear = (numericYear: number): { year: number; era: 'BC' | 'AD' } => {
    if (numericYear < 0) {
      return { year: Math.abs(numericYear), era: 'BC' }
    }
    return { year: numericYear, era: 'AD' }
  }

  /**
   * Format a numeric year for display
   * @param numericYear - The numeric year (negative for BC)
   * @returns Formatted string (e.g., "4025 BC" or "2025 AD")
   */
  const formatYear = (numericYear: number): string => {
    const { year, era } = fromNumericYear(numericYear)
    return `${year} ${era}`
  }

  /**
   * Format a full date with year, month, and day
   * @param year - The numeric year (negative for BC)
   * @param month - Optional month (1-12)
   * @param day - Optional day (1-31)
   * @returns Formatted date string
   */
  const formatFullDate = (year: number, month?: number | null, day?: number | null): string => {
    const { year: absYear, era } = fromNumericYear(year)
    
    if (!month && !day) {
      return `${absYear} ${era}`
    }
    
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ]
    
    if (month && day) {
      return `${monthNames[month - 1]} ${day}, ${absYear} ${era}`
    }
    
    if (month) {
      return `${monthNames[month - 1]} ${absYear} ${era}`
    }
    
    return `${absYear} ${era}`
  }

  /**
   * Calculate the position of a year on the timeline as a percentage
   * @param year - The year to position
   * @param minYear - The minimum year on the timeline
   * @param maxYear - The maximum year on the timeline
   * @returns Position as a percentage (0-100)
   */
  const getYearPosition = (year: number, minYear: number, maxYear: number): number => {
    const range = maxYear - minYear
    if (range === 0) return 0
    return ((year - minYear) / range) * 100
  }

  /**
   * Generate year markers for the timeline with multiple levels (millennium, century, decade, year)
   * @param minYear - The minimum year on the timeline
   * @param maxYear - The maximum year on the timeline
   * @param interval - The interval between markers
   * @returns Array of year markers with positions
   */
  const generateYearMarkers = (minYear: number, maxYear: number, interval: number) => {
    const markers: Array<{
      year: number
      position: number
      label: string
      size: 'large' | 'medium' | 'small'
      isMajor: boolean
    }> = []
    
    // Determine what levels to show based on the primary interval
    // We want to show multiple hierarchical levels for better orientation
    const levels: Array<{ interval: number; size: 'large' | 'medium' | 'small'; isMajor: boolean }> = []
    
    // Add hierarchical context markers using configuration
    const customHierarchy = timelineConfig.hierarchicalMarkers[interval as keyof typeof timelineConfig.hierarchicalMarkers]
    
    if (customHierarchy) {
      // Use custom configuration for this interval
      customHierarchy.forEach(marker => {
        levels.push({ 
          interval: marker.interval, 
          size: marker.size, 
          isMajor: marker.major 
        })
      })
    } else {
      // Fallback: show all larger intervals from config
      timelineConfig.alwaysShowIntervals.forEach(largerInterval => {
        if (largerInterval > interval) {
          const size = largerInterval >= 100 ? 'large' : 'medium'
          levels.push({ interval: largerInterval, size, isMajor: true })
        }
      })
    }
    
    // Add the primary interval
    if (interval >= 100) {
      levels.push({ interval, size: 'large', isMajor: true })
    } else if (interval >= 10) {
      levels.push({ interval, size: 'medium', isMajor: true })
    } else {
      levels.push({ interval, size: 'small', isMajor: true })
    }
    
    // Generate markers for each level
    const yearData = new Map<number, { size: 'large' | 'medium' | 'small'; isMajor: boolean }>()
    
    for (const level of levels) {
      const startYear = Math.floor(minYear / level.interval) * level.interval
      
      for (let year = startYear; year <= maxYear; year += level.interval) {
        if (year >= minYear) {
          // If year already exists, keep the larger/more important marker
          const existing = yearData.get(year)
          if (!existing || 
              (level.size === 'large' && existing.size !== 'large') ||
              (level.size === 'medium' && existing.size === 'small')) {
            yearData.set(year, { size: level.size, isMajor: level.isMajor })
          }
        }
      }
    }
    
    // Convert map to array
    for (const [year, data] of yearData.entries()) {
      markers.push({
        year,
        position: getYearPosition(year, minYear, maxYear),
        label: formatYear(year),
        size: data.size,
        isMajor: data.isMajor
      })
    }
    
    // Sort by year
    markers.sort((a, b) => a.year - b.year)
    
    return markers
  }

  /**
   * Calculate an appropriate interval for year markers based on the visible range and zoom
   * @param minYear - The minimum year
   * @param maxYear - The maximum year
   * @param zoomLevel - Current zoom level (optional, defaults to 1)
   * @returns Appropriate interval
   */
  const getAppropriateInterval = (minYear: number, maxYear: number, zoomLevel: number = 1): number => {
    // Calculate the effective range based on zoom
    const range = maxYear - minYear
    const effectiveRange = range / zoomLevel
    
    // Find the appropriate interval from config
    for (const config of timelineConfig.intervals) {
      if (effectiveRange <= config.maxRange) {
        return config.interval
      }
    }
    
    // Fallback to the last interval
    const lastInterval = timelineConfig.intervals[timelineConfig.intervals.length - 1]
    return lastInterval?.interval || 1000
  }

  return {
    toNumericYear,
    fromNumericYear,
    formatYear,
    formatFullDate,
    getYearPosition,
    generateYearMarkers,
    getAppropriateInterval
  }
}


