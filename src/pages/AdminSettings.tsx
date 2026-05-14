import { useState, useMemo, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings, FileText, Download, Send, Loader2, CheckCircle2, AlertCircle, RefreshCw, FileSpreadsheet } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import PricingRulesManager from '@/components/admin/pricing/PricingRulesManager';
import SeasonalPricingManager from '@/components/admin/pricing/SeasonalPricingManager';
import SurchargesManager from '@/components/admin/pricing/SurchargesManager';
import AirportTransferSlabsManager from '@/components/admin/pricing/AirportTransferSlabsManager';
import OutstationPricingManager from '@/components/admin/pricing/OutstationPricingManager';
import LocalPackagePricingManager from '@/components/admin/pricing/LocalPackagePricingManager';
import { ReportScheduler } from '@/components/admin/ReportScheduler';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import CompactPerformanceMonitor from '@/components/admin/CompactPerformanceMonitor';
import OverallScoreCircle from '@/components/admin/OverallScoreCircle';
import SystemReportGenerator from '@/components/admin/SystemReportGenerator';
import ContentUniquenessScanner from '@/components/admin/ContentUniquenessScanner';
import SEODashboard from '@/components/admin/SEODashboard';
import URLAuditDashboard from '@/components/admin/URLAuditDashboard';
import RedirectManager from '@/components/admin/RedirectManager';
import SitemapResubmissionCard from '@/components/admin/SitemapResubmissionCard';
import CanonicalMismatchCard from '@/components/admin/CanonicalMismatchCard';
import TNIndexingHealthCard from '@/components/admin/TNIndexingHealthCard';
import { useWebVitals, getMetricStatus } from '@/hooks/useWebVitals';
import { pageSEO } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';

