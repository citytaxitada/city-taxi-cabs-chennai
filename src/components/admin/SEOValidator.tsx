import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  FileText,
  Tag,
  ExternalLink,
  RefreshCw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { pageSEO, siteConfig } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import { supabase } from '@/integrations/supabase/client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface SEOIssue {
  type: 'error' | 'warning' | 'info';
  message: string;
  page?: string;
}

interface PageSEOData {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  type: 'static' | 'route' | 'locality' | 'tn-location';
}

interface KeywordDensityResult {
  keyword: string;
  count: number;
  density: number;
  isStuffed: boolean;
}

// Keywords to check for stuffing
const STUFFING_KEYWORDS = [
  'chennai', 'cab', 'taxi', 'best', 'cheap', 'top', 'service', 
  'booking', 'book', 'airport', 'outstation', 'one way', 'drop'
];

// Check for keyword stuffing in text
const analyzeKeywordDensity = (text: string, keywords: string[]): KeywordDensityResult[] => {
  const wordCount = text.split(/\s+/).length;
  return keywords.map(keyword => {
    const regex = new RegExp(keyword, 'gi');
    const matches = text.match(regex);
    const count = matches ? matches.length : 0;
    const density = (count / wordCount) * 100;
    // Flag as stuffed if keyword appears more than 3% of total words
    const isStuffed = density > 3 || count > 5;
    return { keyword, count, density, isStuffed };
  }).filter(r => r.count > 0);
};

