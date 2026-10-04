import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  HelpCircle,
  Search,
  Code,
  Edit3,
  Save,
  Eye,
  Loader2,
  FileDown,
} from 'lucide-react';
import { TOP_INDUSTRY_KEYWORDS, getLocationKeywords } from '@/data/internalLinksMap';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ContentItem {
  content_type: string;
  name: string;
  description: string | null;
  distance_km: number | null;
  is_featured: boolean;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOData {
  meta_title: string;
  meta_description: string;
  hero_description: string;
}

interface ContentPreviewModalProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
  locationName: string;
  generatedContent?: ContentItem[];
  generatedFaqs?: FAQItem[];
  generatedSeo?: SEOData;
  onApprove: () => void;
  onEdit?: (type: 'content' | 'faqs' | 'seo', data: any) => void;
}

// SEO Validation checks
const validateSEO = (seo: SEOData, locationName: string) => {
  const checks: { label: string; pass: boolean; message: string }[] = [];
  const locationKeywords = getLocationKeywords(locationName);
  
  // Title length check
  const titleLength = seo.meta_title?.length || 0;
  checks.push({
    label: 'Title Length',
    pass: titleLength >= 50 && titleLength <= 60,
    message: `${titleLength} chars (optimal: 50-60)`,
  });
  
  // Meta description length
  const descLength = seo.meta_description?.length || 0;
  checks.push({
    label: 'Meta Description',
    pass: descLength >= 150 && descLength <= 160,
    message: `${descLength} chars (optimal: 150-160)`,
  });
  
  // Keyword presence in title
  const titleLower = seo.meta_title?.toLowerCase() || '';
  const hasKeywordInTitle = locationKeywords.some(kw => 
    titleLower.includes(kw.toLowerCase().replace('{location}', locationName.toLowerCase()))
  ) || titleLower.includes('cab') || titleLower.includes('taxi');
  checks.push({
    label: 'Keywords in Title',
    pass: hasKeywordInTitle,
    message: hasKeywordInTitle ? 'Found target keywords' : 'Missing target keywords',
  });
  
  // Hero description
  const heroLength = seo.hero_description?.length || 0;
  checks.push({
    label: 'Hero Description',
    pass: heroLength >= 100 && heroLength <= 300,
    message: `${heroLength} chars (optimal: 100-300)`,
  });
  
  // CTA presence
  const heroLower = seo.hero_description?.toLowerCase() || '';
  const hasCTA = heroLower.includes('book') || heroLower.includes('whatsapp') || heroLower.includes('call');
  checks.push({
    label: 'CTA Present',
    pass: hasCTA,
    message: hasCTA ? 'Call-to-action found' : 'Missing call-to-action',
  });
  
  return checks;
};

// Content validation
const validateContent = (content: ContentItem[]) => {
  const checks: { label: string; pass: boolean; message: string }[] = [];
  
  // Content count
  const count = content?.length || 0;
  checks.push({
    label: 'Content Items',
    pass: count >= 12 && count <= 18,
    message: `${count} items (optimal: 12-18)`,
  });
  
  // Content type diversity
  const types = new Set(content?.map(c => c.content_type) || []);
  checks.push({
    label: 'Type Diversity',
    pass: types.size >= 5,
    message: `${types.size} unique types (min: 5)`,
  });
  
  // Featured items
  const featured = content?.filter(c => c.is_featured).length || 0;
  checks.push({
    label: 'Featured Items',
    pass: featured >= 3 && featured <= 5,
    message: `${featured} featured (optimal: 3-5)`,
  });
  
  // Description quality
  const withGoodDesc = content?.filter(c => (c.description?.length || 0) >= 50).length || 0;
  checks.push({
    label: 'Description Quality',
    pass: withGoodDesc >= count * 0.8,
    message: `${withGoodDesc}/${count} have good descriptions`,
  });
  
  return checks;
};

