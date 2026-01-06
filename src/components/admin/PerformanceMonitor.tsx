import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  CheckCircle2,
  AlertCircle,
  XCircle,
  MousePointerClick,
  Move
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

// Google PageSpeed Standard Thresholds
const GOOGLE_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000, unit: 'ms', label: 'Largest Contentful Paint' },
  INP: { good: 200, poor: 500, unit: 'ms', label: 'Interaction to Next Paint' },
  CLS: { good: 0.1, poor: 0.25, unit: '', label: 'Cumulative Layout Shift' },
  FCP: { good: 1800, poor: 3000, unit: 'ms', label: 'First Contentful Paint' },
  TTFB: { good: 800, poor: 1800, unit: 'ms', label: 'Time to First Byte' },
};

// Format threshold display
const formatThreshold = (value: number, metric: string): string => {
  if (metric === 'CLS') return value.toString();
  if (value >= 1000) return `${(value / 1000).toFixed(1)}s`;
  return `${value}ms`;
};

interface MetricGaugeProps {
  name: keyof typeof GOOGLE_THRESHOLDS;
  value: number | null;
  icon: React.ReactNode;
  description: string;
  isCoreVital?: boolean;
}

const MetricGauge = ({ name, value, icon, description, isCoreVital = false }: MetricGaugeProps) => {
  const status = value !== null ? getMetricStatus(name, value) : null;
  const formattedValue = formatMetricValue(name, value);
  const threshold = GOOGLE_THRESHOLDS[name];
  
  // Calculate position on threshold bar (0-100%)
  const calculatePosition = (): number => {
    if (value === null) return 0;
    const maxValue = threshold.poor * 1.5;
    return Math.min(100, (value / maxValue) * 100);
  };

  const statusConfig = {
    good: {
      gradient: 'from-emerald-500/20 via-emerald-500/10 to-transparent',
      border: 'border-emerald-500/30',
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500',
      icon: <CheckCircle2 className="h-4 w-4" />,
      label: 'Good'
    },
    'needs-improvement': {
      gradient: 'from-amber-500/20 via-amber-500/10 to-transparent',
      border: 'border-amber-500/30',
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-500',
      icon: <AlertCircle className="h-4 w-4" />,
      label: 'Needs Work'
    },
    poor: {
      gradient: 'from-red-500/20 via-red-500/10 to-transparent',
      border: 'border-red-500/30',
      text: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-500',
      icon: <XCircle className="h-4 w-4" />,
      label: 'Poor'
    }
  };

  const currentStatus = status ? statusConfig[status] : null;
  const position = calculatePosition();

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
      isCoreVital ? 'ring-2 ring-primary/20' : ''
    } ${currentStatus ? currentStatus.border : 'border-muted'}`}>
      {/* Gradient background */}
      {currentStatus && (
        <div className={`absolute inset-0 bg-gradient-to-br ${currentStatus.gradient} pointer-events-none`} />
      )}
      
      <CardHeader className="relative pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${currentStatus ? `${currentStatus.bg}/10` : 'bg-muted'}`}>
              {icon}
            </div>
            <div>
              <CardTitle className="text-sm font-bold tracking-wide">{name}</CardTitle>
              <p className="text-[10px] text-muted-foreground leading-tight">{threshold.label}</p>
            </div>
          </div>
          {isCoreVital && (
            <Badge variant="outline" className="text-[10px] bg-primary/5 border-primary/20">
              Core Vital
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="relative pt-0">
        {/* Large metric value */}
        <div className="text-center py-4">
          <span className={`text-4xl font-bold tracking-tight ${currentStatus ? currentStatus.text : 'text-muted-foreground'}`}>
            {formattedValue}
          </span>
          {currentStatus && (
            <div className={`inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${currentStatus.bg}/10 ${currentStatus.text}`}>
              {currentStatus.icon}
              {currentStatus.label}
            </div>
          )}
        </div>

        {/* Threshold bar */}
        <div className="mt-2 space-y-2">
          <div className="relative h-3 rounded-full overflow-hidden flex">
            <div className="flex-1 bg-emerald-500" />
            <div className="flex-1 bg-amber-500" />
            <div className="flex-1 bg-red-500" />
          </div>
          
          {/* Position indicator */}
          {value !== null && (
            <div 
              className="relative h-0"
              style={{ marginLeft: `${position}%` }}
            >
              <div className="absolute -top-5 -translate-x-1/2">
                <div className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent ${currentStatus ? currentStatus.border.replace('border-', 'border-t-').replace('/30', '') : 'border-t-foreground'}`} />
              </div>
            </div>
          )}

          {/* Threshold labels */}
          <div className="flex justify-between text-[10px] font-medium">
            <span className="text-emerald-600 dark:text-emerald-400">
              ≤{formatThreshold(threshold.good, name)}
            </span>
            <span className="text-amber-600 dark:text-amber-400">
              {formatThreshold(threshold.good, name)}-{formatThreshold(threshold.poor, name)}
            </span>
            <span className="text-red-600 dark:text-red-400">
              &gt;{formatThreshold(threshold.poor, name)}
            </span>
          </div>
        </div>

        {/* Tooltip with description */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors">
              <Activity className="h-3.5 w-3.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-xs">
            <p className="text-xs">{description}</p>
          </TooltipContent>
        </Tooltip>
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
  }));

  const chartConfig = {
    LCP: { label: 'LCP (s)', color: 'hsl(var(--chart-1))' },
    FCP: { label: 'FCP (s)', color: 'hsl(var(--chart-2))' },
    TTFB: { label: 'TTFB (s)', color: 'hsl(var(--chart-3))' },
  };

  const TrendIcon = ({ trend, metric }: { trend: 'up' | 'down' | 'stable'; metric: string }) => {
    // For performance metrics, up is bad (higher values = slower)
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-red-500" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-emerald-500" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  // Count metrics status
  const getOverallStatus = () => {
    const statuses = Object.entries(metrics)
      .filter(([_, value]) => value !== null)
      .map(([name, value]) => getMetricStatus(name, value as number));
    
    if (statuses.length === 0) return null;
    if (statuses.some(s => s === 'poor')) return 'poor';
    if (statuses.some(s => s === 'needs-improvement')) return 'needs-improvement';
    return 'good';
  };

  const overallStatus = getOverallStatus();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Core Web Vitals</h2>
              <p className="text-sm text-muted-foreground">
                Real-time performance metrics • Google PageSpeed standards
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          {history.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearHistory}>
              <Trash2 className="h-4 w-4 mr-2" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Overall Status Banner */}
      {overallStatus && (
        <Card className={`border-2 ${
          overallStatus === 'good' 
            ? 'border-emerald-500/30 bg-emerald-500/5' 
            : overallStatus === 'needs-improvement'
            ? 'border-amber-500/30 bg-amber-500/5'
            : 'border-red-500/30 bg-red-500/5'
        }`}>
          <CardContent className="py-4">
            <div className="flex items-center justify-center gap-3">
              {overallStatus === 'good' && <CheckCircle2 className="h-6 w-6 text-emerald-500" />}
              {overallStatus === 'needs-improvement' && <AlertCircle className="h-6 w-6 text-amber-500" />}
              {overallStatus === 'poor' && <XCircle className="h-6 w-6 text-red-500" />}
              <span className="font-semibold text-lg">
                {overallStatus === 'good' && 'Great! Your page passes Core Web Vitals'}
                {overallStatus === 'needs-improvement' && 'Some metrics need improvement'}
                {overallStatus === 'poor' && 'Performance issues detected - optimization recommended'}
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Core Web Vitals - Primary Metrics */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-primary" />
          <h3 className="font-semibold text-lg">Core Web Vitals</h3>
          <Badge variant="secondary" className="text-xs">Primary Metrics</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MetricGauge
            name="LCP"
            value={metrics.LCP}
            icon={<LayoutPanelTop className="h-5 w-5 text-primary" />}
            description="Measures loading performance. LCP marks when the page's main content has likely loaded. Target: ≤2.5s for a good user experience."
            isCoreVital
          />
          <MetricGauge
            name="INP"
            value={metrics.INP}
            icon={<MousePointerClick className="h-5 w-5 text-primary" />}
            description="Measures responsiveness. INP assesses how quickly the page responds to user interactions like clicks, taps, and keyboard input. Target: ≤200ms."
            isCoreVital
          />
          <MetricGauge
            name="CLS"
            value={metrics.CLS}
            icon={<Move className="h-5 w-5 text-primary" />}
            description="Measures visual stability. CLS quantifies how often users experience unexpected layout shifts. Target: ≤0.1 for stable layouts."
            isCoreVital
          />
        </div>
      </div>

      {/* Supporting Metrics */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Timer className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-lg">Supporting Metrics</h3>
          <Badge variant="outline" className="text-xs">Additional Indicators</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <MetricGauge
            name="FCP"
            value={metrics.FCP}
            icon={<Timer className="h-5 w-5 text-muted-foreground" />}
            description="Measures when the first text or image is painted. Good FCP helps users feel the page is loading. Target: ≤1.8s."
          />
          <MetricGauge
            name="TTFB"
            value={metrics.TTFB}
            icon={<Gauge className="h-5 w-5 text-muted-foreground" />}
            description="Measures server responsiveness. TTFB is the time from navigation start to when the browser receives the first byte. Target: ≤800ms."
          />
        </div>
      </div>

      {/* Trends Summary */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Performance Trends</CardTitle>
          </div>
          <CardDescription>
            Tracking changes over your last {Math.min(history.length, 10)} page visits
          </CardDescription>
        </CardHeader>
        <CardContent>
          {history.length < 2 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Activity className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Navigate to more pages to see performance trends</p>
              <p className="text-xs opacity-70">At least 2 page loads are needed</p>
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-4">
              {(['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).map(metric => (
                <div key={metric} className="flex flex-col items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <TrendIcon trend={calculateTrend(metric)} metric={metric} />
                  <span className="text-sm font-semibold">{metric}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {calculateTrend(metric) === 'up' ? 'Increasing' : 
                     calculateTrend(metric) === 'down' ? 'Improving' : 'Stable'}
                  </span>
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
            <CardTitle className="text-lg flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Loading Metrics History
            </CardTitle>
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
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500" />
            Optimization Recommendations
          </CardTitle>
          <CardDescription>
            Actionable tips based on your current performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {metrics.LCP !== null && getMetricStatus('LCP', metrics.LCP) !== 'good' && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
              <LayoutPanelTop className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">Improve LCP (Target: ≤2.5s)</p>
                <ul className="mt-1 text-xs text-amber-700 dark:text-amber-300 space-y-1 list-disc list-inside">
                  <li>Preload critical hero images with &lt;link rel="preload"&gt;</li>
                  <li>Use WebP/AVIF image formats for faster loading</li>
                  <li>Reduce render-blocking CSS and JavaScript</li>
                  <li>Enable server-side compression (gzip/brotli)</li>
                </ul>
              </div>
            </div>
          )}
          {metrics.INP !== null && getMetricStatus('INP', metrics.INP) !== 'good' && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
              <MousePointerClick className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">Improve INP (Target: ≤200ms)</p>
                <ul className="mt-1 text-xs text-amber-700 dark:text-amber-300 space-y-1 list-disc list-inside">
                  <li>Break up long JavaScript tasks into smaller chunks</li>
                  <li>Defer non-critical scripts with async/defer</li>
                  <li>Optimize event handlers and debounce inputs</li>
                  <li>Use React.memo() for expensive components</li>
                </ul>
              </div>
            </div>
          )}
          {metrics.CLS !== null && getMetricStatus('CLS', metrics.CLS) !== 'good' && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
              <Move className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">Improve CLS (Target: ≤0.1)</p>
                <ul className="mt-1 text-xs text-amber-700 dark:text-amber-300 space-y-1 list-disc list-inside">
                  <li>Add width/height attributes to images and videos</li>
                  <li>Reserve space for dynamic content (ads, embeds)</li>
                  <li>Avoid inserting content above existing content</li>
                  <li>Use CSS transforms for animations instead of layout properties</li>
                </ul>
              </div>
            </div>
          )}
          {metrics.TTFB !== null && getMetricStatus('TTFB', metrics.TTFB) !== 'good' && (
            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
              <Gauge className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">Improve TTFB (Target: ≤800ms)</p>
                <ul className="mt-1 text-xs text-amber-700 dark:text-amber-300 space-y-1 list-disc list-inside">
                  <li>Use a CDN to serve content from edge locations</li>
                  <li>Enable server-side caching for static assets</li>
                  <li>Optimize database queries and API responses</li>
                  <li>Consider upgrading to HTTP/2 or HTTP/3</li>
                </ul>
              </div>
            </div>
          )}
          {Object.entries(metrics).every(([name, value]) => 
            value === null || getMetricStatus(name, value) === 'good'
          ) && (
            <div className="flex items-start gap-3 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm text-emerald-900 dark:text-emerald-100">Excellent Performance!</p>
                <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">
                  All Core Web Vitals are within Google's recommended thresholds. Continue monitoring to maintain this great user experience.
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