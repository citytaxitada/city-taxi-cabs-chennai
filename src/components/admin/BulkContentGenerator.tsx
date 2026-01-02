import { useState, useEffect, useRef } from 'react';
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
import { 
  Play, Pause, RotateCcw, CheckCircle2, XCircle, Clock, 
  Sparkles, FileText, HelpCircle, Search as SearchIcon, Loader2,
  AlertCircle, RefreshCw, ChevronDown, Settings2
} from 'lucide-react';

interface Location {
  id: string;
  district: string;
  taluk: string | null;
  city_town: string | null;
  slug: string;
  has_content?: boolean;
  has_faqs?: boolean;
  has_seo?: boolean;
}

interface GenerationLog {
  locationId: string;
  locationName: string;
  type: 'content' | 'faqs' | 'seo';
  status: 'pending' | 'processing' | 'success' | 'error' | 'skipped';
  message?: string;
  timestamp: Date;
}

type GenerationType = 'content' | 'faqs' | 'seo';

const DELAY_BETWEEN_REQUESTS = 3000; // 3 seconds to avoid rate limits
const RATE_LIMIT_BACKOFF = 30000; // 30 seconds backoff on rate limit

// Prompt templates for different content focuses
const PROMPT_TEMPLATES = {
  default: '',
  temples: 'Focus especially on temples, pilgrimage sites, and religious significance. Include details about festivals, timings, and spiritual importance.',
  industrial: 'Focus on industrial zones, IT parks, SIPCOT areas, and corporate hubs. Include information about major companies and business travel needs.',
  tourist: 'Focus on tourist attractions, scenic spots, viewpoints, and recreational activities. Include best time to visit and photography spots.',
  connectivity: 'Focus on transportation connectivity - airports, railway stations, bus terminals, and highway access. Include travel time estimates.',
  medical: 'Focus on hospitals, medical colleges, healthcare facilities, and medical tourism aspects.',
  educational: 'Focus on educational institutions, universities, colleges, and student-friendly areas.',
};

