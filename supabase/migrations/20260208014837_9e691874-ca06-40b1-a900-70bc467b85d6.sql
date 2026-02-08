-- Create activity_type enum
CREATE TYPE public.activity_type AS ENUM (
  'booking_created',
  'booking_updated', 
  'booking_deleted',
  'booking_status_changed',
  'booking_cancelled',
  'user_role_assigned',
  'user_role_removed',
  'vehicle_added',
  'vehicle_updated',
  'location_added',
  'location_updated',
  'login',
  'logout'
);

-- Create activity_logs table
CREATE TABLE public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  activity_type activity_type NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  entity_reference TEXT,
  description TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create indexes for faster queries
CREATE INDEX idx_activity_logs_user_id ON public.activity_logs(user_id);
CREATE INDEX idx_activity_logs_entity_type ON public.activity_logs(entity_type);
CREATE INDEX idx_activity_logs_created_at ON public.activity_logs(created_at DESC);
CREATE INDEX idx_activity_logs_activity_type ON public.activity_logs(activity_type);

-- Enable RLS
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Only admins can view activity logs
CREATE POLICY "Admins can view activity logs"
  ON public.activity_logs
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Admins and managers can insert activity logs
CREATE POLICY "Admins and managers can insert activity logs"
  ON public.activity_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'admin') OR 
    public.has_role(auth.uid(), 'manager')
  );

-- Enable realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.activity_logs;

-- Assign admin role to bookings@cabschennai.in (user ID from database query)
INSERT INTO public.user_roles (user_id, role)
VALUES ('f14f16c7-500d-4b4f-9496-9aa8647fede6', 'admin')
ON CONFLICT DO NOTHING;

-- Update profile name for better identification
UPDATE public.profiles 
SET full_name = 'Bookings Admin'
WHERE user_id = 'f14f16c7-500d-4b4f-9496-9aa8647fede6';