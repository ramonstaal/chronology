# Chronology - Usage Guide

## 📖 How to Use Chronology

### Interface Overview

```
┌─────────────────────────────────────────────────────────────────┐
│  🕐 Chronology                              [3 timelines] [+] [🌙]│
│  Interactive Historical Timeline (4025 BC - Present)             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  [───────────── Timeline 1 ─────────────]                       │
│                                                                  │
│     [────── Timeline 2 ──────]                                  │
│                                                                  │
│                    [─────── Timeline 3 ────────]                │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  4000BC  3000BC  2000BC  1000BC   0   1000AD  2000AD   Present  │
└─────────────────────────────────────────────────────────────────┘
                                              [+][-][↻]  ← Zoom
```

## 🎯 Basic Operations

### Adding a Timeline

**Method 1: Button Click**
1. Click the **"Add Timeline"** button in the top-right corner
2. Fill in the form (see form details below)
3. Click **"Create"**

**Method 2: Keyboard Shortcut**
1. Press **⌘K** (Mac) or **Ctrl+K** (Windows/Linux)
2. Fill in the form
3. Click **"Create"** or press **Enter**

### Editing a Timeline

1. **Click** on any timeline bar
2. The edit form will open with current values
3. Make your changes
4. Click **"Update"**

### Deleting a Timeline

1. Click on the timeline to open the edit form
2. Click the **"Delete"** button (red, bottom-left)
3. Confirm the deletion

## 📝 Form Fields Explained

### Title (Required)
- **What**: The name of the person or event
- **Examples**: 
  - "Alexander the Great"
  - "World War II"
  - "Ancient Egypt"
- **Tips**: Keep it concise but descriptive

### Description (Optional)
- **What**: Additional details about the timeline
- **Examples**:
  - "King of Macedon who created one of the largest empires"
  - "Global war involving most of the world's nations"
- **Tips**: This appears as a tooltip when hovering over the timeline bar

### Type (Required)
- **Options**:
  - **Person** 👤: For individuals (e.g., historical figures, leaders)
  - **Event** ⭐: For events, periods, or eras
- **Visual**: Icons appear on timeline bars based on type

### Start Date (Required)
- **Components**:
  - **Year**: Enter the year as a positive number (1-9999)
  - **Era**: Select BC or AD
- **Examples**:
  - 4025 BC (for Ancient Mesopotamia)
  - 1969 AD (for Moon Landing)
- **Tips**: 
  - BC = Before Christ (historical past)
  - AD = Anno Domini (from year 1 onwards)

### End Date (Optional)
- **Toggle**: Check "Has end date" to enable
- **Components**: Same as start date (Year + Era)
- **Special**: Leave unchecked for ongoing events (will show "Present")
- **Validation**: End date must be after start date

### Color (Required)
- **Options**: 10 pre-selected colors
- **Visual**: Click a color swatch to select
- **Tips**: 
  - Use different colors to distinguish timeline types
  - Consider using consistent colors (e.g., blue for rulers, green for wars)

## 🔍 Navigation

### Horizontal Scrolling
- **Mouse**: Click and drag horizontally
- **Trackpad**: Two-finger swipe left/right
- **Scrollbar**: Use the bottom scrollbar

### Zoom Controls (Bottom-Right)
- **[+] Zoom In**: See more detail (up to 4x zoom)
- **[-] Zoom Out**: See more timeline (down to 0.5x zoom)
- **[↻] Reset**: Return to default zoom level

### Finding Your Timeline
After adding a timeline, you might need to scroll to find it:
- **Ancient dates**: Scroll LEFT (towards BC)
- **Modern dates**: Scroll RIGHT (towards present)
- **Tip**: Use zoom out to get an overview first

## 🎨 Visual Elements

### Timeline Bars
- **Length**: Represents duration (start to end)
- **Color**: Your chosen color
- **Icon**: 👤 for person, ⭐ for event
- **Text**: 
  - Top: Title
  - Bottom: Date range

### Hover Effects
- **Bar grows slightly**: Indicates it's clickable
- **Shadow appears**: Visual feedback
- **Tooltip shows**: Description (if provided)
- **Ring highlight**: Emphasizes the timeline

### Background Grid
- **Vertical lines**: Mark major periods (every 1000 years)
- **Labels**: Show significant years (e.g., "Year 0", "2000 AD")
- **Purpose**: Help orient yourself in time

