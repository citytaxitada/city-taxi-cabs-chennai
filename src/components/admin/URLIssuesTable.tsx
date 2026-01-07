import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Link2, 
  Search, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Wrench
} from 'lucide-react';
import { pageSEO, siteConfig } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface URLIssue {
  url: string;
  title: string;
  issues: {
    type: 'error' | 'warning' | 'info';
    message: string;
    fix?: string;
  }[];
  pageType: string;
}

const URLIssuesTable = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [showOnlyIssues, setShowOnlyIssues] = useState(true);

  const urlAnalysis = useMemo(() => {
    const issues: URLIssue[] = [];

    // Analyze static pages
    Object.entries(pageSEO).forEach(([key, data]) => {
      const pathMap: Record<string, string> = {
        home: '/',
        services: '/services',
        about: '/about',
        contact: '/contact',
        tariff: '/tariff',
        airportTransfers: '/airport-transfers',
        routes: '/routes',
      };
      
      const url = pathMap[key] || `/${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      const pageIssues: URLIssue['issues'] = [];

      if (data.title.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${data.title.length} chars (max 60)`,
          fix: data.title.substring(0, 57) + '...'
        });
      }

      if (data.description.length > 160) {
        pageIssues.push({
          type: 'warning',
          message: `Description ${data.description.length} chars (max 160)`,
          fix: data.description.substring(0, 157) + '...'
        });
      }

      if (data.keywords.length < 3) {
        pageIssues.push({
          type: 'info',
          message: `Only ${data.keywords.length} keywords (recommend 3-5)`
        });
      }

      issues.push({
        url,
        title: data.title,
        issues: pageIssues,
        pageType: 'static'
      });
    });

    // Analyze route pages
    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      const pageIssues: URLIssue['issues'] = [];

      if (title.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${title.length} chars (max 60)`,
          fix: `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | City Cabs`
        });
      }

      issues.push({
        url: `/routes/${route.id}`,
        title,
        issues: pageIssues,
        pageType: 'route'
      });
    });

    // Analyze locality pages
    chennaiLocalities.forEach(locality => {
      const title = `Cab Service in ${locality.name}, Chennai | Airport & Outstation Taxi`;
      const pageIssues: URLIssue['issues'] = [];

      if (title.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${title.length} chars (max 60)`,
          fix: `Cab in ${locality.name}, Chennai | City Cabs`
        });
      }

      issues.push({
        url: `/locations/${locality.slug}`,
        title,
        issues: pageIssues,
        pageType: 'locality'
      });
    });

    return issues;
  }, []);

  const filteredUrls = useMemo(() => {
    let filtered = urlAnalysis;

    if (showOnlyIssues) {
      filtered = filtered.filter(u => u.issues.length > 0);
    }

    if (searchQuery) {
      filtered = filtered.filter(u => 
        u.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.slice(0, 50);
  }, [urlAnalysis, searchQuery, showOnlyIssues]);

  const issueCount = urlAnalysis.filter(u => u.issues.length > 0).length;
  const errorCount = urlAnalysis.reduce((sum, u) => sum + u.issues.filter(i => i.type === 'error').length, 0);
  const warningCount = urlAnalysis.reduce((sum, u) => sum + u.issues.filter(i => i.type === 'warning').length, 0);

  return (
    <Collapsible open={expanded} onOpenChange={setExpanded}>
      <Card>
        <CollapsibleTrigger asChild>
          <CardHeader className="pb-3 cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Link2 className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-lg">URL-Specific Issues</CardTitle>
                  <CardDescription className="text-xs">
                    {issueCount} pages with issues • {warningCount} warnings • {errorCount} errors
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {issueCount > 0 && (
                  <Badge variant={errorCount > 0 ? "destructive" : "secondary"}>
                    {issueCount} issues
                  </Badge>
                )}
                {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="pt-0 space-y-4">
            {/* Filters */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search URLs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9"
                />
              </div>
              <Button 
                variant={showOnlyIssues ? "default" : "outline"} 
                size="sm"
                onClick={() => setShowOnlyIssues(!showOnlyIssues)}
              >
                {showOnlyIssues ? 'Issues Only' : 'Show All'}
              </Button>
            </div>

            {/* Table */}
            <div className="rounded-md border max-h-72 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[180px]">URL</TableHead>
                    <TableHead>Issue</TableHead>
                    <TableHead className="w-[80px]">Type</TableHead>
                    <TableHead className="w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUrls.map((page, idx) => (
                    page.issues.length > 0 ? (
                      page.issues.map((issue, issueIdx) => (
                        <TableRow key={`${idx}-${issueIdx}`}>
                          {issueIdx === 0 && (
                            <TableCell 
                              className="font-mono text-xs align-top"
                              rowSpan={page.issues.length}
                            >
                              <a 
                                href={`${siteConfig.siteUrl}${page.url}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 hover:text-primary"
                              >
                                {page.url.length > 22 ? page.url.substring(0, 22) + '...' : page.url}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </TableCell>
                          )}
                          <TableCell className="text-xs">
                            <div className="flex items-start gap-1.5">
                              {issue.type === 'error' ? (
                                <XCircle className="h-3.5 w-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                              ) : issue.type === 'warning' ? (
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                              )}
                              <span>{issue.message}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`text-[10px] ${
                                issue.type === 'error' ? 'border-red-500/50 text-red-600' :
                                issue.type === 'warning' ? 'border-amber-500/50 text-amber-600' :
                                'border-blue-500/50 text-blue-600'
                              }`}
                            >
                              {page.pageType}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {issue.fix && (
                              <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                                <Wrench className="h-3 w-3 mr-1" />
                                Fix
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : !showOnlyIssues && (
                      <TableRow key={idx}>
                        <TableCell className="font-mono text-xs">
                          <a 
                            href={`${siteConfig.siteUrl}${page.url}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-primary"
                          >
                            {page.url.length > 22 ? page.url.substring(0, 22) + '...' : page.url}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell className="text-xs text-emerald-600">
                          <div className="flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            No issues
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">{page.pageType}</Badge>
                        </TableCell>
                        <TableCell>-</TableCell>
                      </TableRow>
                    )
                  ))}
                </TableBody>
              </Table>
            </div>

            <p className="text-xs text-muted-foreground">
              Showing {filteredUrls.length} of {showOnlyIssues ? issueCount : urlAnalysis.length} pages
            </p>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default URLIssuesTable;