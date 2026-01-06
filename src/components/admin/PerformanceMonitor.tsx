import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Gauge, 
  Timer, 
  LayoutPanelTop, 
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  Trash2,
  Info
} from 'lucide-react';
import { 
  useWebVitals, 
  getMetricStatus, 
  formatMetricValue, 
  THRESHOLDS,
  type WebVitalsData 
} from '@/hooks/useWebVitals';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

interface MetricCardProps {
  name: string;
  value: number | null;
  icon: React.ReactNode;
  description: string;
  unit?: string;
}

const MetricCard = ({ name, value, icon, description, unit }: MetricCardProps) => {
  const status = value !== null ? getMetricStatus(name, value) : 'good';
  const formattedValue = formatMetricValue(name, value);
  
  const statusColors = {
    'good': 'bg-green-500/10 text-green-600 border-green-500/20',
    'needs-improvement': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    'poor': 'bg-red-500/10 text-red-600 border-red-500/20',
  };
  
  const statusBadge = {
    'good': { label: 'Good', variant: 'default' as const },
    'needs-improvement': { label: 'Needs Work', variant: 'secondary' as const },
    'poor': { label: 'Poor', variant: 'destructive' as const },
  };

  const threshold = THRESHOLDS[name];
  const progress = value !== null && threshold 
    ? Math.min(100, (value / threshold.needsImprovement) * 100)
    : 0;

  return (
    <Card className={`${statusColors[status]} border-2`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon}
            <CardTitle className="text-base font-semibold">{name}</CardTitle>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Info className="h-3 w-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-xs">{description}</p>
              {threshold && (
                <p className="mt-1 text-xs opacity-80">
                  Good: ≤{name === 'CLS' ? threshold.good : `${threshold.good}ms`} | 
                  Poor: ≥{name === 'CLS' ? threshold.needsImprovement : `${threshold.needsImprovement}ms`}
                </p>
              )}
            </TooltipContent>
          </Tooltip>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-3xl font-bold">{formattedValue}</span>
            {unit && <span className="ml-1 text-sm text-muted-foreground">{unit}</span>}
          </div>
          <Badge variant={statusBadge[status].variant} className="text-xs">
            {statusBadge[status].label}
          </Badge>
        </div>
        <Progress 
          value={progress} 
          className="mt-3 h-2" 
        />
      </CardContent>
    </Card>
  );
};

