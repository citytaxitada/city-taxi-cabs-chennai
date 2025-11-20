-- Add soft delete support to bookings table
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL;

-- Create index for faster filtering of non-deleted bookings
CREATE INDEX IF NOT EXISTS idx_bookings_deleted_at ON bookings(deleted_at) WHERE deleted_at IS NULL;

-- Update the booking reference function to use YY format instead of YYYY
CREATE OR REPLACE FUNCTION public.generate_booking_reference()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  ref TEXT;
  today_prefix TEXT;
  max_number INT;
  new_number INT;
BEGIN
  -- Get today's date as YYMMDD (2-digit year)
  today_prefix := 'CC' || TO_CHAR(NOW(), 'YYMMDD');
  
  -- Find the highest number used today
  SELECT COALESCE(MAX(
    CASE 
      WHEN booking_reference ~ ('^CC' || TO_CHAR(NOW(), 'YYMMDD') || '[0-9]+$')
      THEN CAST(SUBSTRING(booking_reference FROM 9) AS INTEGER)
      ELSE 0
    END
  ), 0) INTO max_number
  FROM bookings
  WHERE booking_reference LIKE today_prefix || '%';
  
  -- Increment the number
  new_number := max_number + 1;
  
  -- Format: CC + YYMMDD + sequence number (e.g., CC2511201)
  ref := today_prefix || new_number::TEXT;
  
  RETURN ref;
END;
$function$;