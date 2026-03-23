-- Add month and day precision to timelines table
alter table timelines 
  add column if not exists start_month integer check (start_month >= 1 and start_month <= 12),
  add column if not exists start_day integer check (start_day >= 1 and start_day <= 31),
  add column if not exists end_month integer check (end_month >= 1 and end_month <= 12),
  add column if not exists end_day integer check (end_day >= 1 and end_day <= 31);

-- Add image_url column for timeline images
alter table timelines 
  add column if not exists image_url text;

-- Create index for image_url
create index if not exists timelines_image_url_idx on timelines(image_url);