const PerformanceMonitor = () => {
  const { metrics, history, clearHistory } = useWebVitals();
  
  // Calculate trends
  const calculateTrend = (metricName: keyof WebVitalsData): 'up' | 'down' | 'stable' => {
    if (history.length < 2) return 'stable';
    
    const recent = history.slice(-5);
    const values = recent.map(h => h[metricName]).filter((v): v is number => v !== null);
    
    if (values.length < 2) return 'stable';
    
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const latest = values[values.length - 1];
    const diff = ((latest - avg) / avg) * 100;
    
    if (diff > 10) return 'up';
    if (diff < -10) return 'down';
    return 'stable';
  };

  // Prepare chart data
  const chartData = history.slice(-10).map((entry, index) => ({
    name: `${index + 1}`,
    LCP: entry.LCP ? entry.LCP / 1000 : null,
    FCP: entry.FCP ? entry.FCP / 1000 : null,
    TTFB: entry.TTFB ? entry.TTFB / 1000 : null,
    INP: entry.INP,
    CLS: entry.CLS ? entry.CLS * 1000 : null, // Scale for visibility
  }));

  const chartConfig = {
    LCP: { label: 'LCP (s)', color: 'hsl(var(--chart-1))' },
    FCP: { label: 'FCP (s)', color: 'hsl(var(--chart-2))' },
    TTFB: { label: 'TTFB (s)', color: 'hsl(var(--chart-3))' },
  };

  const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-red-500" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-green-500" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            Core Web Vitals
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time performance metrics from your browser
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Metrics
          </Button>
          {history.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearHistory}>
              <Trash2 className="h-4 w-4 mr-2" />
              Clear History
            </Button>
          )}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <MetricCard
          name="LCP"
          value={metrics.LCP}
          icon={<LayoutPanelTop className="h-5 w-5" />}
          description="Largest Contentful Paint measures loading performance. It marks the point when the page's main content has likely loaded."
        />
        <MetricCard
          name="INP"
          value={metrics.INP}
          icon={<Zap className="h-5 w-5" />}
          description="Interaction to Next Paint measures responsiveness. It assesses how quickly the page responds to user interactions."
        />
        <MetricCard
          name="CLS"
          value={metrics.CLS}
          icon={<LayoutPanelTop className="h-5 w-5" />}
          description="Cumulative Layout Shift measures visual stability. It quantifies how often users experience unexpected layout shifts."
        />
        <MetricCard
          name="FCP"
          value={metrics.FCP}
          icon={<Timer className="h-5 w-5" />}
          description="First Contentful Paint measures when the first text or image is painted on screen."
        />
        <MetricCard
          name="TTFB"
          value={metrics.TTFB}
          icon={<Gauge className="h-5 w-5" />}
          description="Time to First Byte measures server responsiveness. It marks the time from navigation to when the server sends the first byte."
        />
      </div>

      {/* Trends Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance Trends</CardTitle>
          <CardDescription>
            Based on your last {Math.min(history.length, 10)} page visits
          </CardDescription>
        </CardHeader>
        <CardContent>
          {history.length < 2 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Visit more pages to see performance trends. At least 2 page loads are needed.
            </p>
          ) : (
            <div className="grid grid-cols-5 gap-4 text-center">
              {(['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).map(metric => (
                <div key={metric} className="flex flex-col items-center gap-1">
                  <TrendIcon trend={calculateTrend(metric)} />
                  <span className="text-xs font-medium">{metric}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Historical Chart */}
      {chartData.length >= 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Loading Metrics History</CardTitle>
            <CardDescription>
              LCP, FCP, and TTFB over your last {chartData.length} page visits (in seconds)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="name" 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    domain={[0, 'auto']}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="LCP" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-1))' }}
                    connectNulls
                  />
                  <Line 
                    type="monotone" 
                    dataKey="FCP" 
                    stroke="hsl(var(--chart-2))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-2))' }}
                    connectNulls
                  />
                  <Line 
                    type="monotone" 
                    dataKey="TTFB" 
                    stroke="hsl(var(--chart-3))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-3))' }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Optimization Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {metrics.LCP !== null && getMetricStatus('LCP', metrics.LCP) !== 'good' && (
            <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg">
              <LayoutPanelTop className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Improve LCP</p>
                <p className="text-xs text-muted-foreground">
                  Optimize your largest content element. Consider preloading hero images, 
                  using WebP/AVIF formats, and reducing render-blocking resources.
                </p>
              </div>
            </div>
          )}
          {metrics.INP !== null && getMetricStatus('INP', metrics.INP) !== 'good' && (
            <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg">
              <Zap className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Improve INP</p>
                <p className="text-xs text-muted-foreground">
                  Reduce JavaScript execution time. Break up long tasks, defer non-critical scripts, 
                  and optimize event handlers.
                </p>
              </div>
            </div>
          )}
          {metrics.TTFB !== null && getMetricStatus('TTFB', metrics.TTFB) !== 'good' && (
            <div className="flex items-start gap-3 p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg">
              <Gauge className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Improve TTFB</p>
                <p className="text-xs text-muted-foreground">
                  Enable server caching, use a CDN with edge caching, and optimize database queries.
                  Consider HTTP/2 or HTTP/3 protocols.
                </p>
              </div>
            </div>
          )}
          {Object.entries(metrics).every(([name, value]) => 
            value === null || getMetricStatus(name, value) === 'good'
          ) && (
            <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
              <Activity className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Great Performance!</p>
                <p className="text-xs text-muted-foreground">
                  All Core Web Vitals are within good thresholds. Keep monitoring to maintain performance.
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformanceMonitor;
