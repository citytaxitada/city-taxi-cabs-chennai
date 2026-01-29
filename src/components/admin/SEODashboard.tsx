import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  AlertTriangle, 
  Link2,
  Key,
  RefreshCw,
  Send,
  FileText,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import SEOValidator from './SEOValidator';
import URLIssuesTable from './URLIssuesTable';
import KeywordsAnalyzer from './KeywordsAnalyzer';

const SEODashboard = () => {
  const [activeTab, setActiveTab] = useState('issues');
  const [refreshKey, setRefreshKey] = useState(0);
  const [indexNowLoading, setIndexNowLoading] = useState(false);
  const [sitemapLoading, setSitemapLoading] = useState(false);
  const [lastIndexNowResult, setLastIndexNowResult] = useState<{ success: boolean; count: number } | null>(null);
  const [sitemapStats, setSitemapStats] = useState<{ totalUrls: number } | null>(null);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleIndexNowSubmit = async () => {
    setIndexNowLoading(true);
    setLastIndexNowResult(null);
    try {
      const { data, error } = await supabase.functions.invoke('submit-indexnow', {
        body: { submitAll: true }
      });

      if (error) throw error;

      if (data?.success) {
        setLastIndexNowResult({ success: true, count: data.urlsSubmitted || 0 });
        toast.success(`IndexNow: ${data.urlsSubmitted} URLs submitted to Bing!`, {
          description: data.message
        });
      } else {
        throw new Error(data?.message || 'Submission failed');
      }
    } catch (error: any) {
      console.error('IndexNow error:', error);
      toast.error('IndexNow submission failed', {
        description: error.message
      });
      setLastIndexNowResult({ success: false, count: 0 });
    } finally {
      setIndexNowLoading(false);
    }
  };

  const handleGenerateSitemap = async () => {
    setSitemapLoading(true);
    setSitemapStats(null);
    try {
      const { data, error } = await supabase.functions.invoke('generate-sitemap-index');

      if (error) throw error;

      setSitemapStats({ totalUrls: data.totalUrls });
      toast.success(`Sitemap Index generated: ${data.totalUrls} total URLs`, {
        description: `Static: ${data.sitemaps[0].urls}, Routes: ${data.sitemaps[1].urls}, Chennai: ${data.sitemaps[2].urls}, TN: ${data.sitemaps[3].urls}`
      });
    } catch (error: any) {
      console.error('Sitemap generation error:', error);
      toast.error('Sitemap generation failed', {
        description: error.message
      });
    } finally {
      setSitemapLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">SEO Dashboard</CardTitle>
              <CardDescription className="text-xs">
                Unified SEO validation, issues, meta tags & keywords analysis
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* IndexNow Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleIndexNowSubmit}
              disabled={indexNowLoading}
              className="gap-2"
            >
              {indexNowLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : lastIndexNowResult?.success ? (
                <CheckCircle2 className="h-4 w-4 text-primary" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              IndexNow
              {lastIndexNowResult?.success && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {lastIndexNowResult.count}
                </Badge>
              )}
            </Button>

            {/* Sitemap Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleGenerateSitemap}
              disabled={sitemapLoading}
              className="gap-2"
            >
              {sitemapLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
              Sitemap
              {sitemapStats && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {sitemapStats.totalUrls}
                </Badge>
              )}
            </Button>

            {/* Refresh Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="issues" className="gap-2">
              <AlertTriangle className="h-4 w-4" />
              SEO Issues
            </TabsTrigger>
            <TabsTrigger value="urls" className="gap-2">
              <Link2 className="h-4 w-4" />
              URL Analysis
            </TabsTrigger>
            <TabsTrigger value="keywords" className="gap-2">
              <Key className="h-4 w-4" />
              Keywords
            </TabsTrigger>
          </TabsList>

          <TabsContent value="issues" className="mt-0 space-y-4" key={`issues-${refreshKey}`}>
            <SEOValidator />
          </TabsContent>

          <TabsContent value="urls" className="mt-0 space-y-4" key={`urls-${refreshKey}`}>
            <URLIssuesTable />
          </TabsContent>

          <TabsContent value="keywords" className="mt-0 space-y-4" key={`keywords-${refreshKey}`}>
            <KeywordsAnalyzer />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SEODashboard;
