import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  Gauge, 
  Timer, 
  LayoutPanelTop, 
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  XCircle,
  MousePointerClick,
  Move,
  Trash2
} from 'lucide-react';
import { 
  useWebVitals, 
  getMetricStatus, 
  formatMetricValue,
  type WebVitalsData 
} from '@/hooks/useWebVitals';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

// Google PageSpeed Standard Thresholds
const GOOGLE_THRESHOLDS = {
  LCP: { good: 2500, poor: 4000, unit: 'ms', label: 'Largest Contentful Paint' },
  INP: { good: 200, poor: 500, unit: 'ms', label: 'Interaction to Next Paint' },
  CLS: { good: 0.1, poor: 0.25, unit: '', label: 'Cumulative Layout Shift' },
  FCP: { good: 1800, poor: 3000, unit: 'ms', label: 'First Contentful Paint' },
  TTFB: { good: 800, poor: 1800, unit: 'ms', label: 'Time to First Byte' },
};

const formatThreshold = (value: number, metric: string): string => {
  if (metric === 'CLS') return value.toString();
  if (value >= 1000) return `${(value / 1000).toFixed(1)}s`;
  return `${value}ms`;
};

interface CompactMetricGaugeProps {
  name: keyof typeof GOOGLE_THRESHOLDS;
  value: number | null;
  icon: React.ReactNode;
  isCoreVital?: boolean;
}

const CompactMetricGauge = ({ name, value, icon, isCoreVital = false }: CompactMetricGaugeProps) => {
  const status = value !== null ? getMetricStatus(name, value) : null;
  const formattedValue = formatMetricValue(name, value);
  const threshold = GOOGLE_THRESHOLDS[name];
  
  const calculatePosition = (): number => {
    if (value === null) return 0;
    const maxValue = threshold.poor * 1.5;
    return Math.min(100, (value / maxValue) * 100);
  };

  const statusConfig = {
    good: {
      bg: 'bg-emerald-500',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-500/30',
      label: 'Good'
    },
    'needs-improvement': {
      bg: 'bg-amber-500',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-500/30',
      label: 'Needs Work'
    },
    poor: {
      bg: 'bg-red-500',
      text: 'text-red-600 dark:text-red-400',
      border: 'border-red-500/30',
      label: 'Poor'
    }
  };

  const currentStatus = status ? statusConfig[status] : null;
  const position = calculatePosition();

  return (
    <div className={`p-3 rounded-lg border ${isCoreVital ? 'ring-1 ring-primary/20' : ''} ${currentStatus ? currentStatus.border : 'border-muted'} bg-card`}>
      {/* Header Row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <div className={`p-1 rounded ${currentStatus ? `${currentStatus.bg}/10` : 'bg-muted'}`}>
            {icon}
          </div>
          <div>
            <span className="text-xs font-bold">{name}</span>
            {isCoreVital && (
              <Badge variant="outline" className="ml-1 text-[8px] px-1 py-0 h-3">Core</Badge>
            )}
          </div>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className={`text-lg font-bold ${currentStatus ? currentStatus.text : 'text-muted-foreground'}`}>
              {formattedValue}
            </span>
          </TooltipTrigger>
          <TooltipContent side="left" className="text-xs">
            {threshold.label}
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Compact Threshold Bar */}
      <div className="space-y-1">
        <div className="relative h-1.5 rounded-full overflow-hidden flex">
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
            <div className="absolute -top-2.5 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-foreground border border-background" />
          </div>
        )}

        {/* Threshold labels - compact */}
        <div className="flex justify-between text-[9px] text-muted-foreground pt-0.5">
          <span className="text-emerald-600">≤{formatThreshold(threshold.good, name)}</span>
          <span className="text-red-600">&gt;{formatThreshold(threshold.poor, name)}</span>
        </div>
      </div>
    </div>
  );
};

