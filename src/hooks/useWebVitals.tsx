import { useEffect, useState, useCallback } from 'react';
import { onCLS, onINP, onLCP, onFCP, onTTFB, type Metric } from 'web-vitals';

export interface WebVitalsData {
  CLS: number | null;
  INP: number | null;
  LCP: number | null;
  FCP: number | null;
  TTFB: number | null;
}

export interface MetricThresholds {
  good: number;
  needsImprovement: number;
}

export const THRESHOLDS: Record<string, MetricThresholds> = {
  CLS: { good: 0.1, needsImprovement: 0.25 },
  INP: { good: 200, needsImprovement: 500 },
  LCP: { good: 2500, needsImprovement: 4000 },
  FCP: { good: 1800, needsImprovement: 3000 },
  TTFB: { good: 800, needsImprovement: 1800 },
};

export const getMetricStatus = (name: string, value: number): 'good' | 'needs-improvement' | 'poor' => {
  const threshold = THRESHOLDS[name];
  if (!threshold) return 'good';
  
  if (value <= threshold.good) return 'good';
  if (value <= threshold.needsImprovement) return 'needs-improvement';
  return 'poor';
};

export const formatMetricValue = (name: string, value: number | null): string => {
  if (value === null) return '--';
  
  if (name === 'CLS') {
    return value.toFixed(3);
  }
  
  // For time-based metrics, show in seconds if >= 1000ms
  if (value >= 1000) {
    return `${(value / 1000).toFixed(2)}s`;
  }
  
  return `${Math.round(value)}ms`;
};

const STORAGE_KEY = 'citycabs_web_vitals';

export const useWebVitals = () => {
  const [metrics, setMetrics] = useState<WebVitalsData>({
    CLS: null,
    INP: null,
    LCP: null,
    FCP: null,
    TTFB: null,
  });

  const [history, setHistory] = useState<Array<WebVitalsData & { timestamp: number }>>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Keep only last 50 entries
          setHistory(parsed.slice(-50));
        }
      }
    } catch (e) {
      console.log('Could not load web vitals history');
    }
  }, []);

  // Save metrics to history
  const saveToHistory = useCallback((newMetrics: WebVitalsData) => {
    const entry = { ...newMetrics, timestamp: Date.now() };
    setHistory(prev => {
      const updated = [...prev, entry].slice(-50);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.log('Could not save web vitals history');
      }
      return updated;
    });
  }, []);

  useEffect(() => {
    const handleMetric = (metric: Metric) => {
      setMetrics(prev => {
        const updated = { ...prev, [metric.name]: metric.value };
        
        // Save to history when we have all metrics
        const allMetricsCollected = Object.values(updated).every(v => v !== null);
        if (allMetricsCollected) {
          saveToHistory(updated);
        }
        
        return updated;
      });
    };

    onCLS(handleMetric);
    onINP(handleMetric);
    onLCP(handleMetric);
    onFCP(handleMetric);
    onTTFB(handleMetric);
  }, [saveToHistory]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.log('Could not clear web vitals history');
    }
  }, []);

  return { metrics, history, clearHistory };
};

export default useWebVitals;
