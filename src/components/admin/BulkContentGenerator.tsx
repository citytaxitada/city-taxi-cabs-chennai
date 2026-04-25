import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { toast } from 'sonner';
import { ContentPreviewModal } from './ContentPreviewModal';
import { 
  Play, Pause, RotateCcw, CheckCircle2, XCircle, Clock, 
  Sparkles, FileText, HelpCircle, Search as SearchIcon, Loader2,
  AlertCircle, RefreshCw, ChevronDown, Settings2, Eye, Zap,
  Upload, Globe, Server
} from 'lucide-react';

interface Location {
  id: string;
  district: string;
  taluk: string | null;
  city_town: string | null;
  slug: string;
  location_type?: string;
  has_content?: boolean;
  has_faqs?: boolean;
  has_seo?: boolean;
  content_word_count?: number;
  faq_count?: number;
  content_status?: string;
}

interface GenerationLog {
  locationId: string;
  locationName: string;
  type: 'content' | 'faqs' | 'seo';
  status: 'pending' | 'processing' | 'success' | 'error' | 'skipped';
  message?: string;
  timestamp: Date;
}

interface GeneratedData {
  content?: any[];
  faqs?: any[];
  seo?: any;
}

type GenerationType = 'content' | 'faqs' | 'seo';

const DELAY_BETWEEN_REQUESTS = 2000;
const RATE_LIMIT_BACKOFF = 30000;
const MAX_RETRIES = 3;

const PROMPT_TEMPLATES = {
  default: '',
  temples: 'Focus especially on temples, pilgrimage sites, and religious significance. Include details about festivals, timings, and spiritual importance for travelers seeking darshan.',
  industrial: 'Focus on industrial zones, IT parks, SIPCOT areas, and corporate hubs. Include information about major companies, business hotels, and corporate travel needs.',
  tourist: 'Focus on tourist attractions, scenic spots, viewpoints, and recreational activities. Include best time to visit, photography spots, and nearby attractions.',
  connectivity: 'Focus on transportation connectivity - airports, railway stations, bus terminals, and highway access. Include travel time estimates from Chennai.',
  medical: 'Focus on hospitals, medical colleges, healthcare facilities, and medical tourism aspects. Include major hospitals and specialty treatments.',
  educational: 'Focus on educational institutions, universities, colleges, and student-friendly areas. Include exam centers and educational tourism.',
};

