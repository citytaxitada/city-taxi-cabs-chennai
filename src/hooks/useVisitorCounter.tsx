import { useEffect, useState } from 'react';
// NOTE: supabase client is dynamically imported inside the effect to keep
// the ~41 KiB supabase chunk off the homepage critical bundle (PSI win).

// Only these hostnames count as real production traffic.
const PROD_HOSTS = new Set(['cabschennai.in', 'www.cabschennai.in']);

const BOT_UA_RE =
  /(bot|crawler|spider|crawling|preview|lighthouse|headless|gtmetrix|pingdom|pagespeed|googleother|chrome-lighthouse|facebookexternalhit|slurp|duckduckbot|baiduspider|yandex|sogou|bytespider|petalbot|ahrefs|semrush|mj12|dataforseo|screaming|applebot)/i;

function shouldCountVisit(): boolean {
  if (typeof window === 'undefined') return false;

  // 1. Production hostname only
  if (!PROD_HOSTS.has(window.location.hostname)) return false;

  // 2. Not an admin/internal page
  if (window.location.pathname.startsWith('/admin')) return false;

  // 3. Honour Do Not Track
  if (navigator.doNotTrack === '1' || (window as any).doNotTrack === '1') return false;

  // 4. Skip automation / headless
  if ((navigator as any).webdriver) return false;

  // 5. Skip bots / crawlers / synthetic monitors
  if (BOT_UA_RE.test(navigator.userAgent || '')) return false;

  return true;
}

export const useVisitorCounter = (enabled: boolean = true) => {
  const [visitorCount, setVisitorCount] = useState<number>(0);
  const [todayCount, setTodayCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const handleResponse = (data: any) => {
      if (data?.count) setVisitorCount(data.count);
      if (typeof data?.todayCount === 'number') setTodayCount(data.todayCount);
    };

    const run = async () => {
      const { supabase } = await import('@/integrations/supabase/client');

      const fetchCount = async () => {
        try {
          const { data, error } = await supabase.functions.invoke('track-visitor', {
            body: { action: 'get' },
          });
          if (error) throw error;
          handleResponse(data);
        } catch (error) {
          console.error('Error fetching visitor count:', error);
        }
      };

      const trackVisit = async () => {
        try {
          const { data, error } = await supabase.functions.invoke('track-visitor', {
            body: { action: 'increment' },
          });
          if (error) throw error;
          handleResponse(data);
        } catch (error) {
          console.error('Error tracking visitor:', error);
          fetchCount();
        } finally {
          setLoading(false);
        }
      };

      const countable = shouldCountVisit();
      // Use a daily localStorage key so returning tabs/visits the same day
      // don't re-hit the edge function (cuts Cloud function invocations).
      const todayKey = `visitor_tracked_${new Date().toISOString().slice(0, 10)}`;
      const hasTracked = (() => {
        try { return !!localStorage.getItem(todayKey); } catch { return false; }
      })();

      if (countable && !hasTracked) {
        await trackVisit();
        try { localStorage.setItem(todayKey, '1'); } catch { /* ignore */ }
      } else {
        await fetchCount();
        setLoading(false);
      }
    };

    // Defer supabase import until browser is idle so it doesn't compete
    // with hero render on PageSpeed Insights cold loads.
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      (window as any).requestIdleCallback(() => run(), { timeout: 3000 });
    } else {
      setTimeout(run, 1500);
    }
  }, [enabled]);

  const formatCount = (count: number): string => count.toLocaleString();

  return { visitorCount, todayCount, loading, formatCount };
};
