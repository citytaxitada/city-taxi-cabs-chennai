import { supabase } from "@/integrations/supabase/client";

type ActivityType = 
  | 'booking_created'
  | 'booking_updated'
  | 'booking_deleted'
  | 'booking_status_changed'
  | 'booking_cancelled'
  | 'user_role_assigned'
  | 'user_role_removed'
  | 'vehicle_added'
  | 'vehicle_updated'
  | 'location_added'
  | 'location_updated'
  | 'login'
  | 'logout';

type EntityType = 'booking' | 'vehicle' | 'location' | 'user_role' | 'user';

export async function logActivity(
  activityType: ActivityType,
  entityType: EntityType,
  entityId: string | null,
  entityReference: string | null,
  description: string,
  oldData?: Record<string, any> | null,
  newData?: Record<string, any> | null
): Promise<void> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.warn('No authenticated user for activity logging');
      return;
    }

    const { error } = await supabase.from('activity_logs').insert({
      user_id: user.id,
      activity_type: activityType,
      entity_type: entityType,
      entity_id: entityId,
      entity_reference: entityReference,
      description: description,
      old_data: oldData || null,
      new_data: newData || null,
    });

    if (error) {
      console.error('Failed to log activity:', error);
    }
  } catch (error) {
    console.error('Activity logging error:', error);
  }
}
