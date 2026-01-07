import { useMemo } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, TrendingUp } from 'lucide-react';
import { getMetricStatus, type WebVitalsData } from '@/hooks/useWebVitals';

interface OverallScoreCircleProps {
  metrics: WebVitalsData;
  seoStats: {
    totalPages: number;
    errors: number;
    warnings: number;
  };
  keywordCoverage?: number;
}

const OverallScoreCircle = ({ metrics, seoStats, keywordCoverage = 80 }: OverallScoreCircleProps) => {
  const score = useMemo(() => {
    let totalScore = 0;
    let weights = { webVitals: 35, seoHealth: 35, metaTags: 15, keywords: 15 };

    // Core Web Vitals Score (35%)
    const vitalsToCheck = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const;
    let vitalsScore = 0;
    let vitalsCount = 0;
    
    vitalsToCheck.forEach(name => {
      const value = metrics[name];
      if (value !== null) {
        const status = getMetricStatus(name, value);
        vitalsScore += status === 'good' ? 100 : status === 'needs-improvement' ? 60 : 20;
        vitalsCount++;
      }
    });
    
    const webVitalsScore = vitalsCount > 0 ? (vitalsScore / vitalsCount) : 50;
    totalScore += (webVitalsScore * weights.webVitals) / 100;

    // SEO Health Score (35%)
    const errorPenalty = Math.min(seoStats.errors * 10, 50);
    const warningPenalty = Math.min(seoStats.warnings * 3, 30);
    const seoScore = Math.max(0, 100 - errorPenalty - warningPenalty);
    totalScore += (seoScore * weights.seoHealth) / 100;

    // Meta Tags Score (15%) - Based on total pages and issues
    const metaScore = seoStats.totalPages > 0 
      ? Math.max(0, 100 - ((seoStats.errors + seoStats.warnings) / seoStats.totalPages) * 100)
      : 50;
    totalScore += (metaScore * weights.metaTags) / 100;

    // Keywords Score (15%)
    totalScore += (keywordCoverage * weights.keywords) / 100;

    return Math.round(totalScore);
  }, [metrics, seoStats, keywordCoverage]);

  const getScoreColor = (score: number) => {
    if (score >= 75) return { stroke: 'hsl(var(--chart-2))', text: 'text-emerald-500', bg: 'bg-emerald-500/10' };
    if (score >= 50) return { stroke: 'hsl(var(--chart-4))', text: 'text-amber-500', bg: 'bg-amber-500/10' };
    return { stroke: 'hsl(var(--chart-1))', text: 'text-red-500', bg: 'bg-red-500/10' };
  };

  const getStatus = (score: number) => {
    if (score >= 75) return { label: 'Good', icon: CheckCircle2 };
    if (score >= 50) return { label: 'Needs Work', icon: AlertTriangle };
    return { label: 'Poor', icon: XCircle };
  };

  const colors = getScoreColor(score);
  const status = getStatus(score);
  const StatusIcon = status.icon;

  // SVG circle calculations
  const size = 140;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Circular Gauge */}
      <div className="relative">
        <svg width={size} height={size} className="-rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Score display in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-bold ${colors.text}`}>{score}</span>
          <span className="text-xs text-muted-foreground">/100</span>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${colors.bg}`}>
        <StatusIcon className={`h-4 w-4 ${colors.text}`} />
        <span className={`text-sm font-medium ${colors.text}`}>{status.label}</span>
      </div>

      {/* Score Breakdown Mini */}
      <div className="grid grid-cols-4 gap-2 text-center w-full max-w-xs">
        <div className="p-1.5 rounded bg-muted/50">
          <p className="text-xs text-muted-foreground">Vitals</p>
          <p className="text-sm font-semibold">35%</p>
        </div>
        <div className="p-1.5 rounded bg-muted/50">
          <p className="text-xs text-muted-foreground">SEO</p>
          <p className="text-sm font-semibold">35%</p>
        </div>
        <div className="p-1.5 rounded bg-muted/50">
          <p className="text-xs text-muted-foreground">Meta</p>
          <p className="text-sm font-semibold">15%</p>
        </div>
        <div className="p-1.5 rounded bg-muted/50">
          <p className="text-xs text-muted-foreground">Keywords</p>
          <p className="text-sm font-semibold">15%</p>
        </div>
      </div>
    </div>
  );
};

export default OverallScoreCircle;