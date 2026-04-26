import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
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
  ChevronUp,
  Edit2,
  Sparkles,
  Trash2,
  Loader2,
  Save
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from 'sonner';

interface SEOIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  page?: string;
  pageType?: string;
  fixable?: boolean;
  suggestedFix?: string;
}

interface PageSEOData {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  type: 'static' | 'route' | 'locality' | 'tn-location';
  pageKey?: string;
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
// Uses count-based thresholds (not density) since title+description is short text
const analyzeKeywordDensity = (text: string, keywords: string[]): KeywordDensityResult[] => {
  const wordCount = text.split(/\s+/).length;
  return keywords.map(keyword => {
    const regex = new RegExp(keyword, 'gi');
    const matches = text.match(regex);
    const count = matches ? matches.length : 0;
    const density = (count / wordCount) * 100;
    // For short text (<40 words), use count threshold only: 4+ is stuffed
    // For longer text, use density: >2.5% with 4+ occurrences is stuffed
    const isStuffed = wordCount < 40
      ? count >= 4
      : (density > 2.5 && count >= 4) || count > 5;
    return { keyword, count, density, isStuffed };
  }).filter(r => r.count > 0);
};

const SEOValidator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tnLocationsCount, setTnLocationsCount] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>('summary');
  const [selectedIssues, setSelectedIssues] = useState<Set<string>>(new Set());
  const [fixingIssue, setFixingIssue] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentIssue, setCurrentIssue] = useState<SEOIssue | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [fixingBatch, setFixingBatch] = useState(false);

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
        type: 'static',
        pageKey: key
      });
    });

    // Route pages
    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab ₹${route.sedanFare.min} | ${route.distanceDisplay}`;
      pages.push({
        path: `/routes/${route.id}`,
        title,
        description: `Chennai to ${route.to} cab from ₹${route.sedanFare.min}. ${route.distanceDisplay}, ${route.duration} drive. One-way drop & round trip. Sedan, SUV, Tempo Traveller. Toll extra. Safe drivers. Book now!`,
        keywords: [`Chennai to ${route.to} cab`, `${route.to} taxi from Chennai`, `${route.to} one way cab`, `${route.to} drop taxi`, `${route.to} fare`],
        type: 'route',
        pageKey: route.id
      });
    });

    // Chennai localities — must mirror live LocalityPage.tsx (path `/chennai/{slug}`,
    // title template `Cab in {shortName} Chennai | City Cabs`).
    chennaiLocalities.forEach(locality => {
      const shortName = locality.name.includes('(') ? locality.name.split('(')[0].trim() : locality.name;
      const title = `Cab in ${shortName} Chennai | City Cabs`;
      pages.push({
        path: `/chennai/${locality.slug}`,
        title,
        description: `Reliable rides from ${locality.name}. Airport transfers, outstation to Tirupati, Pondicherry, Bangalore. Doorstep pickup, 24/7. Call +91 8428297982.`,
        keywords: [`${locality.name} cab service`, `taxi ${locality.name} Chennai`, `${locality.name} airport cab`, `outstation from ${locality.name}`, `${locality.name} drop taxi`],
        type: 'locality',
        pageKey: locality.slug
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
    let issueId = 0;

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
          id: `issue-${issueId++}`,
          type: 'warning',
          message: `Title too long (${page.title.length} chars, max 60)`,
          page: page.path,
          pageType: page.type,
          fixable: true,
          suggestedFix: page.title.substring(0, 57) + '...'
        });
      }

      // Description length check
      if (page.description.length > 160) {
        issues.push({
          id: `issue-${issueId++}`,
          type: 'warning',
          message: `Description too long (${page.description.length} chars, max 160)`,
          page: page.path,
          pageType: page.type,
          fixable: true,
          suggestedFix: page.description.substring(0, 157) + '...'
        });
      }

      if (page.description.length < 120) {
        issues.push({
          id: `issue-${issueId++}`,
          type: 'info',
          message: `Description could be longer (${page.description.length} chars, aim for 150-160)`,
          page: page.path,
          pageType: page.type,
          fixable: true
        });
      }

      // Keywords check
      if (page.keywords.length < 3) {
        issues.push({
          id: `issue-${issueId++}`,
          type: 'info',
          message: `Few keywords (${page.keywords.length}, recommend 3-5)`,
          page: page.path,
          pageType: page.type,
          fixable: false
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
            id: `issue-${issueId++}`,
            type: 'warning',
            message: `Keyword stuffing: "${kw.keyword}" appears ${kw.count}x (${kw.density.toFixed(1)}%)`,
            page: page.path,
            pageType: page.type,
            fixable: true
          });
        });
      }
    });

    // Check for duplicates
    titleMap.forEach((paths, title) => {
      if (paths.length > 1) {
        issues.push({
          id: `issue-${issueId++}`,
          type: 'error',
          message: `Duplicate title on ${paths.length} pages: "${title.substring(0, 40)}..."`,
          page: paths.join(', '),
          fixable: true
        });
      }
    });

    descMap.forEach((paths, desc) => {
      if (paths.length > 1) {
        issues.push({
          id: `issue-${issueId++}`,
          type: 'error',
          message: `Duplicate description on ${paths.length} pages`,
          page: paths.join(', '),
          fixable: true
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

  // Filter issues by search
  const filteredIssues = useMemo(() => {
    if (!searchQuery) return seoAnalysis.issues;
    return seoAnalysis.issues.filter(issue => 
      issue.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (issue.page && issue.page.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [seoAnalysis.issues, searchQuery]);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  const toggleIssueSelection = (issueId: string) => {
    const newSelected = new Set(selectedIssues);
    if (newSelected.has(issueId)) {
      newSelected.delete(issueId);
    } else {
      newSelected.add(issueId);
    }
    setSelectedIssues(newSelected);
  };

  const selectAllFixable = () => {
    const fixable = new Set<string>();
    filteredIssues.forEach(issue => {
      if (issue.fixable) {
        fixable.add(issue.id);
      }
    });
    setSelectedIssues(fixable);
  };

  const handleAIFix = async (issue: SEOIssue) => {
    if (!issue.page) return;
    
    setFixingIssue(issue.id);
    
    try {
      const page = allPages.find(p => p.path === issue.page?.split(',')[0]?.trim());
      if (!page) throw new Error('Page not found');

      let fixType = 'title';
      let prompt = '';

      if (issue.message.includes('Title')) {
        fixType = 'title';
        prompt = `Rewrite this meta title to be under 60 characters while keeping the main keywords. Focus on Chennai cab service. Current: "${page.title}"`;
      } else if (issue.message.includes('Description')) {
        fixType = 'description';
        prompt = `Rewrite this meta description to be between 150-160 characters while keeping the main keywords. Current: "${page.description}"`;
      } else if (issue.message.includes('stuffing')) {
        fixType = 'description';
        prompt = `Rewrite this content to reduce keyword density while maintaining SEO value. Avoid repeating: "${issue.message.match(/"([^"]+)"/)?.[1]}". Current: "${page.title} ${page.description}"`;
      }

      const { data, error } = await supabase.functions.invoke('generate-location-content', {
        body: {
          district: 'Chennai',
          cityTown: page.pageKey || 'Chennai',
          generateType: 'seo',
          customPrompt: prompt
        }
      });

      if (error) {
        // Check for rate limit or quota errors
        const errorMessage = error.message?.toLowerCase() || '';
        if (errorMessage.includes('429') || errorMessage.includes('rate limit')) {
          throw new Error('RATE_LIMIT');
        }
        if (errorMessage.includes('quota') || errorMessage.includes('resource_exhausted')) {
          throw new Error('QUOTA_EXHAUSTED');
        }
        throw error;
      }

      // Preferred path: function returns 200 with { success:false, errorType, retryAfter }
      if (data?.success === false) {
        if (data.errorType === 'quota_exhausted') {
          throw new Error('QUOTA_EXHAUSTED');
        }
        if (data.errorType === 'rate_limit' || data.retryAfter) {
          const seconds = typeof data.retryAfter === 'number' ? data.retryAfter : 60;
          const e: any = new Error('RATE_LIMIT');
          e.retryAfter = seconds;
          throw e;
        }
        throw new Error(data.error || 'AI fix failed');
      }

      const fixedContent = fixType === 'title' 
        ? data?.data?.meta_title || issue.suggestedFix 
        : data?.data?.meta_description || issue.suggestedFix;

      // Save to database
      await supabase.from('seo_fixes').upsert({
        page_path: page.path,
        page_type: page.type,
        page_key: page.pageKey,
        original_title: page.title,
        fixed_title: fixType === 'title' ? fixedContent : null,
        original_description: page.description,
        fixed_description: fixType === 'description' ? fixedContent : null,
        fix_type: `ai-${fixType}`,
        is_active: true
      }, { onConflict: 'page_path' });

      toast.success(`AI fix applied: ${fixedContent?.substring(0, 50)}...`);
    } catch (error: any) {
      console.error('AI fix error:', error);
      if (error.message === 'RATE_LIMIT') {
        const secs = typeof error.retryAfter === 'number' ? error.retryAfter : 60;
        toast.warning(`Gemini rate limit hit. Wait ~${secs}s and retry.`, {
          duration: 5000,
          description: 'Free tier: 15 requests/min, 1,500/day'
        });
      } else if (error.message === 'QUOTA_EXHAUSTED') {
        toast.error('Gemini daily quota exhausted (1,500 requests). Try tomorrow.', {
          duration: 10000
        });
      } else {
        toast.error('AI fix failed');
      }
    } finally {
      setFixingIssue(null);
    }
  };

  const handleEditIssue = (issue: SEOIssue) => {
    setCurrentIssue(issue);
    const page = allPages.find(p => p.path === issue.page?.split(',')[0]?.trim());
    if (page) {
      setEditTitle(page.title);
      setEditDescription(page.description);
    }
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!currentIssue?.page) return;

    try {
      const pagePath = currentIssue.page.split(',')[0].trim();
      const page = allPages.find(p => p.path === pagePath);
      
      if (!page) throw new Error('Page not found');

      await supabase.from('seo_fixes').upsert({
        page_path: page.path,
        page_type: page.type,
        page_key: page.pageKey,
        original_title: page.title,
        fixed_title: editTitle !== page.title ? editTitle : null,
        original_description: page.description,
        fixed_description: editDescription !== page.description ? editDescription : null,
        fix_type: 'manual-edit',
        is_active: true
      }, { onConflict: 'page_path' });

      toast.success('Changes saved!');
      setEditDialogOpen(false);
    } catch (error) {
      toast.error('Failed to save');
    }
  };

  const handleBatchAIFix = async () => {
    if (selectedIssues.size === 0) {
      toast.error('No issues selected');
      return;
    }

    setFixingBatch(true);
    let fixed = 0;
    let failed = 0;
    let quotaExhausted = false;

    for (const issueId of selectedIssues) {
      if (quotaExhausted) break;
      
      const issue = seoAnalysis.issues.find(i => i.id === issueId);
      if (issue?.fixable) {
        try {
          await handleAIFix(issue);
          fixed++;
          // Add delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 4000));
        } catch (error: any) {
          if (error.message === 'QUOTA_EXHAUSTED') {
            quotaExhausted = true;
            toast.error('Gemini daily quota exhausted. Stopping batch.', { duration: 10000 });
          }
          failed++;
        }
      }
    }

    setFixingBatch(false);
    setSelectedIssues(new Set());
    
    if (quotaExhausted) {
      toast.warning(`Fixed ${fixed} before quota hit. Try again tomorrow.`);
    } else if (failed > 0) {
      toast.warning(`Fixed ${fixed}, failed ${failed}`);
    } else if (fixed > 0) {
      toast.success(`Fixed ${fixed} issues!`);
    }
  };

  const handleDeleteIgnore = async (issue: SEOIssue) => {
    // Log ignored issues
    await supabase.from('seo_tool_logs').insert({
      tool_name: 'seo_validator',
      action: 'ignore_issue',
      status: 'success',
      response_data: { issue: issue.message, page: issue.page }
    });
    toast.success('Issue marked as ignored');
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

      {/* Issues Section with Actions */}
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
              <CardContent className="pt-0 space-y-4">
                {/* Actions Bar */}
                <div className="flex gap-2 flex-wrap">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search issues..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 h-9"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={selectAllFixable}
                  >
                    Select All Fixable
                  </Button>
                  {selectedIssues.size > 0 && (
                    <Button
                      size="sm"
                      onClick={handleBatchAIFix}
                      disabled={fixingBatch}
                    >
                      {fixingBatch ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-1" />
                      )}
                      AI Fix Selected ({selectedIssues.size})
                    </Button>
                  )}
                </div>

                {/* Issues Table */}
                <div className="rounded-md border max-h-80 overflow-y-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[40px]"></TableHead>
                        <TableHead className="w-[60px]">Type</TableHead>
                        <TableHead>Issue</TableHead>
                        <TableHead className="w-[150px]">Page</TableHead>
                        <TableHead className="w-[140px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredIssues.slice(0, 50).map((issue) => (
                        <TableRow key={issue.id}>
                          <TableCell>
                            {issue.fixable && (
                              <Checkbox
                                checked={selectedIssues.has(issue.id)}
                                onCheckedChange={() => toggleIssueSelection(issue.id)}
                              />
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline"
                              className={`text-[10px] ${
                                issue.type === 'error' ? 'border-red-500/50 text-red-600 bg-red-500/10' :
                                issue.type === 'warning' ? 'border-amber-500/50 text-amber-600 bg-amber-500/10' :
                                'border-blue-500/50 text-blue-600 bg-blue-500/10'
                              }`}
                            >
                              {issue.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="flex items-start gap-1.5">
                              {issue.type === 'error' ? <XCircle className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" /> :
                               issue.type === 'warning' ? <AlertTriangle className="h-3.5 w-3.5 text-amber-500 flex-shrink-0 mt-0.5" /> :
                               <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 flex-shrink-0 mt-0.5" />}
                              <span>{issue.message}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-xs font-mono text-muted-foreground">
                            {issue.page && (
                              issue.page.length > 25 
                                ? issue.page.substring(0, 25) + '...' 
                                : issue.page
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2"
                                onClick={() => handleEditIssue(issue)}
                                title="Edit"
                              >
                                <Edit2 className="h-3 w-3" />
                              </Button>
                              {issue.fixable && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-6 px-2"
                                  onClick={() => handleAIFix(issue)}
                                  disabled={fixingIssue === issue.id}
                                  title="AI Fix"
                                >
                                  {fixingIssue === issue.id ? (
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                  ) : (
                                    <Sparkles className="h-3 w-3" />
                                  )}
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 px-2 text-muted-foreground hover:text-destructive"
                                onClick={() => handleDeleteIgnore(issue)}
                                title="Ignore"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <p className="text-xs text-muted-foreground">
                  Showing {Math.min(50, filteredIssues.length)} of {filteredIssues.length} issues
                </p>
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

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit SEO Meta Tags</DialogTitle>
            <DialogDescription>
              Page: {currentIssue?.page?.split(',')[0]?.trim()}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Textarea
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={`min-h-[60px] ${editTitle.length > 60 ? 'border-amber-500' : ''}`}
              />
              <p className={`text-xs ${editTitle.length > 60 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                {editTitle.length}/60 characters
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className={`min-h-[80px] ${editDescription.length > 160 ? 'border-amber-500' : editDescription.length < 120 ? 'border-blue-500' : 'border-emerald-500'}`}
              />
              <p className={`text-xs ${editDescription.length > 160 ? 'text-amber-600' : editDescription.length < 120 ? 'text-blue-600' : 'text-emerald-600'}`}>
                {editDescription.length}/160 characters {editDescription.length < 120 && '(aim for 150-160)'}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SEOValidator;
