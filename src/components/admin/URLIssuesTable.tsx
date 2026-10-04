import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Link2, 
  Search, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Wrench,
  Loader2,
  Sparkles,
  Check,
  Edit2,
  Save,
  X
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface URLIssue {
  url: string;
  title: string;
  description: string;
  issues: {
    type: 'error' | 'warning' | 'info';
    message: string;
    fix?: string;
    fixType?: 'truncate' | 'ai-rewrite' | 'add-keywords';
  }[];
  pageType: string;
  pageKey?: string;
}

interface SEOFix {
  id: string;
  page_path: string;
  fixed_title: string | null;
  fixed_description: string | null;
  added_keywords: string[] | null;
  is_active: boolean;
}

const URLIssuesTable = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [showOnlyIssues, setShowOnlyIssues] = useState(true);
  const [selectedIssues, setSelectedIssues] = useState<Set<string>>(new Set());
  const [fixing, setFixing] = useState<string | null>(null);
  const [fixingBatch, setFixingBatch] = useState(false);
  const [fixPreviewOpen, setFixPreviewOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentFix, setCurrentFix] = useState<{ 
    original: string; 
    fixed: string; 
    type: string;
    page: URLIssue | null;
    field: 'title' | 'description';
  } | null>(null);
  const [editValue, setEditValue] = useState('');
  const [appliedFixes, setAppliedFixes] = useState<Map<string, SEOFix>>(new Map());

  // Load applied fixes from database
  useEffect(() => {
    const loadAppliedFixes = async () => {
      const { data, error } = await supabase
        .from('seo_fixes')
        .select('*')
        .eq('is_active', true);
      
      if (data && !error) {
        const fixMap = new Map<string, SEOFix>();
        data.forEach(fix => fixMap.set(fix.page_path, fix as SEOFix));
        setAppliedFixes(fixMap);
      }
    };
    loadAppliedFixes();
  }, []);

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

      // Check if fix is already applied
      const existingFix = appliedFixes.get(url);
      const effectiveTitle = existingFix?.fixed_title || data.title;
      const effectiveDesc = existingFix?.fixed_description || data.description;

      if (effectiveTitle.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${effectiveTitle.length} chars (max 60)`,
          fix: effectiveTitle.substring(0, 57) + '...',
          fixType: 'truncate'
        });
      }

      if (effectiveDesc.length > 160) {
        pageIssues.push({
          type: 'warning',
          message: `Description ${effectiveDesc.length} chars (max 160)`,
          fix: effectiveDesc.substring(0, 157) + '...',
          fixType: 'ai-rewrite'
        });
      }

      if (data.keywords.length < 3) {
        pageIssues.push({
          type: 'info',
          message: `Only ${data.keywords.length} keywords (recommend 3-5)`,
          fixType: 'add-keywords'
        });
      }

      issues.push({
        url,
        title: effectiveTitle,
        description: effectiveDesc,
        issues: pageIssues,
        pageType: 'static',
        pageKey: key
      });
    });

    // Analyze route pages
    allRoutes.forEach(route => {
      const url = `/routes/${route.id}`;
      const existingFix = appliedFixes.get(url);
      const defaultTitle = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      const defaultDesc = `Book Chennai to ${route.to} cab for ₹${route.sedanFare.min}. ${route.distanceDisplay} journey in ${route.duration}.`;
      
      const effectiveTitle = existingFix?.fixed_title || defaultTitle;
      const effectiveDesc = existingFix?.fixed_description || defaultDesc;
      const pageIssues: URLIssue['issues'] = [];

      if (effectiveTitle.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${effectiveTitle.length} chars (max 60)`,
          fix: `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | City Cabs`,
          fixType: 'truncate'
        });
      }

      issues.push({
        url,
        title: effectiveTitle,
        description: effectiveDesc,
        issues: pageIssues,
        pageType: 'route',
        pageKey: route.id
      });
    });

    // Analyze locality pages
    chennaiLocalities.forEach(locality => {
      const url = `/locations/${locality.slug}`;
      const existingFix = appliedFixes.get(url);
      const shortName = locality.name.includes('(') ? locality.name.split('(')[0].trim() : locality.name;
      const defaultTitle = `Cab in ${shortName}, Chennai | Airport & Outstation`;
      const defaultDesc = `Book reliable cab service in ${shortName}, Chennai. Airport transfers, outstation trips.`;
      
      const effectiveTitle = existingFix?.fixed_title || defaultTitle;
      const effectiveDesc = existingFix?.fixed_description || defaultDesc;
      const pageIssues: URLIssue['issues'] = [];

      if (effectiveTitle.length > 60) {
        pageIssues.push({
          type: 'warning',
          message: `Title ${effectiveTitle.length} chars (max 60)`,
          fix: `Cab in ${locality.name}, Chennai | City Cabs`,
          fixType: 'truncate'
        });
      }

      issues.push({
        url,
        title: effectiveTitle,
        description: effectiveDesc,
        issues: pageIssues,
        pageType: 'locality',
        pageKey: locality.slug
      });
    });

    return issues;
  }, [appliedFixes]);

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

  const saveFix = async (page: URLIssue, fixedTitle?: string, fixedDesc?: string, fixType?: string) => {
    try {
      const existingFix = appliedFixes.get(page.url);
      
      const fixData = {
        page_path: page.url,
        page_type: page.pageType,
        page_key: page.pageKey,
        original_title: page.title,
        fixed_title: fixedTitle || existingFix?.fixed_title || null,
        original_description: page.description,
        fixed_description: fixedDesc || existingFix?.fixed_description || null,
        fix_type: fixType || 'manual-edit',
        is_active: true
      };

      const { data, error } = await supabase
        .from('seo_fixes')
        .upsert(fixData, { onConflict: 'page_path' })
        .select()
        .single();

      if (error) throw error;

      // Update local state
      setAppliedFixes(prev => {
        const newMap = new Map(prev);
        newMap.set(page.url, data as SEOFix);
        return newMap;
      });

      return true;
    } catch (error) {
      console.error('Save fix error:', error);
      throw error;
    }
  };

  const handleFix = async (page: URLIssue, issue: URLIssue['issues'][0], issueIdx: number) => {
    const fixKey = `${page.url}-${issueIdx}`;
    setFixing(fixKey);

    try {
      if (issue.fixType === 'truncate' && issue.fix) {
        setCurrentFix({
          original: page.title,
          fixed: issue.fix,
          type: 'Title Truncation',
          page,
          field: 'title'
        });
        setEditValue(issue.fix);
        setFixPreviewOpen(true);
      } else if (issue.fixType === 'ai-rewrite') {
        toast.info('Generating AI description...', { duration: 2000 });
        
        const { data, error } = await supabase.functions.invoke('generate-location-content', {
          body: {
            district: 'Chennai',
            cityTown: page.pageKey,
            generateType: 'seo',
            customPrompt: `Rewrite this meta description to be under 160 characters while keeping the main keywords. Current: "${page.description}"`
          }
        });

        if (error) throw error;

        const newDescription = data?.data?.meta_description || page.description.substring(0, 157) + '...';
        
        setCurrentFix({
          original: page.description,
          fixed: newDescription,
          type: 'AI Rewritten Description',
          page,
          field: 'description'
        });
        setEditValue(newDescription);
        setFixPreviewOpen(true);
      } else if (issue.fixType === 'add-keywords') {
        const suggestedKeywords = [
          'outstation cab Chennai',
          'one way taxi',
          '24/7 cab service',
          'airport transfer Chennai',
          'drop taxi Chennai'
        ];

        toast.info(
          `Suggested keywords for ${page.url}:\n${suggestedKeywords.slice(0, 3).join(', ')}`,
          { duration: 5000 }
        );
      }
    } catch (error) {
      console.error('Fix error:', error);
      toast.error(`Failed to fix: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setFixing(null);
    }
  };

  const handleApplyFix = async () => {
    if (!currentFix?.page) return;

    try {
      if (currentFix.field === 'title') {
        await saveFix(currentFix.page, editValue, undefined, 'title-truncate');
      } else {
        await saveFix(currentFix.page, undefined, editValue, 'description-rewrite');
      }
      
      toast.success('Fix saved to database!');
      setFixPreviewOpen(false);
      setCurrentFix(null);
    } catch (error) {
      toast.error('Failed to save fix');
    }
  };

  const handleBatchFix = async () => {
    if (selectedIssues.size === 0) {
      toast.error('No issues selected');
      return;
    }

    setFixingBatch(true);
    let fixed = 0;
    let failed = 0;

    try {
      for (const page of filteredUrls) {
        for (let issueIdx = 0; issueIdx < page.issues.length; issueIdx++) {
          const issue = page.issues[issueIdx];
          const key = `${page.url}-${issueIdx}`;
          
          if (selectedIssues.has(key) && issue.fixType === 'truncate' && issue.fix) {
            try {
              await saveFix(page, issue.fix, undefined, 'title-truncate');
              fixed++;
            } catch {
              failed++;
            }
          }
        }
      }

      if (failed > 0) {
        toast.warning(`Fixed ${fixed} issues, ${failed} failed`);
      } else {
        toast.success(`Successfully fixed ${fixed} issues!`);
      }
      setSelectedIssues(new Set());
    } catch (error) {
      toast.error('Batch fix failed');
    } finally {
      setFixingBatch(false);
    }
  };

  const handleEditPage = (page: URLIssue) => {
    setCurrentFix({
      original: page.title,
      fixed: page.title,
      type: 'Manual Edit',
      page,
      field: 'title'
    });
    setEditValue(page.title);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!currentFix?.page) return;

    try {
      await saveFix(currentFix.page, editValue, undefined, 'manual-edit');
      toast.success('Changes saved!');
      setEditDialogOpen(false);
      setCurrentFix(null);
    } catch (error) {
      toast.error('Failed to save');
    }
  };

  const toggleIssueSelection = (key: string) => {
    const newSelected = new Set(selectedIssues);
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    setSelectedIssues(newSelected);
  };

  const selectAllFixable = () => {
    const fixable = new Set<string>();
    filteredUrls.forEach(page => {
      page.issues.forEach((issue, idx) => {
        if (issue.fix || issue.fixType) {
          fixable.add(`${page.url}-${idx}`);
        }
      });
    });
    setSelectedIssues(fixable);
  };

  return (
    <>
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
                      {appliedFixes.size > 0 && ` • ${appliedFixes.size} fixes applied`}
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
              <div className="flex gap-2 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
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
                <Button
                  variant="outline"
                  size="sm"
                  onClick={selectAllFixable}
                  disabled={filteredUrls.length === 0}
                >
                  <Check className="h-4 w-4 mr-1" />
                  Select All
                </Button>
                {selectedIssues.size > 0 && (
                  <Button
                    size="sm"
                    onClick={handleBatchFix}
                    disabled={fixingBatch}
                  >
                    {fixingBatch ? (
                      <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    ) : (
                      <Wrench className="h-4 w-4 mr-1" />
                    )}
                    Fix Selected ({selectedIssues.size})
                  </Button>
                )}
              </div>

              {/* Table */}
              <div className="rounded-md border max-h-72 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40px]"></TableHead>
                      <TableHead className="w-[180px]">URL</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead className="w-[80px]">Type</TableHead>
                      <TableHead className="w-[120px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUrls.map((page, idx) => (
                      page.issues.length > 0 ? (
                        page.issues.map((issue, issueIdx) => {
                          const issueKey = `${page.url}-${issueIdx}`;
                          return (
                            <TableRow key={issueKey}>
                              {issueIdx === 0 && (
                                <>
                                  <TableCell rowSpan={page.issues.length} className="align-top">
                                    <Checkbox
                                      checked={page.issues.some((_, i) => selectedIssues.has(`${page.url}-${i}`))}
                                      onCheckedChange={() => {
                                        page.issues.forEach((_, i) => toggleIssueSelection(`${page.url}-${i}`));
                                      }}
                                    />
                                  </TableCell>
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
                                    {appliedFixes.has(page.url) && (
                                      <Badge variant="outline" className="mt-1 text-[9px] bg-emerald-500/10 text-emerald-600">
                                        Fixed
                                      </Badge>
                                    )}
                                  </TableCell>
                                </>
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
                                <div className="flex gap-1">
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="h-6 px-2 text-xs"
                                    onClick={() => handleEditPage(page)}
                                  >
                                    <Edit2 className="h-3 w-3" />
                                  </Button>
                                  {(issue.fix || issue.fixType) && (
                                    <Button 
                                      size="sm" 
                                      variant="ghost" 
                                      className="h-6 px-2 text-xs"
                                      onClick={() => handleFix(page, issue, issueIdx)}
                                      disabled={fixing === issueKey}
                                    >
                                      {fixing === issueKey ? (
                                        <Loader2 className="h-3 w-3 animate-spin" />
                                      ) : issue.fixType === 'ai-rewrite' ? (
                                        <>
                                          <Sparkles className="h-3 w-3 mr-1" />
                                          AI
                                        </>
                                      ) : (
                                        <>
                                          <Wrench className="h-3 w-3 mr-1" />
                                          Fix
                                        </>
                                      )}
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      ) : !showOnlyIssues && (
                        <TableRow key={idx}>
                          <TableCell></TableCell>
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
                          <TableCell>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              className="h-6 px-2 text-xs"
                              onClick={() => handleEditPage(page)}
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                          </TableCell>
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

      {/* Fix Preview Dialog */}
      <Dialog open={fixPreviewOpen} onOpenChange={setFixPreviewOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Fix Preview: {currentFix?.type}</DialogTitle>
            <DialogDescription>
              Review and edit the fix before saving.
            </DialogDescription>
          </DialogHeader>
          {currentFix && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">ORIGINAL</p>
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                  <p className="text-sm line-through text-red-600 dark:text-red-400">
                    {currentFix.original}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentFix.original.length} characters
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">FIXED (editable)</p>
                <Textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className={`min-h-[80px] ${editValue.length > (currentFix.field === 'title' ? 60 : 160) ? 'border-amber-500' : 'border-emerald-500'}`}
                />
                <p className={`text-xs ${editValue.length > (currentFix.field === 'title' ? 60 : 160) ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {editValue.length} characters (max {currentFix.field === 'title' ? 60 : 160})
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setFixPreviewOpen(false)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleApplyFix}>
              <Save className="h-4 w-4 mr-2" />
              Save Fix
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit SEO: {currentFix?.page?.url}</DialogTitle>
            <DialogDescription>
              Manually edit the title. Changes save to database.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className={`min-h-[60px] ${editValue.length > 60 ? 'border-amber-500' : ''}`}
              />
              <p className={`text-xs ${editValue.length > 60 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                {editValue.length}/60 characters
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
    </>
  );
};

export default URLIssuesTable;
