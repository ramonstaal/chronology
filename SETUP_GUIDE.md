# Chronology Setup Guide

This guide will help you set up the Chronology application with Supabase.

## Prerequisites

1. Node.js 18 or higher
2. A Supabase account (free tier is sufficient)

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in your project details:
   - **Name**: chronology (or any name you prefer)
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to you
4. Click "Create new project" and wait for it to initialize (1-2 minutes)

## Step 2: Set Up the Database

1. In your Supabase dashboard, click on the **SQL Editor** in the left sidebar
2. Click **New Query**
3. Copy and paste the contents of `supabase/migrations/20251015_create_timelines.sql`
4. Click **Run** or press `Cmd/Ctrl + Enter`
5. You should see "Success. No rows returned" message

## Step 3: Get Your Supabase Credentials

1. In your Supabase dashboard, go to **Project Settings** (gear icon in left sidebar)
2. Click on **API** in the settings menu
3. You'll need two values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (under "Project API keys")

## Step 4: Configure the Application

1. In the project root, create a `.env` file:
   ```bash
   touch .env
   ```

2. Add your Supabase credentials to `.env`:
   ```
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your-anon-key-here
   ```

   Replace the values with your actual credentials from Step 3.

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Run the Development Server

```bash
npm run dev
```

The application should now be running at `http://localhost:3000`

## Step 7: Test the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Click the "Add Timeline" button
3. Fill in the form:
   - **Title**: Alexander the Great
   - **Type**: Person
   - **Start Date**: 356 BC
   - **End Date**: 323 BC
   - Choose a color
4. Click "Create"
5. You should see the timeline appear on the page!

## Troubleshooting

### "Failed to fetch timelines" Error

- Check that your `.env` file exists and has the correct credentials
- Verify that the database migration ran successfully in Supabase
- Check the browser console for detailed error messages

### Timeline not appearing

- Make sure the dates are valid (start date must be before end date)
- Try refreshing the page
- Check the Supabase dashboard → Table Editor → timelines to see if the data was saved

### Development server won't start

- Make sure port 3000 is not already in use
- Try deleting `node_modules` and `.nuxt` folders, then run `npm install` again

## Adding Sample Data

Here are some interesting historical timelines you can add:

### People
- **Leonardo da Vinci**: 1452 AD - 1519 AD (Person)
- **Cleopatra**: 69 BC - 30 BC (Person)
- **Julius Caesar**: 100 BC - 44 BC (Person)

### Events
- **Roman Empire**: 27 BC - 476 AD (Event)
- **Ancient Egypt**: 3100 BC - 30 BC (Event)
- **World War II**: 1939 AD - 1945 AD (Event)
- **Renaissance**: 1300 AD - 1600 AD (Event)

## Next Steps

- Explore the timeline by scrolling horizontally
- Click on timeline bars to edit them
- Try zooming in/out with your browser
- Add more timelines to see the full visualization

## Production Deployment

To deploy this application:

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy to your favorite hosting platform (Vercel, Netlify, etc.)
3. Make sure to add the `SUPABASE_URL` and `SUPABASE_KEY` environment variables in your hosting platform's settings

## Security Notes

- The current setup uses a permissive RLS policy that allows all operations
- For production, you should implement proper Row Level Security policies
- Consider adding user authentication with Supabase Auth
- Never commit your `.env` file to version control

