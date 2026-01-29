import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  Link2, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Loader2,
  FileSearch,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';
import { pageSEO } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';

interface URLAuditEntry {
  id?: string;
  url: string;
  classification: 'index' | 'noindex' | 'redirect';
  redirect_target?: string | null;
  canonical_url?: string | null;
  has_canonical_conflict?: boolean;
  word_count?: number;
  last_audited?: string;
  notes?: string | null;
  source: 'static' | 'route' | 'locality' | 'tn-location';
}

interface AuditDbRecord {
  id: string;
  url: string;
  classification: string;
  redirect_target: string | null;
  canonical_url: string | null;
  has_canonical_conflict: boolean;
  word_count: number;
  last_audited: string;
  notes: string | null;
  created_at: string;
}

const NOINDEX_PATTERNS = ['/admin', '/auth', '/reports', '/login', '/signup'];

export default function URLAuditDashboard() {
  const [urls, setUrls] = useState<URLAuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [classificationFilter, setClassificationFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [scanProgress, setScanProgress] = useState(0);
  const [tnLocationsCount, setTnLocationsCount] = useState(0);

  useEffect(() => {
    fetchAuditData();
  }, []);

  const fetchAuditData = async () => {
    setLoading(true);
    try {
      // Fetch existing audit data
      const { data: auditData, error } = await supabase
        .from('url_audit')
        .select('*')
        .order('url');

      if (error) throw error;

      // Fetch TN locations count
      const { count } = await supabase
        .from('tn_locations')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);

      setTnLocationsCount(count || 0);

      // Build full URL list from all sources
      const allUrls = buildAllUrls();
      
      // Merge with existing audit data
      const auditMap = new Map((auditData || []).map((a: AuditDbRecord) => [a.url, a]));
      const mergedUrls: URLAuditEntry[] = allUrls.map(url => {
        const auditRecord = auditMap.get(url.url) as AuditDbRecord | undefined;
        return {
          ...url,
          id: auditRecord?.id,
          word_count: auditRecord?.word_count || url.word_count,
          last_audited: auditRecord?.last_audited,
          notes: auditRecord?.notes,
          has_canonical_conflict: auditRecord?.has_canonical_conflict || false,
          classification: (auditRecord?.classification as 'index' | 'noindex' | 'redirect') || url.classification,
        };
      });

      setUrls(mergedUrls);
    } catch (error) {
      console.error('Error fetching audit data:', error);
      toast.error('Failed to load URL audit data');
    } finally {
      setLoading(false);
    }
  };

  const buildAllUrls = (): URLAuditEntry[] => {
    const urls: URLAuditEntry[] = [];
    const baseUrl = 'https://cabschennai.in';

    // Static pages from seoConfig
    const staticPaths: Record<string, string> = {
      home: '/',
      services: '/services',
      about: '/about',
      contact: '/contact',
      tariff: '/tariff',
      airportTransfers: '/airport-transfers',
      routes: '/routes',
      hotelComparison: '/hotel-comparison',
      locations: '/locations',
      blog: '/blog',
      faq: '/faq',
      travelGuide: '/travel-guide',
      cancellationPolicy: '/cancellation-policy',
      refundPolicy: '/refund-policy',
      privacyPolicy: '/privacy-policy',
      termsConditions: '/terms-conditions',
      deliveryPolicy: '/delivery-policy',
      dataDeletion: '/data-deletion',
      bestPractices: '/best-practices',
      sitemap: '/sitemap',
      sriCity: '/sri-city',
      tamilNadu: '/tamil-nadu',
    };

    Object.entries(staticPaths).forEach(([key, path]) => {
      const isNoindex = NOINDEX_PATTERNS.some(p => path.startsWith(p));
      urls.push({
        url: `${baseUrl}${path}`,
        classification: isNoindex ? 'noindex' : 'index',
        canonical_url: `${baseUrl}${path}`,
        source: 'static',
      });
    });

    // Route pages - use 'id' property (RouteInfo has 'id', not 'slug')
    allRoutes.forEach(route => {
      // Build slug from route id or construct from from/to
      const routeSlug = route.id;
      urls.push({
        url: `${baseUrl}/${routeSlug}`,
        classification: 'index',
        canonical_url: `${baseUrl}/${routeSlug}`,
        source: 'route',
      });
    });

    // Chennai localities
    chennaiLocalities.forEach(locality => {
      urls.push({
        url: `${baseUrl}/chennai/${locality.slug}`,
        classification: 'index',
        canonical_url: `${baseUrl}/chennai/${locality.slug}`,
        source: 'locality',
      });
    });

    return urls;
  };

  const runFullScan = async () => {
    setScanning(true);
    setScanProgress(0);
    
    try {
      // Fetch TN locations from database
      const { data: tnLocations, error } = await supabase
        .from('tn_locations')
        .select('id, slug, district, taluk, meta_title, hero_description, content_word_count')
        .eq('is_active', true);

      if (error) throw error;

      const baseUrl = 'https://cabschennai.in';
      const allUrls = buildAllUrls();
      
      // Add TN locations
      const filteredTnLocations = (tnLocations || []).filter(loc => {
        if (!loc.slug.includes('/')) return true;
        const parts = loc.slug.split('/');
        if (parts.length === 2) {
          const districtSlug = loc.district?.toLowerCase().replace(/\s+/g, '-');
          const talukSlug = loc.taluk?.toLowerCase().replace(/\s+/g, '-');
          if (districtSlug === talukSlug) return false;
        }
        return true;
      });

      filteredTnLocations.forEach(loc => {
        const isDuplicate = loc.slug.includes('/') && (() => {
          const parts = loc.slug.split('/');
          return parts.length === 2 && parts[0] === parts[1];
        })();

        allUrls.push({
          url: `${baseUrl}/tamil-nadu/${loc.slug}`,
          classification: isDuplicate ? 'redirect' : 'index',
          redirect_target: isDuplicate ? `${baseUrl}/tamil-nadu/${loc.slug.split('/')[0]}` : null,
          canonical_url: `${baseUrl}/tamil-nadu/${loc.slug}`,
          word_count: loc.content_word_count || 0,
          source: 'tn-location',
        });
      });

      // Save to database in batches
      const batchSize = 50;
      for (let i = 0; i < allUrls.length; i += batchSize) {
        const batch = allUrls.slice(i, i + batchSize);
        
        for (const entry of batch) {
          await supabase
            .from('url_audit')
            .upsert({
              url: entry.url,
              classification: entry.classification,
              redirect_target: entry.redirect_target || null,
              canonical_url: entry.canonical_url,
              has_canonical_conflict: false,
              word_count: entry.word_count || 0,
              last_audited: new Date().toISOString(),
            }, { onConflict: 'url' });
        }

        setScanProgress(Math.min(100, ((i + batchSize) / allUrls.length) * 100));
      }

      toast.success(`Scanned ${allUrls.length} URLs`);
      await fetchAuditData();
    } catch (error) {
      console.error('Scan error:', error);
      toast.error('Failed to complete URL scan');
    } finally {
      setScanning(false);
      setScanProgress(0);
    }
  };

  const updateClassification = async (url: string, classification: 'index' | 'noindex' | 'redirect') => {
    try {
      await supabase
        .from('url_audit')
        .upsert({
          url,
          classification,
          last_audited: new Date().toISOString(),
        }, { onConflict: 'url' });

      setUrls(prev => prev.map(u => 
        u.url === url ? { ...u, classification } : u
      ));
      toast.success('Classification updated');
    } catch (error) {
      toast.error('Failed to update classification');
    }
  };

  const filteredUrls = useMemo(() => {
    return urls.filter(u => {
      const matchesSearch = !searchQuery || u.url.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesClassification = classificationFilter === 'all' || u.classification === classificationFilter;
      const matchesSource = sourceFilter === 'all' || u.source === sourceFilter;
      return matchesSearch && matchesClassification && matchesSource;
    });
  }, [urls, searchQuery, classificationFilter, sourceFilter]);

  const stats = useMemo(() => ({
    total: urls.length,
    index: urls.filter(u => u.classification === 'index').length,
    noindex: urls.filter(u => u.classification === 'noindex').length,
    redirect: urls.filter(u => u.classification === 'redirect').length,
    lowWordCount: urls.filter(u => u.word_count !== undefined && u.word_count < 700 && u.classification === 'index').length,
  }), [urls]);

  const getClassificationBadge = (classification: string) => {
    switch (classification) {
      case 'index':
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30">Index</Badge>;
      case 'noindex':
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/30">Noindex</Badge>;
      case 'redirect':
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/30">Redirect</Badge>;
      default:
        return <Badge variant="outline">{classification}</Badge>;
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <FileSearch className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">URL Audit Dashboard</CardTitle>
              <CardDescription className="text-xs">
                Classify URLs for indexing: {stats.total} total URLs
              </CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={runFullScan}
              disabled={scanning}
            >
              {scanning ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              {scanning ? 'Scanning...' : 'Full Scan'}
            </Button>
            <Button variant="outline" size="sm" onClick={fetchAuditData}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress bar during scan */}
        {scanning && (
          <div className="space-y-2">
            <Progress value={scanProgress} className="h-2" />
            <p className="text-xs text-muted-foreground text-center">
              Scanning URLs... {Math.round(scanProgress)}%
            </p>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-3">
          <div className="p-3 rounded-lg bg-muted/50 text-center">
            <div className="text-xl font-bold">{stats.total}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 text-center">
            <div className="text-xl font-bold text-emerald-600">{stats.index}</div>
            <div className="text-xs text-muted-foreground">Index</div>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 text-center">
            <div className="text-xl font-bold text-amber-600">{stats.noindex}</div>
            <div className="text-xs text-muted-foreground">Noindex</div>
          </div>
          <div className="p-3 rounded-lg bg-blue-500/10 text-center">
            <div className="text-xl font-bold text-blue-600">{stats.redirect}</div>
            <div className="text-xs text-muted-foreground">Redirect</div>
          </div>
          <div className="p-3 rounded-lg bg-red-500/10 text-center">
            <div className="text-xl font-bold text-red-600">{stats.lowWordCount}</div>
            <div className="text-xs text-muted-foreground">&lt;700 words</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search URLs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={classificationFilter} onValueChange={setClassificationFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Classification" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="index">Index</SelectItem>
              <SelectItem value="noindex">Noindex</SelectItem>
              <SelectItem value="redirect">Redirect</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="static">Static</SelectItem>
              <SelectItem value="route">Routes</SelectItem>
              <SelectItem value="locality">Localities</SelectItem>
              <SelectItem value="tn-location">TN Locations</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* URL List */}
        <ScrollArea className="h-[400px] border rounded-md">
          <div className="p-4 space-y-2">
            {filteredUrls.map((entry, idx) => (
              <div 
                key={entry.url} 
                className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-mono truncate">
                      {entry.url.replace('https://cabschennai.in', '')}
                    </span>
                    <Badge variant="outline" className="text-xs capitalize flex-shrink-0">
                      {entry.source}
                    </Badge>
                    {entry.word_count !== undefined && entry.word_count > 0 && (
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${entry.word_count < 700 ? 'border-red-500/50 text-red-600' : 'border-emerald-500/50 text-emerald-600'}`}
                      >
                        {entry.word_count} words
                      </Badge>
                    )}
                  </div>
                  {entry.redirect_target && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <ArrowRight className="h-3 w-3" />
                      {entry.redirect_target.replace('https://cabschennai.in', '')}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {getClassificationBadge(entry.classification)}
                  <Select 
                    value={entry.classification} 
                    onValueChange={(v) => updateClassification(entry.url, v as 'index' | 'noindex' | 'redirect')}
                  >
                    <SelectTrigger className="w-[100px] h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="index">Index</SelectItem>
                      <SelectItem value="noindex">Noindex</SelectItem>
                      <SelectItem value="redirect">Redirect</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
            {filteredUrls.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No URLs found matching filters
              </div>
            )}
          </div>
        </ScrollArea>

        <p className="text-xs text-muted-foreground">
          Showing {filteredUrls.length} of {urls.length} URLs • 
          {tnLocationsCount} TN locations in database
        </p>
      </CardContent>
    </Card>
  );
}
