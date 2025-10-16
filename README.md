# Chronology - Interactive Historical Timeline

An interactive horizontal timeline application covering from 4025 BC to present day, built with Nuxt 3, Nuxt UI, and Supabase.

## Features

- **Interactive Timeline**: Horizontal scrollable timeline from 4025 BC to present
- **Timeline Entries**: Add people or events with start and end dates
- **BC Date Support**: Full support for dates before Christ (negative years)
- **Multiple Rows**: Each timeline entry has its own row
- **Year Ruler**: Visual year markers at the bottom

## Setup

### Prerequisites

- Node.js 18+ 
- Docker Desktop (for local development)

### Quick Start - Local Development

**Good news!** Supabase is already set up locally with Docker! 🎉

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:3000

The `.env` file and local Supabase instance are already configured!

For detailed local setup information, see **[LOCAL_SETUP.md](LOCAL_SETUP.md)**

### Cloud Setup (Optional)

For production or if you prefer cloud:
1. Create a Supabase account at https://supabase.com
2. See **[SETUP_GUIDE.md](SETUP_GUIDE.md)** for detailed cloud setup

## Database Setup

Run the following SQL in your Supabase SQL editor to create the required tables:

```sql
-- Create timelines table
create table if not exists timelines (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  type text not null check (type in ('person', 'event')),
  start_year integer not null,
  end_year integer,
  color text default '#3b82f6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table timelines enable row level security;

-- Create a policy that allows all operations (for development)
-- In production, you should create more restrictive policies
create policy "Allow all operations" on timelines for all using (true);

-- Create updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_timelines_updated_at before update on timelines
  for each row execute procedure update_updated_at_column();
```

## Technology Stack

- **Frontend**: Nuxt 3, Vue 3, Nuxt UI
- **Backend**: Supabase (PostgreSQL, Real-time subscriptions)
- **Styling**: TailwindCSS (via Nuxt UI)

## Date Format

Years are stored as integers:
- Positive numbers: AD/CE (e.g., 2025)
- Negative numbers: BC/BCE (e.g., -4025 for 4025 BC)
- Year 0 does not exist historically, but is used as a reference point
