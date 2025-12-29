-- Add CHECK constraints for customer input fields in bookings table
ALTER TABLE public.bookings
  ADD CONSTRAINT bookings_customer_name_length CHECK (length(customer_name) BETWEEN 1 AND 100),
  ADD CONSTRAINT bookings_customer_phone_format CHECK (customer_phone ~ '^\+?[\d\s-]{10,15}$'),
  ADD CONSTRAINT bookings_customer_email_length CHECK (length(customer_email) <= 255),
  ADD CONSTRAINT bookings_customer_address_length CHECK (customer_address IS NULL OR length(customer_address) <= 500),
  ADD CONSTRAINT bookings_special_notes_length CHECK (special_notes IS NULL OR length(special_notes) <= 1000);