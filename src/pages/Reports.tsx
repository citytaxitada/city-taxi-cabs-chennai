import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { toast } from 'sonner';
import { 
  Loader2, 
  CalendarIcon, 
  Download, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Car, 
  BarChart3,
  FileText,
  ArrowLeft
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfYear, subMonths, differenceInDays } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { cn } from '@/lib/utils';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

type DateRange = {
  from: Date;
  to: Date;
};

interface ReportData {
  totalBookings: number;
  totalRevenue: number;
  completedBookings: number;
  cancelledBookings: number;
  averageBookingValue: number;
  topRoutes: Array<{ route: string; count: number; revenue: number }>;
  revenueByVehicle: Array<{ vehicle: string; revenue: number; bookings: number }>;
  dailyBookings: Array<{ date: string; bookings: number; revenue: number }>;
  statusDistribution: Array<{ status: string; count: number }>;
}

export default function Reports() {
  const navigate = useNavigate();
  const { user, loading, hasAdminAccess } = useAuth();
  const [dateRange, setDateRange] = useState<DateRange>({
    from: startOfMonth(new Date()),
    to: endOfMonth(new Date())
  });
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && hasAdminAccess && dateRange.from && dateRange.to) {
      fetchReportData();
    }
  }, [user, hasAdminAccess, dateRange]);

  const fetchReportData = async () => {
    setLoadingData(true);
    try {
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('*')
        .gte('created_at', dateRange.from.toISOString())
        .lte('created_at', dateRange.to.toISOString())
        .is('deleted_at', null);

      if (error) throw error;

      const bookingsData = bookings || [];

      // Calculate metrics
      const totalBookings = bookingsData.length;
      const completedBookings = bookingsData.filter(b => b.status === 'completed').length;
      const cancelledBookings = bookingsData.filter(b => b.status === 'cancelled').length;
      const totalRevenue = bookingsData
        .filter(b => b.status === 'completed' || b.status === 'confirmed')
        .reduce((sum, b) => sum + Number(b.total_fare), 0);
      const averageBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;

      // Top routes
      const routeMap = new Map<string, { count: number; revenue: number }>();
      bookingsData.forEach(b => {
        const pickupData = b.pickup_locations as any;
        const dropoffData = b.dropoff_locations as any;
        
        const pickup = typeof pickupData === 'string' ? pickupData : 
          (Array.isArray(pickupData) && pickupData[0]?.value) || 'Unknown';
        const dropoff = typeof dropoffData === 'string' ? dropoffData : 
          (Array.isArray(dropoffData) && dropoffData[0]?.value) || 'Unknown';
        const route = `${pickup} → ${dropoff}`;
        
        const existing = routeMap.get(route) || { count: 0, revenue: 0 };
        routeMap.set(route, {
          count: existing.count + 1,
          revenue: existing.revenue + Number(b.total_fare)
        });
      });

      const topRoutes = Array.from(routeMap.entries())
        .map(([route, data]) => ({ route, ...data }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Revenue by vehicle type
      const vehicleMap = new Map<string, { revenue: number; bookings: number }>();
      bookingsData.forEach(b => {
        const vehicle = b.service_type || 'Unknown';
        const existing = vehicleMap.get(vehicle) || { revenue: 0, bookings: 0 };
        vehicleMap.set(vehicle, {
          revenue: existing.revenue + Number(b.total_fare),
          bookings: existing.bookings + 1
        });
      });

      const revenueByVehicle = Array.from(vehicleMap.entries())
        .map(([vehicle, data]) => ({ vehicle, ...data }));

      // Daily bookings
      const daysDiff = Math.min(differenceInDays(dateRange.to, dateRange.from) + 1, 30);
      const dailyMap = new Map<string, { bookings: number; revenue: number }>();
      
      bookingsData.forEach(b => {
        const date = format(new Date(b.created_at), 'yyyy-MM-dd');
        const existing = dailyMap.get(date) || { bookings: 0, revenue: 0 };
        dailyMap.set(date, {
          bookings: existing.bookings + 1,
          revenue: existing.revenue + Number(b.total_fare)
        });
      });

      const dailyBookings = Array.from(dailyMap.entries())
        .map(([date, data]) => ({ date: format(new Date(date), 'MMM dd'), ...data }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-daysDiff);

      // Status distribution
      const statusMap = new Map<string, number>();
      bookingsData.forEach(b => {
        const status = b.status || 'unknown';
        statusMap.set(status, (statusMap.get(status) || 0) + 1);
      });

      const statusDistribution = Array.from(statusMap.entries())
        .map(([status, count]) => ({ status, count }));

      setReportData({
        totalBookings,
        totalRevenue,
        completedBookings,
        cancelledBookings,
        averageBookingValue,
        topRoutes,
        revenueByVehicle,
        dailyBookings,
        statusDistribution
      });
    } catch (error) {
      console.error('Error fetching report data:', error);
      toast.error('Failed to load report data');
    } finally {
      setLoadingData(false);
    }
  };

  const generatePDF = () => {
    if (!reportData) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('City Cabs Chennai - Business Report', 14, 20);
    
    doc.setFontSize(12);
    doc.text(`Report Period: ${format(dateRange.from, 'MMM dd, yyyy')} - ${format(dateRange.to, 'MMM dd, yyyy')}`, 14, 30);
    doc.text(`Generated: ${format(new Date(), 'MMM dd, yyyy HH:mm')}`, 14, 36);
    
    // Summary metrics
    doc.setFontSize(16);
    doc.text('Summary Metrics', 14, 48);
    
    doc.setFontSize(11);
    doc.text(`Total Bookings: ${reportData.totalBookings}`, 14, 58);
    doc.text(`Total Revenue: ₹${reportData.totalRevenue.toLocaleString()}`, 14, 64);
    doc.text(`Completed Bookings: ${reportData.completedBookings}`, 14, 70);
    doc.text(`Cancelled Bookings: ${reportData.cancelledBookings}`, 14, 76);
    doc.text(`Average Booking Value: ₹${reportData.averageBookingValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`, 14, 82);
    doc.text(`Completion Rate: ${reportData.totalBookings > 0 ? ((reportData.completedBookings / reportData.totalBookings) * 100).toFixed(1) : 0}%`, 14, 88);

    // Top Routes table
    doc.setFontSize(16);
    doc.text('Top Routes', 14, 102);
    
    autoTable(doc, {
      startY: 108,
      head: [['Route', 'Bookings', 'Revenue (₹)']],
      body: reportData.topRoutes.map(r => [
        r.route,
        r.count.toString(),
        r.revenue.toLocaleString()
      ]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] }
    });

    // Revenue by vehicle type
    const finalY = (doc as any).lastAutoTable.finalY || 150;
    doc.setFontSize(16);
    doc.text('Revenue by Service Type', 14, finalY + 10);
    
    autoTable(doc, {
      startY: finalY + 16,
      head: [['Service Type', 'Bookings', 'Revenue (₹)']],
      body: reportData.revenueByVehicle.map(v => [
        v.vehicle,
        v.bookings.toString(),
        v.revenue.toLocaleString()
      ]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] }
    });

    // Status distribution
    const finalY2 = (doc as any).lastAutoTable.finalY || 200;
    if (finalY2 > 250) {
      doc.addPage();
      doc.setFontSize(16);
      doc.text('Status Distribution', 14, 20);
      autoTable(doc, {
        startY: 26,
        head: [['Status', 'Count']],
        body: reportData.statusDistribution.map(s => [
          s.status.charAt(0).toUpperCase() + s.status.slice(1),
          s.count.toString()
        ]),
        theme: 'grid',
        headStyles: { fillColor: [59, 130, 246] }
      });
    } else {
      doc.setFontSize(16);
      doc.text('Status Distribution', 14, finalY2 + 10);
      autoTable(doc, {
        startY: finalY2 + 16,
        head: [['Status', 'Count']],
        body: reportData.statusDistribution.map(s => [
          s.status.charAt(0).toUpperCase() + s.status.slice(1),
          s.count.toString()
        ]),
        theme: 'grid',
        headStyles: { fillColor: [59, 130, 246] }
      });
    }

    // Save PDF
    doc.save(`City_Cabs_Report_${format(dateRange.from, 'yyyy-MM-dd')}_to_${format(dateRange.to, 'yyyy-MM-dd')}.pdf`);
    toast.success('Report downloaded successfully');
  };

  const setQuickRange = (range: 'thisMonth' | 'lastMonth' | 'last3Months' | 'thisYear') => {
    const now = new Date();
    switch (range) {
      case 'thisMonth':
        setDateRange({ from: startOfMonth(now), to: endOfMonth(now) });
        break;
      case 'lastMonth':
        const lastMonth = subMonths(now, 1);
        setDateRange({ from: startOfMonth(lastMonth), to: endOfMonth(lastMonth) });
        break;
      case 'last3Months':
        setDateRange({ from: subMonths(now, 3), to: now });
        break;
      case 'thisYear':
        setDateRange({ from: startOfYear(now), to: now });
        break;
    }
  };

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !hasAdminAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              You need admin access to view reports.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Reports - Admin Dashboard - City Cabs Chennai</title>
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
                    onClick={() => navigate('/admin')}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Dashboard
                  </Button>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Reports</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                      Comprehensive business analytics and insights
                    </p>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
              {/* Date Range Selection */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5" />
                    Report Period
                  </CardTitle>
                  <CardDescription>
                    Select a date range to generate your report
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex gap-2">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-[240px] justify-start">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateRange.from ? format(dateRange.from, 'PPP') : 'Pick start date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dateRange.from}
                            onSelect={(date) => date && setDateRange({ ...dateRange, from: date })}
                            initialFocus
                            className={cn("p-3 pointer-events-auto")}
                          />
                        </PopoverContent>
                      </Popover>
                      
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-[240px] justify-start">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateRange.to ? format(dateRange.to, 'PPP') : 'Pick end date'}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={dateRange.to}
                            onSelect={(date) => date && setDateRange({ ...dateRange, to: date })}
                            initialFocus
                            className={cn("p-3 pointer-events-auto")}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <Button variant="secondary" size="sm" onClick={() => setQuickRange('thisMonth')}>
                        This Month
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => setQuickRange('lastMonth')}>
                        Last Month
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => setQuickRange('last3Months')}>
                        Last 3 Months
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => setQuickRange('thisYear')}>
                        This Year
                      </Button>
                    </div>

                    <Button 
                      onClick={generatePDF} 
                      disabled={!reportData || loadingData}
                      className="ml-auto"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {loadingData ? (
                <div className="flex justify-center items-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : reportData ? (
                <>
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          Total Bookings
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold">{reportData.totalBookings}</div>
                          <FileText className="h-8 w-8 text-primary" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          Total Revenue
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold">₹{reportData.totalRevenue.toLocaleString()}</div>
                          <DollarSign className="h-8 w-8 text-green-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          Avg. Booking Value
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold">₹{reportData.averageBookingValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                          <TrendingUp className="h-8 w-8 text-blue-600" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                          Completion Rate
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold">
                            {reportData.totalBookings > 0 
                              ? ((reportData.completedBookings / reportData.totalBookings) * 100).toFixed(1) 
                              : 0}%
                          </div>
                          <BarChart3 className="h-8 w-8 text-purple-600" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Charts */}
                  <Tabs defaultValue="daily" className="mb-6">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="daily">Daily Trend</TabsTrigger>
                      <TabsTrigger value="routes">Top Routes</TabsTrigger>
                      <TabsTrigger value="vehicles">By Service</TabsTrigger>
                      <TabsTrigger value="status">Status</TabsTrigger>
                    </TabsList>

                    <TabsContent value="daily">
                      <Card>
                        <CardHeader>
                          <CardTitle>Daily Bookings & Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={reportData.dailyBookings}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                                <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                                <Tooltip 
                                  contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    border: '1px solid hsl(var(--border))',
                                    borderRadius: '8px'
                                  }}
                                />
                                <Legend />
                                <Line yAxisId="left" type="monotone" dataKey="bookings" stroke="hsl(var(--primary))" strokeWidth={2} name="Bookings" />
                                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue (₹)" />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="routes">
                      <Card>
                        <CardHeader>
                          <CardTitle>Top 5 Routes by Bookings</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={reportData.topRoutes} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                                <YAxis dataKey="route" type="category" width={150} stroke="hsl(var(--muted-foreground))" />
                                <Tooltip 
                                  contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    border: '1px solid hsl(var(--border))',
                                    borderRadius: '8px'
                                  }}
                                />
                                <Bar dataKey="count" fill="hsl(var(--primary))" name="Bookings" />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="vehicles">
                      <Card>
                        <CardHeader>
                          <CardTitle>Revenue by Service Type</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={reportData.revenueByVehicle}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis dataKey="vehicle" stroke="hsl(var(--muted-foreground))" />
                                <YAxis stroke="hsl(var(--muted-foreground))" />
                                <Tooltip 
                                  contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    border: '1px solid hsl(var(--border))',
                                    borderRadius: '8px'
                                  }}
                                />
                                <Bar dataKey="revenue" fill="#10b981" name="Revenue (₹)" />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="status">
                      <Card>
                        <CardHeader>
                          <CardTitle>Booking Status Distribution</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={reportData.statusDistribution}
                                  cx="50%"
                                  cy="50%"
                                  labelLine={false}
                                  label={(props: any) => `${props.status}: ${props.count}`}
                                  outerRadius={120}
                                  fill="#8884d8"
                                  dataKey="count"
                                >
                                  {reportData.statusDistribution.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                  ))}
                                </Pie>
                                <Tooltip 
                                  contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    border: '1px solid hsl(var(--border))',
                                    borderRadius: '8px'
                                  }}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>

                  {/* Detailed Tables */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Top Routes Details</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {reportData.topRoutes.map((route, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{route.route}</p>
                                <p className="text-xs text-muted-foreground">{route.count} bookings</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">₹{route.revenue.toLocaleString()}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Service Type Performance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {reportData.revenueByVehicle.map((vehicle, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{vehicle.vehicle}</p>
                                <p className="text-xs text-muted-foreground">{vehicle.bookings} bookings</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">₹{vehicle.revenue.toLocaleString()}</p>
                                <p className="text-xs text-muted-foreground">
                                  Avg: ₹{(vehicle.revenue / vehicle.bookings).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </>
              ) : null}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </>
  );
}