// FAQ validation
const validateFaqs = (faqs: FAQItem[], locationName: string) => {
  const checks: { label: string; pass: boolean; message: string }[] = [];
  
  // FAQ count
  const count = faqs?.length || 0;
  checks.push({
    label: 'FAQ Count',
    pass: count >= 8 && count <= 12,
    message: `${count} FAQs (optimal: 8-12)`,
  });
  
  // Answer length
  const goodAnswers = faqs?.filter(f => f.answer.length >= 80 && f.answer.length <= 300).length || 0;
  checks.push({
    label: 'Answer Length',
    pass: goodAnswers >= count * 0.7,
    message: `${goodAnswers}/${count} have good length`,
  });
  
  // Location mention
  const mentionsLocation = faqs?.filter(f => 
    f.question.toLowerCase().includes(locationName.toLowerCase()) ||
    f.answer.toLowerCase().includes(locationName.toLowerCase())
  ).length || 0;
  checks.push({
    label: 'Location Relevance',
    pass: mentionsLocation >= count * 0.5,
    message: `${mentionsLocation}/${count} mention location`,
  });
  
  // CTA in answers
  const hasCTA = faqs?.some(f => 
    f.answer.toLowerCase().includes('book') ||
    f.answer.toLowerCase().includes('whatsapp') ||
    f.answer.toLowerCase().includes('+91')
  );
  checks.push({
    label: 'CTA in FAQs',
    pass: !!hasCTA,
    message: hasCTA ? 'Booking CTA found' : 'Missing booking CTA',
  });
  
  return checks;
};

const calculateScore = (checks: { pass: boolean }[]) => {
  const passed = checks.filter(c => c.pass).length;
  return Math.round((passed / checks.length) * 100);
};

