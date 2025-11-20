-- Update the booking reference generation function to use YYYYMMDD + sequential number format
CREATE OR REPLACE FUNCTION public.generate_booking_reference()
RETURNS text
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
  -- Get today's date as YYYYMMDD
  today_prefix := TO_CHAR(NOW(), 'YYYYMMDD');
  
  -- Find the highest number used today
  SELECT COALESCE(MAX(
    CASE 
      WHEN booking_reference ~ ('^' || today_prefix || '[0-9]{4}$')
      THEN CAST(SUBSTRING(booking_reference FROM 9 FOR 4) AS INTEGER)
      ELSE 0
    END
  ), 0) INTO max_number
  FROM bookings
  WHERE booking_reference LIKE today_prefix || '%';
  
  -- Increment the number
  new_number := max_number + 1;
  
  -- Format: YYYYMMDD + 4-digit number (e.g., 202511200001)
  ref := today_prefix || LPAD(new_number::TEXT, 4, '0');
  
  RETURN ref;
END;
$function$;