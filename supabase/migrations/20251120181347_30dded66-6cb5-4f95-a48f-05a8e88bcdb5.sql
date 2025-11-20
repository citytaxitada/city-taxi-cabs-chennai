-- Add edit tracking fields to bookings table
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS edited_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS edited_by UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS edit_remarks TEXT,
ADD COLUMN IF NOT EXISTS edit_history JSONB DEFAULT '[]'::jsonb;

-- Create index for edited bookings
CREATE INDEX IF NOT EXISTS idx_bookings_edited_at ON public.bookings(edited_at) WHERE edited_at IS NOT NULL;

-- Create index for edited_by
CREATE INDEX IF NOT EXISTS idx_bookings_edited_by ON public.bookings(edited_by) WHERE edited_by IS NOT NULL;

-- Add cancellation remarks
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS cancelled_by UUID REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS cancellation_remarks TEXT;