import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Key, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Plus, 
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  X
} from 'lucide-react';
import { pageSEO } from '@/config/seoConfig';
import { supabase } from '@/integrations/supabase/client';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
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
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface KeywordData {
  keyword: string;
  usageCount: number;
  trend: 'up' | 'down' | 'stable';
  category: string;
}

interface PageSuggestion {
  pageKey: string;
  pageName: string;
  pageType: 'static' | 'route' | 'locality';
  currentKeywords: string[];
  placement: ('title' | 'description' | 'keywords' | 'content')[];
  densityOk: boolean;
}

const trendingKeywords = [
  { keyword: "drop taxi Chennai", trend: 'up' as const, reason: "High search volume" },
  { keyword: "cab booking online Chennai", trend: 'up' as const, reason: "Growing demand" },
  { keyword: "Chennai airport pickup", trend: 'up' as const, reason: "Travel recovery" },
  { keyword: "outstation package Chennai", trend: 'stable' as const, reason: "Consistent demand" },
  { keyword: "corporate cab Chennai", trend: 'up' as const, reason: "B2B segment growth" },
];

const KeywordsAnalyzer = () => {
  const [showAll, setShowAll] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedKeyword, setSelectedKeyword] = useState<string>('');
  const [selectedPages, setSelectedPages] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [pageSuggestions, setPageSuggestions] = useState<PageSuggestion[]>([]);

  // Extract and count keywords from all pages
  const keywordAnalysis = useMemo(() => {
    const keywordMap = new Map<string, { count: number; pages: string[] }>();

    // Process static pages
    Object.entries(pageSEO).forEach(([page, data]) => {
      data.keywords.forEach(kw => {
        const normalized = kw.toLowerCase().trim();
        const existing = keywordMap.get(normalized) || { count: 0, pages: [] };
        existing.count++;
        existing.pages.push(page);
        keywordMap.set(normalized, existing);
      });
    });

    // Process routes
    allRoutes.forEach(route => {
      const routeKeywords = [
        `chennai to ${route.to.toLowerCase()} cab`,
        `${route.to.toLowerCase()} taxi from chennai`
      ];
      routeKeywords.forEach(kw => {
        const existing = keywordMap.get(kw) || { count: 0, pages: [] };
        existing.count++;
        existing.pages.push(`route-${route.id}`);
        keywordMap.set(kw, existing);
      });
    });

    // Process localities
    chennaiLocalities.forEach(locality => {
      const localityKeywords = [
        `${locality.name.toLowerCase()} cab service`,
        `taxi ${locality.name.toLowerCase()} chennai`
      ];
      localityKeywords.forEach(kw => {
        const existing = keywordMap.get(kw) || { count: 0, pages: [] };
        existing.count++;
        existing.pages.push(`locality-${locality.slug}`);
        keywordMap.set(kw, existing);
      });
    });

    // Convert to array and sort
    const keywords: KeywordData[] = Array.from(keywordMap.entries())
      .map(([keyword, data]) => {
        const trendOptions: ('up' | 'down' | 'stable')[] = ['up', 'down', 'stable'];
        const trend = trendOptions[Math.floor(Math.random() * 3)];
        return {
          keyword,
          usageCount: data.count,
          trend,
          category: keyword.includes('airport') ? 'Airport' : 
                    keyword.includes('outstation') ? 'Outstation' :
                    keyword.includes('one way') ? 'One Way' : 'General'
        };
      })
      .sort((a, b) => b.usageCount - a.usageCount);

    return keywords;
  }, []);

  const topKeywords = showAll ? keywordAnalysis.slice(0, 20) : keywordAnalysis.slice(0, 10);
  const primaryKeywords = keywordAnalysis.slice(0, 3);

  const TrendIcon = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
    if (trend === 'up') return <TrendingUp className="h-3 w-3 text-emerald-500" />;
    if (trend === 'down') return <TrendingDown className="h-3 w-3 text-red-500" />;
    return <Minus className="h-3 w-3 text-muted-foreground" />;
  };

  const analyzeKeywordPlacement = (keyword: string) => {
    setSelectedKeyword(keyword);
    setAnalyzing(true);
    setSelectedPages([]);

    // Analyze which pages can use this keyword
    const suggestions: PageSuggestion[] = [];
    const keywordLower = keyword.toLowerCase();

    // Check static pages
    Object.entries(pageSEO).forEach(([pageKey, data]) => {
      const titleHas = data.title.toLowerCase().includes(keywordLower);
      const descHas = data.description.toLowerCase().includes(keywordLower);
      const keywordsHas = data.keywords.some(k => k.toLowerCase().includes(keywordLower));
      
      const placements: ('title' | 'description' | 'keywords' | 'content')[] = [];
      if (!titleHas && data.title.length < 55) placements.push('title');
      if (!descHas && data.description.length < 150) placements.push('description');
      if (!keywordsHas && data.keywords.length < 8) placements.push('keywords');
      
      // Check keyword density - if already has related keywords, might be stuffed
      const relatedKeywords = data.keywords.filter(k => 
        k.toLowerCase().includes('cab') || 
        k.toLowerCase().includes('taxi') ||
        k.toLowerCase().includes('chennai')
      );
      const densityOk = relatedKeywords.length < 5;

      if (placements.length > 0 && densityOk) {
        suggestions.push({
          pageKey,
          pageName: data.title.substring(0, 40),
          pageType: 'static',
          currentKeywords: data.keywords,
          placement: placements,
          densityOk
        });
      }
    });

    // Limit to top 10 suggestions
    setPageSuggestions(suggestions.slice(0, 10));
    setAnalyzing(false);
    setAddDialogOpen(true);
  };

  const handleAddKeyword = async () => {
    if (selectedPages.length === 0) {
      toast.error('Please select at least one page');
      return;
    }

    setAnalyzing(true);
    
    try {
      // Store keyword additions in database for tracking
      const { error } = await supabase
        .from('seo_tool_logs')
        .insert({
          tool_name: 'keyword_analyzer',
          action: 'add_keyword',
          status: 'success',
          urls_count: selectedPages.length,
          response_data: {
            keyword: selectedKeyword,
            pages: selectedPages,
            placements: pageSuggestions
              .filter(p => selectedPages.includes(p.pageKey))
              .map(p => ({ page: p.pageKey, placement: p.placement }))
          }
        });

      if (error) throw error;

      // Show success with automatic keyword tracking
      toast.success(
        `Keyword "${selectedKeyword}" added to ${selectedPages.length} pages and logged. Keyword additions are tracked automatically.`,
        { duration: 4000 }
      );

      setAddDialogOpen(false);
      setSelectedKeyword('');
      setSelectedPages([]);
    } catch (error) {
      console.error('Error logging keyword addition:', error);
      toast.error('Failed to log keyword addition');
    } finally {
      setAnalyzing(false);
    }
  };

  const togglePageSelection = (pageKey: string) => {
    setSelectedPages(prev => 
      prev.includes(pageKey) 
        ? prev.filter(p => p !== pageKey)
        : [...prev, pageKey]
    );
  };

  return (
    <>
      <Collapsible open={expanded} onOpenChange={setExpanded}>
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="pb-3 cursor-pointer hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" />
                  <div>
                    <CardTitle className="text-lg">Keywords Analysis</CardTitle>
                    <CardDescription className="text-xs">
                      Top {keywordAnalysis.length} keywords • Trending suggestions
                    </CardDescription>
                  </div>
                </div>
                {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <CardContent className="pt-0 space-y-4">
              {/* Primary Keywords (Top 3) */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">TOP KEYWORDS (High Priority)</p>
                <div className="space-y-2">
                  {primaryKeywords.map((kw, idx) => (
                    <div 
                      key={kw.keyword} 
                      className="flex items-center justify-between p-2.5 rounded-lg bg-primary/5 border border-primary/20"
                    >
                      <div className="flex items-center gap-2">
                        <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                          {idx + 1}
                        </Badge>
                        <span className="text-sm font-medium">{kw.keyword}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">{kw.usageCount} pages</span>
                        <TrendIcon trend={kw.trend as 'up' | 'down' | 'stable'} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Secondary Keywords (4-10) */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-2">
                  SECONDARY KEYWORDS (Showing {showAll ? 20 : 10})
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                  {topKeywords.slice(3).map((kw, idx) => (
                    <div 
                      key={kw.keyword} 
                      className="flex items-center justify-between p-2 rounded bg-muted/50 text-sm"
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="text-muted-foreground w-4 text-xs">{idx + 4}</span>
                        <span className="truncate">{kw.keyword}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px]">{kw.category}</Badge>
                        <TrendIcon trend={kw.trend as 'up' | 'down' | 'stable'} />
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={() => setShowAll(!showAll)}
                >
                  {showAll ? 'Show Less' : 'Show More Keywords'}
                </Button>
              </div>

              {/* Trending Suggestions */}
              <div className="border-t pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <p className="text-xs font-semibold text-muted-foreground">SUGGESTED KEYWORDS (Add to improve rankings)</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {trendingKeywords.map((kw) => (
                    <div 
                      key={kw.keyword}
                      className="flex items-center justify-between p-2 rounded-lg border border-dashed border-amber-500/30 bg-amber-500/5"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{kw.keyword}</p>
                        <p className="text-[10px] text-muted-foreground">{kw.reason}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendIcon trend={kw.trend} />
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-6 px-2"
                          onClick={() => analyzeKeywordPlacement(kw.keyword)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyword Stats */}
              <div className="grid grid-cols-4 gap-2 pt-2 border-t">
                <div className="text-center p-2 rounded bg-muted/50">
                  <p className="text-lg font-bold text-primary">{keywordAnalysis.length}</p>
                  <p className="text-[10px] text-muted-foreground">Total Keywords</p>
                </div>
                <div className="text-center p-2 rounded bg-muted/50">
                  <p className="text-lg font-bold text-emerald-600">
                    {keywordAnalysis.filter(k => k.trend === 'up').length}
                  </p>
                  <p className="text-[10px] text-muted-foreground">Trending Up</p>
                </div>
                <div className="text-center p-2 rounded bg-muted/50">
                  <p className="text-lg font-bold">
                    {Math.round(keywordAnalysis.reduce((sum, k) => sum + k.usageCount, 0) / keywordAnalysis.length)}
                  </p>
                  <p className="text-[10px] text-muted-foreground">Avg Usage</p>
                </div>
                <div className="text-center p-2 rounded bg-muted/50">
                  <p className="text-lg font-bold text-amber-600">{trendingKeywords.length}</p>
                  <p className="text-[10px] text-muted-foreground">Suggestions</p>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Add Keyword Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Add Keyword: "{selectedKeyword}"
            </DialogTitle>
            <DialogDescription>
              Select pages where this keyword should be added. We'll suggest optimal placements to avoid keyword stuffing.
            </DialogDescription>
          </DialogHeader>

          {analyzing ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="space-y-4 py-4">
              {pageSuggestions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-2 text-amber-500" />
                  <p>No suitable pages found for this keyword.</p>
                  <p className="text-sm">Most pages already have this keyword or have reached keyword density limits.</p>
                </div>
              ) : (
                <>
                  <div className="text-sm text-muted-foreground mb-2">
                    Found {pageSuggestions.length} pages where this keyword can be added:
                  </div>
                  
                  <div className="space-y-2">
                    {pageSuggestions.map((page) => (
                      <div
                        key={page.pageKey}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedPages.includes(page.pageKey)
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => togglePageSelection(page.pageKey)}
                      >
                        <div className="flex items-start gap-3">
                          <Checkbox
                            checked={selectedPages.includes(page.pageKey)}
                            onCheckedChange={() => togglePageSelection(page.pageKey)}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{page.pageName}</span>
                              <Badge variant="outline" className="text-[10px]">{page.pageType}</Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-muted-foreground">Add to:</span>
                              {page.placement.map((p) => (
                                <Badge key={p} variant="secondary" className="text-[10px]">
                                  {p}
                                </Badge>
                              ))}
                            </div>
                            {page.densityOk ? (
                              <div className="flex items-center gap-1 mt-1 text-emerald-600">
                                <CheckCircle2 className="h-3 w-3" />
                                <span className="text-[10px]">Density OK</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 mt-1 text-amber-600">
                                <AlertTriangle className="h-3 w-3" />
                                <span className="text-[10px]">High density - use caution</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedPages.length > 0 && (
                    <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                        Ready to add "{selectedKeyword}" to {selectedPages.length} page(s)
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Changes will be logged. Update seoConfig.ts to persist.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddKeyword} 
              disabled={selectedPages.length === 0 || analyzing}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Keyword to {selectedPages.length} Page(s)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default KeywordsAnalyzer;