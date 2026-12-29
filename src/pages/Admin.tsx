import { useEffect, useState } from 'react';
import { isLeadRecord } from '@/lib/bookingRecordType';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, LogOut, Users, Car, Calendar, Settings, ArrowLeft, CheckCircle2, Clock, XCircle, CalendarCheck, Edit3, Trash2, FileText, MapPin, History, PhoneIncoming } from 'lucide-react';
import { BookingsTable } from '@/components/admin/BookingsTable';
import { LeadsTable } from '@/components/admin/LeadsTable';
import { RateCardDownloads } from '@/components/admin/RateCardDownloads';
import { VehiclesManager } from '@/components/admin/VehiclesManager';
import { UserRolesManager } from '@/components/admin/UserRolesManager';
import { DriverActivityCard } from '@/components/admin/DriverActivityCard';
import { LocationsManager } from '@/components/admin/LocationsManager';
import { RevenueSummaryCard } from '@/components/admin/RevenueSummaryCard';
import { ActivityHistoryCard } from '@/components/admin/ActivityHistoryCard';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';

type BookingFilterStatus = 'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'deleted' | 'edited';

export default function Admin() {
  const navigate = useNavigate();
  const { user, role, loading, signOut, hasAdminAccess } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [statusFilter, setStatusFilter] = useState<BookingFilterStatus>('all');
  const [showActivityCards, setShowActivityCards] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('admin.showActivityCards') === '1';
  });
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('admin.showActivityCards', showActivityCards ? '1' : '0');
    }
  }, [showActivityCards]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    deletedBookings: 0,
    editedBookings: 0,
    totalVehicles: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && hasAdminAccess) {
      fetchStats();
    }
  }, [user, hasAdminAccess]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Realtime subscription for new bookings
  useEffect(() => {
    if (!user || !hasAdminAccess) return;

    const channel = supabase
      .channel('new-bookings-alert')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'bookings' },
        (payload: any) => {
          toast.success(
            <div className="animate-flicker">
              <strong className="text-lg">🔔 New Booking Received!</strong>
              <p className="text-sm mt-1">{payload.new.customer_name}</p>
              <p className="text-xs text-muted-foreground">{payload.new.booking_reference}</p>
            </div>,
            { duration: 15000 }
          );
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, hasAdminAccess]);

  const fetchStats = async () => {
    try {
      const { data: bookings, error: bookingsError } = await supabase
        .from('bookings')
        .select('status, deleted_at, edited_at, base_fare, total_fare, customer_email');

      if (bookingsError) throw bookingsError;

      // Callback/enquiry leads (₹0 or placeholder email) are not bookings.
      const activeBookings = bookings?.filter(b => !b.deleted_at && !isLeadRecord(b)) || [];
      const totalBookings = activeBookings.length;
      const pendingBookings = activeBookings.filter(b => b.status === 'pending').length;
      const confirmedBookings = activeBookings.filter(b => b.status === 'confirmed').length;
      const completedBookings = activeBookings.filter(b => b.status === 'completed').length;
      const cancelledBookings = activeBookings.filter(b => b.status === 'cancelled').length;
      const deletedBookings = bookings?.filter(b => b.deleted_at).length || 0;
      const editedBookings = activeBookings.filter(b => b.edited_at).length;

      const { count: vehicleCount, error: vehiclesError } = await supabase
        .from('vehicles')
        .select('*', { count: 'exact', head: true });

      if (vehiclesError) throw vehiclesError;

      setStats({
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        cancelledBookings,
        deletedBookings,
        editedBookings,
        totalVehicles: vehicleCount || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error('Failed to sign out');
    } else {
      toast.success('Signed out successfully');
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - City Cabs Chennai</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-muted/30">
          <AdminSidebar />
          
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <header className="bg-background border-b sticky top-0 z-10">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <SidebarTrigger />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground animate-pulse">Dashboard</h1>
                <div className="flex items-center gap-3 mt-1">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-bold animate-pulse">
                    {format(currentTime, 'dd/MM/yyyy')}
                  </span>
                  <span className="text-sm font-bold text-blue-600 animate-pulse">
                    {format(currentTime, 'HH:mm:ss')}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Link to="/admin/reports">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Reports
                </Button>
              </Link>
              <Link to="/admin/settings">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Dashboard Settings
                </Button>
              </Link>
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
          {!hasAdminAccess && (
            <Card className="mb-6 border-yellow-500/50 bg-yellow-500/10">
              <CardContent className="pt-6">
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Your account does not have admin access yet. Please contact an administrator to assign you a role.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Stats Cards - Top */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in border-primary/20"
              onClick={() => setStatusFilter('all')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Total Bookings
                  </CardTitle>
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{stats.totalBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('completed')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Completed
                  </CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.completedBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('pending')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Pending
                  </CardTitle>
                  <Clock className="h-4 w-4 text-yellow-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{stats.pendingBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('confirmed')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Confirmed
                  </CardTitle>
                  <CalendarCheck className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{stats.confirmedBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('cancelled')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Cancelled
                  </CardTitle>
                  <XCircle className="h-4 w-4 text-red-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{stats.cancelledBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('edited')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Edited
                  </CardTitle>
                  <Edit3 className="h-4 w-4 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats.editedBookings}</div>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all animate-fade-in"
              onClick={() => setStatusFilter('deleted')}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    Deleted
                  </CardTitle>
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-muted-foreground">{stats.deletedBookings}</div>
              </CardContent>
            </Card>
          </div>

          {/* Driver Activity & Revenue Section Toggle */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Activity Overview</h2>
            <div className="flex items-center gap-2">
              <Label htmlFor="activity-toggle" className="text-sm text-muted-foreground">
                Show Cards
              </Label>
              <Switch 
                id="activity-toggle"
                checked={showActivityCards} 
                onCheckedChange={setShowActivityCards} 
              />
            </div>
          </div>
          {showActivityCards && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <DriverActivityCard />
              <RevenueSummaryCard />
            </div>
          )}

          <Tabs defaultValue="bookings" className="w-full">
            <TabsList className="flex h-auto w-full flex-wrap">
              <TabsTrigger value="bookings">
                <Calendar className="mr-2 h-4 w-4" />
                Bookings
              </TabsTrigger>
              <TabsTrigger value="leads">
                <PhoneIncoming className="mr-2 h-4 w-4" />
                Leads
              </TabsTrigger>
              <TabsTrigger value="downloads">Rate card downloads</TabsTrigger>
              <TabsTrigger value="vehicles">
                <Car className="mr-2 h-4 w-4" />
                Vehicles
              </TabsTrigger>
              <TabsTrigger value="locations">
                <MapPin className="mr-2 h-4 w-4" />
                Locations
              </TabsTrigger>
              <TabsTrigger value="users">
                <Users className="mr-2 h-4 w-4" />
                User Roles
              </TabsTrigger>
              <TabsTrigger value="activity">
                <History className="mr-2 h-4 w-4" />
                Activity
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="bookings" className="mt-6">
              {hasAdminAccess ? (
                <BookingsTable statusFilter={statusFilter} onStatsChange={fetchStats} />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    You need admin access to view bookings
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="leads" className="mt-6">
              {hasAdminAccess ? <LeadsTable /> : (
                <Card><CardContent className="py-12 text-center text-muted-foreground">You need staff access to view leads</CardContent></Card>
              )}
            </TabsContent>

            <TabsContent value="downloads" className="mt-6">
              {hasAdminAccess ? <RateCardDownloads /> : <p>You need administrator access to view downloads</p>}
            </TabsContent>

            <TabsContent value="vehicles" className="mt-6">
              {hasAdminAccess ? (
                <VehiclesManager />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    You need admin access to manage vehicles
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="locations" className="mt-6">
              {hasAdminAccess ? (
                <LocationsManager />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    You need admin access to manage locations
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="users" className="mt-6">
              {hasAdminAccess ? (
                <UserRolesManager />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    You need admin access to manage user roles
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="activity" className="mt-6">
              {hasAdminAccess ? (
                <ActivityHistoryCard />
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    You need admin access to view activity history
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
      </SidebarProvider>
    </>
  );
}
