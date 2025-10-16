# Quick Start Guide

Get Chronology up and running in 5 minutes!

## Prerequisites
- Node.js 18 or higher installed
- A Supabase account (sign up at [supabase.com](https://supabase.com) - it's free!)

## Step-by-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase

#### Create a new project on Supabase:
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Choose a name and password
4. Wait for it to initialize (~2 minutes)

#### Set up the database:
1. In Supabase dashboard, open **SQL Editor**
2. Click **New Query**
3. Copy the contents of `supabase/migrations/20251015_create_timelines.sql`
4. Paste and click **Run**

#### Get your credentials:
1. Go to **Project Settings** → **API**
2. Copy the **Project URL**
3. Copy the **anon public** key

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
# On macOS/Linux:
cat > .env << EOF
SUPABASE_URL=your-project-url-here
SUPABASE_KEY=your-anon-key-here
EOF

# On Windows (PowerShell):
@"
SUPABASE_URL=your-project-url-here
SUPABASE_KEY=your-anon-key-here
"@ | Out-File -FilePath .env -Encoding UTF8
```

Replace `your-project-url-here` and `your-anon-key-here` with your actual values.

### 4. Start the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## Your First Timeline

1. Click **"Add Timeline"** button (or press ⌘K / Ctrl+K)
2. Fill in the form:
   - **Title**: "Ancient Egypt"
   - **Type**: Event
   - **Start Date**: 3100 BC
   - **End Date**: 30 BC (check "Has end date")
   - Pick a color you like
3. Click **"Create"**

Congratulations! 🎉 You've created your first timeline entry.

## Next Steps

- Try adding more timelines (see examples below)
- Use the zoom controls (bottom right) to zoom in/out
- Click on timeline bars to edit them
- Scroll horizontally to explore different time periods
- Toggle dark mode with the sun/moon icon

## Example Timelines to Try

### Historical Events
- **World War II**: 1939 AD - 1945 AD (Event)
- **Roman Empire**: 27 BC - 476 AD (Event)
- **Renaissance**: 1300 AD - 1600 AD (Event)

### Historical Figures
- **Leonardo da Vinci**: 1452 AD - 1519 AD (Person)
- **Cleopatra**: 69 BC - 30 BC (Person)
- **Alexander the Great**: 356 BC - 323 BC (Person)

## Troubleshooting

**Problem**: "Failed to fetch timelines" error
- **Solution**: Check that your `.env` file has the correct Supabase credentials

**Problem**: Timeline doesn't appear after creating
- **Solution**: Refresh the page or check the browser console for errors

**Problem**: Can't see the timeline I just added
- **Solution**: Try scrolling horizontally - it might be far from your current view position

**Problem**: Port 3000 is already in use
- **Solution**: Either stop the other process using port 3000, or run with a different port:
  ```bash
  PORT=3001 npm run dev
  ```

## Need Help?

- Check the [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- See [FEATURES.md](FEATURES.md) for complete feature list
- Review [README.md](README.md) for project overview

Happy timeline building! 📅✨

