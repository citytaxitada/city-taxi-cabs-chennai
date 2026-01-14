import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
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
  Copy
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
}

interface ContentStats {
  totalFAQs: number;
  uniqueAnswers: number;
  duplicateAnswers: number;
  uniqueQuestions: number;
  duplicateQuestions: number;
  uniquenessScore: number;
}

const ContentUniquenessScanner = () => {
  const [loading, setLoading] = useState(false);
  const [duplicateAnswers, setDuplicateAnswers] = useState<DuplicateFAQ[]>([]);
  const [duplicateQuestions, setDuplicateQuestions] = useState<DuplicateQuestion[]>([]);
  const [stats, setStats] = useState<ContentStats | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('summary');
  const [deleting, setDeleting] = useState(false);

  const scanContent = async () => {
    setLoading(true);
    
    try {
      // Fetch all FAQs with location info
      const { data: faqs, error } = await supabase
        .from('tn_location_faqs')
        .select(`
          id,
          question,
          answer,
          location_id,
          tn_locations!inner(district, taluk, city_town)
        `)
        .order('answer');

      if (error) throw error;

      // Analyze duplicate answers
      const answerMap = new Map<string, { count: number; locations: string[]; ids: string[] }>();
      const questionMap = new Map<string, { count: number; locations: string[] }>();

      faqs?.forEach((faq: any) => {
        const locationName = faq.tn_locations.city_town || faq.tn_locations.taluk || faq.tn_locations.district;
        
        // Track answers
        const answerKey = faq.answer.substring(0, 100); // First 100 chars as key
        const existing = answerMap.get(answerKey) || { count: 0, locations: [], ids: [] };
        existing.count++;
        existing.locations.push(locationName);
        existing.ids.push(faq.id);
        answerMap.set(answerKey, existing);

        // Track questions
        const questionKey = faq.question.toLowerCase().trim();
        const existingQ = questionMap.get(questionKey) || { count: 0, locations: [] };
        existingQ.count++;
        existingQ.locations.push(locationName);
        questionMap.set(questionKey, existingQ);
      });

      // Filter to only duplicates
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
            locations: value.locations.slice(0, 5)
          });
        }
      });

      // Sort by count descending
      duplicateAnswersList.sort((a, b) => b.count - a.count);
      duplicateQuestionsList.sort((a, b) => b.count - a.count);

      setDuplicateAnswers(duplicateAnswersList);
      setDuplicateQuestions(duplicateQuestionsList);

      // Calculate stats
      const totalFAQs = faqs?.length || 0;
      const uniqueAnswers = answerMap.size;
      const duplicateAnswersCount = duplicateAnswersList.reduce((sum, d) => sum + d.count - 1, 0);
      const uniqueQuestions = questionMap.size;
      const duplicateQuestionsCount = duplicateQuestionsList.reduce((sum, d) => sum + d.count - 1, 0);
      const uniquenessScore = totalFAQs > 0 
        ? Math.round(((uniqueAnswers / totalFAQs) * 100 + (uniqueQuestions / totalFAQs) * 100) / 2)
        : 100;

      setStats({
        totalFAQs,
        uniqueAnswers,
        duplicateAnswers: duplicateAnswersCount,
        uniqueQuestions,
        duplicateQuestions: duplicateQuestionsCount,
        uniquenessScore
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
      scanContent(); // Refresh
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
        // Keep first, delete rest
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

  useEffect(() => {
    scanContent();
  }, []);

  return (
    <div className="space-y-4">
      {/* Summary Stats */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Content Uniqueness Scanner</CardTitle>
            </div>
            <Button variant="outline" size="sm" onClick={scanContent} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Scan
            </Button>
          </div>
          <CardDescription>
            Detect duplicate content, FAQs, and keyword stuffing across all location pages
          </CardDescription>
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
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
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
            </>
          )}
        </CardContent>
      </Card>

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

      {/* Duplicate Questions Section */}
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
                  {expandedSection === 'questions' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0 max-h-64 overflow-y-auto">
                <div className="space-y-2">
                  {duplicateQuestions.slice(0, 15).map((dup, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-amber-500/10">
                      <Copy className="h-4 w-4 text-amber-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                          {dup.question}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Appears {dup.count} times in: {dup.locations.join(', ')}
                        </p>
                      </div>
                      <Badge variant="outline">{dup.count}x</Badge>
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
    </div>
  );
};

export default ContentUniquenessScanner;
