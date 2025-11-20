-- Create trigger to automatically set booking_reference on new bookings
CREATE TRIGGER set_booking_reference_before_insert
BEFORE INSERT ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION public.set_booking_reference();