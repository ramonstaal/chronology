# Timeline Configuration

This directory contains configuration files for the timeline application.

## timeline.config.ts

This file contains all the zoom and grid configuration settings for the timeline.

### Configuration Options

#### Zoom Settings (`zoom`)

- **`min`**: Minimum zoom level (most zoomed out). Default: `0.1`
- **`max`**: Maximum zoom level (most zoomed in). Default: `20`
- **`initial`**: Initial zoom level when the page loads. Default: `1`
- **`step`**: Zoom multiplier for each zoom action. Default: `1.5`
  - When zooming in: `newZoom = currentZoom * step`
  - When zooming out: `newZoom = currentZoom / step`

#### Year Range (`yearRange`)

- **`min`**: Minimum year on the timeline. Default: `-4025` (4025 BC)
- **`max`**: Maximum year on the timeline. Default: Current year

#### Width Settings (`width`)

- **`pixelsPerYear`**: Base pixels per year before zoom is applied. Default: `2`
- **`minWidth`**: Minimum timeline width in pixels. Default: `2000`

#### Grid Intervals (`intervals`)

An array defining which interval to show at different zoom levels. The timeline calculates an `effectiveRange = (maxYear - minYear) / zoomLevel` and uses the first interval where `effectiveRange <= maxRange`.

Example:
```typescript
{ maxRange: 100, interval: 10, label: 'decades' }
```
This means when the effective range is ≤ 100 years, show markers every 10 years (decades).

#### Hierarchical Markers (`hierarchicalMarkers`)

Defines which additional markers to show when a specific interval is the primary. This creates visual hierarchy on the timeline.

Example for interval 50:
```typescript
50: [
  { interval: 1000, size: 'large', major: true },   // Millennia in large font
  { interval: 500, size: 'large', major: false },   // 500-year marks in large font
  { interval: 100, size: 'large', major: true },    // Centuries in large font
  { interval: 10, size: 'medium', major: false },   // Decades in medium font
]
```

Marker sizes:
- **`large`**: Tallest tick marks, largest font (e.g., millennia, centuries)
- **`medium`**: Medium tick marks, medium font (e.g., 50-year, decades)
- **`small`**: Shortest tick marks, smallest font (e.g., 5-year, individual years)

The `major` flag indicates if this is a primary marker (affects styling in some components).

#### Always Show Intervals (`alwaysShowIntervals`)

Fallback array of intervals to always show when there's no custom hierarchy defined for the current interval.

### Example: Adjusting Zoom to Show Decades Earlier

If you want decades to appear at lower zoom levels, you can:

1. Adjust the zoom step to be more granular:
   ```typescript
   zoom: {
     step: 1.2,  // Smaller step = more gradual zoom
   }
   ```

2. Or modify the `intervals` array to show decades at a larger effective range:
   ```typescript
   { maxRange: 200, interval: 10, label: 'decades' },  // Changed from 100 to 200
   ```

3. Or add decades to more hierarchical configurations:
   ```typescript
   100: [
     { interval: 1000, size: 'large', major: true },
     { interval: 500, size: 'large', major: false },
     { interval: 10, size: 'medium', major: false },  // Add decades here
   ],
   ```

### Quick Reference: Current Zoom Levels

With the default configuration (timeline from -4025 to 2025 ≈ 6050 years):

| Zoom Level | Effective Range | Primary Interval | Additional Markers |
|------------|----------------|------------------|-------------------|
| 1.0 | 6050 years | 1000 (millennia) | - |
| 6.0 | ~1000 years | 100 (centuries) | 1000, 500, 50 |
| 12.0 | ~500 years | 50 (50-year) | 1000, 500, 100, 10 |
| 30.0 | ~200 years | 20 (20-year) | 1000, 500, 100, 50, 10 |
| 60.0 | ~100 years | 10 (decades) | 1000, 500, 100, 50 |
| 121.0 | ~50 years | 5 (5-year) | 1000, 500, 100, 50, 10 |

To see decades (10) as primary markers, you need to zoom to approximately **zoom level 60** or higher.

