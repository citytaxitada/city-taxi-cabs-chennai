import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Database } from '@/integrations/supabase/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationEllipsis } from '@/components/ui/pagination';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Loader2, Search, Calendar, Phone, Mail, Eye, Pencil, Trash2, MapPin, Download, Maximize2 } from 'lucide-react';
import { format, differenceInDays, parseISO } from 'date-fns';
import { BookingDetailsDialog } from './BookingDetailsDialog';
import { BookingDrawer } from './BookingDrawer';
import { LocationMagnifier } from './LocationMagnifier';
import { BulkActionsBar } from './BulkActionsBar';

type BookingStatus = Database['public']['Enums']['booking_status'];
type BookingFilterStatus = 'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'deleted' | 'edited';

interface Booking {
  id: string;
  booking_reference: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  pickup_date: string;
  pickup_time: string;
  service_type: string;
  status: BookingStatus;
  total_fare: number;
  distance_km: number | null;
  created_at: string;
  pickup_locations: any;
  dropoff_locations: any;
  vehicle_id: string | null;
  special_notes: string | null;
  deleted_at: string | null;
  edited_at: string | null;
  edited_by: string | null;
  edit_remarks: string | null;
  edit_history: any;
  cancelled_by: string | null;
  cancellation_remarks: string | null;
}

interface BookingsTableProps {
  statusFilter?: BookingFilterStatus;
  onStatsChange?: () => void;
}

