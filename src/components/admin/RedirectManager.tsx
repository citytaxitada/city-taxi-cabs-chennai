import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  ArrowRight, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Loader2,
  ExternalLink,
  ArrowRightLeft,
  Edit2,
  Check,
  X
} from 'lucide-react';
import { toast } from 'sonner';

interface Redirect {
  id: string;
  from_path: string;
  to_path: string;
  status_code: number;
  is_active: boolean;
  hit_count: number;
  last_hit_at: string | null;
  created_at: string;
}

export default function RedirectManager() {
  const [redirects, setRedirects] = useState<Redirect[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [newFromPath, setNewFromPath] = useState('');
  const [newToPath, setNewToPath] = useState('');
  const [newStatusCode, setNewStatusCode] = useState('301');

  useEffect(() => {
    fetchRedirects();
  }, []);

  const fetchRedirects = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('redirects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRedirects(data || []);
    } catch (error) {
      console.error('Error fetching redirects:', error);
      toast.error('Failed to load redirects');
    } finally {
      setLoading(false);
    }
  };

  const addRedirect = async () => {
    if (!newFromPath || !newToPath) {
      toast.error('Both paths are required');
      return;
    }

    // Normalize paths
    const fromPath = newFromPath.startsWith('/') ? newFromPath : `/${newFromPath}`;
    const toPath = newToPath.startsWith('/') ? newToPath : newToPath.startsWith('http') ? newToPath : `/${newToPath}`;

    if (fromPath === toPath) {
      toast.error('From and To paths cannot be the same');
      return;
    }

    setSaving(true);
    try {
      const { data, error } = await supabase
        .from('redirects')
        .insert({
          from_path: fromPath,
          to_path: toPath,
          status_code: parseInt(newStatusCode),
          is_active: true,
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505') {
          toast.error('A redirect from this path already exists');
        } else {
          throw error;
        }
        return;
      }

      setRedirects(prev => [data, ...prev]);
      setNewFromPath('');
      setNewToPath('');
      setDialogOpen(false);
      toast.success('Redirect added');
    } catch (error) {
      console.error('Error adding redirect:', error);
      toast.error('Failed to add redirect');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (id: string, currentActive: boolean) => {
    try {
      const { error } = await supabase
        .from('redirects')
        .update({ is_active: !currentActive })
        .eq('id', id);

      if (error) throw error;

      setRedirects(prev => prev.map(r => 
        r.id === id ? { ...r, is_active: !currentActive } : r
      ));
      toast.success(`Redirect ${!currentActive ? 'enabled' : 'disabled'}`);
    } catch (error) {
      toast.error('Failed to update redirect');
    }
  };

  const deleteRedirect = async (id: string) => {
    try {
      const { error } = await supabase
        .from('redirects')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setRedirects(prev => prev.filter(r => r.id !== id));
      toast.success('Redirect deleted');
    } catch (error) {
      toast.error('Failed to delete redirect');
    }
  };

  const addDuplicateTalukRedirects = async () => {
    setSaving(true);
    try {
      // Fetch TN locations to find duplicate patterns
      const { data: tnLocations, error } = await supabase
        .from('tn_locations')
        .select('slug, district, taluk')
        .eq('is_active', true);

      if (error) throw error;

      const duplicateRedirects: { from_path: string; to_path: string; status_code: number }[] = [];

      (tnLocations || []).forEach(loc => {
        if (loc.slug.includes('/')) {
          const parts = loc.slug.split('/');
          if (parts.length === 2 && loc.district && loc.taluk) {
            const districtSlug = loc.district.toLowerCase().replace(/\s+/g, '-');
            const talukSlug = loc.taluk.toLowerCase().replace(/\s+/g, '-');
            if (districtSlug === talukSlug) {
              duplicateRedirects.push({
                from_path: `/tamil-nadu/${loc.slug}`,
                to_path: `/tamil-nadu/${districtSlug}`,
                status_code: 301,
              });
            }
          }
        }
      });

      if (duplicateRedirects.length === 0) {
        toast.info('No duplicate taluk/district patterns found');
        return;
      }

      // Insert redirects (ignore duplicates)
      let added = 0;
      for (const redirect of duplicateRedirects) {
        const { error: insertError } = await supabase
          .from('redirects')
          .insert({
            ...redirect,
            is_active: true,
          });
        
        if (!insertError) added++;
      }

      toast.success(`Added ${added} duplicate path redirects`);
      await fetchRedirects();
    } catch (error) {
      console.error('Error adding duplicate redirects:', error);
      toast.error('Failed to add duplicate redirects');
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (code: number) => {
    switch (code) {
      case 301:
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30">301 Permanent</Badge>;
      case 302:
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/30">302 Temporary</Badge>;
      case 307:
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/30">307 Temp</Badge>;
      case 308:
        return <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/30">308 Permanent</Badge>;
      default:
        return <Badge variant="outline">{code}</Badge>;
    }
  };

  const stats = {
    total: redirects.length,
    active: redirects.filter(r => r.is_active).length,
    permanent: redirects.filter(r => r.status_code === 301 || r.status_code === 308).length,
    totalHits: redirects.reduce((sum, r) => sum + (r.hit_count || 0), 0),
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Redirect Manager</CardTitle>
              <CardDescription className="text-xs">
                Manage 301/302 redirects for duplicate and obsolete URLs
              </CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={addDuplicateTalukRedirects}
              disabled={saving}
            >
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
              Auto-Add Duplicates
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Redirect
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Redirect</DialogTitle>
                  <DialogDescription>
                    Create a new URL redirect rule
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>From Path</Label>
                    <Input
                      placeholder="/old-path"
                      value={newFromPath}
                      onChange={(e) => setNewFromPath(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>To Path</Label>
                    <Input
                      placeholder="/new-path"
                      value={newToPath}
                      onChange={(e) => setNewToPath(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Status Code</Label>
                    <Select value={newStatusCode} onValueChange={setNewStatusCode}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="301">301 - Permanent</SelectItem>
                        <SelectItem value="302">302 - Temporary</SelectItem>
                        <SelectItem value="307">307 - Temporary (Strict)</SelectItem>
                        <SelectItem value="308">308 - Permanent (Strict)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addRedirect} disabled={saving}>
                    {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                    Add Redirect
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="sm" onClick={fetchRedirects}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-muted/50 text-center">
            <div className="text-xl font-bold">{stats.total}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 text-center">
            <div className="text-xl font-bold text-emerald-600">{stats.active}</div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
          <div className="p-3 rounded-lg bg-blue-500/10 text-center">
            <div className="text-xl font-bold text-blue-600">{stats.permanent}</div>
            <div className="text-xs text-muted-foreground">Permanent</div>
          </div>
          <div className="p-3 rounded-lg bg-purple-500/10 text-center">
            <div className="text-xl font-bold text-purple-600">{stats.totalHits}</div>
            <div className="text-xs text-muted-foreground">Total Hits</div>
          </div>
        </div>

        {/* Redirect List */}
        <ScrollArea className="h-[400px] border rounded-md">
          <div className="p-4 space-y-2">
            {redirects.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No redirects configured yet
              </div>
            ) : (
              redirects.map(redirect => (
                <div 
                  key={redirect.id}
                  className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                    redirect.is_active ? 'bg-muted/30 hover:bg-muted/50' : 'bg-muted/10 opacity-60'
                  }`}
                >
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <code className="text-sm bg-background px-2 py-0.5 rounded">
                        {redirect.from_path}
                      </code>
                      <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <code className="text-sm bg-background px-2 py-0.5 rounded text-primary">
                        {redirect.to_path}
                      </code>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {getStatusBadge(redirect.status_code)}
                      <span>•</span>
                      <span>{redirect.hit_count || 0} hits</span>
                      {redirect.last_hit_at && (
                        <>
                          <span>•</span>
                          <span>Last: {new Date(redirect.last_hit_at).toLocaleDateString()}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={redirect.is_active}
                      onCheckedChange={() => toggleActive(redirect.id, redirect.is_active)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      onClick={() => deleteRedirect(redirect.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
