import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Loader2, Star } from 'lucide-react';

interface ContentItem {
  id: string;
  location_id: string;
  content_type: string;
  name: string;
  description: string | null;
  distance_km: number | null;
  cab_fare_estimate: string | null;
  source_url: string | null;
  is_featured: boolean | null;
  sort_order: number | null;
}

const CONTENT_TYPES = [
  { value: 'airport', label: 'Airport', icon: '✈️' },
  { value: 'railway', label: 'Railway Station', icon: '🚂' },
  { value: 'bus_stand', label: 'Bus Stand', icon: '🚌' },
  { value: 'temple', label: 'Temple', icon: '🛕' },
  { value: 'historical', label: 'Historical', icon: '🏛️' },
  { value: 'school', label: 'School', icon: '🏫' },
  { value: 'college', label: 'College', icon: '🎓' },
  { value: 'industrial', label: 'Industrial Zone', icon: '🏭' },
  { value: 'food', label: 'Food & Cuisine', icon: '🍛' },
  { value: 'attraction', label: 'Tourist Attraction', icon: '📸' },
  { value: 'connectivity', label: 'Connectivity', icon: '🛣️' },
];

interface LocationContentEditorProps {
  locationId: string;
  locationName: string;
}

export function LocationContentEditor({ locationId, locationName }: LocationContentEditorProps) {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [formData, setFormData] = useState({
    content_type: 'attraction',
    name: '',
    description: '',
    distance_km: '',
    cab_fare_estimate: '',
    source_url: '',
    is_featured: false,
    sort_order: 0,
  });

  useEffect(() => {
    fetchContent();
  }, [locationId]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tn_location_content')
        .select('*')
        .eq('location_id', locationId)
        .order('content_type')
        .order('sort_order');

      if (error) throw error;
      setContent(data || []);
    } catch (error) {
      console.error('Error fetching content:', error);
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const contentData = {
        location_id: locationId,
        content_type: formData.content_type,
        name: formData.name,
        description: formData.description || null,
        distance_km: formData.distance_km ? parseFloat(formData.distance_km) : null,
        cab_fare_estimate: formData.cab_fare_estimate || null,
        source_url: formData.source_url || null,
        is_featured: formData.is_featured,
        sort_order: formData.sort_order,
      };

      if (editingItem) {
        const { error } = await supabase
          .from('tn_location_content')
          .update(contentData)
          .eq('id', editingItem.id);

        if (error) throw error;
        toast.success('Content updated successfully');
      } else {
        const { error } = await supabase
          .from('tn_location_content')
          .insert(contentData);

        if (error) throw error;
        toast.success('Content added successfully');
      }

      setIsDialogOpen(false);
      setEditingItem(null);
      resetForm();
      fetchContent();
    } catch (error: any) {
      console.error('Error saving content:', error);
      toast.error(error.message || 'Failed to save content');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this content item?')) return;

    try {
      const { error } = await supabase
        .from('tn_location_content')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Content deleted');
      fetchContent();
    } catch (error) {
      toast.error('Failed to delete content');
    }
  };

  const handleEdit = (item: ContentItem) => {
    setEditingItem(item);
    setFormData({
      content_type: item.content_type,
      name: item.name,
      description: item.description || '',
      distance_km: item.distance_km?.toString() || '',
      cab_fare_estimate: item.cab_fare_estimate || '',
      source_url: item.source_url || '',
      is_featured: item.is_featured ?? false,
      sort_order: item.sort_order || 0,
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      content_type: 'attraction',
      name: '',
      description: '',
      distance_km: '',
      cab_fare_estimate: '',
      source_url: '',
      is_featured: false,
      sort_order: 0,
    });
  };

  const getTypeInfo = (type: string) => CONTENT_TYPES.find(t => t.value === type) || { label: type, icon: '📄' };

  const groupedContent = content.reduce((acc, item) => {
    if (!acc[item.content_type]) acc[item.content_type] = [];
    acc[item.content_type].push(item);
    return acc;
  }, {} as Record<string, ContentItem[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Content for {locationName}</h3>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) {
            setEditingItem(null);
            resetForm();
          }
        }}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Content
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Content' : 'Add Content'}</DialogTitle>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Content Type</Label>
                <Select value={formData.content_type} onValueChange={(val) => setFormData({ ...formData, content_type: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTENT_TYPES.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.icon} {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Chennai International Airport"
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Distance (km)</Label>
                  <Input
                    type="number"
                    value={formData.distance_km}
                    onChange={(e) => setFormData({ ...formData, distance_km: e.target.value })}
                    placeholder="e.g., 45"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Cab Fare Estimate</Label>
                  <Input
                    value={formData.cab_fare_estimate}
                    onChange={(e) => setFormData({ ...formData, cab_fare_estimate: e.target.value })}
                    placeholder="e.g., ₹1,200 - ₹1,800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Source URL</Label>
                <Input
                  value={formData.source_url}
                  onChange={(e) => setFormData({ ...formData, source_url: e.target.value })}
                  placeholder="e.g., https://tourism.tn.gov.in"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sort Order</Label>
                  <Input
                    type="number"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    checked={formData.is_featured}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_featured: checked })}
                  />
                  <Label>Featured</Label>
                </div>
              </div>
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={handleSubmit} disabled={!formData.name}>
                {editingItem ? 'Update' : 'Add'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {Object.keys(groupedContent).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No content added yet. Click "Add Content" to get started.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {Object.entries(groupedContent).map(([type, items]) => {
            const typeInfo = getTypeInfo(type);
            return (
              <Card key={type}>
                <CardHeader className="py-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <span>{typeInfo.icon}</span>
                    {typeInfo.label}
                    <Badge variant="secondary" className="ml-2">{items.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-0 pb-4">
                  <div className="space-y-2">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{item.name}</span>
                            {item.is_featured && <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />}
                          </div>
                          {item.distance_km && (
                            <span className="text-sm text-muted-foreground">
                              {item.distance_km} km • {item.cab_fare_estimate || 'No fare estimate'}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
