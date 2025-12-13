import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useVisitorCounter = (enabled: boolean = true) => {
  const [visitorCount, setVisitorCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    const trackVisit = async () => {
      try {
        // Increment visitor count on page load
        const { data, error } = await supabase.functions.invoke('track-visitor', {
          body: { action: 'increment' }
        });

        if (error) throw error;
        
        if (data?.count) {
          setVisitorCount(data.count);
        }
      } catch (error) {
        console.error('Error tracking visitor:', error);
        // Fallback: just get the count without incrementing
        fetchCount();
      } finally {
        setLoading(false);
      }
    };

    const fetchCount = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('track-visitor', {
          body: { action: 'get' }
        });

        if (error) throw error;
        
        if (data?.count) {
          setVisitorCount(data.count);
        }
      } catch (error) {
        console.error('Error fetching visitor count:', error);
      }
    };

    // Track visit only once per session
    const hasTracked = sessionStorage.getItem('visitor_tracked');
    if (!hasTracked) {
      trackVisit();
      sessionStorage.setItem('visitor_tracked', 'true');
    } else {
      fetchCount();
      setLoading(false);
    }
  }, [enabled]);

  const formatCount = (count: number): string => {
    return count.toLocaleString();
  };

  return { visitorCount, loading, formatCount };
};
