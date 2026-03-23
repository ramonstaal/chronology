/**
 * Timeline Configuration
 * Adjust these values to customize zoom behavior and grid intervals
 */

export const timelineConfig = {
  // Zoom settings
  zoom: {
    min: 0.1,           // Minimum zoom level (most zoomed out)
    max: 20,            // Maximum zoom level (most zoomed in)
    initial: 1,         // Initial zoom level on page load
    step: 1.5,          // Zoom multiplier on each zoom in/out (zoom * 1.5 or zoom / 1.5)
  },

  // Year range
  yearRange: {
    min: -4025,         // 4025 BC
    max: 2100,          // Year 2100
    currentYear: new Date().getFullYear(), // Current year (for capping ongoing timelines)
  },

  // Timeline width calculation
  width: {
    pixelsPerYear: 2,   // Base pixels per year (before zoom)
    minWidth: 2000,     // Minimum timeline width in pixels
  },

  // Grid interval configuration based on effective range
  // effectiveRange = (maxYear - minYear) / zoomLevel
  intervals: [
    { maxRange: 20, interval: 1, label: 'years' },
    { maxRange: 50, interval: 5, label: '5 years' },
    { maxRange: 100, interval: 10, label: 'decades' },
    { maxRange: 200, interval: 20, label: '20 years' },
    { maxRange: 500, interval: 50, label: '50 years' },
    { maxRange: 1000, interval: 100, label: 'centuries' },
    { maxRange: 2000, interval: 250, label: '250 years' },
    { maxRange: 5000, interval: 500, label: '500 years' },
    { maxRange: Infinity, interval: 1000, label: 'millennia' },
  ],

  // Hierarchical marker configuration
  // Defines which additional markers to show based on primary interval
  hierarchicalMarkers: {
    // When primary interval is 100 (centuries), also show:
    100: [
      { interval: 1000, size: 'large' as const, major: true },
      { interval: 500, size: 'large' as const, major: false },
      { interval: 50, size: 'medium' as const, major: false },
    ],
    // When primary interval is 50 (50-year), also show:
    50: [
      { interval: 1000, size: 'large' as const, major: true },
      { interval: 500, size: 'large' as const, major: false },
      { interval: 100, size: 'large' as const, major: true },
      { interval: 10, size: 'medium' as const, major: false },
    ],
    // When primary interval is 20 (20-year), also show:
    20: [
      { interval: 1000, size: 'large' as const, major: true },
      { interval: 500, size: 'large' as const, major: false },
      { interval: 100, size: 'large' as const, major: true },
      { interval: 50, size: 'medium' as const, major: true },
      { interval: 10, size: 'medium' as const, major: false },
    ],
    // When primary interval is 10 (decades), also show:
    10: [
      { interval: 1000, size: 'large' as const, major: true },
      { interval: 500, size: 'large' as const, major: false },
      { interval: 100, size: 'large' as const, major: true },
      { interval: 50, size: 'medium' as const, major: true },
    ],
  },

  // Always show these larger intervals for context (when primary interval is smaller)
  alwaysShowIntervals: [1000, 500, 100, 50, 10],
}

