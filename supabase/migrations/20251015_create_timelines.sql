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

-- Create index for better query performance
create index timelines_start_year_idx on timelines(start_year);
create index timelines_end_year_idx on timelines(end_year);
create index timelines_type_idx on timelines(type);