export default function AdminSettings() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [generatingSitemap, setGeneratingSitemap] = useState(false);
  const [submittingIndexNow, setSubmittingIndexNow] = useState(false);
  const [submittingGoogle, setSubmittingGoogle] = useState(false);
  const [googleStatus, setGoogleStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [sitemapData, setSitemapData] = useState<{ xml: string; urlCount: number } | null>(null);
  const [tnLocationsCount, setTnLocationsCount] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const { metrics } = useWebVitals();

  // Auth guard
  useEffect(() => {
    if (!loading && !user) navigate('/auth');
  }, [user, loading, navigate]);

  // Fetch TN locations count
  useEffect(() => {
    const fetchTNLocations = async () => {
      const { count } = await supabase
        .from('tn_locations')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);
      setTnLocationsCount(count || 0);
    };
    fetchTNLocations();
  }, []);

  // Calculate SEO stats
  const seoStats = useMemo(() => {
    let errors = 0;
    let warnings = 0;

    Object.values(pageSEO).forEach(data => {
      if (data.title.length > 60) warnings++;
      if (data.description.length > 160) warnings++;
    });

    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      if (title.length > 60) warnings++;
    });

    return {
      totalPages: Object.keys(pageSEO).length + allRoutes.length + chennaiLocalities.length + tnLocationsCount,
      staticPages: Object.keys(pageSEO).length,
      routePages: allRoutes.length,
      localityPages: chennaiLocalities.length,
      tnLocationPages: tnLocationsCount,
      errors,
      warnings
    };
  }, [tnLocationsCount]);

  // Calculate overall score
  const overallScore = useMemo(() => {
    let totalScore = 0;
    const weights = { webVitals: 35, seoHealth: 35, metaTags: 15, keywords: 15 };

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

    // Meta Tags Score (15%)
    const metaScore = seoStats.totalPages > 0 
      ? Math.max(0, 100 - ((seoStats.errors + seoStats.warnings) / seoStats.totalPages) * 100)
      : 50;
    totalScore += (metaScore * weights.metaTags) / 100;

    // Keywords Score (15%)
    totalScore += (80 * weights.keywords) / 100;

    return Math.round(totalScore);
  }, [metrics, seoStats]);

  const handleGenerateSitemap = async () => {
    setGeneratingSitemap(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-sitemap');
      if (error) throw error;
      setSitemapData({ xml: data.sitemap, urlCount: data.urlCount });
      toast.success(`Sitemap generated with ${data.urlCount} URLs`);
    } catch (error: any) {
      console.error('Sitemap generation error:', error);
      toast.error(error.message || 'Failed to generate sitemap');
    } finally {
      setGeneratingSitemap(false);
    }
  };

  const handleDownloadSitemap = () => {
    if (!sitemapData?.xml) {
      toast.error('Generate sitemap first');
      return;
    }
    const blob = new Blob([sitemapData.xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Sitemap downloaded');
  };

  const handleSubmitIndexNow = async () => {
    setSubmittingIndexNow(true);
    try {
      const { data, error } = await supabase.functions.invoke('submit-indexnow', {
        body: { submitAll: true }
      });
      if (error) throw error;
      if (data.success) {
        toast.success(`${data.urlsSubmitted} URLs submitted to IndexNow`);
      } else {
        toast.error(data.message || 'IndexNow submission failed');
      }
    } catch (error: any) {
      console.error('IndexNow error:', error);
      toast.error(error.message || 'Failed to submit to IndexNow');
    } finally {
      setSubmittingIndexNow(false);
    }
  };

  const handleSubmitGoogle = async () => {
    setSubmittingGoogle(true);
    setGoogleStatus(null);
    try {
      const { data, error } = await supabase.functions.invoke('submit-google-indexing', {
        body: { submitAll: true }
      });
      if (error) throw error;
      if (data.success) {
        setGoogleStatus({ success: true, message: `${data.successCount}/${data.urlsSubmitted} URLs submitted` });
        toast.success(`${data.successCount} URLs submitted to Google`);
      } else if (data.error?.includes('GOOGLE_SERVICE_ACCOUNT_JSON')) {
        setGoogleStatus({ success: false, message: 'Service account not configured' });
        toast.error('Google service account key not configured');
      } else {
        setGoogleStatus({ success: false, message: data.message || 'Submission failed' });
        toast.error(data.message || 'Google submission failed');
      }
    } catch (error: any) {
      console.error('Google Indexing error:', error);
      setGoogleStatus({ success: false, message: error.message });
      toast.error(error.message || 'Failed to submit to Google');
    } finally {
      setSubmittingGoogle(false);
    }
  };

  // Master refresh for all sections
  const handleRefreshAll = useCallback(async () => {
    setIsRefreshing(true);
    setRefreshKey(k => k + 1);
    // Re-fetch TN locations count
    const { count } = await supabase
      .from('tn_locations')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);
    setTnLocationsCount(count || 0);
    toast.success('All sections refreshed');
    setTimeout(() => setIsRefreshing(false), 1000);
  }, []);

  // Master download all data as CSV/JSON
  const handleDownloadAll = useCallback((format: 'csv' | 'json' | 'xlsx') => {
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const dateStr = new Date().toISOString().split('T')[0];

    const staticPages = Object.entries(pageSEO).map(([key, data]) => ({
      Page: key,
      Title: data.title,
      'Title Length': data.title.length,
      Description: data.description,
      'Desc Length': data.description.length,
      Keywords: data.keywords.join('; '),
      'Keyword Count': data.keywords.length
    }));

    const routes = allRoutes.map(r => ({
      Route: `Chennai to ${r.to}`,
      Distance: r.distanceDisplay,
      Duration: r.duration,
      'Sedan Fare': r.sedanFare.min,
      'SUV Fare': r.suvFare.min,
      Type: r.destinationType
    }));

    const localities = chennaiLocalities.map(l => ({
      Name: l.name,
      Zone: l.zone,
      Slug: l.slug,
      'Pin Codes': l.pinCodes.join(', ')
    }));

    const downloadBlob = (blob: Blob, filename: string) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    if (format === 'xlsx') {
      import('xlsx').then((XLSX) => {
        const wb = XLSX.utils.book_new();
        const wsPages = XLSX.utils.json_to_sheet(staticPages);
        wsPages['!cols'] = [{ wch: 20 }, { wch: 55 }, { wch: 12 }, { wch: 60 }, { wch: 12 }, { wch: 50 }, { wch: 14 }];
        XLSX.utils.book_append_sheet(wb, wsPages, 'Static Pages');

        const wsRoutes = XLSX.utils.json_to_sheet(routes);
        wsRoutes['!cols'] = [{ wch: 30 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 15 }];
        XLSX.utils.book_append_sheet(wb, wsRoutes, 'Routes');

        const wsLocalities = XLSX.utils.json_to_sheet(localities);
        wsLocalities['!cols'] = [{ wch: 35 }, { wch: 10 }, { wch: 25 }, { wch: 35 }];
        XLSX.utils.book_append_sheet(wb, wsLocalities, 'Localities');

        const wbOut = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        downloadBlob(new Blob([wbOut], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), `admin-dashboard-data-${dateStr}.xlsx`);
        toast.success('Data exported as XLSX');
      });
      return;
    } else if (format === 'json') {
      const jsonData = {
        staticPages: staticPages.map(p => ({ page: p.Page, title: p.Title, titleLength: p['Title Length'], description: p.Description, descLength: p['Desc Length'], keywords: p.Keywords, keywordCount: p['Keyword Count'] })),
        routes: routes.map(r => ({ route: r.Route, distance: r.Distance, duration: r.Duration, sedanFare: r['Sedan Fare'], suvFare: r['SUV Fare'], type: r.Type })),
        localities: localities.map(l => ({ name: l.Name, zone: l.Zone, slug: l.Slug, pinCodes: l['Pin Codes'] }))
      };
      downloadBlob(new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' }), `admin-dashboard-data-${dateStr}.json`);
    } else {
      const lines: string[] = [];
      lines.push('Page,Title,Title Length,Description,Desc Length,Keywords,Keyword Count');
      staticPages.forEach(p => {
        lines.push([p.Page, escapeCsv(p.Title), p['Title Length'], escapeCsv(p.Description), p['Desc Length'], escapeCsv(p.Keywords), p['Keyword Count']].join(','));
      });
      lines.push('');
      lines.push('--- Routes ---');
      lines.push('Route,Distance,Duration,Sedan Fare,SUV Fare,Type');
      routes.forEach(r => {
        lines.push([escapeCsv(r.Route), r.Distance, r.Duration, r['Sedan Fare'], r['SUV Fare'], r.Type].join(','));
      });
      lines.push('');
      lines.push('--- Localities ---');
      lines.push('Name,Zone,Slug,Pin Codes');
      localities.forEach(l => {
        lines.push([escapeCsv(l.Name), l.Zone, l.Slug, escapeCsv(l['Pin Codes'])].join(','));
      });
      downloadBlob(new Blob([lines.join('\n')], { type: 'text/csv' }), `admin-dashboard-data-${dateStr}.csv`);
    }
    toast.success(`Data exported as ${format.toUpperCase()}`);
  }, []);


  if (loading) return <div className="flex items-center justify-center min-h-screen"><Loader2 className="animate-spin h-8 w-8" /></div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Admin Settings - City Cabs Chennai</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/admin')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <Settings className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Dashboard Settings</h1>
          
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefreshAll}
              disabled={isRefreshing}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh All
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export All
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleDownloadAll('xlsx')}>
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Download as Excel
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleDownloadAll('csv')}>
                  Download as CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleDownloadAll('json')}>
                  Download as JSON
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="system" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">Pricing Management</h2>
                <p className="text-muted-foreground">
                  Configure all pricing formulas, slabs, and packages from the database.
                </p>
              </div>
              
              {/* New Dynamic Pricing Managers */}
              <AirportTransferSlabsManager />
              <OutstationPricingManager />
              <LocalPackagePricingManager />
              
              {/* Legacy Pricing Managers */}
              <PricingRulesManager />
              <SeasonalPricingManager />
              <SurchargesManager />
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <ReportScheduler />
            
            <Card>
              <CardHeader>
                <CardTitle>Other Notification Settings</CardTitle>
                <CardDescription>
                  Configure SMS, WhatsApp notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Set up automated notifications for booking confirmations, reminders, and invoices.
                </p>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">Coming soon: Configure notification templates and delivery preferences</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            {/* Overall Health Score + Quick Stats + Download Report */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Overall Score Circle */}
                  <div className="flex justify-center lg:justify-start">
                    <OverallScoreCircle 
                      metrics={metrics} 
                      seoStats={seoStats}
                    />
                  </div>

                  {/* Quick Stats */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-muted-foreground">QUICK STATS</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-2xl font-bold text-primary">{seoStats.totalPages}</p>
                        <p className="text-xs text-muted-foreground">Total Pages</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold">{seoStats.staticPages}</p>
                        <p className="text-xs text-muted-foreground">Static</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold">{seoStats.routePages}</p>
                        <p className="text-xs text-muted-foreground">Routes</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold">{seoStats.localityPages}</p>
                        <p className="text-xs text-muted-foreground">Localities</p>
                      </div>
                      <div className={`p-3 rounded-lg ${seoStats.errors > 0 ? 'bg-red-500/10 border border-red-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}`}>
                        <p className={`text-2xl font-bold ${seoStats.errors > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                          {seoStats.errors}
                        </p>
                        <p className="text-xs text-muted-foreground">Errors</p>
                      </div>
                      <div className={`p-3 rounded-lg ${seoStats.warnings > 0 ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}`}>
                        <p className={`text-2xl font-bold ${seoStats.warnings > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                          {seoStats.warnings}
                        </p>
                        <p className="text-xs text-muted-foreground">Warnings</p>
                      </div>
                    </div>
                  </div>

                  {/* Download Report */}
                  <div className="flex flex-col justify-between">
                    <SystemReportGenerator 
                      metrics={metrics}
                      overallScore={overallScore}
                      seoStats={seoStats}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Core Web Vitals */}
            <CompactPerformanceMonitor key={`perf-${refreshKey}`} />

            {/* Unified SEO Dashboard */}
            <SEODashboard key={`seo-${refreshKey}`} />

            {/* URL Audit Dashboard */}
            <URLAuditDashboard key={`url-${refreshKey}`} />

            {/* Sitemap resubmission + indexing status capture */}
            <SitemapResubmissionCard key={`resubmit-${refreshKey}`} />

            {/* Runtime canonical mismatch reports */}
            <CanonicalMismatchCard key={`canon-${refreshKey}`} />

            {/* TN district hub link-graph health (15 indexable hubs) */}
            <TNIndexingHealthCard key={`tn-health-${refreshKey}`} />

            {/* Redirect Manager */}
            <RedirectManager key={`redirect-${refreshKey}`} />

            {/* Content Uniqueness Scanner */}
            <ContentUniquenessScanner key={`content-${refreshKey}`} />

            {/* Sitemap & Indexing */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5" />
                  Sitemap & Indexing
                </CardTitle>
                <CardDescription>
                  Generate sitemap and notify search engines
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={handleGenerateSitemap} disabled={generatingSitemap}>
                    {generatingSitemap ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <FileText className="h-4 w-4 mr-2" />
                    )}
                    Generate Sitemap
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleDownloadSitemap} 
                    variant="outline"
                    disabled={!sitemapData}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleSubmitIndexNow} 
                    variant="secondary"
                    disabled={submittingIndexNow}
                  >
                    {submittingIndexNow ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    IndexNow
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleSubmitGoogle} 
                    variant="secondary"
                    disabled={submittingGoogle}
                  >
                    {submittingGoogle ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    Google
                  </Button>
                </div>
                
                {sitemapData && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Sitemap ready with {sitemapData.urlCount} URLs
                  </div>
                )}
                
                {googleStatus && (
                  <div className={`flex items-center gap-1 text-xs ${googleStatus.success ? 'text-green-600' : 'text-amber-600'}`}>
                    {googleStatus.success ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <AlertCircle className="h-3 w-3" />
                    )}
                    {googleStatus.message}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}