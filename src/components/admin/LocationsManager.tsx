import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Search, MapPin, FileText, HelpCircle, Loader2, ExternalLink, Sparkles, Upload } from 'lucide-react';
import { LocationContentEditor } from './LocationContentEditor';
import { LocationFAQsEditor } from './LocationFAQsEditor';
import { BulkContentGenerator } from './BulkContentGenerator';

interface Location {
  id: string;
  state: string;
  district: string;
  taluk: string | null;
  city_town: string | null;
  industrial_zone: string | null;
  assembly_constituency: string | null;
  region: string | null;
  slug: string;
  priority: number | null;
  is_active: boolean | null;
  meta_title: string | null;
  meta_description: string | null;
  hero_description: string | null;
}

const REGIONS = ['north', 'south', 'east', 'west', 'central'];

export function LocationsManager() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [generatingAI, setGeneratingAI] = useState<string | null>(null);
  const [batchPublishing, setBatchPublishing] = useState(false);
  const [formData, setFormData] = useState({
    district: '',
    taluk: '',
    city_town: '',
    industrial_zone: '',
    assembly_constituency: '',
    region: '',
    priority: 50,
    is_active: true,
    meta_title: '',
    meta_description: '',
    hero_description: '',
  });

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tn_locations')
        .select('*')
        .order('priority', { ascending: false })
        .order('district', { ascending: true });

      if (error) throw error;
      setLocations(data || []);
    } catch (error) {
      console.error('Error fetching locations:', error);
      toast.error('Failed to load locations');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (district: string, taluk?: string, city?: string) => {
    const parts = [district.toLowerCase().replace(/\s+/g, '-')];
    if (taluk) parts.push(taluk.toLowerCase().replace(/\s+/g, '-'));
    if (city) parts.push(city.toLowerCase().replace(/\s+/g, '-'));
    return parts.join('/');
  };

  const handleSubmit = async () => {
    try {
      const slug = generateSlug(formData.district, formData.taluk || undefined, formData.city_town || undefined);
      
      const locationData = {
        state: 'Tamil Nadu',
        district: formData.district,
        taluk: formData.taluk || null,
        city_town: formData.city_town || null,
        industrial_zone: formData.industrial_zone || null,
        assembly_constituency: formData.assembly_constituency || null,
        region: formData.region || null,
        slug,
        priority: formData.priority,
        is_active: formData.is_active,
        meta_title: formData.meta_title || null,
        meta_description: formData.meta_description || null,
        hero_description: formData.hero_description || null,
      };

      if (editingLocation) {
        const { error } = await supabase
          .from('tn_locations')
          .update(locationData)
          .eq('id', editingLocation.id);

        if (error) throw error;
        toast.success('Location updated successfully');
      } else {
        const { error } = await supabase
          .from('tn_locations')
          .insert(locationData);

        if (error) throw error;
        toast.success('Location added successfully');
      }

      // Submit to IndexNow for faster indexing
      const newUrl = `https://cabschennai.in/tamil-nadu/${slug}`;
      try {
        await supabase.functions.invoke('submit-indexnow', {
          body: { urls: [newUrl] }
        });
        toast.success('Submitted to search engines');
      } catch (indexError) {
        console.error('IndexNow submission failed:', indexError);
        // Don't fail the whole operation if IndexNow fails
      }

      setIsAddDialogOpen(false);
      setEditingLocation(null);
      resetForm();
      fetchLocations();
    } catch (error: any) {
      console.error('Error saving location:', error);
      toast.error(error.message || 'Failed to save location');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this location?')) return;

    try {
      const { error } = await supabase
        .from('tn_locations')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Location deleted successfully');
      fetchLocations();
    } catch (error) {
      console.error('Error deleting location:', error);
      toast.error('Failed to delete location');
    }
  };

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    setFormData({
      district: location.district,
      taluk: location.taluk || '',
      city_town: location.city_town || '',
      industrial_zone: location.industrial_zone || '',
      assembly_constituency: location.assembly_constituency || '',
      region: location.region || '',
      priority: location.priority || 50,
      is_active: location.is_active ?? true,
      meta_title: location.meta_title || '',
      meta_description: location.meta_description || '',
      hero_description: location.hero_description || '',
    });
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      district: '',
      taluk: '',
      city_town: '',
      industrial_zone: '',
      assembly_constituency: '',
      region: '',
      priority: 50,
      is_active: true,
      meta_title: '',
      meta_description: '',
      hero_description: '',
    });
  };

  const filteredLocations = locations.filter(loc => {
    const matchesSearch = 
      loc.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.taluk?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.city_town?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRegion = regionFilter === 'all' || loc.region === regionFilter;
    
    return matchesSearch && matchesRegion;
  });

  const handleGenerateAI = async (location: Location, type: 'content' | 'faqs' | 'seo') => {
    setGeneratingAI(`${location.id}-${type}`);
    try {
      const { data, error } = await supabase.functions.invoke('generate-location-content', {
        body: {
          locationId: location.id,
          district: location.district,
          taluk: location.taluk,
          cityTown: location.city_town,
          generateType: type,
        }
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      toast.success(`AI generated ${type} successfully!`);
      fetchLocations();
    } catch (error: any) {
      console.error('AI generation error:', error);
      toast.error(error.message || `Failed to generate ${type}`);
    } finally {
      setGeneratingAI(null);
    }
  };

  const handleBatchPublish = async () => {
    const readyLocations = locations.filter(l => 
      l.meta_title && l.meta_description && l.is_active
    );
    if (readyLocations.length === 0) {
      toast.error('No locations with complete SEO metadata to publish');
      return;
    }
    setBatchPublishing(true);
    try {
      const ids = readyLocations.map(l => l.id);
      const { error } = await supabase
        .from('tn_locations')
        .update({ content_status: 'published' })
        .in('id', ids);
      if (error) throw error;

      const urls = readyLocations.map(l => `https://cabschennai.in/tamil-nadu/${l.slug}`);
      try {
        await supabase.functions.invoke('submit-indexnow', { body: { urls } });
      } catch { /* ignore indexnow errors */ }

      toast.success(`Published ${ids.length} locations & submitted for indexing`);
      fetchLocations();
    } catch (error: any) {
      toast.error(error.message || 'Batch publish failed');
    } finally {
      setBatchPublishing(false);
    }
  };

  if (selectedLocation) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{selectedLocation.district}</h2>
            <p className="text-muted-foreground">
              {selectedLocation.taluk && `${selectedLocation.taluk} • `}
              {selectedLocation.slug}
            </p>
          </div>
          <Button variant="outline" onClick={() => setSelectedLocation(null)}>
            Back to Locations
          </Button>
        </div>

        <Tabs defaultValue="content">
          <TabsList>
            <TabsTrigger value="content">
              <FileText className="h-4 w-4 mr-2" />
              Content
            </TabsTrigger>
            <TabsTrigger value="faqs">
              <HelpCircle className="h-4 w-4 mr-2" />
              FAQs
            </TabsTrigger>
          </TabsList>
          <TabsContent value="content">
            <LocationContentEditor locationId={selectedLocation.id} locationName={selectedLocation.district} />
          </TabsContent>
          <TabsContent value="faqs">
            <LocationFAQsEditor locationId={selectedLocation.id} locationName={selectedLocation.district} />
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={regionFilter} onValueChange={setRegionFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              {REGIONS.map(region => (
                <SelectItem key={region} value={region} className="capitalize">
                  {region.charAt(0).toUpperCase() + region.slice(1)} TN
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Button variant="outline" onClick={handleBatchPublish} disabled={batchPublishing}>
          {batchPublishing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
          Batch Publish & Index
        </Button>
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          setIsAddDialogOpen(open);
          if (!open) {
            setEditingLocation(null);
            resetForm();
          }
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Location
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingLocation ? 'Edit Location' : 'Add New Location'}</DialogTitle>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="district">District *</Label>
                  <Input
                    id="district"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="e.g., Thiruvallur"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taluk">Taluk</Label>
                  <Input
                    id="taluk"
                    value={formData.taluk}
                    onChange={(e) => setFormData({ ...formData, taluk: e.target.value })}
                    placeholder="e.g., Gummidipoondi"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city_town">City/Town</Label>
                  <Input
                    id="city_town"
                    value={formData.city_town}
                    onChange={(e) => setFormData({ ...formData, city_town: e.target.value })}
                    placeholder="e.g., Gummidipoondi Town"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assembly">Assembly Constituency</Label>
                  <Input
                    id="assembly"
                    value={formData.assembly_constituency}
                    onChange={(e) => setFormData({ ...formData, assembly_constituency: e.target.value })}
                    placeholder="e.g., Gummidipoondi"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="region">Region</Label>
                  <Select value={formData.region} onValueChange={(val) => setFormData({ ...formData, region: val })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {REGIONS.map(region => (
                        <SelectItem key={region} value={region} className="capitalize">
                          {region.charAt(0).toUpperCase() + region.slice(1)} Tamil Nadu
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industrial_zone">Industrial Zone</Label>
                  <Input
                    id="industrial_zone"
                    value={formData.industrial_zone}
                    onChange={(e) => setFormData({ ...formData, industrial_zone: e.target.value })}
                    placeholder="e.g., SIPCOT Gummidipoondi"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority (0-100)</Label>
                  <Input
                    id="priority"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 50 })}
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                  />
                  <Label htmlFor="is_active">Active</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="meta_title">Meta Title (SEO)</Label>
                <Input
                  id="meta_title"
                  value={formData.meta_title}
                  onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                  placeholder="Chennai to [Location] Cab Booking | City Cabs"
                />
                <p className="text-xs text-muted-foreground">{formData.meta_title.length}/60 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="meta_description">Meta Description (SEO)</Label>
                <Textarea
                  id="meta_description"
                  value={formData.meta_description}
                  onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                  placeholder="Book outstation cabs from Chennai to [Location]..."
                  rows={2}
                />
                <p className="text-xs text-muted-foreground">{formData.meta_description.length}/160 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hero_description">Hero Description</Label>
                <Textarea
                  id="hero_description"
                  value={formData.hero_description}
                  onChange={(e) => setFormData({ ...formData, hero_description: e.target.value })}
                  placeholder="Description shown on the location page hero section..."
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={handleSubmit} disabled={!formData.district}>
                {editingLocation ? 'Update' : 'Add'} Location
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <Tabs defaultValue="locations" className="space-y-4">
          <TabsList>
            <TabsTrigger value="locations">Locations List</TabsTrigger>
            <TabsTrigger value="bulk-generator">
              <Sparkles className="h-4 w-4 mr-2" />
              Bulk AI Generator
            </TabsTrigger>
          </TabsList>
          <TabsContent value="bulk-generator">
            <BulkContentGenerator />
          </TabsContent>
          <TabsContent value="locations">
        <Card>
          <CardHeader>
            <CardTitle>Tamil Nadu Locations ({filteredLocations.length})</CardTitle>
            <CardDescription>Manage districts, taluks, and cities for SEO route pages</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Location</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLocations.map((location) => (
                  <TableRow key={location.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{location.district}</div>
                          {location.taluk && (
                            <div className="text-sm text-muted-foreground">{location.taluk}</div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">/tamil-nadu/{location.slug}</code>
                    </TableCell>
                    <TableCell>
                      {location.region && (
                        <Badge variant="outline" className="capitalize">
                          {location.region}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>{location.priority}</TableCell>
                    <TableCell>
                      <Badge variant={location.is_active ? 'default' : 'secondary'}>
                        {location.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleGenerateAI(location, 'content')}
                          disabled={generatingAI === `${location.id}-content`}
                          title="AI Generate Content"
                        >
                          {generatingAI === `${location.id}-content` ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Sparkles className="h-4 w-4 text-yellow-500" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setSelectedLocation(location)}
                          title="Manage Content"
                        >
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => window.open(`/tamil-nadu/${location.slug}`, '_blank')}
                          title="View Page"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(location)}
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(location.id)}
                          title="Delete"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredLocations.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No locations found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
