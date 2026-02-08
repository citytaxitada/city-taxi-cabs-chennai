import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { History, User, Calendar, FileText, Car, MapPin, Users, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";

interface ActivityLog {
  id: string;
  user_id: string;
  activity_type: string;
  entity_type: string;
  entity_id: string | null;
  entity_reference: string | null;
  description: string;
  old_data: any;
  new_data: any;
  created_at: string;
}

interface Profile {
  user_id: string;
  full_name: string;
}

const activityTypeColors: Record<string, string> = {
  booking_created: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
  booking_updated: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
  booking_deleted: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
  booking_status_changed: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100",
  booking_cancelled: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100",
  user_role_assigned: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100",
  user_role_removed: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-100",
  vehicle_added: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-100",
  vehicle_updated: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-100",
  location_added: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100",
  location_updated: "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-100",
  login: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100",
  logout: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100",
};

const entityTypeIcons: Record<string, React.ReactNode> = {
  booking: <FileText className="h-4 w-4" />,
  vehicle: <Car className="h-4 w-4" />,
  location: <MapPin className="h-4 w-4" />,
  user_role: <Users className="h-4 w-4" />,
};

export function ActivityHistoryCard() {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [profiles, setProfiles] = useState<Map<string, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    fetchActivities();
    
    // Subscribe to realtime updates
    const channel = supabase
      .channel('activity-logs-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activity_logs' },
        (payload) => {
          setActivities(prev => [payload.new as ActivityLog, ...prev.slice(0, pageSize - 1)]);
          setTotalCount(prev => prev + 1);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [filter, page]);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('activity_logs')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);

      if (filter !== 'all') {
        query = query.eq('entity_type', filter);
      }

      const { data, error, count } = await query;

      if (error) throw error;

      setActivities(data || []);
      setTotalCount(count || 0);

      // Fetch profiles for user names
      const userIds = [...new Set(data?.map(a => a.user_id) || [])];
      if (userIds.length > 0) {
        const { data: profilesData } = await supabase
          .from('profiles')
          .select('user_id, full_name')
          .in('user_id', userIds);

        const profileMap = new Map(
          profilesData?.map(p => [p.user_id, p.full_name]) || []
        );
        setProfiles(profileMap);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatActivityType = (type: string) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  if (loading && activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Activity History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-start gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Activity History
            <Badge variant="secondary" className="ml-2">
              {totalCount} records
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="booking">Bookings</SelectItem>
                <SelectItem value="vehicle">Vehicles</SelectItem>
                <SelectItem value="location">Locations</SelectItem>
                <SelectItem value="user_role">User Roles</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={fetchActivities}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No activity logs found</p>
            <p className="text-sm">Activity will appear here as admin actions occur</p>
          </div>
        ) : (
          <>
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-shrink-0 p-2 rounded-full bg-muted">
                      {entityTypeIcons[activity.entity_type] || <FileText className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={activityTypeColors[activity.activity_type] || "bg-gray-100"}>
                          {formatActivityType(activity.activity_type)}
                        </Badge>
                        {activity.entity_reference && (
                          <Badge variant="outline" className="font-mono text-xs">
                            {activity.entity_reference}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-foreground">
                        {activity.description}
                      </p>
                      <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {profiles.get(activity.user_id) || "Unknown User"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(activity.created_at), "dd MMM yyyy, HH:mm:ss")}
                        </span>
                      </div>
                      {(activity.old_data || activity.new_data) && (
                        <div className="mt-2 text-xs">
                          {activity.old_data && (
                            <div className="text-red-600 dark:text-red-400">
                              <span className="font-medium">Before:</span> {JSON.stringify(activity.old_data)}
                            </div>
                          )}
                          {activity.new_data && (
                            <div className="text-green-600 dark:text-green-400">
                              <span className="font-medium">After:</span> {JSON.stringify(activity.new_data)}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Showing {page * pageSize + 1} - {Math.min((page + 1) * pageSize, totalCount)} of {totalCount}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