const CompactPerformanceMonitor = () => {
  const { metrics, history, clearHistory } = useWebVitals();

  // Check if any metrics have loaded
  const hasMetrics = Object.values(metrics).some(v => v !== null);
  const metricsCount = Object.values(metrics).filter(v => v !== null).length;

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
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Core Web Vitals</CardTitle>
              <CardDescription className="text-xs">PageSpeed standards • Real-time metrics</CardDescription>
            </div>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => window.location.reload()}>
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
            {history.length > 0 && (
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={clearHistory}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        {/* Loading State */}
        {!hasMetrics && (
          <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-muted/50 border border-muted text-sm">
            <RefreshCw className="h-4 w-4 animate-spin text-muted-foreground" />
            <span className="text-muted-foreground">
              Collecting metrics... Navigate the site to gather data
            </span>
          </div>
        )}

        {/* Metrics Count Indicator */}
        {hasMetrics && metricsCount < 5 && (
          <div className="flex items-center justify-center gap-2 p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs text-blue-700 dark:text-blue-300">
            <Activity className="h-3.5 w-3.5" />
            <span>{metricsCount}/5 metrics collected. Interact with the page to collect more.</span>
          </div>
        )}

        {/* Overall Status Banner - Compact */}
        {overallStatus && metricsCount >= 3 && (
          <div className={`flex items-center justify-center gap-2 p-2 rounded-lg text-sm font-medium ${
            overallStatus === 'good' 
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30' 
              : overallStatus === 'needs-improvement'
              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30'
              : 'bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/30'
          }`}>
            {overallStatus === 'good' && <CheckCircle2 className="h-4 w-4" />}
            {overallStatus === 'needs-improvement' && <AlertCircle className="h-4 w-4" />}
            {overallStatus === 'poor' && <XCircle className="h-4 w-4" />}
            <span>
              {overallStatus === 'good' && 'Passed Core Web Vitals'}
              {overallStatus === 'needs-improvement' && 'Some metrics need improvement'}
              {overallStatus === 'poor' && 'Performance issues detected'}
            </span>
          </div>
        )}

        {/* Core Web Vitals Grid - 3 columns */}
        <div>
          <div className="flex items-center gap-1 mb-2">
            <span className="text-xs font-semibold text-muted-foreground">CORE WEB VITALS</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <CompactMetricGauge
              name="LCP"
              value={metrics.LCP}
              icon={<LayoutPanelTop className="h-3.5 w-3.5 text-primary" />}
              isCoreVital
            />
            <CompactMetricGauge
              name="INP"
              value={metrics.INP}
              icon={<MousePointerClick className="h-3.5 w-3.5 text-primary" />}
              isCoreVital
            />
            <CompactMetricGauge
              name="CLS"
              value={metrics.CLS}
              icon={<Move className="h-3.5 w-3.5 text-primary" />}
              isCoreVital
            />
          </div>
        </div>

        {/* Supporting Metrics Grid - 2 columns */}
        <div>
          <div className="flex items-center gap-1 mb-2">
            <span className="text-xs font-semibold text-muted-foreground">SUPPORTING METRICS</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <CompactMetricGauge
              name="FCP"
              value={metrics.FCP}
              icon={<Timer className="h-3.5 w-3.5 text-muted-foreground" />}
            />
            <CompactMetricGauge
              name="TTFB"
              value={metrics.TTFB}
              icon={<Gauge className="h-3.5 w-3.5 text-muted-foreground" />}
            />
          </div>
        </div>

        {/* Quick Tips - Compact */}
        {metrics.LCP !== null && getMetricStatus('LCP', metrics.LCP) !== 'good' && (
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs">
            <p className="font-medium text-amber-700 dark:text-amber-300">
              💡 LCP Tip: Preload hero images, use WebP format, enable compression
            </p>
          </div>
        )}
        
        {metrics.CLS !== null && getMetricStatus('CLS', metrics.CLS) !== 'good' && (
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs">
            <p className="font-medium text-amber-700 dark:text-amber-300">
              💡 CLS Tip: Add width/height to images, reserve space for dynamic content
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CompactPerformanceMonitor;