### Year Ruler
- **Location**: Fixed at bottom
- **Markers**: Show years at regular intervals
- **Auto-adjusting**: Interval changes based on zoom level

## 💡 Tips & Tricks

### Organizing Timelines

**1. Color Coding**
```
Blue = Rulers/Leaders
Green = Wars/Conflicts  
Orange = Cultural Movements
Purple = Scientific Advances
```

**2. Naming Convention**
- People: "FirstName LastName" or "Title Name"
- Events: "Event Name" or "Period Name"

**3. Descriptions**
Include key facts that you want to remember:
- Birth/death locations for people
- Key outcomes for events
- Significance or impact

### Common Use Cases

**Historical Research**
```
Timeline 1: Roman Republic (509 BC - 27 BC)
Timeline 2: Julius Caesar (100 BC - 44 BC)
Timeline 3: Augustus (63 BC - 14 AD)
Timeline 4: Roman Empire (27 BC - 476 AD)
```

**Biography Project**
```
Timeline 1: Leonardo da Vinci (1452 - 1519)
  Description: Italian polymath, Renaissance man
  
Timeline 2: Renaissance (1300 - 1600)
  Description: Cultural movement in Europe
  
Timeline 3: Michelangelo (1475 - 1564)
  Description: Italian sculptor and painter
```

**Family History**
```
Timeline 1: Great-Grandfather (1920 - 1995)
Timeline 2: Grandfather (1945 - Present)
Timeline 3: Father (1970 - Present)
Timeline 4: Self (2000 - Present)
```

### Working with BC Dates

**Understanding BC Years**
- Years count DOWN in BC (higher numbers = earlier)
- 100 BC comes BEFORE 50 BC
- There is NO year 0 (goes from 1 BC to 1 AD)

**Examples**
```
✅ Correct: Start: 500 BC, End: 400 BC
❌ Wrong: Start: 400 BC, End: 500 BC

✅ Correct: Start: 100 BC, End: 50 AD
❌ Wrong: Start: 50 AD, End: 100 BC
```

### Performance Tips

**For Large Numbers of Timelines**
1. Use zoom controls to focus on specific periods
2. Scroll smoothly rather than rapidly
3. Close other browser tabs if experiencing lag

**For Very Long Timelines**
- Zoom out to see full timeline span
- Use grid lines to estimate positions
- Read year ruler for exact dates

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` or `Ctrl+K` | Open "Add Timeline" form |
| `Esc` | Close modal/form |
| `⌘/Ctrl + Scroll` | Zoom in/out (browser default) |

## 🎭 Dark Mode

- **Toggle**: Click sun/moon icon in top-right
- **Auto-saves**: Your preference is remembered
- **Affects**: All UI elements automatically adapt

## 🐛 Troubleshooting

### Timeline Not Appearing
1. Refresh the page (⌘R / Ctrl+R)
2. Check if it's far from current view (try zooming out)
3. Verify dates are valid (end > start)

### Can't Edit Timeline
1. Make sure you're clicking directly on the timeline bar
2. Check if modal is already open (close it first)
3. Refresh page if unresponsive

### Form Won't Submit
Check that:
- ✅ Title is filled in
- ✅ Start year is between 1-9999
- ✅ If end date enabled, end year is valid
- ✅ End date comes after start date

### Dates Seem Wrong
- Remember: BC years are historical (e.g., 4025 BC is very ancient)
- Verify you selected correct era (BC vs AD)
- Check that end year is after start year

## 📱 Mobile Usage

On mobile devices:
- **Tap** timeline bars to edit
- **Swipe horizontally** to navigate
- **Pinch to zoom** (browser gesture)
- **Portrait mode** works best

## 🎓 Best Practices

### Do's ✅
- Use descriptive titles
- Add descriptions for context
- Choose meaningful colors
- Keep timeline count manageable (< 50 for best performance)
- Zoom out to get overview before adding

### Don'ts ❌
- Don't use vague titles like "Event 1"
- Don't use same color for everything
- Don't create overlapping duplicate timelines
- Don't forget to save your work (it auto-saves!)

## 🎉 Example Projects

### World History Timeline
Add major civilizations, wars, and cultural movements

### Renaissance Masters
Compare lifespans and works of Renaissance artists

### Space Exploration
Track major achievements from first satellite to Mars rovers

### Personal Milestones
Map your life events and achievements

---

Happy timeline building! 🚀

For technical details, see [README.md](README.md)
For setup help, see [QUICKSTART.md](QUICKSTART.md)

