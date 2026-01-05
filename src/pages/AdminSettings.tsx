import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings, FileText, Download, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PricingRulesManager from '@/components/admin/pricing/PricingRulesManager';
import SeasonalPricingManager from '@/components/admin/pricing/SeasonalPricingManager';
import SurchargesManager from '@/components/admin/pricing/SurchargesManager';
import { ReportScheduler } from '@/components/admin/ReportScheduler';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export default function AdminSettings() {
  const navigate = useNavigate();
  const [generatingSitemap, setGeneratingSitemap] = useState(false);
  const [submittingIndexNow, setSubmittingIndexNow] = useState(false);
  const [submittingGoogle, setSubmittingGoogle] = useState(false);
  const [googleStatus, setGoogleStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [sitemapData, setSitemapData] = useState<{ xml: string; urlCount: number } | null>(null);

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

  return (
    <div className="min-h-screen bg-background">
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
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="pricing" className="space-y-6">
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
                  Configure base rates, seasonal pricing, and additional surcharges. These settings directly affect the quotations shown to customers in the booking form.
                </p>
              </div>
              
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
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  SEO Tools
                </CardTitle>
                <CardDescription>
                  Sitemap generation and search engine notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={handleGenerateSitemap} disabled={generatingSitemap}>
                      {generatingSitemap ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <FileText className="h-4 w-4 mr-2" />
                      )}
                      Generate Sitemap
                    </Button>
                    <Button 
                      onClick={handleDownloadSitemap} 
                      variant="outline"
                      disabled={!sitemapData}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download sitemap.xml
                    </Button>
                  </div>
                  
                  {sitemapData && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      Sitemap ready with {sitemapData.urlCount} URLs
                    </div>
                  )}
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Search Engine Notifications</h4>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={handleSubmitIndexNow} 
                      variant="secondary"
                      disabled={submittingIndexNow}
                    >
                      {submittingIndexNow ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4 mr-2" />
                      )}
                      Submit to IndexNow
                    </Button>
                    <Button 
                      onClick={handleSubmitGoogle} 
                      variant="secondary"
                      disabled={submittingGoogle}
                    >
                      {submittingGoogle ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4 mr-2" />
                      )}
                      Submit to Google
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <p className="text-xs text-muted-foreground">
                      <strong>IndexNow:</strong> Notifies Bing, Yandex for faster indexing.
                    </p>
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
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    <strong>Google:</strong> Requires service account with Indexing API enabled.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>
                  General system settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Configure system-wide settings including date formats, time zones, and more.
                </p>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">Coming soon: System configuration options</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
