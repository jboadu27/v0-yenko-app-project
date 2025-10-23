-- Create assessment_responses table
CREATE TABLE IF NOT EXISTS public.assessment_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  responses JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS assessment_responses_email_idx ON public.assessment_responses (email);

-- Set up Row Level Security (RLS)
ALTER TABLE public.assessment_responses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows inserting data
CREATE POLICY "Allow anonymous inserts" ON public.assessment_responses
  FOR INSERT TO anon
  WITH CHECK (true);

-- Create a policy that allows reading only your own data
CREATE POLICY "Allow users to read their own data" ON public.assessment_responses
  FOR SELECT
  USING (auth.uid() IS NOT NULL AND email = auth.email());
