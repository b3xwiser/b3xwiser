-- Create the intake submissions table
CREATE TABLE public.intake_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  client_dob TEXT,
  client_state TEXT,
  client_citizenship TEXT,
  client_tax_filing_status TEXT,
  client_marital_status TEXT,
  client_net_worth_range TEXT,
  client_annual_income_range TEXT,
  form_responses JSONB NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'submitted',
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.intake_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public intake form)
CREATE POLICY "Anyone can submit intake" ON public.intake_submissions
  FOR INSERT WITH CHECK (true);