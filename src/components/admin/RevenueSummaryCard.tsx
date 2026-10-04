import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { supabase } from '@/integrations/supabase/client';
import { startOfDay, startOfWeek, startOfMonth, endOfDay, format, subWeeks, eachDayOfInterval } from 'date-fns';

export function RevenueSummaryCard() {
  const [revenueStats, setRevenueStats] = useState({
    today: 0,
    week: 0,
    month: 0,
    lastWeek: 0
  });
  const [chartData, setChartData] = useState<Array<{ name: string; revenue: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRevenueData();
  }, []);

  const fetchRevenueData = async () => {
    try {
      const now = new Date();
      const todayStart = startOfDay(now);
      const weekStart = startOfWeek(now, { weekStartsOn: 1 });
      const monthStart = startOfMonth(now);
      const lastWeekStart = startOfWeek(subWeeks(now, 1), { weekStartsOn: 1 });
      const lastWeekEnd = endOfDay(subWeeks(now, 1));

      // Fetch all bookings for this month
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('total_fare, created_at, status, deleted_at')
        .gte('created_at', monthStart.toISOString())
        .is('deleted_at', null)
        .in('status', ['confirmed', 'completed']);

      if (error) throw error;

      const bookingsData = bookings || [];

      // Calculate today's revenue
      const todayRevenue = bookingsData
        .filter(b => new Date(b.created_at) >= todayStart)
        .reduce((sum, b) => sum + Number(b.total_fare), 0);

      // Calculate this week's revenue
      const weekRevenue = bookingsData
        .filter(b => new Date(b.created_at) >= weekStart)
        .reduce((sum, b) => sum + Number(b.total_fare), 0);

      // Calculate this month's revenue
      const monthRevenue = bookingsData
        .reduce((sum, b) => sum + Number(b.total_fare), 0);

      // Calculate last week's revenue
      const lastWeekRevenue = bookingsData
        .filter(b => {
          const createdAt = new Date(b.created_at);
          return createdAt >= lastWeekStart && createdAt <= lastWeekEnd;
        })
        .reduce((sum, b) => sum + Number(b.total_fare), 0);

      // Prepare chart data for the current week
      const weekDays = eachDayOfInterval({ start: weekStart, end: now });
      const chartDataMap = weekDays.map(day => {
        const dayRevenue = bookingsData
          .filter(b => {
            const createdAt = new Date(b.created_at);
            return createdAt >= startOfDay(day) && createdAt <= endOfDay(day);
          })
          .reduce((sum, b) => sum + Number(b.total_fare), 0);

        return {
          name: format(day, 'EEE'),
          revenue: dayRevenue
        };
      });

      setRevenueStats({
        today: todayRevenue,
        week: weekRevenue,
        month: monthRevenue,
        lastWeek: lastWeekRevenue
      });

      setChartData(chartDataMap);
    } catch (error) {
      console.error('Error fetching revenue data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-primary" />
          Revenue Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-3 rounded-lg bg-muted/50 text-center">
            <p className="text-xs text-muted-foreground mb-1">Today</p>
            <p className="text-2xl font-bold text-foreground">₹{revenueStats.today.toLocaleString()}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50 text-center">
            <p className="text-xs text-muted-foreground mb-1">This Week</p>
            <p className="text-2xl font-bold text-foreground">₹{revenueStats.week.toLocaleString()}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50 text-center">
            <p className="text-xs text-muted-foreground mb-1">This Month</p>
            <p className="text-2xl font-bold text-foreground">₹{revenueStats.month.toLocaleString()}</p>
          </div>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-sm">
          {revenueStats.week >= revenueStats.lastWeek ? (
            <>
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-green-600 font-semibold">
                +{revenueStats.lastWeek > 0 
                  ? ((revenueStats.week - revenueStats.lastWeek) / revenueStats.lastWeek * 100).toFixed(1)
                  : '100'}%
              </span>
            </>
          ) : (
            <>
              <TrendingDown className="h-4 w-4 text-red-600" />
              <span className="text-red-600 font-semibold">
                {((revenueStats.week - revenueStats.lastWeek) / revenueStats.lastWeek * 100).toFixed(1)}%
              </span>
            </>
          )}
          <span className="text-muted-foreground">vs last week</span>
        </div>
      </CardContent>
    </Card>
  );
}