const SEOValidator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tnLocationsCount, setTnLocationsCount] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>('summary');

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

  // Build comprehensive page list
  const allPages = useMemo((): PageSEOData[] => {
    const pages: PageSEOData[] = [];

    // Static pages from seoConfig
    Object.entries(pageSEO).forEach(([key, data]) => {
      const pathMap: Record<string, string> = {
        home: '/',
        services: '/services',
        about: '/about',
        contact: '/contact',
        tariff: '/tariff',
        airportTransfers: '/airport-transfers',
        routes: '/routes',
        hotelComparison: '/hotel-comparison',
        bookReliableCab: '/book-reliable-cab-in-chennai',
        oneWayCab: '/one-way-cab-chennai',
        roundTrip: '/round-trip-taxi-chennai',
        outstationTaxi: '/outstation-taxi-chennai',
        sriCity: '/chennai-to-sri-city',
        locations: '/locations',
        tnLocations: '/tn-locations',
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
        reliableCabService: '/reliable-cab-service',
        sitemap: '/sitemap',
      };

      pages.push({
        path: pathMap[key] || `/${key}`,
        title: data.title,
        description: data.description,
        keywords: data.keywords,
        type: 'static'
      });
    });

    // Route pages
    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      pages.push({
        path: `/routes/${route.id}`,
        title,
        description: `Book Chennai to ${route.to} cab for ₹${route.sedanFare.min}. ${route.distanceDisplay} journey in ${route.duration}.`,
        keywords: [`Chennai to ${route.to} cab`, `${route.to} taxi from Chennai`],
        type: 'route'
      });
    });

    // Chennai localities
    chennaiLocalities.forEach(locality => {
      const title = `Cab Service in ${locality.name}, Chennai | Airport & Outstation Taxi`;
      pages.push({
        path: `/locations/${locality.slug}`,
        title,
        description: `Book reliable cab service in ${locality.name}, Chennai. Airport transfers, outstation trips.`,
        keywords: [`${locality.name} cab service`, `taxi ${locality.name} Chennai`],
        type: 'locality'
      });
    });

    return pages;
  }, []);

  // Analyze SEO issues including keyword stuffing
  const seoAnalysis = useMemo(() => {
    const issues: SEOIssue[] = [];
    const titleMap = new Map<string, string[]>();
    const descMap = new Map<string, string[]>();
    let keywordStuffingCount = 0;

    allPages.forEach(page => {
      // Track duplicates
      const existingTitles = titleMap.get(page.title) || [];
      existingTitles.push(page.path);
      titleMap.set(page.title, existingTitles);

      const existingDescs = descMap.get(page.description) || [];
      existingDescs.push(page.path);
      descMap.set(page.description, existingDescs);

      // Title length check
      if (page.title.length > 60) {
        issues.push({
          type: 'warning',
          message: `Title too long (${page.title.length} chars, max 60)`,
          page: page.path
        });
      }

      // Description length check
      if (page.description.length > 160) {
        issues.push({
          type: 'warning',
          message: `Description too long (${page.description.length} chars, max 160)`,
          page: page.path
        });
      }

      if (page.description.length < 120) {
        issues.push({
          type: 'info',
          message: `Description could be longer (${page.description.length} chars, aim for 150-160)`,
          page: page.path
        });
      }

      // Keywords check
      if (page.keywords.length < 3) {
        issues.push({
          type: 'info',
          message: `Few keywords (${page.keywords.length}, recommend 3-5)`,
          page: page.path
        });
      }

      // Keyword stuffing detection in title and description
      const combinedText = `${page.title} ${page.description}`;
      const densityResults = analyzeKeywordDensity(combinedText, STUFFING_KEYWORDS);
      const stuffedKeywords = densityResults.filter(r => r.isStuffed);
      
      if (stuffedKeywords.length > 0) {
        keywordStuffingCount++;
        stuffedKeywords.forEach(kw => {
          issues.push({
            type: 'warning',
            message: `Keyword stuffing detected: "${kw.keyword}" appears ${kw.count} times (${kw.density.toFixed(1)}% density)`,
            page: page.path
          });
        });
      }
    });

    // Check for duplicates
    titleMap.forEach((paths, title) => {
      if (paths.length > 1) {
        issues.push({
          type: 'error',
          message: `Duplicate title found on ${paths.length} pages: "${title.substring(0, 50)}..."`,
          page: paths.join(', ')
        });
      }
    });

    descMap.forEach((paths, desc) => {
      if (paths.length > 1) {
        issues.push({
          type: 'error',
          message: `Duplicate description on ${paths.length} pages`,
          page: paths.join(', ')
        });
      }
    });

    return {
      issues,
      stats: {
        totalPages: allPages.length + tnLocationsCount,
        staticPages: Object.keys(pageSEO).length,
        routePages: allRoutes.length,
        localityPages: chennaiLocalities.length,
        tnLocationPages: tnLocationsCount,
        errors: issues.filter(i => i.type === 'error').length,
        warnings: issues.filter(i => i.type === 'warning').length,
        infos: issues.filter(i => i.type === 'info').length,
        keywordStuffing: keywordStuffingCount
      }
    };
  }, [allPages, tnLocationsCount]);

  // Filter pages by search
  const filteredPages = useMemo(() => {
    if (!searchQuery) return allPages.slice(0, 20);
    return allPages.filter(page => 
      page.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.title.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 50);
  }, [allPages, searchQuery]);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  return (
    <div className="space-y-4">
      {/* Summary Stats */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">SEO Validation Dashboard</CardTitle>
            </div>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
          <CardDescription>
            Monitor meta tags, detect duplicates, and validate SEO across all {seoAnalysis.stats.totalPages}+ pages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
              <p className="text-2xl font-bold text-primary">{seoAnalysis.stats.totalPages}</p>
              <p className="text-xs text-muted-foreground">Total Pages</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-2xl font-bold">{seoAnalysis.stats.staticPages}</p>
              <p className="text-xs text-muted-foreground">Static</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-2xl font-bold">{seoAnalysis.stats.routePages}</p>
              <p className="text-xs text-muted-foreground">Routes</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-2xl font-bold">{seoAnalysis.stats.localityPages}</p>
              <p className="text-xs text-muted-foreground">Localities</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <p className="text-2xl font-bold">{seoAnalysis.stats.tnLocationPages}</p>
              <p className="text-xs text-muted-foreground">TN Locations</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${seoAnalysis.stats.errors > 0 ? 'bg-red-500/10 border border-red-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}`}>
              <p className={`text-2xl font-bold ${seoAnalysis.stats.errors > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                {seoAnalysis.stats.errors}
              </p>
              <p className="text-xs text-muted-foreground">Errors</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${seoAnalysis.stats.warnings > 0 ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}`}>
              <p className={`text-2xl font-bold ${seoAnalysis.stats.warnings > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {seoAnalysis.stats.warnings}
              </p>
              <p className="text-xs text-muted-foreground">Warnings</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${seoAnalysis.stats.keywordStuffing > 0 ? 'bg-orange-500/10 border border-orange-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}`}>
              <p className={`text-2xl font-bold ${seoAnalysis.stats.keywordStuffing > 0 ? 'text-orange-600' : 'text-emerald-600'}`}>
                {seoAnalysis.stats.keywordStuffing}
              </p>
              <p className="text-xs text-muted-foreground">Stuffing</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues Section */}
      {seoAnalysis.issues.length > 0 && (
        <Collapsible open={expandedSection === 'issues'} onOpenChange={() => setExpandedSection(expandedSection === 'issues' ? null : 'issues')}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    <CardTitle className="text-lg">SEO Issues ({seoAnalysis.issues.length})</CardTitle>
                  </div>
                  {expandedSection === 'issues' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 max-h-64 overflow-y-auto">
                <div className="space-y-2">
                  {seoAnalysis.issues.slice(0, 20).map((issue, idx) => (
                    <div key={idx} className={`flex items-start gap-2 p-2 rounded-lg text-sm ${
                      issue.type === 'error' ? 'bg-red-500/10 text-red-700 dark:text-red-300' :
                      issue.type === 'warning' ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300' :
                      'bg-blue-500/10 text-blue-700 dark:text-blue-300'
                    }`}>
                      {issue.type === 'error' ? <XCircle className="h-4 w-4 flex-shrink-0 mt-0.5" /> :
                       issue.type === 'warning' ? <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" /> :
                       <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />}
                      <div>
                        <p className="font-medium">{issue.message}</p>
                        {issue.page && <p className="text-xs opacity-70 mt-0.5">{issue.page}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      )}

      {/* Page Browser */}
      <Collapsible open={expandedSection === 'pages'} onOpenChange={() => setExpandedSection(expandedSection === 'pages' ? null : 'pages')}>
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Page Meta Tags Browser</CardTitle>
                </div>
                {expandedSection === 'pages' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search pages by path or title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>

              <div className="rounded-md border max-h-80 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Path</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead className="w-[80px]">Type</TableHead>
                      <TableHead className="w-[60px]">Len</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPages.map((page, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-mono text-xs">
                          <a 
                            href={`${siteConfig.siteUrl}${page.path}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-primary"
                          >
                            {page.path.length > 25 ? page.path.substring(0, 25) + '...' : page.path}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell className="text-xs">
                          <span className={page.title.length > 60 ? 'text-amber-600' : ''}>
                            {page.title.length > 50 ? page.title.substring(0, 50) + '...' : page.title}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">
                            {page.type}
                          </Badge>
                        </TableCell>
                        <TableCell className={`text-xs ${page.title.length > 60 ? 'text-amber-600 font-medium' : 'text-muted-foreground'}`}>
                          {page.title.length}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Showing {filteredPages.length} of {allPages.length} pages (TN locations loaded from database)
              </p>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
};

export default SEOValidator;
