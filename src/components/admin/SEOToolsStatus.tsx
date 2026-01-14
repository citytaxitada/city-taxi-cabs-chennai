import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Globe, 
  RefreshCw, 
  CheckCircle2, 
  XCircle,
  AlertTriangle,
  Send,
  FileText,
  ExternalLink,
  Loader2,
  Clock,
  Link2
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { siteConfig } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';

interface ToolStatus {
  tool: string;
  lastAction: string | null;
  lastActionDate: string | null;
  status: 'success' | 'failed' | 'pending' | 'unknown';
  urlsCount: number;
  responseData?: any;
}

const SEOToolsStatus = () => {
  const [loading, setLoading] = useState(true);
  const [toolStatuses, setToolStatuses] = useState<ToolStatus[]>([]);
  const [testing, setTesting] = useState<string | null>(null);

  // Calculate total URLs
  const totalUrls = useMemo(() => {
    const staticPages = 15; // Approximate static pages
    const routePages = allRoutes.length;
    const localityPages = chennaiLocalities.length;
    return staticPages + routePages + localityPages;
  }, []);

  const fetchToolStatuses = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('seo_tool_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      // Group by tool and get latest for each
      const toolMap = new Map<string, ToolStatus>();

      ['sitemap', 'indexnow', 'google_search_console'].forEach(tool => {
        const latestEntry = data?.find(d => d.tool_name === tool);
        toolMap.set(tool, {
          tool,
          lastAction: latestEntry?.action || null,
          lastActionDate: latestEntry?.created_at || null,
          status: (latestEntry?.status as 'success' | 'failed' | 'pending') || 'unknown',
          urlsCount: latestEntry?.urls_count || 0,
          responseData: latestEntry?.response_data
        });
      });

      setToolStatuses(Array.from(toolMap.values()));
    } catch (error) {
      console.error('Error fetching tool statuses:', error);
      // Set default statuses if no data
      setToolStatuses([
        { tool: 'sitemap', lastAction: null, lastActionDate: null, status: 'unknown', urlsCount: 0 },
        { tool: 'indexnow', lastAction: null, lastActionDate: null, status: 'unknown', urlsCount: 0 },
        { tool: 'google_search_console', lastAction: null, lastActionDate: null, status: 'unknown', urlsCount: 0 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchToolStatuses();
  }, []);

  const testSitemapGenerator = async () => {
    setTesting('sitemap');
    try {
      const { data, error } = await supabase.functions.invoke('generate-sitemap');

      if (error) throw error;

      // Log the action
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'sitemap',
        action: 'generate',
        status: data?.success ? 'success' : 'failed',
        urls_count: data?.urlCount || 0,
        response_data: data
      });

      if (data?.success) {
        toast.success(`Sitemap generated with ${data.urlCount} URLs`);
      } else {
        toast.error('Sitemap generation failed');
      }

      fetchToolStatuses();
    } catch (error) {
      console.error('Sitemap test error:', error);
      toast.error('Failed to test sitemap generator');
      
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'sitemap',
        action: 'generate',
        status: 'failed',
        error_message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setTesting(null);
    }
  };

  const testIndexNow = async () => {
    setTesting('indexnow');
    try {
      // Get sample URLs to submit
      const urlsToSubmit = [
        siteConfig.siteUrl,
        `${siteConfig.siteUrl}/services`,
        `${siteConfig.siteUrl}/routes`
      ];

      const { data, error } = await supabase.functions.invoke('submit-indexnow', {
        body: { urls: urlsToSubmit }
      });

      if (error) throw error;

      // Log the action
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'indexnow',
        action: 'submit',
        status: data?.success ? 'success' : 'failed',
        urls_count: urlsToSubmit.length,
        response_data: data
      });

      if (data?.success) {
        toast.success(`IndexNow: Submitted ${urlsToSubmit.length} URLs`);
      } else {
        toast.error('IndexNow submission failed');
      }

      fetchToolStatuses();
    } catch (error) {
      console.error('IndexNow test error:', error);
      toast.error('Failed to test IndexNow');
      
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'indexnow',
        action: 'submit',
        status: 'failed',
        error_message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setTesting(null);
    }
  };

  const testGoogleSearchConsole = async () => {
    setTesting('google_search_console');
    try {
      const { data, error } = await supabase.functions.invoke('submit-google-indexing', {
        body: { urls: [siteConfig.siteUrl] }
      });

      if (error) throw error;

      // Log the action
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'google_search_console',
        action: 'request_index',
        status: data?.success ? 'success' : 'failed',
        urls_count: 1,
        response_data: data
      });

      if (data?.success) {
        toast.success('Google indexing request sent');
      } else {
        toast.error('Google indexing request failed');
      }

      fetchToolStatuses();
    } catch (error) {
      console.error('GSC test error:', error);
      toast.error('Failed to test Google Search Console');
      
      await supabase.from('seo_tool_logs').insert({
        tool_name: 'google_search_console',
        action: 'request_index',
        status: 'failed',
        error_message: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setTesting(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'pending':
        return <Loader2 className="h-4 w-4 text-amber-500 animate-spin" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="outline" className="border-emerald-500/50 text-emerald-600">Active</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return <Badge variant="outline">Not Tested</Badge>;
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Never';
    const date = new Date(dateStr);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getToolDetails = (tool: string) => {
    switch (tool) {
      case 'sitemap':
        return {
          name: 'Sitemap Generator',
          icon: <FileText className="h-5 w-5 text-blue-500" />,
          description: 'Generates XML sitemap with all pages',
          testFn: testSitemapGenerator
        };
      case 'indexnow':
        return {
          name: 'IndexNow',
          icon: <Send className="h-5 w-5 text-purple-500" />,
          description: 'Instantly notify search engines of changes',
          testFn: testIndexNow
        };
      case 'google_search_console':
        return {
          name: 'Google Search Console',
          icon: <Globe className="h-5 w-5 text-green-500" />,
          description: 'Request Google to index pages',
          testFn: testGoogleSearchConsole
        };
      default:
        return {
          name: tool,
          icon: <Link2 className="h-5 w-5" />,
          description: '',
          testFn: () => {}
        };
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">SEO Tools Status</CardTitle>
              <CardDescription className="text-xs">
                Monitor and test sitemap, IndexNow, and Google indexing
              </CardDescription>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={fetchToolStatuses} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* URL Count Summary */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total Indexable URLs</span>
            <Badge variant="default">{totalUrls}</Badge>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Static pages, routes, and locality pages
          </div>
        </div>

        {/* Tool Status Cards */}
        <div className="space-y-3">
          {toolStatuses.map((status) => {
            const details = getToolDetails(status.tool);
            return (
              <div 
                key={status.tool}
                className="p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {details.icon}
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{details.name}</h4>
                        {getStatusBadge(status.status)}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {details.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Last: {formatDate(status.lastActionDate)}</span>
                        </div>
                        {status.urlsCount > 0 && (
                          <div className="flex items-center gap-1">
                            <Link2 className="h-3 w-3" />
                            <span>{status.urlsCount} URLs</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={details.testFn}
                    disabled={testing === status.tool}
                  >
                    {testing === status.tool ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        {getStatusIcon(status.status)}
                        <span className="ml-2">Test</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Links */}
        <div className="pt-4 border-t">
          <p className="text-xs font-semibold text-muted-foreground mb-2">QUICK LINKS</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={`${siteConfig.siteUrl}/sitemap.xml`} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                View Sitemap
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                Google Search Console
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="https://www.bing.com/webmasters" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                Bing Webmaster
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Add useMemo import
import { useMemo } from 'react';

export default SEOToolsStatus;