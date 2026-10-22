import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.81.1";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { getFrom, readSendResult } from "../_shared/email-sender.ts";

const maskEmail = (e: string) => { const [u, d] = String(e).split("@"); return d ? `${u.slice(0, 1)}***@${d}` : "***"; };
const escapeReportHtml = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

interface ReportData {
  totalBookings: number;
  totalRevenue: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  topRoutes: Array<{ route: string; count: number; revenue: number }>;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Require WEBHOOK_SECRET (cron) OR admin JWT
  const webhookSecret = Deno.env.get('WEBHOOK_SECRET');
  const signature = req.headers.get('x-webhook-signature');
  const isCronCall = webhookSecret && signature === webhookSecret;
  if (!isCronCall) {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const jwt = authHeader.replace('Bearer ', '');
    const SB_URL = Deno.env.get('SUPABASE_URL')!;
    const authClient = createClient(SB_URL, Deno.env.get('SUPABASE_ANON_KEY') ?? '');
    const { data: { user } } = await authClient.auth.getUser(jwt);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const roleClient = createClient(SB_URL, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const { data: roleRow } = await roleClient.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
    if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Get active schedules
    const { data: schedules, error: schedulesError } = await supabase
      .from('report_schedules')
      .select('*')
      .eq('is_active', true);

    if (schedulesError) {
      throw schedulesError;
    }

    console.log(`Found ${schedules?.length || 0} active schedules`);

    // Process each schedule
    for (const schedule of schedules || []) {
      const now = new Date();
      const shouldSend = checkIfShouldSend(schedule, now);

      if (!shouldSend) {
        console.log(`Skipping schedule ${schedule.id} - not time yet`);
        continue;
      }

      // Calculate date range based on frequency
      const { startDate, endDate } = getDateRange(schedule.frequency);

      // Fetch report data
      const reportData = await fetchReportData(supabase, startDate, endDate);

      // Generate HTML email
      const emailHtml = generateReportEmail(reportData, schedule.frequency, startDate, endDate);

      // Send email to all recipients
      for (const email of schedule.recipient_emails) {
        try {
          const sendResult = await resend.emails.send({
            from: getFrom("City Cabs Reports"),
            to: [email],
            subject: `${schedule.name} - ${schedule.frequency.charAt(0).toUpperCase() + schedule.frequency.slice(1)} Report`,
            html: emailHtml,
          });

          const outcome = readSendResult(`report:${schedule.id}:${email}`, sendResult);
          if (!outcome.ok) {
            console.error(`Report rejected for ${maskEmail(email)} (schedule ${schedule.id}): ${outcome.error}`);
          }
        } catch (emailError) {
          console.error(`Failed to send to ${maskEmail(email)} (schedule ${schedule.id}):`, emailError instanceof Error ? emailError.message : 'send error');
        }
      }

      // Update last_sent_at
      await supabase
        .from('report_schedules')
        .update({ last_sent_at: now.toISOString() })
        .eq('id', schedule.id);
    }

    return new Response(
      JSON.stringify({ success: true, processed: schedules?.length || 0 }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (error: any) {
    console.error('Error in send-scheduled-report:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});

function checkIfShouldSend(schedule: any, now: Date): boolean {
  const lastSent = schedule.last_sent_at ? new Date(schedule.last_sent_at) : null;
  
  // If never sent, send it
  if (!lastSent) return true;

  const hoursSinceLastSent = (now.getTime() - lastSent.getTime()) / (1000 * 60 * 60);

  switch (schedule.frequency) {
    case 'daily':
      return hoursSinceLastSent >= 23;
    case 'weekly':
      return hoursSinceLastSent >= 167; // 7 days
    case 'monthly':
      return hoursSinceLastSent >= 720; // 30 days
    default:
      return false;
  }
}

function getDateRange(frequency: string): { startDate: string; endDate: string } {
  const now = new Date();
  const endDate = now.toISOString().split('T')[0];
  let startDate: string;

  switch (frequency) {
    case 'daily':
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      startDate = yesterday.toISOString().split('T')[0];
      break;
    case 'weekly':
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      startDate = weekAgo.toISOString().split('T')[0];
      break;
    case 'monthly':
      const monthAgo = new Date(now);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      startDate = monthAgo.toISOString().split('T')[0];
      break;
    default:
      startDate = endDate;
  }

  return { startDate, endDate };
}

async function fetchReportData(supabase: any, startDate: string, endDate: string): Promise<ReportData> {
  // Fetch bookings in date range
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*')
    .gte('pickup_date', startDate)
    .lte('pickup_date', endDate)
    .is('deleted_at', null);

  if (error) {
    throw error;
  }

  const totalBookings = bookings?.length || 0;
  const totalRevenue = bookings?.reduce((sum: number, b: any) => sum + Number(b.total_fare || 0), 0) || 0;
  
  const statusCounts = {
    pending: bookings?.filter((b: any) => b.status === 'pending').length || 0,
    confirmed: bookings?.filter((b: any) => b.status === 'confirmed').length || 0,
    completed: bookings?.filter((b: any) => b.status === 'completed').length || 0,
    cancelled: bookings?.filter((b: any) => b.status === 'cancelled').length || 0,
  };

  // Calculate top routes
  const routeMap = new Map();
  bookings?.forEach((booking: any) => {
    const pickup = Array.isArray(booking.pickup_locations) && booking.pickup_locations[0]?.address || 'Unknown';
    const dropoff = Array.isArray(booking.dropoff_locations) && booking.dropoff_locations[0]?.address || 'Unknown';
    const route = `${pickup} → ${dropoff}`;
    
    if (!routeMap.has(route)) {
      routeMap.set(route, { count: 0, revenue: 0 });
    }
    
    const routeData = routeMap.get(route);
    routeData.count++;
    routeData.revenue += Number(booking.total_fare || 0);
  });

  const topRoutes = Array.from(routeMap.entries())
    .map(([route, data]) => ({ route, count: data.count, revenue: data.revenue }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return {
    totalBookings,
    totalRevenue,
    pendingBookings: statusCounts.pending,
    confirmedBookings: statusCounts.confirmed,
    completedBookings: statusCounts.completed,
    cancelledBookings: statusCounts.cancelled,
    topRoutes,
  };
}

function generateReportEmail(data: ReportData, frequency: string, startDate: string, endDate: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px; margin-bottom: 30px; }
        .metrics { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px; }
        .metric-card { background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; }
        .metric-value { font-size: 32px; font-weight: bold; color: #667eea; margin: 10px 0; }
        .metric-label { color: #6c757d; font-size: 14px; text-transform: uppercase; }
        .section { margin-bottom: 30px; }
        .section-title { font-size: 20px; font-weight: bold; margin-bottom: 15px; color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
        .route-item { background: white; padding: 15px; margin-bottom: 10px; border-radius: 6px; border: 1px solid #e9ecef; display: flex; justify-content: space-between; align-items: center; }
        .route-name { font-weight: 500; color: #333; }
        .route-stats { text-align: right; }
        .footer { text-align: center; padding: 20px; color: #6c757d; font-size: 12px; margin-top: 40px; border-top: 1px solid #e9ecef; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>City Cabs ${frequency.charAt(0).toUpperCase() + frequency.slice(1)} Report</h1>
        <p>${startDate} to ${endDate}</p>
      </div>

      <div class="metrics">
        <div class="metric-card">
          <div class="metric-label">Total Bookings</div>
          <div class="metric-value">${data.totalBookings}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Total Revenue</div>
          <div class="metric-value">₹${data.totalRevenue.toFixed(2)}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Completed</div>
          <div class="metric-value">${data.completedBookings}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Pending</div>
          <div class="metric-value">${data.pendingBookings}</div>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">Booking Status Breakdown</h2>
        <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #e9ecef;">
          <p><strong>Confirmed:</strong> ${data.confirmedBookings}</p>
          <p><strong>Completed:</strong> ${data.completedBookings}</p>
          <p><strong>Pending:</strong> ${data.pendingBookings}</p>
          <p><strong>Cancelled:</strong> ${data.cancelledBookings}</p>
        </div>
      </div>

      <div class="section">
        <h2 class="section-title">Top 5 Routes by Revenue</h2>
        ${data.topRoutes.map(route => `
          <div class="route-item">
            <div class="route-name">${escapeReportHtml(route.route)}</div>
            <div class="route-stats">
              <div><strong>${route.count}</strong> bookings</div>
              <div style="color: #667eea; font-weight: bold;">₹${route.revenue.toFixed(2)}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="footer">
        <p>This is an automated report from City Cabs Admin System</p>
        <p>&copy; ${new Date().getFullYear()} City Cabs. All rights reserved.</p>
      </div>
    </body>
    </html>
  `;
}