export function ContentPreviewModal({
  open,
  onClose,
  locationId,
  locationName,
  generatedContent = [],
  generatedFaqs = [],
  generatedSeo,
  onApprove,
  onEdit,
}: ContentPreviewModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editedSeo, setEditedSeo] = useState(generatedSeo);
  
  const seoChecks = generatedSeo ? validateSEO(generatedSeo, locationName) : [];
  const contentChecks = validateContent(generatedContent);
  const faqChecks = validateFaqs(generatedFaqs, locationName);
  
  const seoScore = seoChecks.length > 0 ? calculateScore(seoChecks) : 0;
  const contentScore = contentChecks.length > 0 ? calculateScore(contentChecks) : 0;
  const faqScore = faqChecks.length > 0 ? calculateScore(faqChecks) : 0;
  const overallScore = Math.round((seoScore + contentScore + faqScore) / 3);
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };
  
  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Save all content to database
  const handleSaveAll = async () => {
    if (!locationId) {
      toast.error('Location ID is missing');
      return;
    }

    setIsSaving(true);
    try {
      // Save SEO data to tn_locations
      if (editedSeo || generatedSeo) {
        const seoData = editedSeo || generatedSeo;
        const { error: seoError } = await supabase
          .from('tn_locations')
          .update({
            meta_title: seoData?.meta_title,
            meta_description: seoData?.meta_description,
            hero_description: seoData?.hero_description,
            updated_at: new Date().toISOString(),
          })
          .eq('id', locationId);

        if (seoError) throw seoError;
      }

      // Delete existing content and insert new
      if (generatedContent.length > 0) {
        await supabase
          .from('tn_location_content')
          .delete()
          .eq('location_id', locationId);

        const contentToInsert = generatedContent.map((item, idx) => ({
          location_id: locationId,
          content_type: item.content_type,
          name: item.name,
          description: item.description,
          distance_km: item.distance_km,
          is_featured: item.is_featured,
          sort_order: idx + 1,
        }));

        const { error: contentError } = await supabase
          .from('tn_location_content')
          .insert(contentToInsert);

        if (contentError) throw contentError;
      }

      // Delete existing FAQs and insert new
      if (generatedFaqs.length > 0) {
        await supabase
          .from('tn_location_faqs')
          .delete()
          .eq('location_id', locationId);

        const faqsToInsert = generatedFaqs.map((faq, idx) => ({
          location_id: locationId,
          question: faq.question,
          answer: faq.answer,
          sort_order: idx + 1,
        }));

        const { error: faqError } = await supabase
          .from('tn_location_faqs')
          .insert(faqsToInsert);

        if (faqError) throw faqError;
      }

      toast.success(`Content saved for ${locationName}`);
      onApprove();
    } catch (error: any) {
      console.error('Save error:', error);
      toast.error(error.message || 'Failed to save content');
    } finally {
      setIsSaving(false);
    }
  };

  // Save as draft (just SEO for now)
  const handleSaveDraft = async () => {
    if (!locationId) {
      toast.error('Location ID is missing');
      return;
    }

    setIsSaving(true);
    try {
      const seoData = editedSeo || generatedSeo;
      if (seoData) {
        const { error } = await supabase
          .from('tn_locations')
          .update({
            meta_title: seoData.meta_title,
            meta_description: seoData.meta_description,
            hero_description: seoData.hero_description,
            updated_at: new Date().toISOString(),
          })
          .eq('id', locationId);

        if (error) throw error;
      }
      
      toast.success('Draft saved successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save draft');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Content Preview: {locationName}
          </DialogTitle>
          <DialogDescription>
            Review generated content before publishing. Overall Score: 
            <span className={`ml-2 font-bold ${getScoreColor(overallScore)}`}>
              {overallScore}%
            </span>
          </DialogDescription>
        </DialogHeader>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center gap-1">
              Overview
            </TabsTrigger>
            <TabsTrigger value="seo" className="flex items-center gap-1">
              <Search className="h-3 w-3" />
              SEO ({seoScore}%)
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              Content ({contentScore}%)
            </TabsTrigger>
            <TabsTrigger value="faqs" className="flex items-center gap-1">
              <HelpCircle className="h-3 w-3" />
              FAQs ({faqScore}%)
            </TabsTrigger>
          </TabsList>
          
          <ScrollArea className="flex-1 mt-4">
            <TabsContent value="overview" className="space-y-4 pr-4">
              {/* Score Overview */}
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">SEO Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${getScoreColor(seoScore)}`}>
                      {seoScore}%
                    </div>
                    <Progress value={seoScore} className={`h-2 mt-2 ${getScoreBg(seoScore)}`} />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Content Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${getScoreColor(contentScore)}`}>
                      {contentScore}%
                    </div>
                    <Progress value={contentScore} className={`h-2 mt-2 ${getScoreBg(contentScore)}`} />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">FAQ Score</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${getScoreColor(faqScore)}`}>
                      {faqScore}%
                    </div>
                    <Progress value={faqScore} className={`h-2 mt-2 ${getScoreBg(faqScore)}`} />
                  </CardContent>
                </Card>
              </div>
              
              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Generated Content Summary</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Content Items:</span>
                    <span className="ml-2 font-medium">{generatedContent.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">FAQs:</span>
                    <span className="ml-2 font-medium">{generatedFaqs.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">SEO:</span>
                    <span className="ml-2 font-medium">{generatedSeo ? 'Generated' : 'Not generated'}</span>
                  </div>
                </CardContent>
              </Card>
              
              {/* All Checks */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Validation Checks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[...seoChecks, ...contentChecks, ...faqChecks].map((check, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {check.pass ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-500" />
                        )}
                        <span>{check.label}</span>
                      </div>
                      <span className={check.pass ? 'text-muted-foreground' : 'text-red-500'}>
                        {check.message}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="seo" className="space-y-4 pr-4">
              {generatedSeo ? (
                <>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-sm">SEO Metadata</CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setIsEditing(!isEditing)}
                      >
                        <Edit3 className="h-4 w-4 mr-1" />
                        {isEditing ? 'Cancel' : 'Edit'}
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-xs text-muted-foreground">Meta Title ({generatedSeo.meta_title?.length || 0} chars)</label>
                        {isEditing ? (
                          <Textarea 
                            value={editedSeo?.meta_title || ''} 
                            onChange={(e) => setEditedSeo({ ...editedSeo!, meta_title: e.target.value })}
                            className="mt-1"
                          />
                        ) : (
                          <p className="font-medium">{generatedSeo.meta_title}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground">Meta Description ({generatedSeo.meta_description?.length || 0} chars)</label>
                        {isEditing ? (
                          <Textarea 
                            value={editedSeo?.meta_description || ''} 
                            onChange={(e) => setEditedSeo({ ...editedSeo!, meta_description: e.target.value })}
                            className="mt-1"
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">{generatedSeo.meta_description}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground">Hero Description ({generatedSeo.hero_description?.length || 0} chars)</label>
                        {isEditing ? (
                          <Textarea 
                            value={editedSeo?.hero_description || ''} 
                            onChange={(e) => setEditedSeo({ ...editedSeo!, hero_description: e.target.value })}
                            className="mt-1"
                            rows={3}
                          />
                        ) : (
                          <p className="text-sm">{generatedSeo.hero_description}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* SEO Checks */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">SEO Validation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {seoChecks.map((check, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {check.pass ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            )}
                            <span>{check.label}</span>
                          </div>
                          <span className={check.pass ? 'text-green-600' : 'text-yellow-600'}>
                            {check.message}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  
                  {/* JSON-LD Preview */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Code className="h-4 w-4" />
                        Structured Data Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": generatedSeo.meta_title,
  "description": generatedSeo.meta_description,
  "about": {
    "@type": "TaxiService",
    "name": "City Cabs Chennai",
    "areaServed": locationName,
  }
}, null, 2)}
                      </pre>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No SEO data generated
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="content" className="space-y-4 pr-4">
              {generatedContent.length > 0 ? (
                <>
                  {/* Content Checks */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Content Validation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {contentChecks.map((check, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {check.pass ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            )}
                            <span>{check.label}</span>
                          </div>
                          <span className={check.pass ? 'text-green-600' : 'text-yellow-600'}>
                            {check.message}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  
                  {/* Content Items */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Content Items ({generatedContent.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 max-h-[400px] overflow-y-auto">
                      {generatedContent.map((item, idx) => (
                        <div key={idx} className="border-b pb-3 last:border-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <span className="font-medium">{item.name}</span>
                              <Badge variant="outline" className="ml-2 text-xs">
                                {item.content_type}
                              </Badge>
                              {item.is_featured && (
                                <Badge className="ml-1 text-xs">Featured</Badge>
                              )}
                            </div>
                            {item.distance_km && (
                              <span className="text-xs text-muted-foreground">
                                {item.distance_km} km
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No content generated
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="faqs" className="space-y-4 pr-4">
              {generatedFaqs.length > 0 ? (
                <>
                  {/* FAQ Checks */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">FAQ Validation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {faqChecks.map((check, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {check.pass ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            )}
                            <span>{check.label}</span>
                          </div>
                          <span className={check.pass ? 'text-green-600' : 'text-yellow-600'}>
                            {check.message}
                          </span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  
                  {/* FAQ Items */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">FAQs ({generatedFaqs.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
                      {generatedFaqs.map((faq, idx) => (
                        <div key={idx} className="border-b pb-3 last:border-0">
                          <p className="font-medium text-sm">{idx + 1}. {faq.question}</p>
                          <p className="text-sm text-muted-foreground mt-1">{faq.answer}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  
                  {/* FAQ Schema Preview */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Code className="h-4 w-4" />
                        FAQ Schema Preview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": generatedFaqs.slice(0, 3).map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
}, null, 2)}
                      </pre>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No FAQs generated
                </div>
              )}
            </TabsContent>
          </ScrollArea>
        </Tabs>
        
        <DialogFooter className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-2">
            <Badge variant={overallScore >= 70 ? 'default' : 'destructive'}>
              {overallScore >= 70 ? 'Ready to Publish' : 'Needs Review'}
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} disabled={isSaving}>
              Cancel
            </Button>
            <Button 
              variant="secondary"
              onClick={handleSaveDraft}
              disabled={isSaving}
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              ) : (
                <FileDown className="h-4 w-4 mr-1" />
              )}
              Save Draft
            </Button>
            {isEditing && editedSeo && (
              <Button 
                variant="secondary"
                onClick={() => {
                  onEdit?.('seo', editedSeo);
                  setIsEditing(false);
                }}
                disabled={isSaving}
              >
                <Save className="h-4 w-4 mr-1" />
                Save Edits
              </Button>
            )}
            <Button onClick={handleSaveAll} disabled={isSaving}>
              {isSaving ? (
                <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4 mr-1" />
              )}
              Save & Publish
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