export function BookingsTable({ statusFilter: parentStatusFilter = 'all', onStatsChange }: BookingsTableProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [localStatusFilter, setLocalStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [dialogMode, setDialogMode] = useState<'view' | 'edit'>('view');
  const [drawerBooking, setDrawerBooking] = useState<Booking | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [magnifierBooking, setMagnifierBooking] = useState<Booking | null>(null);

  const statusFilter = parentStatusFilter || localStatusFilter;

  useEffect(() => {
    fetchBookings();
    
    // Subscribe to realtime changes
    const channel = supabase
      .channel('bookings-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'bookings' }, () => {
        fetchBookings();
        onStatsChange?.();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('pickup_date', { ascending: false })
        .order('pickup_time', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId: string, newStatus: BookingStatus) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const updates: any = { status: newStatus };

      if (newStatus === 'cancelled') {
        updates.cancelled_by = user?.id;
        // You can prompt for cancellation remarks here
      }

      const { error } = await supabase
        .from('bookings')
        .update(updates)
        .eq('id', bookingId);

      if (error) throw error;
      toast.success('Booking status updated');
      fetchBookings();
      onStatsChange?.();
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking status');
    }
  };

  const handleDeleteBooking = async () => {
    if (!bookingToDelete) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', bookingToDelete);

      if (error) throw error;
      
      toast.success('Booking deleted successfully');
      fetchBookings();
      onStatsChange?.();
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast.error('Failed to delete booking');
    } finally {
      setDeleteDialogOpen(false);
      setBookingToDelete(null);
    }
  };

  const getLocationName = (location: any) => {
    if (!location) return 'N/A';
    if (typeof location === 'string') return location;
    if (Array.isArray(location) && location.length > 0) {
      return location[0]?.value || location[0]?.address || location[0]?.name || 'N/A';
    }
    return location.value || location.name || location.address || 'N/A';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'completed': return 'bg-blue-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-yellow-500';
    }
  };

  const getServiceTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      outstation_oneway: 'Outstation (One Way)',
      outstation_roundtrip: 'Outstation (Round Trip)',
      airport_transfer: 'Airport Transfer',
      fullday: 'Full Day',
      halfday: 'Half Day',
    };
    return labels[type] || type;
  };

  const filteredBookings = bookings.filter(booking => {
    // Filter by status
    let matchesStatus = false;
    if (statusFilter === 'all') {
      matchesStatus = !booking.deleted_at;
    } else if (statusFilter === 'deleted') {
      matchesStatus = !!booking.deleted_at;
    } else if (statusFilter === 'edited') {
      matchesStatus = !!booking.edited_at && !booking.deleted_at;
    } else {
      matchesStatus = booking.status === statusFilter && !booking.deleted_at;
    }

    const matchesSearch = 
      booking.booking_reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.customer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.customer_phone.includes(searchQuery);
    
    return matchesStatus && matchesSearch;
  });

  const getDateColor = (pickupDate: string) => {
    const daysUntil = differenceInDays(parseISO(pickupDate), new Date());
    return daysUntil <= 2 ? 'text-red-600 font-bold' : '';
  };

  const stats = {
    total: filteredBookings.length,
    completed: filteredBookings.filter(b => b.status === 'completed' && !b.deleted_at).length,
    pending: filteredBookings.filter(b => b.status === 'pending' && !b.deleted_at).length,
    confirmed: filteredBookings.filter(b => b.status === 'confirmed' && !b.deleted_at).length,
    cancelled: filteredBookings.filter(b => b.status === 'cancelled' && !b.deleted_at).length,
    edited: filteredBookings.filter(b => b.edited_at && !b.deleted_at).length,
    deleted: bookings.filter(b => b.deleted_at).length,
  };

  // Patch H: pending bookings older than 2h that admin hasn't acted on.
  // Surface a banner so leads aren't lost to slow follow-up (root cause of
  // the Apr–Jun cancellation spike).
  const staleThresholdMs = 2 * 60 * 60 * 1000;
  const stalePending = bookings.filter(b =>
    b.status === 'pending' &&
    !b.deleted_at &&
    (Date.now() - new Date(b.created_at).getTime()) > staleThresholdMs
  );

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, endIndex);

  const handleExportCSV = () => {
    const headers = ['Sl. No.', 'Booking ID', 'Customer Name', 'Email', 'Phone', 'Pickup Date', 'Pickup Time', 'Pickup Location', 'Drop Location', 'Service', 'Distance (km)', 'Fare (₹)', 'Status'];
    const rows = filteredBookings.map((booking, index) => [
      index + 1,
      booking.booking_reference,
      booking.customer_name,
      booking.customer_email,
      booking.customer_phone,
      format(new Date(booking.pickup_date), 'dd/MM/yyyy'),
      booking.pickup_time.substring(0, 5),
      getLocationName(booking.pickup_locations),
      getLocationName(booking.dropoff_locations),
      getServiceTypeLabel(booking.service_type),
      booking.distance_km || '-',
      booking.total_fare,
      booking.status
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `bookings_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Bookings exported successfully');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {stalePending.length > 0 && (
        <Card className="border-2 border-yellow-500/60 bg-yellow-50/60 dark:bg-yellow-950/20">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="font-semibold text-yellow-800 dark:text-yellow-200">
                ⚠️ {stalePending.length} pending booking{stalePending.length === 1 ? '' : 's'} over 2 hours old
              </div>
              <div className="text-xs text-yellow-700 dark:text-yellow-300 mt-0.5">
                Call these customers now — slow follow-up is the #1 cancellation driver.
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocalStatusFilter('pending')}
              className="border-yellow-600 text-yellow-800 hover:bg-yellow-100"
            >
              Review pending
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Filters & Export */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          onClick={handleExportCSV} 
          variant="outline" 
          size="sm"
          className="sm:order-last"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by reference, name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        {!parentStatusFilter && (
          <Select value={localStatusFilter} onValueChange={setLocalStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="edited">Edited</SelectItem>
              <SelectItem value="deleted">Deleted</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Phase 3 · Bulk actions */}
      <BulkActionsBar
        selected={bookings.filter((b) => selectedIds.has(b.id))}
        onClear={() => setSelectedIds(new Set())}
        onDone={() => { fetchBookings(); onStatsChange?.(); }}
      />

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">
                  <Checkbox
                    checked={paginatedBookings.length > 0 && paginatedBookings.every((b) => selectedIds.has(b.id))}
                    onCheckedChange={(v) => {
                      const next = new Set(selectedIds);
                      paginatedBookings.forEach((b) => (v ? next.add(b.id) : next.delete(b.id)));
                      setSelectedIds(next);
                    }}
                    aria-label="Select all on page"
                  />
                </TableHead>
                <TableHead className="w-[60px]">Sl. No.</TableHead>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Pickup Date & Time</TableHead>
                <TableHead>Pickup & Drop Location</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedBookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={11} className="text-center py-8 text-muted-foreground">
                    No bookings found
                  </TableCell>
                </TableRow>
              ) : (
                paginatedBookings.map((booking, index) => (
                  <TableRow key={booking.id} data-state={selectedIds.has(booking.id) ? 'selected' : undefined}>
                    <TableCell>
                      <Checkbox
                        checked={selectedIds.has(booking.id)}
                        onCheckedChange={(v) => {
                          const next = new Set(selectedIds);
                          v ? next.add(booking.id) : next.delete(booking.id);
                          setSelectedIds(next);
                        }}
                        aria-label={`Select ${booking.booking_reference}`}
                      />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {startIndex + index + 1}
                    </TableCell>
                    <TableCell className="font-medium">
                      {booking.booking_reference}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{booking.customer_name}</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          {booking.customer_email}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          {booking.customer_phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className={`flex items-center gap-1 text-sm ${getDateColor(booking.pickup_date)}`}>
                          <Calendar className="h-3 w-3" />
                          {format(new Date(booking.pickup_date), 'dd/MM/yyyy')}
                        </div>
                        <div className="text-xs font-semibold text-blue-600">
                          {booking.pickup_time.substring(0, 5)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[240px]">
                      <div className="space-y-1 text-xs">
                        <div className="flex items-start gap-1">
                          <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0 text-green-600" />
                          <span className="line-clamp-2" title={getLocationName(booking.pickup_locations)}>
                            {getLocationName(booking.pickup_locations)}
                          </span>
                        </div>
                        <div className="flex items-start gap-1">
                          <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0 text-red-600" />
                          <span className="line-clamp-2" title={getLocationName(booking.dropoff_locations)}>
                            {getLocationName(booking.dropoff_locations)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMagnifierBooking(booking)}
                          className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
                          title="View full addresses"
                        >
                          <Maximize2 className="h-3 w-3" /> Full view
                        </button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{getServiceTypeLabel(booking.service_type)}</div>
                    </TableCell>
                    <TableCell>
                      {booking.distance_km ? `${booking.distance_km} km` : '-'}
                    </TableCell>
                    <TableCell className="font-semibold">
                      ₹{booking.total_fare.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Select
                          value={booking.status}
                          onValueChange={(value: BookingStatus) => updateBookingStatus(booking.id, value)}
                          disabled={!!booking.deleted_at}
                        >
                          <SelectTrigger className="w-[130px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                        {booking.edited_at && (
                          <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                            Edited
                          </Badge>
                        )}
                        {booking.cancellation_remarks && booking.status === 'cancelled' && (
                          <div className="text-xs text-red-600 mt-1">
                            Reason: {booking.cancellation_remarks}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setDrawerBooking(booking);
                            setDrawerOpen(true);
                          }}
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedBooking(booking);
                            setDialogMode('edit');
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setBookingToDelete(booking.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                );
              } else if (page === currentPage - 2 || page === currentPage + 2) {
                return (
                  <PaginationItem key={page}>
                    <PaginationEllipsis />
                  </PaginationItem>
                );
              }
              return null;
            })}

            <PaginationItem>
              <PaginationNext 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('all')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Total Bookings</div>
            <div className="text-2xl font-bold text-primary">{stats.total}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('completed')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Completed</div>
            <div className="text-2xl font-bold text-blue-600">{stats.completed}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('pending')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Pending</div>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('confirmed')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Confirmed</div>
            <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('cancelled')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Cancelled</div>
            <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('edited')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Edited</div>
            <div className="text-2xl font-bold text-purple-600">{stats.edited}</div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setLocalStatusFilter('deleted')}>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground mb-1">Deleted</div>
            <div className="text-2xl font-bold text-gray-600">{stats.deleted}</div>
          </CardContent>
        </Card>
      </div>

      {/* Booking Details Dialog */}
      {selectedBooking && (
        <BookingDetailsDialog
          booking={selectedBooking}
          open={!!selectedBooking}
          onOpenChange={(open) => !open && setSelectedBooking(null)}
          onUpdate={fetchBookings}
          mode={dialogMode}
          serialNumber={bookings.findIndex(b => b.id === selectedBooking.id) + 1}
        />
      )}

      {/* Phase 2 · Booking Detail Drawer */}
      <BookingDrawer
        booking={drawerBooking}
        open={drawerOpen}
        onOpenChange={(o) => { setDrawerOpen(o); if (!o) setDrawerBooking(null); }}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the booking.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteBooking} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
