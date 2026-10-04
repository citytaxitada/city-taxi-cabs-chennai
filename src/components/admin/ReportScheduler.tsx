import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Trash2, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Self-contained QueryClient so this component works whether or not an
// ancestor <QueryClientProvider> exists. The app's shared providers live in
// DeferredProviders (idle-loaded) and do not wrap <Routes>, so without this
// local client `useQueryClient()` would throw and take down /admin/settings.
let localClient: QueryClient | null = null;
const getLocalClient = () => {
  if (!localClient) localClient = new QueryClient();
  return localClient;
};

const ReportSchedulerInner = () => {
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    name: "",
    recipient_emails: "",
    frequency: "weekly",
    time_of_day: "09:00",
  });

  const { data: schedules, isLoading } = useQuery({
    queryKey: ['report-schedules'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('report_schedules')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  const createSchedule = useMutation({
    mutationFn: async (schedule: typeof newSchedule) => {
      const emails = schedule.recipient_emails.split(',').map(e => e.trim()).filter(e => e);
      
      const { data, error } = await supabase
        .from('report_schedules')
        .insert({
          name: schedule.name,
          recipient_emails: emails,
          frequency: schedule.frequency,
          time_of_day: schedule.time_of_day,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['report-schedules'] });
      toast.success('Report schedule created');
      setIsAdding(false);
      setNewSchedule({ name: "", recipient_emails: "", frequency: "weekly", time_of_day: "09:00" });
    },
    onError: (error) => {
      toast.error('Failed to create schedule: ' + error.message);
    },
  });

  const toggleSchedule = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      const { error } = await supabase
        .from('report_schedules')
        .update({ is_active: isActive })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['report-schedules'] });
      toast.success('Schedule updated');
    },
  });

  const deleteSchedule = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('report_schedules')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['report-schedules'] });
      toast.success('Schedule deleted');
    },
  });

  const handleCreate = () => {
    if (!newSchedule.name || !newSchedule.recipient_emails) {
      toast.error('Please fill in all required fields');
      return;
    }
    createSchedule.mutate(newSchedule);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Report Scheduling</h2>
          <p className="text-muted-foreground">Automatically send reports to admin emails</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="mr-2 h-4 w-4" />
          New Schedule
        </Button>
      </div>

      {isAdding && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Schedule</CardTitle>
            <CardDescription>Set up automated report delivery</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Schedule Name</Label>
                <Input
                  id="name"
                  placeholder="Weekly Admin Report"
                  value={newSchedule.name}
                  onChange={(e) => setNewSchedule({ ...newSchedule, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Frequency</Label>
                <Select
                  value={newSchedule.frequency}
                  onValueChange={(value) => setNewSchedule({ ...newSchedule, frequency: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="emails">Recipient Emails (comma-separated)</Label>
              <Input
                id="emails"
                type="email"
                placeholder="admin@example.com, manager@example.com"
                value={newSchedule.recipient_emails}
                onChange={(e) => setNewSchedule({ ...newSchedule, recipient_emails: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Send Time</Label>
              <Input
                id="time"
                type="time"
                value={newSchedule.time_of_day}
                onChange={(e) => setNewSchedule({ ...newSchedule, time_of_day: e.target.value })}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleCreate} disabled={createSchedule.isPending}>
                Create Schedule
              </Button>
              <Button variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading ? (
        <p>Loading schedules...</p>
      ) : (
        <div className="grid gap-4">
          {schedules?.map((schedule) => (
            <Card key={schedule.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{schedule.name}</h3>
                      <Badge variant={schedule.is_active ? "default" : "secondary"}>
                        {schedule.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {schedule.frequency}
                      </Badge>
                    </div>
                    
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span>{schedule.recipient_emails.join(', ')}</span>
                      </div>
                      <div>Send time: {schedule.time_of_day}</div>
                      {schedule.last_sent_at && (
                        <div>Last sent: {new Date(schedule.last_sent_at).toLocaleString()}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Switch
                      checked={schedule.is_active}
                      onCheckedChange={(checked) => 
                        toggleSchedule.mutate({ id: schedule.id, isActive: checked })
                      }
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteSchedule.mutate(schedule.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {schedules?.length === 0 && (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                No report schedules configured. Create one to get started.
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};

export const ReportScheduler = () => (
  <QueryClientProvider client={getLocalClient()}>
    <ReportSchedulerInner />
  </QueryClientProvider>
);