export function BulkContentGenerator() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [generateTypes, setGenerateTypes] = useState<Set<GenerationType>>(new Set(['content', 'faqs', 'seo']));
  const [replaceExisting, setReplaceExisting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [logs, setLogs] = useState<GenerationLog[]>([]);
  const [progress, setProgress] = useState(0);
  const [rateLimitPaused, setRateLimitPaused] = useState(false);
  const [rateLimitCountdown, setRateLimitCountdown] = useState(0);
  
  // Custom prompt state
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [promptMode, setPromptMode] = useState<'append' | 'replace'>('append');
  const [promptTemplate, setPromptTemplate] = useState<string>('default');
  
  const pauseRef = useRef(false);
  const abortRef = useRef(false);

  useEffect(() => {
    fetchLocationsWithStatus();
  }, []);

  // Rate limit countdown timer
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
      
      const { data: locData, error: locError } = await supabase
        .from('tn_locations')
        .select('id, district, taluk, city_town, slug')
        .eq('is_active', true)
        .order('district')
        .order('taluk');

      if (locError) throw locError;

      const { data: contentData } = await supabase
        .from('tn_location_content')
        .select('location_id');

      const { data: faqData } = await supabase
        .from('tn_location_faqs')
        .select('location_id');

      const { data: seoData } = await supabase
        .from('tn_locations')
        .select('id, meta_title')
        .not('meta_title', 'is', null);

      const contentSet = new Set(contentData?.map(c => c.location_id));
      const faqSet = new Set(faqData?.map(f => f.location_id));
      const seoSet = new Set(seoData?.map(s => s.id));

      const enrichedLocations = (locData || []).map(loc => ({
        ...loc,
        has_content: contentSet.has(loc.id),
        has_faqs: faqSet.has(loc.id),
        has_seo: seoSet.has(loc.id),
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

  const filteredLocations = locations.filter(loc => {
    const matchesDistrict = districtFilter === 'all' || loc.district === districtFilter;
    
    if (statusFilter === 'all') return matchesDistrict;
    if (statusFilter === 'missing_content') return matchesDistrict && !loc.has_content;
    if (statusFilter === 'missing_faqs') return matchesDistrict && !loc.has_faqs;
    if (statusFilter === 'missing_seo') return matchesDistrict && !loc.has_seo;
    if (statusFilter === 'complete') return matchesDistrict && loc.has_content && loc.has_faqs && loc.has_seo;
    
    return matchesDistrict;
  });

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const selectAll = () => {
    if (selectedIds.size === filteredLocations.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredLocations.map(l => l.id)));
    }
  };

  const selectMissing = () => {
    const missing = filteredLocations.filter(l => 
      (generateTypes.has('content') && !l.has_content) ||
      (generateTypes.has('faqs') && !l.has_faqs) ||
      (generateTypes.has('seo') && !l.has_seo)
    );
    setSelectedIds(new Set(missing.map(l => l.id)));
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

  const getLocationName = (loc: Location) => {
    return loc.city_town || loc.taluk || loc.district;
  };

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const generateForLocation = async (location: Location, type: GenerationType): Promise<{ success: boolean; shouldRetry?: boolean }> => {
    const locationName = getLocationName(location);
    
    setLogs(prev => [...prev, {
      locationId: location.id,
      locationName,
      type,
      status: 'processing',
      timestamp: new Date(),
    }]);

    // Build the custom prompt to send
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

      // Handle function invocation error
      if (error) {
        const errorMessage = error.message || 'Function invocation failed';
        
        // Check if it's a rate limit error
        if (errorMessage.includes('429') || errorMessage.toLowerCase().includes('rate limit')) {
          setLogs(prev => prev.map(log => 
            log.locationId === location.id && log.type === type && log.status === 'processing'
              ? { ...log, status: 'error', message: 'Rate limited - will retry' }
              : log
          ));
          return { success: false, shouldRetry: true };
        }
        
        throw new Error(errorMessage);
      }

      // Handle response with success:false
      if (data && data.success === false) {
        const errorMessage = data.error || 'Generation failed';
        
        // Check for rate limit in response
        if (data.retryAfter || errorMessage.toLowerCase().includes('rate limit')) {
          setLogs(prev => prev.map(log => 
            log.locationId === location.id && log.type === type && log.status === 'processing'
              ? { ...log, status: 'error', message: 'Rate limited - will retry' }
              : log
          ));
          return { success: false, shouldRetry: true };
        }
        
        // Check for credits exhausted
        if (errorMessage.toLowerCase().includes('credit')) {
          throw new Error('AI credits exhausted. Please add funds to continue.');
        }
        
        throw new Error(errorMessage);
      }

      setLogs(prev => prev.map(log => 
        log.locationId === location.id && log.type === type && log.status === 'processing'
          ? { ...log, status: 'success', message: 'Generated successfully' }
          : log
      ));

      return { success: true };
    } catch (error: any) {
      console.error(`Error generating ${type} for ${locationName}:`, error);
      
      const errorMessage = error.message || 'Generation failed';
      
      setLogs(prev => prev.map(log => 
        log.locationId === location.id && log.type === type && log.status === 'processing'
          ? { ...log, status: 'error', message: errorMessage }
          : log
      ));

      // Check if we should abort on critical errors
      if (errorMessage.toLowerCase().includes('credit')) {
        abortRef.current = true;
        toast.error('AI credits exhausted. Generation stopped.');
      }

      return { success: false };
    }
  };

  const startGeneration = async () => {
    if (selectedIds.size === 0) {
      toast.error('Please select at least one location');
      return;
    }

    if (generateTypes.size === 0) {
      toast.error('Please select at least one generation type');
      return;
    }

    setIsGenerating(true);
    setIsPaused(false);
    pauseRef.current = false;
    abortRef.current = false;
    setRateLimitPaused(false);
    setRateLimitCountdown(0);
    setLogs([]);
    setCurrentIndex(0);
    setProgress(0);

    const selectedLocations = locations.filter(l => selectedIds.has(l.id));
    const totalTasks = selectedLocations.length * generateTypes.size;
    let completedTasks = 0;

    for (let i = 0; i < selectedLocations.length; i++) {
      if (abortRef.current) break;

      const location = selectedLocations[i];
      setCurrentIndex(i);

      for (const type of generateTypes) {
        if (abortRef.current) break;

        // Wait while paused (including rate limit pause)
        while (pauseRef.current) {
          await sleep(500);
          if (abortRef.current) break;
        }

        // Skip if already has this type and not replacing
        if (!replaceExisting) {
          if (
            (type === 'content' && location.has_content) ||
            (type === 'faqs' && location.has_faqs) ||
            (type === 'seo' && location.has_seo)
          ) {
            setLogs(prev => [...prev, {
              locationId: location.id,
              locationName: getLocationName(location),
              type,
              status: 'skipped',
              message: 'Already exists',
              timestamp: new Date(),
            }]);
            completedTasks++;
            setProgress((completedTasks / totalTasks) * 100);
            continue;
          }
        }

        const result = await generateForLocation(location, type);
        
        // Handle rate limit with automatic backoff
        if (!result.success && result.shouldRetry) {
          toast.warning('Rate limited. Waiting 30 seconds before continuing...');
          setRateLimitPaused(true);
          setRateLimitCountdown(30);
          pauseRef.current = true;
          setIsPaused(true);
          
          // Wait for countdown
          await sleep(RATE_LIMIT_BACKOFF);
          
          if (!abortRef.current) {
            setRateLimitPaused(false);
            pauseRef.current = false;
            setIsPaused(false);
            
            // Retry the same request
            await generateForLocation(location, type);
          }
        }
        
        completedTasks++;
        setProgress((completedTasks / totalTasks) * 100);

        // Delay between requests to avoid rate limits
        if (completedTasks < totalTasks && !abortRef.current) {
          await sleep(DELAY_BETWEEN_REQUESTS);
        }
      }
    }

    setIsGenerating(false);
    setIsPaused(false);
    setRateLimitPaused(false);
    
    await fetchLocationsWithStatus();
    
    const successCount = logs.filter(l => l.status === 'success').length;
    const errorCount = logs.filter(l => l.status === 'error').length;
    const skippedCount = logs.filter(l => l.status === 'skipped').length;
    
    if (errorCount === 0) {
      toast.success(`Generation complete! ${successCount} items generated, ${skippedCount} skipped.`);
    } else {
      toast.warning(`Generation complete. ${successCount} succeeded, ${errorCount} failed, ${skippedCount} skipped.`);
    }
  };

  const pauseGeneration = () => {
    pauseRef.current = true;
    setIsPaused(true);
  };

  const resumeGeneration = () => {
    pauseRef.current = false;
    setIsPaused(false);
    setRateLimitPaused(false);
    setRateLimitCountdown(0);
  };

  const stopGeneration = () => {
    abortRef.current = true;
    pauseRef.current = false;
    setIsGenerating(false);
    setIsPaused(false);
    setRateLimitPaused(false);
    setRateLimitCountdown(0);
  };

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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Bulk AI Content Generator
          </CardTitle>
          <CardDescription>
            Select locations and generate content, FAQs, and SEO metadata in bulk
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by district" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                {districts.map(d => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="missing_content">Missing Content</SelectItem>
                <SelectItem value="missing_faqs">Missing FAQs</SelectItem>
                <SelectItem value="missing_seo">Missing SEO</SelectItem>
                <SelectItem value="complete">Complete</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm" onClick={selectAll}>
              {selectedIds.size === filteredLocations.length ? 'Deselect All' : 'Select All'}
            </Button>
            <Button variant="outline" size="sm" onClick={selectMissing}>
              Select Missing Only
            </Button>
          </div>

          {/* Generation Type Selection */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium">Generate:</span>
            <div className="flex gap-2">
              <Button
                variant={generateTypes.has('content') ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleGenerateType('content')}
                disabled={isGenerating}
              >
                <FileText className="h-4 w-4 mr-1" />
                Content
              </Button>
              <Button
                variant={generateTypes.has('faqs') ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleGenerateType('faqs')}
                disabled={isGenerating}
              >
                <HelpCircle className="h-4 w-4 mr-1" />
                FAQs
              </Button>
              <Button
                variant={generateTypes.has('seo') ? 'default' : 'outline'}
                size="sm"
                onClick={() => toggleGenerateType('seo')}
                disabled={isGenerating}
              >
                <SearchIcon className="h-4 w-4 mr-1" />
                SEO
              </Button>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <Switch
                id="replace-mode"
                checked={replaceExisting}
                onCheckedChange={setReplaceExisting}
                disabled={isGenerating}
              />
              <Label htmlFor="replace-mode" className="text-sm">
                Replace existing
              </Label>
            </div>
          </div>

          {/* Advanced Options - Custom Prompt */}
          <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <Settings2 className="h-4 w-4" />
                Advanced Options
                <ChevronDown className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-4">
              <div className="grid gap-4 p-4 border rounded-lg bg-muted/30">
                <div className="space-y-2">
                  <Label htmlFor="prompt-template">Prompt Template</Label>
                  <Select value={promptTemplate} onValueChange={setPromptTemplate} disabled={isGenerating}>
                    <SelectTrigger id="prompt-template">
                      <SelectValue placeholder="Select a template" />
                    </SelectTrigger>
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="custom-prompt">Custom Prompt Addition</Label>
                    <Select value={promptMode} onValueChange={(v) => setPromptMode(v as 'append' | 'replace')} disabled={isGenerating}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="append">Append</SelectItem>
                        <SelectItem value="replace">Replace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Textarea
                    id="custom-prompt"
                    placeholder="Add custom instructions for AI generation... (e.g., 'Include more details about local cuisine and street food options')"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    disabled={isGenerating}
                    className="min-h-[80px]"
                  />
                  <p className="text-xs text-muted-foreground">
                    {promptMode === 'append' 
                      ? 'Your prompt will be added to the default instructions.' 
                      : 'Your prompt will replace the default instructions (use with caution).'}
                  </p>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>

          {/* Location List */}
          <ScrollArea className="h-[300px] border rounded-md p-4">
            <div className="space-y-2">
              {filteredLocations.map(loc => (
                <div 
                  key={loc.id} 
                  className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-md"
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedIds.has(loc.id)}
                      onCheckedChange={() => toggleSelect(loc.id)}
                      disabled={isGenerating}
                    />
                    <div>
                      <span className="font-medium">{loc.district}</span>
                      {loc.taluk && <span className="text-muted-foreground"> / {loc.taluk}</span>}
                      {loc.city_town && <span className="text-muted-foreground"> / {loc.city_town}</span>}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Badge variant={loc.has_content ? 'default' : 'outline'} className="text-xs">
                      Content
                    </Badge>
                    <Badge variant={loc.has_faqs ? 'default' : 'outline'} className="text-xs">
                      FAQs
                    </Badge>
                    <Badge variant={loc.has_seo ? 'default' : 'outline'} className="text-xs">
                      SEO
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Progress Section */}
          {isGenerating && (
            <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  Processing: {currentLocation ? getLocationName(currentLocation) : '...'}
                </span>
                <span className="text-sm text-muted-foreground">
                  {currentIndex + 1} / {selectedIds.size} locations
                </span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{Math.round(progress)}% complete</span>
                {rateLimitPaused && (
                  <span className="flex items-center gap-1 text-amber-500">
                    <AlertCircle className="h-3 w-3" />
                    Rate limited - resuming in {rateLimitCountdown}s
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-2">
            {!isGenerating ? (
              <Button onClick={startGeneration} disabled={selectedIds.size === 0}>
                <Play className="h-4 w-4 mr-2" />
                Start Generation ({selectedIds.size} locations)
              </Button>
            ) : (
              <>
                {isPaused && !rateLimitPaused ? (
                  <Button onClick={resumeGeneration} variant="outline">
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </Button>
                ) : !rateLimitPaused ? (
                  <Button onClick={pauseGeneration} variant="outline">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                ) : null}
                <Button onClick={stopGeneration} variant="destructive">
                  Stop
                </Button>
              </>
            )}
            <Button 
              variant="outline" 
              onClick={fetchLocationsWithStatus}
              disabled={isGenerating}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>

          {/* Generation Log */}
          {logs.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Generation Log</h4>
              <ScrollArea className="h-[200px] border rounded-md p-4">
                <div className="space-y-2">
                  {logs.slice().reverse().map((log, idx) => (
                    <div 
                      key={`${log.locationId}-${log.type}-${idx}`}
                      className="flex items-start gap-2 text-sm"
                    >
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
                      <span className="text-xs text-muted-foreground">
                        {log.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
