-- Update booking reference generation to use CC prefix
CREATE OR REPLACE FUNCTION public.generate_booking_reference()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  ref TEXT;
  today_prefix TEXT;
  max_number INT;
  new_number INT;
BEGIN
  -- Get today's date as YYYYMMDD
  today_prefix := 'CC' || TO_CHAR(NOW(), 'YYYYMMDD');
  
  -- Find the highest number used today
  SELECT COALESCE(MAX(
    CASE 
      WHEN booking_reference ~ ('^CC' || TO_CHAR(NOW(), 'YYYYMMDD') || '[0-9]+$')
      THEN CAST(SUBSTRING(booking_reference FROM 11) AS INTEGER)
      ELSE 0
    END
  ), 0) INTO max_number
  FROM bookings
  WHERE booking_reference LIKE today_prefix || '%';
  
  -- Increment the number
  new_number := max_number + 1;
  
  -- Format: CC + YYYYMMDD + sequence number (e.g., CC202511201)
  ref := today_prefix || new_number::TEXT;
  
  RETURN ref;
END;
$$;