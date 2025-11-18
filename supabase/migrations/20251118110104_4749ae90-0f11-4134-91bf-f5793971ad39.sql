-- Fix security issue: Remove overly permissive SELECT policy on bookings table
-- Currently "Anyone can view their own bookings" uses 'true' which allows viewing ALL bookings
-- This is a critical data leak. We'll remove it since bookings are sent via email.
-- Later, we can add a secure server-side lookup function if needed.

DROP POLICY IF EXISTS "Anyone can view their own bookings" ON public.bookings;

-- Keep the INSERT policy as-is for public booking creation
-- No SELECT policy means bookings cannot be queried directly from client
-- Customers receive booking details via email with their unique reference