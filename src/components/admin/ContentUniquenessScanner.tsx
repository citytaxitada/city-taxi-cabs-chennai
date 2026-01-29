import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  FileText,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Trash2,
  Copy,
  Edit3,
  RotateCcw,
  Loader2,
  Sparkles
} from 'lucide-react';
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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

interface DuplicateFAQ {
  answer: string;
  count: number;
  locations: string[];
  ids: string[];
}

interface DuplicateQuestion {
  question: string;
  count: number;
  locations: string[];
  ids: string[];
  locationIds: string[];
}

interface ContentStats {
  totalFAQs: number;
  uniqueAnswers: number;
  duplicateAnswers: number;
  uniqueQuestions: number;
  duplicateQuestions: number;
  uniquenessScore: number;
  // Word count metrics
  totalLocations: number;
  locationsWithContent: number;
  avgWordCount: number;
  lowWordCountPages: number;
  wordCountScore: number;
}

interface EditFAQData {
  id: string;
  question: string;
  answer: string;
  locationName: string;
  locationId: string;
}

interface LocationWordCount {
  id: string;
  name: string;
  slug: string;
  wordCount: number;
  hasUniqueIntro: boolean;
  faqCount: number;
}

const MINIMUM_WORD_COUNT = 700;

const ContentUniquenessScanner = () => {
  const [loading, setLoading] = useState(false);
  const [duplicateAnswers, setDuplicateAnswers] = useState<DuplicateFAQ[]>([]);
  const [duplicateQuestions, setDuplicateQuestions] = useState<DuplicateQuestion[]>([]);
  const [stats, setStats] = useState<ContentStats | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('summary');
  const [deleting, setDeleting] = useState(false);
  const [regenerating, setRegenerating] = useState<string | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<EditFAQData | null>(null);
  const [saving, setSaving] = useState(false);
  const [lowWordCountLocations, setLowWordCountLocations] = useState<LocationWordCount[]>([]);

  const scanContent = async () => {
    setLoading(true);
    
    try {
      // Fetch FAQs with location data
      const { data: faqs, error } = await supabase
        .from('tn_location_faqs')
        .select(`
          id,
          question,
          answer,
          location_id,
          tn_locations!inner(id, district, taluk, city_town)
        `)
        .order('answer');

      if (error) throw error;

      // Fetch locations with word counts
      const { data: locations, error: locError } = await supabase
        .from('tn_locations')
        .select('id, district, taluk, city_town, slug, content_word_count, hero_description')
        .eq('is_active', true);

      if (locError) throw locError;

      // Calculate word count metrics
      const totalLocations = locations?.length || 0;
      const locationsWithContent = locations?.filter(l => (l.content_word_count || 0) > 0).length || 0;
      const totalWords = locations?.reduce((sum, l) => sum + (l.content_word_count || 0), 0) || 0;
      const avgWordCount = totalLocations > 0 ? Math.round(totalWords / totalLocations) : 0;
      
      // Count FAQs per location
      const faqCountMap = new Map<string, number>();
      faqs?.forEach((faq: any) => {
        const count = faqCountMap.get(faq.location_id) || 0;
        faqCountMap.set(faq.location_id, count + 1);
      });

      // Check for unique intros (hero_description should be unique per location)
      const introSet = new Set<string>();
      const duplicateIntros = new Set<string>();
      locations?.forEach(l => {
        if (l.hero_description) {
          const introKey = l.hero_description.substring(0, 100).toLowerCase();
          if (introSet.has(introKey)) {
            duplicateIntros.add(introKey);
          }
          introSet.add(introKey);
        }
      });

      // Find locations with low word count
      const lowWordCountList: LocationWordCount[] = (locations || [])
        .filter(l => (l.content_word_count || 0) < MINIMUM_WORD_COUNT)
        .map(l => {
          const heroIntro = l.hero_description?.substring(0, 100).toLowerCase() || '';
          return {
            id: l.id,
            name: l.city_town || l.taluk || l.district,
            slug: l.slug,
            wordCount: l.content_word_count || 0,
            hasUniqueIntro: !duplicateIntros.has(heroIntro),
            faqCount: faqCountMap.get(l.id) || 0
          };
        })
        .sort((a, b) => a.wordCount - b.wordCount);

      setLowWordCountLocations(lowWordCountList);

      const lowWordCountPages = lowWordCountList.length;
      const wordCountScore = totalLocations > 0 
        ? Math.round(((totalLocations - lowWordCountPages) / totalLocations) * 100) 
        : 100;

      // Process FAQ duplicates
      const answerMap = new Map<string, { count: number; locations: string[]; ids: string[] }>();
      const questionMap = new Map<string, { count: number; locations: string[]; ids: string[]; locationIds: string[] }>();

      faqs?.forEach((faq: any) => {
        const locationName = faq.tn_locations.city_town || faq.tn_locations.taluk || faq.tn_locations.district;
        
        const answerKey = faq.answer.substring(0, 100);
        const existing = answerMap.get(answerKey) || { count: 0, locations: [], ids: [] };
        existing.count++;
        existing.locations.push(locationName);
        existing.ids.push(faq.id);
        answerMap.set(answerKey, existing);

        const questionKey = faq.question.toLowerCase().trim();
        const existingQ = questionMap.get(questionKey) || { count: 0, locations: [], ids: [], locationIds: [] };
        existingQ.count++;
        existingQ.locations.push(locationName);
        existingQ.ids.push(faq.id);
        existingQ.locationIds.push(faq.tn_locations.id);
        questionMap.set(questionKey, existingQ);
      });

      const duplicateAnswersList: DuplicateFAQ[] = [];
      answerMap.forEach((value, key) => {
        if (value.count > 1) {
          duplicateAnswersList.push({
            answer: key,
            count: value.count,
            locations: value.locations.slice(0, 5),
            ids: value.ids
          });
        }
      });

      const duplicateQuestionsList: DuplicateQuestion[] = [];
      questionMap.forEach((value, key) => {
        if (value.count > 1) {
          duplicateQuestionsList.push({
            question: key,
            count: value.count,
            locations: value.locations.slice(0, 5),
            ids: value.ids,
            locationIds: value.locationIds
          });
        }
      });

      duplicateAnswersList.sort((a, b) => b.count - a.count);
      duplicateQuestionsList.sort((a, b) => b.count - a.count);

      setDuplicateAnswers(duplicateAnswersList);
      setDuplicateQuestions(duplicateQuestionsList);

      const totalFAQs = faqs?.length || 0;
      const uniqueAnswers = answerMap.size;
      const duplicateAnswersCount = duplicateAnswersList.reduce((sum, d) => sum + d.count - 1, 0);
      const uniqueQuestions = questionMap.size;
      const duplicateQuestionsCount = duplicateQuestionsList.reduce((sum, d) => sum + d.count - 1, 0);
      
      // Combined uniqueness score including word count
      const faqUniquenessScore = totalFAQs > 0 
        ? Math.round(((uniqueAnswers / totalFAQs) * 100 + (uniqueQuestions / totalFAQs) * 100) / 2)
        : 100;
      const uniquenessScore = Math.round((faqUniquenessScore * 0.6) + (wordCountScore * 0.4));

      setStats({
        totalFAQs,
        uniqueAnswers,
        duplicateAnswers: duplicateAnswersCount,
        uniqueQuestions,
        duplicateQuestions: duplicateQuestionsCount,
        uniquenessScore,
        // Word count metrics
        totalLocations,
        locationsWithContent,
        avgWordCount,
        lowWordCountPages,
        wordCountScore
      });

    } catch (error) {
      console.error('Error scanning content:', error);
      toast.error('Failed to scan content');
    } finally {
      setLoading(false);
    }
  };

  const deleteDuplicateFAQs = async (ids: string[], keepFirst: boolean = true) => {
    setDeleting(true);
    const idsToDelete = keepFirst ? ids.slice(1) : ids;
    
    try {
      const { error } = await supabase
        .from('tn_location_faqs')
        .delete()
        .in('id', idsToDelete);

      if (error) throw error;

      toast.success(`Deleted ${idsToDelete.length} duplicate FAQs`);
      scanContent();
    } catch (error) {
      console.error('Error deleting FAQs:', error);
      toast.error('Failed to delete FAQs');
    } finally {
      setDeleting(false);
    }
  };

  const deleteAllDuplicates = async () => {
    setDeleting(true);
    let totalDeleted = 0;

    try {
      for (const dup of duplicateAnswers) {
        const idsToDelete = dup.ids.slice(1);
        if (idsToDelete.length > 0) {
          const { error } = await supabase
            .from('tn_location_faqs')
            .delete()
            .in('id', idsToDelete);
          
          if (!error) {
            totalDeleted += idsToDelete.length;
          }
        }
      }

      toast.success(`Deleted ${totalDeleted} duplicate FAQs`);
      scanContent();
    } catch (error) {
      console.error('Error deleting all duplicates:', error);
      toast.error('Failed to delete all duplicates');
    } finally {
      setDeleting(false);
    }
  };

  const deleteQuestionDuplicates = async (ids: string[], keepFirst: boolean = true) => {
    setDeleting(true);
    const idsToDelete = keepFirst ? ids.slice(1) : ids;
    
    try {
      const { error } = await supabase
        .from('tn_location_faqs')
        .delete()
        .in('id', idsToDelete);

      if (error) throw error;

      toast.success(`Deleted ${idsToDelete.length} duplicate questions`);
      scanContent();
    } catch (error) {
      console.error('Error deleting question duplicates:', error);
      toast.error('Failed to delete question duplicates');
    } finally {
      setDeleting(false);
    }
  };

  const deleteAllQuestionDuplicates = async () => {
    setDeleting(true);
    let totalDeleted = 0;

    try {
      for (const dup of duplicateQuestions) {
        const idsToDelete = dup.ids.slice(1);
        if (idsToDelete.length > 0) {
          const { error } = await supabase
            .from('tn_location_faqs')
            .delete()
            .in('id', idsToDelete);
          
          if (!error) {
            totalDeleted += idsToDelete.length;
          }
        }
      }

      toast.success(`Deleted ${totalDeleted} duplicate questions`);
      scanContent();
    } catch (error) {
      console.error('Error deleting all question duplicates:', error);
      toast.error('Failed to delete all question duplicates');
    } finally {
      setDeleting(false);
    }
  };

  const openEditDialog = async (faqId: string, question: string, locationName: string) => {
    try {
      const { data, error } = await supabase
        .from('tn_location_faqs')
        .select('id, question, answer, location_id')
        .eq('id', faqId)
        .single();

      if (error) throw error;

      setEditingFAQ({
        id: data.id,
        question: data.question,
        answer: data.answer,
        locationName,
        locationId: data.location_id
      });
      setEditDialogOpen(true);
    } catch (error) {
      console.error('Error fetching FAQ:', error);
      toast.error('Failed to load FAQ for editing');
    }
  };

  const saveFAQEdit = async () => {
    if (!editingFAQ) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from('tn_location_faqs')
        .update({
          question: editingFAQ.question,
          answer: editingFAQ.answer
        })
        .eq('id', editingFAQ.id);

      if (error) throw error;

      toast.success('FAQ updated successfully');
      setEditDialogOpen(false);
      setEditingFAQ(null);
      scanContent();
    } catch (error) {
      console.error('Error saving FAQ:', error);
      toast.error('Failed to save FAQ');
    } finally {
      setSaving(false);
    }
  };

  const regenerateFAQ = async (locationId: string, faqIds: string[], locationName: string) => {
    setRegenerating(locationId);

    try {
      // Get location details
      const { data: location, error: locError } = await supabase
        .from('tn_locations')
        .select('id, district, taluk, city_town, location_type')
        .eq('id', locationId)
        .single();

      if (locError) throw locError;

      // Delete the duplicate FAQs first (keep first one)
      if (faqIds.length > 1) {
        const { error: deleteError } = await supabase
          .from('tn_location_faqs')
          .delete()
          .in('id', faqIds.slice(1));

        if (deleteError) throw deleteError;
      }

      // Call edge function to regenerate unique FAQs
      const { data, error } = await supabase.functions.invoke('generate-location-content', {
        body: {
          locationId: location.id,
          district: location.district,
          taluk: location.taluk,
          cityTown: location.city_town,
          generateType: 'faqs',
          replaceExisting: true,
          locationType: location.location_type || 'town'
        }
      });

      if (error) throw error;

      if (data?.success) {
        toast.success(`Regenerated unique FAQs for ${locationName}`);
        scanContent();
      } else {
        throw new Error(data?.error || 'Failed to regenerate FAQs');
      }
    } catch (error) {
      console.error('Error regenerating FAQs:', error);
      toast.error(`Failed to regenerate FAQs: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setRegenerating(null);
    }
  };

  const regenerateAllDuplicateQuestions = async () => {
    setRegenerating('all');
    let regenerated = 0;
    let failed = 0;

    try {
      // Get all unique location IDs from duplicate questions
      const uniqueLocationIds = [...new Set(duplicateQuestions.flatMap(d => d.locationIds))];
      const totalLocations = uniqueLocationIds.length;
      
      toast.info(`Starting regeneration for ${totalLocations} locations...`, { duration: 3000 });

      // Process ALL locations, not just 5
      for (let i = 0; i < uniqueLocationIds.length; i++) {
        const locationId = uniqueLocationIds[i];
        
        try {
          const { data: location, error: locError } = await supabase
            .from('tn_locations')
            .select('id, district, taluk, city_town, location_type')
            .eq('id', locationId)
            .single();

          if (locError) {
            failed++;
            continue;
          }

          // First delete existing FAQs for this location to ensure fresh generation
          const { error: deleteError } = await supabase
            .from('tn_location_faqs')
            .delete()
            .eq('location_id', locationId);

          if (deleteError) {
            console.error(`Failed to delete FAQs for ${locationId}:`, deleteError);
          }

          // Generate new FAQs
          const { data, error } = await supabase.functions.invoke('generate-location-content', {
            body: {
              locationId: location.id,
              district: location.district,
              taluk: location.taluk,
              cityTown: location.city_town,
              generateType: 'faqs',
              replaceExisting: true,
              locationType: location.location_type || 'town'
            }
          });

          if (!error && data?.success) {
            regenerated++;
          } else {
            failed++;
          }

          // Progress toast every 10 locations
          if ((i + 1) % 10 === 0) {
            toast.info(`Progress: ${i + 1}/${totalLocations} locations processed...`, { duration: 2000 });
          }

          // Small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 300));
        } catch (err) {
          failed++;
          console.error(`Error processing location ${locationId}:`, err);
        }
      }

      if (regenerated > 0) {
        toast.success(`✅ Regenerated FAQs for ${regenerated} locations${failed > 0 ? ` (${failed} failed)` : ''}`);
      } else {
        toast.error('Failed to regenerate any FAQs');
      }
      
      scanContent();
    } catch (error) {
      console.error('Error regenerating all:', error);
      toast.error('Failed to regenerate all FAQs');
    } finally {
      setRegenerating(null);
    }
  };

  useEffect(() => {
    scanContent();
  }, []);

  const isFullyUnique = stats && stats.duplicateAnswers === 0 && stats.duplicateQuestions === 0;

  return (
    <div className="space-y-4">
      {/* Summary Stats Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  Content Uniqueness Scanner
                  {isFullyUnique && (
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      100% Unique
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription className="text-xs">
                  Detect duplicate content, FAQs, and keyword stuffing across all location pages
                </CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={scanContent} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Scan
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {stats && (
            <>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Content Uniqueness Score</span>
                  <span className={`text-lg font-bold ${
                    stats.uniquenessScore >= 80 ? 'text-emerald-600' :
                    stats.uniquenessScore >= 50 ? 'text-amber-600' : 'text-red-600'
                  }`}>
                    {stats.uniquenessScore}%
                  </span>
                </div>
                <Progress 
                  value={stats.uniquenessScore} 
                  className={`h-2 ${
                    stats.uniquenessScore >= 80 ? '[&>div]:bg-emerald-500' :
                    stats.uniquenessScore >= 50 ? '[&>div]:bg-amber-500' : '[&>div]:bg-red-500'
                  }`}
                />
              </div>
              
              {/* FAQ Stats */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
                  <p className="text-2xl font-bold text-primary">{stats.totalFAQs}</p>
                  <p className="text-xs text-muted-foreground">Total FAQs</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
                  <p className="text-2xl font-bold text-emerald-600">{stats.uniqueAnswers}</p>
                  <p className="text-xs text-muted-foreground">Unique Answers</p>
                </div>
                <div className={`p-3 rounded-lg text-center ${
                  stats.duplicateAnswers > 0 
                    ? 'bg-red-500/10 border border-red-500/30' 
                    : 'bg-emerald-500/10 border border-emerald-500/30'
                }`}>
                  <p className={`text-2xl font-bold ${
                    stats.duplicateAnswers > 0 ? 'text-red-600' : 'text-emerald-600'
                  }`}>
                    {stats.duplicateAnswers}
                  </p>
                  <p className="text-xs text-muted-foreground">Duplicate Answers</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
                  <p className="text-2xl font-bold text-emerald-600">{stats.uniqueQuestions}</p>
                  <p className="text-xs text-muted-foreground">Unique Questions</p>
                </div>
                <div className={`p-3 rounded-lg text-center ${
                  stats.duplicateQuestions > 0 
                    ? 'bg-amber-500/10 border border-amber-500/30' 
                    : 'bg-emerald-500/10 border border-emerald-500/30'
                }`}>
                  <p className={`text-2xl font-bold ${
                    stats.duplicateQuestions > 0 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {stats.duplicateQuestions}
                  </p>
                  <p className="text-xs text-muted-foreground">Duplicate Questions</p>
                </div>
              </div>

              {/* Word Count Stats */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Word Count Analysis (Min: {MINIMUM_WORD_COUNT} words)
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary">{stats.totalLocations}</p>
                    <p className="text-xs text-muted-foreground">Total Locations</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-center">
                    <p className="text-2xl font-bold text-blue-600">{stats.avgWordCount}</p>
                    <p className="text-xs text-muted-foreground">Avg Word Count</p>
                  </div>
                  <div className={`p-3 rounded-lg text-center ${
                    stats.lowWordCountPages > 0 
                      ? 'bg-amber-500/10 border border-amber-500/30' 
                      : 'bg-emerald-500/10 border border-emerald-500/30'
                  }`}>
                    <p className={`text-2xl font-bold ${
                      stats.lowWordCountPages > 0 ? 'text-amber-600' : 'text-emerald-600'
                    }`}>
                      {stats.lowWordCountPages}
                    </p>
                    <p className="text-xs text-muted-foreground">Below {MINIMUM_WORD_COUNT} Words</p>
                  </div>
                  <div className={`p-3 rounded-lg text-center ${
                    stats.wordCountScore >= 80 
                      ? 'bg-emerald-500/10 border border-emerald-500/30' 
                      : stats.wordCountScore >= 50
                        ? 'bg-amber-500/10 border border-amber-500/30'
                        : 'bg-red-500/10 border border-red-500/30'
                  }`}>
                    <p className={`text-2xl font-bold ${
                      stats.wordCountScore >= 80 ? 'text-emerald-600' : 
                      stats.wordCountScore >= 50 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                      {stats.wordCountScore}%
                    </p>
                    <p className="text-xs text-muted-foreground">Word Count Score</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Low Word Count Pages Section */}
      {lowWordCountLocations.length > 0 && (
        <Collapsible 
          open={expandedSection === 'wordcount'} 
          onOpenChange={() => setExpandedSection(expandedSection === 'wordcount' ? null : 'wordcount')}
        >
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-amber-500" />
                    <CardTitle className="text-lg">
                      Low Word Count Pages ({lowWordCountLocations.length})
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/30">
                      Below {MINIMUM_WORD_COUNT} words
                    </Badge>
                    {expandedSection === 'wordcount' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Location</TableHead>
                      <TableHead className="w-24 text-right">Words</TableHead>
                      <TableHead className="w-24 text-right">FAQs</TableHead>
                      <TableHead className="w-28">Unique Intro</TableHead>
                      <TableHead className="w-20">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lowWordCountLocations.slice(0, 30).map((loc) => (
                      <TableRow key={loc.id}>
                        <TableCell className="font-medium">
                          <a 
                            href={`/tamil-nadu/${loc.slug}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {loc.name}
                          </a>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={loc.wordCount < 400 ? 'text-red-600 font-medium' : 'text-amber-600'}>
                            {loc.wordCount}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">{loc.faqCount}</TableCell>
                        <TableCell>
                          {loc.hasUniqueIntro ? (
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Yes
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/30">
                              <XCircle className="h-3 w-3 mr-1" />
                              Duplicate
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={loc.wordCount < 400 ? 'destructive' : 'secondary'}>
                            {loc.wordCount < 400 ? 'Critical' : 'Low'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {lowWordCountLocations.length > 30 && (
                  <p className="text-xs text-muted-foreground text-center py-2">
                    Showing 30 of {lowWordCountLocations.length} pages with low word count
                  </p>
                )}
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      )}

      {/* Duplicate Answers Section */}
      {duplicateAnswers.length > 0 && (
        <Collapsible 
          open={expandedSection === 'answers'} 
          onOpenChange={() => setExpandedSection(expandedSection === 'answers' ? null : 'answers')}
        >
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <CardTitle className="text-lg">
                      Duplicate FAQ Answers ({duplicateAnswers.length} patterns)
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm" disabled={deleting}>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete All Duplicates
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete All Duplicate FAQs?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will delete all duplicate FAQ answers, keeping only the first occurrence of each.
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={deleteAllDuplicates}>
                            Delete All
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    {expandedSection === 'answers' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Answer Preview</TableHead>
                      <TableHead className="w-20">Count</TableHead>
                      <TableHead>Locations</TableHead>
                      <TableHead className="w-24">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {duplicateAnswers.slice(0, 20).map((dup, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-xs max-w-xs truncate">
                          {dup.answer}...
                        </TableCell>
                        <TableCell>
                          <Badge variant="destructive">{dup.count}</Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {dup.locations.join(', ')}
                          {dup.locations.length < dup.count && `... +${dup.count - dup.locations.length} more`}
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => deleteDuplicateFAQs(dup.ids)}
                            disabled={deleting}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      )}

      {/* Duplicate Questions Section - Enhanced with Edit/Delete/Regenerate */}
      {duplicateQuestions.length > 0 && (
        <Collapsible 
          open={expandedSection === 'questions'} 
          onOpenChange={() => setExpandedSection(expandedSection === 'questions' ? null : 'questions')}
        >
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    <CardTitle className="text-lg">
                      Duplicate FAQ Questions ({duplicateQuestions.length} patterns)
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm" disabled={deleting || regenerating === 'all'}>
                          {regenerating === 'all' ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Sparkles className="h-4 w-4 mr-2" />
                          )}
                          Regenerate All
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Regenerate All Duplicate FAQs?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will use AI to regenerate unique FAQs for locations with duplicate questions.
                            This process may take a few minutes. Max 5 locations at a time.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={regenerateAllDuplicateQuestions}>
                            Regenerate
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm" disabled={deleting}>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete All
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete All Duplicate Questions?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will delete all duplicate FAQ questions, keeping only the first occurrence of each.
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={deleteAllQuestionDuplicates}>
                            Delete All
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    {expandedSection === 'questions' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  {duplicateQuestions.slice(0, 15).map((dup, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                      <Copy className="h-4 w-4 text-amber-600 flex-shrink-0 mt-1" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                          {dup.question}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Appears {dup.count} times in: {dup.locations.join(', ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <Badge variant="outline">{dup.count}x</Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2"
                          onClick={() => openEditDialog(dup.ids[0], dup.question, dup.locations[0])}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2"
                          onClick={() => regenerateFAQ(dup.locationIds[0], dup.ids, dup.locations[0])}
                          disabled={regenerating === dup.locationIds[0]}
                        >
                          {regenerating === dup.locationIds[0] ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <RotateCcw className="h-3.5 w-3.5" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-red-500 hover:text-red-600"
                          onClick={() => deleteQuestionDuplicates(dup.ids)}
                          disabled={deleting}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      )}

      {/* Success State */}
      {stats && stats.duplicateAnswers === 0 && stats.duplicateQuestions === 0 && (
        <Card className="border-emerald-500/30 bg-emerald-500/5">
          <CardContent className="py-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300">
              Content is 100% Unique!
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              No duplicate FAQs or content patterns detected across all location pages.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Edit FAQ Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit FAQ</DialogTitle>
            <DialogDescription>
              Edit the FAQ for {editingFAQ?.locationName}. Make the question and answer unique.
            </DialogDescription>
          </DialogHeader>
          {editingFAQ && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="faq-question">Question</Label>
                <Input
                  id="faq-question"
                  value={editingFAQ.question}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, question: e.target.value })}
                  placeholder="Enter a unique question..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="faq-answer">Answer</Label>
                <Textarea
                  id="faq-answer"
                  value={editingFAQ.answer}
                  onChange={(e) => setEditingFAQ({ ...editingFAQ, answer: e.target.value })}
                  placeholder="Enter a unique answer..."
                  rows={5}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveFAQEdit} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ContentUniquenessScanner;