export function BulkContentGenerator() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [generateTypes, setGenerateTypes] = useState<Set<GenerationType>>(new Set(['content', 'faqs', 'seo']));
  const [replaceExisting, setReplaceExisting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [logs, setLogs] = useState<GenerationLog[]>([]);
  const [progress, setProgress] = useState(0);
  const [rateLimitPaused, setRateLimitPaused] = useState(false);
  const [rateLimitCountdown, setRateLimitCountdown] = useState(0);
  
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [promptMode, setPromptMode] = useState<'append' | 'replace'>('append');
  const [promptTemplate, setPromptTemplate] = useState<string>('default');
  
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewLocation, setPreviewLocation] = useState<Location | null>(null);
  const [previewData, setPreviewData] = useState<GeneratedData>({});
  const [publishingBatch, setPublishingBatch] = useState(false);
  const [serverBatchRunning, setServerBatchRunning] = useState(false);
  const [serverBatchOffset, setServerBatchOffset] = useState(0);
  const [serverBatchLog, setServerBatchLog] = useState<string[]>([]);
  const [auditingThin, setAuditingThin] = useState(false);
  const [liveCounters, setLiveCounters] = useState({ generated: 0, errors: 0, skipped: 0 });
  
  const pauseRef = useRef(false);
  const abortRef = useRef(false);

  const refreshSession = useCallback(async () => {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) {
        console.error('Session refresh failed:', error);
        return false;
      }
      return !!data.session;
    } catch (e) {
      console.error('Session refresh error:', e);
      return false;
    }
  }, []);

  useEffect(() => {
    fetchLocationsWithStatus();
  }, []);

  useEffect(() => {
    if (rateLimitCountdown > 0) {
      const timer = setTimeout(() => {
        setRateLimitCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (rateLimitPaused && rateLimitCountdown === 0) {
      setRateLimitPaused(false);
      pauseRef.current = false;
      setIsPaused(false);
    }
  }, [rateLimitCountdown, rateLimitPaused]);

  const fetchLocationsWithStatus = async () => {
    try {
      setLoading(true);
      await refreshSession();

      const { data: locData, error: locError } = await supabase
        .from('tn_locations')
        .select('id, district, taluk, city_town, slug, location_type, content_word_count, meta_title, content_status')
        .eq('is_active', true)
        .order('district')
        .order('taluk');

      if (locError) throw locError;

      // Supabase caps every .select() at 1000 rows. Both tables exceed that
      // (content ~2.9k rows, faqs ~1.6k+), so we MUST page through with range()
      // or many locations falsely appear as "missing content / 0 FAQs".
      const fetchAllPaged = async (table: 'tn_location_content' | 'tn_location_faqs') => {
        const PAGE = 1000;
        let from = 0;
        const all: { location_id: string | null }[] = [];
        // hard upper bound to prevent runaway loops
        for (let i = 0; i < 100; i++) {
          const { data, error } = await supabase
            .from(table)
            .select('location_id')
            .range(from, from + PAGE - 1);
          if (error) throw error;
          if (!data || data.length === 0) break;
          all.push(...data);
          if (data.length < PAGE) break;
          from += PAGE;
        }
        return all;
      };

      const [contentRows, faqRows] = await Promise.all([
        fetchAllPaged('tn_location_content'),
        fetchAllPaged('tn_location_faqs'),
      ]);

      const contentSet = new Set(contentRows.map(c => c.location_id).filter(Boolean) as string[]);
      const faqCountMap: Record<string, number> = {};
      faqRows.forEach(f => {
        if (f.location_id) faqCountMap[f.location_id] = (faqCountMap[f.location_id] || 0) + 1;
      });

      const enrichedLocations: Location[] = (locData || []).map((loc: any) => ({
        id: loc.id,
        district: loc.district,
        taluk: loc.taluk,
        city_town: loc.city_town,
        slug: loc.slug,
        location_type: loc.location_type,
        content_word_count: loc.content_word_count || 0,
        faq_count: faqCountMap[loc.id] || 0,
        content_status: loc.content_status || 'draft',
        has_content: contentSet.has(loc.id),
        has_faqs: (faqCountMap[loc.id] || 0) > 0,
        has_seo: !!loc.meta_title,
      }));

      setLocations(enrichedLocations);
    } catch (error) {
      console.error('Error fetching locations:', error);
      toast.error('Failed to load locations');
    } finally {
      setLoading(false);
    }
  };

  const districts = [...new Set(locations.map(l => l.district))].sort();

  const isThin = (l: Location) => (l.content_word_count ?? 0) > 0 && (l.content_word_count ?? 0) < 700;
  const isLowFaq = (l: Location) => (l.faq_count ?? 0) < 5;
  const isTrulyReady = (l: Location) =>
    (l.content_word_count ?? 0) >= 700 && (l.faq_count ?? 0) >= 5 && !!l.has_seo && !!l.has_content;
  const failsQuality = (l: Location) =>
    (l.content_word_count ?? 0) < 700 || (l.faq_count ?? 0) < 5 || !l.has_seo;

  const filteredLocations = locations.filter(loc => {
    const matchesDistrict = districtFilter === 'all' || loc.district === districtFilter;
    if (!matchesDistrict) return false;
    switch (statusFilter) {
      case 'all': return true;
      case 'missing_content': return !loc.has_content;
      case 'missing_faqs': return !loc.has_faqs;
      case 'missing_seo': return !loc.has_seo;
      case 'thin_content': return isThin(loc);
      case 'low_faqs': return isLowFaq(loc);
      case 'published_thin': return loc.content_status === 'published' && failsQuality(loc);
      case 'truly_ready': return isTrulyReady(loc);
      case 'missing_any':
        return !loc.has_content || !loc.has_faqs || !loc.has_seo || isThin(loc) || isLowFaq(loc);
      case 'complete':
        return loc.has_content && loc.has_faqs && loc.has_seo;
      default: return true;
    }
  });

  // Drop any selectedIds that are no longer in the visible/filtered list,
  // so the Generate button always reflects what the user can actually see.
  useEffect(() => {
    const visibleIds = new Set(filteredLocations.map(l => l.id));
    setSelectedIds(prev => {
      let changed = false;
      const next = new Set<string>();
      prev.forEach(id => {
        if (visibleIds.has(id)) next.add(id);
        else changed = true;
      });
      return changed ? next : prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [districtFilter, statusFilter, locations.length]);

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const selectAll = () => {
    if (selectedIds.size === filteredLocations.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(filteredLocations.map(l => l.id)));
  };

  const selectMissing = () => {
    const missing = filteredLocations.filter(l => 
      (generateTypes.has('content') && !l.has_content) ||
      (generateTypes.has('faqs') && !l.has_faqs) ||
      (generateTypes.has('seo') && !l.has_seo)
    );
    setSelectedIds(new Set(missing.map(l => l.id)));
    toast.success(`Selected ${missing.length} locations with missing content`);
  };

  const toggleGenerateType = (type: GenerationType) => {
    const newSet = new Set(generateTypes);
    if (newSet.has(type)) {
      if (newSet.size > 1) newSet.delete(type);
    } else {
      newSet.add(type);
    }
    setGenerateTypes(newSet);
  };

  const getLocationName = (loc: Location) => loc.city_town || loc.taluk || loc.district;

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const generateForLocation = async (location: Location, type: GenerationType, retryCount = 0): Promise<{ success: boolean; data?: any; shouldRetry?: boolean }> => {
    const locationName = getLocationName(location);
    
    setLogs(prev => [...prev, {
      locationId: location.id,
      locationName,
      type,
      status: 'processing',
      timestamp: new Date(),
    }]);

    const templatePrompt = promptTemplate !== 'default' ? PROMPT_TEMPLATES[promptTemplate as keyof typeof PROMPT_TEMPLATES] : '';
    const effectiveCustomPrompt = customPrompt || templatePrompt;

    try {
      const { data, error } = await supabase.functions.invoke('generate-location-content', {
        body: {
          locationId: location.id,
          district: location.district,
          taluk: location.taluk,
          cityTown: location.city_town,
          generateType: type,
          replaceExisting,
          customPrompt: effectiveCustomPrompt || undefined,
          promptMode: effectiveCustomPrompt ? promptMode : undefined,
        }
      });

      if (error) {
        const errorMessage = error.message || 'Function invocation failed';
        if (errorMessage.includes('429') || errorMessage.toLowerCase().includes('rate limit')) {
          return { success: false, shouldRetry: true };
        }
        if (errorMessage.includes('JWT') && retryCount < MAX_RETRIES) {
          await refreshSession();
          return generateForLocation(location, type, retryCount + 1);
        }
        throw new Error(errorMessage);
      }

      if (data && data.success === false) {
        if (data.retryAfter || data.error?.toLowerCase().includes('rate limit')) {
          return { success: false, shouldRetry: true };
        }
        if (data.error?.toLowerCase().includes('quota') || 
            data.error?.toLowerCase().includes('resource_exhausted')) {
          throw new Error('Gemini daily quota exhausted');
        }
        if (data.error?.toLowerCase().includes('credit')) {
          throw new Error('AI credits exhausted');
        }
        throw new Error(data.error);
      }

      setLogs(prev => prev.map(log =>
        log.locationId === location.id && log.type === type && log.status === 'processing'
          ? { ...log, status: 'success', message: 'Generated & saved' }
          : log
      ));

      // Optimistic local update so the missing list shrinks live
      const savedWords: number | undefined = data?.savedWordCount ?? data?.wordCount ?? data?.data?.wordCount;
      setLocations(prev => prev.map(l => {
        if (l.id !== location.id) return l;
        const next = { ...l };
        if (type === 'content') {
          next.has_content = true;
          if (typeof savedWords === 'number') next.content_word_count = savedWords;
        }
        if (type === 'faqs') {
          next.has_faqs = true;
          // assume +5 if unknown — replaced on next refetch
          next.faq_count = Math.max(next.faq_count ?? 0, 5);
        }
        if (type === 'seo') next.has_seo = true;
        return next;
      }));
      setLiveCounters(c => ({ ...c, generated: c.generated + 1 }));

      return { success: true, data: data?.data };
    } catch (error: any) {
      setLogs(prev => prev.map(log =>
        log.locationId === location.id && log.type === type && log.status === 'processing'
          ? { ...log, status: 'error', message: error.message }
          : log
      ));
      setLiveCounters(c => ({ ...c, errors: c.errors + 1 }));

      if (error.message?.toLowerCase().includes('credit')) {
        abortRef.current = true;
        toast.error('AI credits exhausted. Generation stopped.');
      }

      if (error.message?.toLowerCase().includes('quota') || 
          error.message?.toLowerCase().includes('resource_exhausted')) {
        abortRef.current = true;
        toast.error('Gemini daily quota exhausted (1,500 requests). Try again tomorrow.', { 
          duration: 10000 
        });
      }

      return { success: false };
    }
  };

  const startGeneration = async () => {
    if (selectedIds.size === 0) {
      toast.error('Please select at least one location');
      return;
    }

    await refreshSession();
    
    setIsGenerating(true);
    setIsPaused(false);
    pauseRef.current = false;
    abortRef.current = false;
    setLogs([]);
    setProgress(0);
    setLiveCounters({ generated: 0, errors: 0, skipped: 0 });

    const selectedLocations = locations.filter(l => selectedIds.has(l.id));
    const totalTasks = selectedLocations.length * generateTypes.size;
    let completedTasks = 0;

    for (let i = 0; i < selectedLocations.length; i++) {
      if (abortRef.current) break;

      const location = selectedLocations[i];
      setCurrentIndex(i);

      if (i > 0 && i % 10 === 0) {
        await refreshSession();
      }

      for (const type of generateTypes) {
        if (abortRef.current) break;

        while (pauseRef.current) {
          await sleep(500);
          if (abortRef.current) break;
        }

        if (!replaceExisting) {
          if ((type === 'content' && location.has_content) ||
              (type === 'faqs' && location.has_faqs) ||
              (type === 'seo' && location.has_seo)) {
            setLogs(prev => [...prev, {
              locationId: location.id,
              locationName: getLocationName(location),
              type,
              status: 'skipped',
              message: 'Already exists',
              timestamp: new Date(),
            }]);
            setLiveCounters(c => ({ ...c, skipped: c.skipped + 1 }));
            completedTasks++;
            setProgress((completedTasks / totalTasks) * 100);
            continue;
          }
        }

        const result = await generateForLocation(location, type);
        
        if (!result.success && result.shouldRetry) {
          toast.warning('Gemini API rate limit reached (15 req/min). Auto-resuming in 30 seconds...', { 
            duration: 5000,
            description: 'Free tier limit: 15 requests per minute, 1,500 per day'
          });
          setRateLimitPaused(true);
          setRateLimitCountdown(30);
          pauseRef.current = true;
          await sleep(RATE_LIMIT_BACKOFF);
          
          if (!abortRef.current) {
            pauseRef.current = false;
            setRateLimitPaused(false);
            await generateForLocation(location, type);
          }
        }
        
        completedTasks++;
        setProgress((completedTasks / totalTasks) * 100);

        if (completedTasks < totalTasks && !abortRef.current) {
          await sleep(DELAY_BETWEEN_REQUESTS);
        }
      }
    }

    setIsGenerating(false);
    await fetchLocationsWithStatus();
    
    const successCount = logs.filter(l => l.status === 'success').length;
    const errorCount = logs.filter(l => l.status === 'error').length;
    toast.success(`Done! ${successCount} generated, ${errorCount} errors`);
  };

  const pauseGeneration = () => { pauseRef.current = true; setIsPaused(true); };
  const resumeGeneration = () => { pauseRef.current = false; setIsPaused(false); setRateLimitPaused(false); };
  const stopGeneration = () => { abortRef.current = true; setIsGenerating(false); setIsPaused(false); };

  const getStatusIcon = (status: GenerationLog['status']) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-muted-foreground" />;
      case 'processing': return <Loader2 className="h-4 w-4 animate-spin text-primary" />;
      case 'success': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'error': return <XCircle className="h-4 w-4 text-destructive" />;
      case 'skipped': return <RefreshCw className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const currentLocation = isGenerating && selectedIds.size > 0 
    ? locations.filter(l => selectedIds.has(l.id))[currentIndex]
    : null;

  const stats = {
    total: locations.length,
    published: locations.filter(l => l.content_status === 'published').length,
    drafts: locations.filter(l => l.content_status !== 'published').length,
    trulyReady: locations.filter(isTrulyReady).length,
    thinContent: locations.filter(isThin).length,
    noFaqs: locations.filter(l => (l.faq_count ?? 0) === 0).length,
    noContent: locations.filter(l => (l.content_word_count ?? 0) === 0).length,
    publishedThin: locations.filter(l => l.content_status === 'published' && failsQuality(l)).length,
    // legacy keys still referenced by buttons
    ready: locations.filter(isTrulyReady).length,
  };

  const filteredQualifyingCount = filteredLocations.filter(isTrulyReady).length;

  const getWordCountBadge = (wc: number) => {
    if (wc >= 700) return <Badge className="bg-green-500/10 text-green-600 text-xs">✓ {wc}w</Badge>;
    if (wc >= 400) return <Badge className="bg-yellow-500/10 text-yellow-600 text-xs">⚠ {wc}w</Badge>;
    if (wc > 0) return <Badge className="bg-red-500/10 text-red-600 text-xs">✗ {wc}w</Badge>;
    return <Badge variant="outline" className="text-xs">0w</Badge>;
  };

  const getFaqCountBadge = (loc: Location) => {
    const c = loc.faq_count ?? 0;
    if (c >= 5) return <Badge className="bg-green-500/10 text-green-600 text-xs">✓ {c} FAQs</Badge>;
    if (c > 0) return <Badge className="bg-yellow-500/10 text-yellow-600 text-xs">⚠ {c} FAQs</Badge>;
    return <Badge className="bg-red-500/10 text-red-600 text-xs">✗ 0 FAQs</Badge>;
  };

  const testServerBatch = async () => {
    setServerBatchLog([`🔌 Testing connection to batch-generate-content...`]);
    try {
      const { data, error } = await supabase.functions.invoke('batch-generate-content', {
        body: { batchSize: 1, dryRun: true, generateTypes: ['content'] },
      });
      if (error) {
        const ctxBody = (error as any)?.context?.body ? ` | body: ${(error as any).context.body}` : '';
        setServerBatchLog(prev => [...prev, `❌ ${error.message}${ctxBody}`]);
        toast.error(`Edge function error: ${error.message}`);
        return;
      }
      setServerBatchLog(prev => [...prev, `✅ Connected. ${data?.message ?? 'OK'}`]);
      toast.success('Edge function reachable');
    } catch (e: any) {
      setServerBatchLog(prev => [...prev, `❌ ${e?.message ?? 'Unknown error'}`]);
      toast.error(e?.message ?? 'Test failed');
    }
  };

  const runServerBatch = async () => {
    setServerBatchRunning(true);
    setServerBatchLog([]);
    setLiveCounters({ generated: 0, errors: 0, skipped: 0 });
    let offset = serverBatchOffset;
    let totalProcessed = 0;
    let totalPublished = 0;
    let batchNum = 0;
    let consecutiveZero = 0;

    try {
      while (true) {
        batchNum++;
        setServerBatchLog(prev => [...prev, `⏳ Batch #${batchNum} starting (offset ${offset})...`]);

        const { data, error } = await supabase.functions.invoke('batch-generate-content', {
          body: {
            batchSize: 20,
            generateTypes: Array.from(generateTypes),
            replaceExisting,
            startFrom: offset,
            districtFilter: districtFilter !== 'all' ? districtFilter : null,
          },
        });

        if (error) {
          const ctxBody = (error as any)?.context?.body ? ` | ${(error as any).context.body}` : '';
          const hint = error.message?.includes('404') ? ' (function may not be deployed)' : '';
          setServerBatchLog(prev => [...prev, `❌ Batch #${batchNum} error: ${error.message}${ctxBody}${hint}`]);
          toast.error(`Batch failed: ${error.message}`);
          break;
        }

        if (!data) {
          setServerBatchLog(prev => [...prev, `❌ Batch #${batchNum}: empty response`]);
          break;
        }

        const processed = data.processed ?? 0;
        const skipped = data.skipped ?? 0;
        const errors = data.errors ?? 0;
        const published = data.published ?? 0;

        totalProcessed += processed;
        totalPublished += published;
        setLiveCounters(c => ({
          generated: c.generated + processed,
          errors: c.errors + errors,
          skipped: c.skipped + skipped,
        }));

        setServerBatchLog(prev => [...prev,
          `✅ Batch #${batchNum}: ${processed} generated, ${skipped} skipped, ${errors} errors, ${published} published`,
        ]);

        // Refresh local state every batch so missing list updates live
        fetchLocationsWithStatus().catch(() => {});

        if (data.completed || data.rateLimited) {
          if (data.rateLimited) {
            setServerBatchLog(prev => [...prev, `⚠️ Rate limited. Resume from offset ${data.nextOffset}.`]);
            setServerBatchOffset(data.nextOffset ?? offset);
          } else {
            setServerBatchLog(prev => [...prev, `🎉 All batches complete! Total: ${totalProcessed} generated, ${totalPublished} published`]);
            setServerBatchOffset(0);
          }
          break;
        }

        // Detect all-skipped infinite loop guard
        if (processed === 0 && errors === 0) {
          consecutiveZero++;
          if (consecutiveZero >= 3) {
            setServerBatchLog(prev => [...prev, `⚠️ 3 consecutive empty batches — stopping. Resume offset ${data.nextOffset}.`]);
            setServerBatchOffset(data.nextOffset ?? offset);
            break;
          }
        } else {
          consecutiveZero = 0;
        }

        offset = data.nextOffset ?? (offset + 20);
        setServerBatchOffset(offset);
        await new Promise(r => setTimeout(r, 2000));
      }

      await fetchLocationsWithStatus();
      toast.success(`Server batch done: ${totalProcessed} generated, ${totalPublished} auto-published`);
    } catch (err: any) {
      toast.error(err?.message || 'Server batch failed');
      setServerBatchLog(prev => [...prev, `❌ Fatal: ${err?.message ?? err}`]);
    } finally {
      setServerBatchRunning(false);
    }
  };

  const auditAndDemoteThin = async () => {
    if (!confirm(`Demote ${stats.publishedThin} published-but-thin pages back to draft so they can be regenerated?`)) return;
    setAuditingThin(true);
    try {
      const thinPublishedIds = locations
        .filter(l => l.content_status === 'published' && failsQuality(l))
        .map(l => l.id);

      if (thinPublishedIds.length === 0) {
        toast.info('Nothing to demote');
        return;
      }

      for (let i = 0; i < thinPublishedIds.length; i += 100) {
        const chunk = thinPublishedIds.slice(i, i + 100);
        const { error } = await supabase
          .from('tn_locations')
          .update({ content_status: 'draft' })
          .in('id', chunk);
        if (error) throw error;
      }

      toast.success(`Demoted ${thinPublishedIds.length} thin pages to draft`);
      await fetchLocationsWithStatus();
    } catch (e: any) {
      toast.error(e?.message ?? 'Audit failed');
    } finally {
      setAuditingThin(false);
    }
  };

  const publishValidatedLocations = async (publishAll = false) => {
    setPublishingBatch(true);
    try {
      let validatedIds: string[];
      let slugsForIndexNow: string[];

      if (publishAll) {
        // DB-wide: ALL truly-qualifying locations not yet published (drafts only)
        const { data: allReady, error: queryError } = await supabase
          .from('tn_locations')
          .select('id, slug, content_status')
          .eq('is_active', true)
          .neq('content_status', 'published')
          .gte('content_word_count', 700)
          .not('meta_title', 'is', null);
        if (queryError) throw queryError;

        const candidateIds = (allReady || []).map(l => l.id);
        if (candidateIds.length === 0) {
          toast.error('No unpublished locations meet 700+ words + SEO. Run "Audit & Demote Thin" first if 0 truly-qualifying.');
          setPublishingBatch(false);
          return;
        }

        const { data: faqCounts } = await supabase
          .from('tn_location_faqs')
          .select('location_id')
          .in('location_id', candidateIds);

        const faqCountMap: Record<string, number> = {};
        (faqCounts || []).forEach(f => {
          if (f.location_id) faqCountMap[f.location_id] = (faqCountMap[f.location_id] || 0) + 1;
        });

        const qualifying = (allReady || []).filter(l => (faqCountMap[l.id] || 0) >= 5);
        if (qualifying.length === 0) {
          toast.error('No locations have 700+ words AND 5+ FAQs. Generate FAQs first.');
          setPublishingBatch(false);
          return;
        }
        validatedIds = qualifying.map(l => l.id);
        slugsForIndexNow = qualifying.map(l => l.slug);
      } else {
        // Filtered: use real word & FAQ counts from local enriched state
        const qualifying = filteredLocations.filter(isTrulyReady).filter(l => l.content_status !== 'published');
        validatedIds = qualifying.map(l => l.id);
        slugsForIndexNow = qualifying.map(l => l.slug);
      }

      if (validatedIds.length === 0) {
        toast.error('No locations qualify (700+ words + 5+ FAQs + SEO + not already published)');
        setPublishingBatch(false);
        return;
      }

      // Batch update in chunks of 50
      for (let i = 0; i < validatedIds.length; i += 50) {
        const chunk = validatedIds.slice(i, i + 50);
        const { error } = await supabase
          .from('tn_locations')
          .update({ content_status: 'published' })
          .in('id', chunk);
        if (error) throw error;
      }

      // Build URLs for IndexNow
      const urls = slugsForIndexNow.map(s => `https://cabschennai.in/tamil-nadu/${s}`);

      try {
        await supabase.functions.invoke('submit-indexnow', { body: { urls } });
        toast.success(`Published ${validatedIds.length} locations & submitted to IndexNow`);
      } catch {
        toast.success(`Published ${validatedIds.length} locations (IndexNow submission failed)`);
      }

      await fetchLocationsWithStatus();
    } catch (error: any) {
      toast.error(error.message || 'Failed to publish locations');
    } finally {
      setPublishingBatch(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards — accurate, DB-aligned */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-xs text-muted-foreground">Total</div>
        </CardContent></Card>
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.trulyReady}</div>
          <div className="text-xs text-muted-foreground">Truly Ready</div>
        </CardContent></Card>
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold text-blue-500">{stats.published}</div>
          <div className="text-xs text-muted-foreground">Published</div>
        </CardContent></Card>
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold text-amber-500">{stats.thinContent}</div>
          <div className="text-xs text-muted-foreground">Thin (&lt;700w)</div>
        </CardContent></Card>
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold text-red-500">{stats.noFaqs}</div>
          <div className="text-xs text-muted-foreground">No FAQs</div>
        </CardContent></Card>
        <Card><CardContent className="pt-4 text-center">
          <div className="text-2xl font-bold text-orange-500">{stats.publishedThin}</div>
          <div className="text-xs text-muted-foreground">Pub-but-Thin</div>
        </CardContent></Card>
      </div>

      {/* Live counters during generation */}
      {(isGenerating || serverBatchRunning) && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-4 flex flex-wrap gap-6 text-sm">
            <span>✅ Generated: <strong>{liveCounters.generated}</strong></span>
            <span>❌ Errors: <strong>{liveCounters.errors}</strong></span>
            <span>⏭ Skipped: <strong>{liveCounters.skipped}</strong></span>
            <span>🎯 Truly Ready Now: <strong>{stats.trulyReady}</strong></span>
            <span>📦 Published: <strong>{stats.published}</strong></span>
          </CardContent>
        </Card>
      )}

      {/* Publish Validated Buttons */}
      <Card className="border-green-500/30 bg-green-500/5">
        <CardContent className="pt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-sm">
              {stats.trulyReady} truly qualifying · {stats.publishedThin} published-but-thin · {stats.drafts} drafts
            </p>
            <p className="text-xs text-muted-foreground">Quality = 700+ words + 5+ FAQs + meta_title</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => publishValidatedLocations(false)}
              disabled={publishingBatch || filteredQualifyingCount === 0}
              className="bg-green-600 hover:bg-green-700"
              title={filteredQualifyingCount === 0 ? '0 locations in current filter pass quality' : ''}
            >
              {publishingBatch ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
              Publish Filtered ({filteredQualifyingCount})
            </Button>
            <Button
              onClick={() => publishValidatedLocations(true)}
              disabled={publishingBatch || stats.trulyReady === 0}
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              <Upload className="h-4 w-4 mr-2" />
              Publish ALL Ready ({stats.trulyReady})
            </Button>
            <Button
              onClick={auditAndDemoteThin}
              disabled={auditingThin || stats.publishedThin === 0}
              variant="outline"
              className="border-amber-600 text-amber-700 hover:bg-amber-50"
              title="Demote published pages that fail quality back to draft so they can be regenerated"
            >
              {auditingThin ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <AlertCircle className="h-4 w-4 mr-2" />}
              Audit & Demote Thin ({stats.publishedThin})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Server-Side Batch Generation */}
      <Card className="border-blue-500/30 bg-blue-500/5">
        <CardContent className="pt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-sm flex items-center gap-2">
                <Server className="h-4 w-4" />
                Server-Side Batch Generator
              </p>
              <p className="text-xs text-muted-foreground">
                Runs on server — no browser timeout. Processes 20 locations/batch with 4s delay (Gemini free tier safe). Auto-publishes qualifying pages.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {serverBatchOffset > 0 && (
                <Badge variant="outline" className="text-xs">Resume from #{serverBatchOffset}</Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={testServerBatch}
                disabled={serverBatchRunning}
                title="Ping the edge function to verify it's deployed and reachable"
              >
                <Zap className="h-4 w-4 mr-1" />
                Test Connection
              </Button>
              <Button 
                onClick={runServerBatch} 
                disabled={serverBatchRunning || isGenerating}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {serverBatchRunning ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Server className="h-4 w-4 mr-2" />}
                {serverBatchRunning ? 'Running...' : serverBatchOffset > 0 ? 'Resume Batch' : 'Run Server Batch'}
              </Button>
              {serverBatchOffset > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setServerBatchOffset(0)}>Reset</Button>
              )}
            </div>
          </div>
          {serverBatchLog.length > 0 && (
            <ScrollArea className="h-[150px] border rounded-md p-3 bg-background">
              <div className="space-y-1 text-xs font-mono">
                {serverBatchLog.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Bulk AI Content Generator v2.0
          </CardTitle>
          <CardDescription>
            SEO/AEO/GEO optimized content with SEMRUSH keywords for Chennai Airport outstation cabs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="Filter by district" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts ({locations.length})</SelectItem>
                {districts.map(d => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px]"><SelectValue placeholder="Filter by status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="missing_any">Missing or Failing Quality</SelectItem>
                <SelectItem value="missing_content">Missing Content</SelectItem>
                <SelectItem value="missing_faqs">Missing FAQs</SelectItem>
                <SelectItem value="missing_seo">Missing SEO</SelectItem>
                <SelectItem value="thin_content">Thin Content (&lt;700w)</SelectItem>
                <SelectItem value="low_faqs">Low FAQs (&lt;5)</SelectItem>
                <SelectItem value="published_thin">Published-but-Thin</SelectItem>
                <SelectItem value="truly_ready">Truly Ready</SelectItem>
                <SelectItem value="complete">Complete (any quality)</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" onClick={selectAll}>
              {selectedIds.size === filteredLocations.length ? 'Deselect All' : 'Select All'}
            </Button>
            <Button variant="outline" size="sm" onClick={selectMissing}>
              <Zap className="h-4 w-4 mr-1" />
              Select Missing Only
            </Button>
          </div>

          {/* Generation Type Selection */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium">Generate:</span>
            <div className="flex gap-2">
              {(['content', 'faqs', 'seo'] as GenerationType[]).map(type => (
                <Button
                  key={type}
                  variant={generateTypes.has(type) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => toggleGenerateType(type)}
                  disabled={isGenerating}
                >
                  {type === 'content' && <FileText className="h-4 w-4 mr-1" />}
                  {type === 'faqs' && <HelpCircle className="h-4 w-4 mr-1" />}
                  {type === 'seo' && <SearchIcon className="h-4 w-4 mr-1" />}
                  {type.toUpperCase()}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-4">
              <Switch id="replace-mode" checked={replaceExisting} onCheckedChange={setReplaceExisting} disabled={isGenerating} />
              <Label htmlFor="replace-mode" className="text-sm">Replace existing</Label>
            </div>
          </div>

          {/* Advanced Options */}
          <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                <Settings2 className="h-4 w-4" />
                Advanced Options
                <ChevronDown className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-4">
              <div className="grid gap-4 p-4 border rounded-lg bg-muted/30">
                <div className="space-y-2">
                  <Label>Prompt Template</Label>
                  <Select value={promptTemplate} onValueChange={setPromptTemplate} disabled={isGenerating}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default (Balanced)</SelectItem>
                      <SelectItem value="temples">Temples & Pilgrimage</SelectItem>
                      <SelectItem value="industrial">Industrial & IT Zones</SelectItem>
                      <SelectItem value="tourist">Tourist Attractions</SelectItem>
                      <SelectItem value="connectivity">Transport Connectivity</SelectItem>
                      <SelectItem value="medical">Medical & Healthcare</SelectItem>
                      <SelectItem value="educational">Educational Institutions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Custom Prompt</Label>
                  <Textarea
                    placeholder="Add custom instructions..."
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    disabled={isGenerating}
                    className="min-h-[80px]"
                  />
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Location List */}
          <ScrollArea className="h-[300px] border rounded-md p-4">
            <div className="space-y-2">
              {filteredLocations.map(loc => (
                <div key={loc.id} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-md">
                  <div className="flex items-center gap-3">
                    <Checkbox checked={selectedIds.has(loc.id)} onCheckedChange={() => toggleSelect(loc.id)} disabled={isGenerating} />
                    <div>
                      <span className="font-medium">{loc.district}</span>
                      {loc.taluk && <span className="text-muted-foreground"> / {loc.taluk}</span>}
                      {loc.city_town && <span className="text-muted-foreground"> / {loc.city_town}</span>}
                      {loc.location_type && (
                        <Badge variant="outline" className="ml-2 text-xs capitalize">{loc.location_type}</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {getWordCountBadge(loc.content_word_count ?? 0)}
                    {getFaqCountBadge(loc)}
                    <Badge variant={loc.has_seo ? 'default' : 'outline'} className="text-xs">SEO</Badge>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Progress */}
          {isGenerating && (
            <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  Processing: {currentLocation ? getLocationName(currentLocation) : '...'}
                </span>
                <span className="text-sm text-muted-foreground">{currentIndex + 1} / {selectedIds.size}</span>
              </div>
              <Progress value={progress} className="h-2" />
              {rateLimitPaused && (
                <div className="flex items-center gap-1 text-amber-500 text-xs">
                  <AlertCircle className="h-3 w-3" />
                  Rate limited - resuming in {rateLimitCountdown}s
                </div>
              )}
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-2">
            {!isGenerating ? (
              <Button onClick={startGeneration} disabled={selectedIds.size === 0}>
                <Play className="h-4 w-4 mr-2" />
                Generate ({selectedIds.size === 0
                  ? '0 selected'
                  : `${selectedIds.size} ${selectedIds.size === 1 ? 'location' : 'locations'} × ${generateTypes.size} ${generateTypes.size === 1 ? 'type' : 'types'}`})
              </Button>
            ) : (
              <>
                {isPaused && !rateLimitPaused ? (
                  <Button onClick={resumeGeneration} variant="outline"><Play className="h-4 w-4 mr-2" />Resume</Button>
                ) : !rateLimitPaused ? (
                  <Button onClick={pauseGeneration} variant="outline"><Pause className="h-4 w-4 mr-2" />Pause</Button>
                ) : null}
                <Button onClick={stopGeneration} variant="destructive">Stop</Button>
              </>
            )}
            <Button variant="outline" onClick={fetchLocationsWithStatus} disabled={isGenerating}>
              <RotateCcw className="h-4 w-4 mr-2" />Refresh
            </Button>
          </div>

          {/* Log */}
          {logs.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Generation Log ({logs.filter(l => l.status === 'success').length} success, {logs.filter(l => l.status === 'error').length} errors)</h4>
              <ScrollArea className="h-[200px] border rounded-md p-4">
                <div className="space-y-2">
                  {logs.slice().reverse().map((log, idx) => (
                    <div key={`${log.locationId}-${log.type}-${idx}`} className="flex items-start gap-2 text-sm">
                      {getStatusIcon(log.status)}
                      <div className="flex-1">
                        <span className="font-medium">{log.locationName}</span>
                        <span className="text-muted-foreground"> - {log.type}</span>
                        {log.message && (
                          <span className={`ml-2 ${log.status === 'error' ? 'text-destructive' : 'text-muted-foreground'}`}>
                            ({log.message})
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{log.timestamp.toLocaleTimeString()}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>

      <ContentPreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        locationId={previewLocation?.id || ''}
        locationName={previewLocation ? getLocationName(previewLocation) : ''}
        generatedContent={previewData.content}
        generatedFaqs={previewData.faqs}
        generatedSeo={previewData.seo}
        onApprove={() => {
          setPreviewOpen(false);
          fetchLocationsWithStatus();
          toast.success('Content approved and saved');
        }}
      />
    </div>
  );
}
