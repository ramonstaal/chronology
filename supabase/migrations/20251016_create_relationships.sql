-- Create relationships table for family tree connections
CREATE TABLE IF NOT EXISTS public.relationships (
  id SERIAL PRIMARY KEY,
  timeline_id UUID NOT NULL REFERENCES public.timelines(id) ON DELETE CASCADE,
  parent_id UUID NOT NULL REFERENCES public.timelines(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('father', 'mother', 'spouse', 'child', 'sibling', 'other')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Ensure a person can't be their own parent
  CONSTRAINT no_self_reference CHECK (timeline_id != parent_id),
  
  -- Prevent duplicate relationships
  CONSTRAINT unique_relationship UNIQUE (timeline_id, parent_id, type)
);

-- Create indexes for better query performance
CREATE INDEX idx_relationships_timeline_id ON public.relationships(timeline_id);
CREATE INDEX idx_relationships_parent_id ON public.relationships(parent_id);
CREATE INDEX idx_relationships_type ON public.relationships(type);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_relationships_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER relationships_updated_at
  BEFORE UPDATE ON public.relationships
  FOR EACH ROW
  EXECUTE FUNCTION update_relationships_updated_at();

-- Enable RLS
ALTER TABLE public.relationships ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (adjust based on your auth requirements)
CREATE POLICY "Allow all operations on relationships"
  ON public.relationships
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Add comment
COMMENT ON TABLE public.relationships IS 'Stores relationships between timeline entries (people), such as parent-child relationships for family trees';

