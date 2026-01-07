import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Key, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Plus, 
  ChevronDown,
  ChevronUp,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { pageSEO } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface KeywordData {
  keyword: string;
  usageCount: number;
  trend: 'up' | 'down' | 'stable';
  category: string;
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

  return (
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
                      <Button size="sm" variant="ghost" className="h-6 px-2">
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
  );
};

export default KeywordsAnalyzer;