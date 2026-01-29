import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit2, Trash2, Loader2, Clock, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface LocalPackage {
  id: string;
  package_key: string;
  hours: number;
  km_limit: number;
  sedan_price: number;
  suv_price: number;
  maxi_cab_price: number;
  is_active: boolean;
  sort_order: number;
}

export default function LocalPackagePricingManager() {
  const [packages, setPackages] = useState<LocalPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingPackage, setEditingPackage] = useState<LocalPackage | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editedPrices, setEditedPrices] = useState<Record<string, Partial<LocalPackage>>>({});
  const [formData, setFormData] = useState({
    hours: '',
    km_limit: '',
    sedan_price: '',
    suv_price: '',
    maxi_cab_price: '',
  });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('local_rental_packages')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      toast.error('Failed to load packages');
      console.error(error);
    } else {
      setPackages(data || []);
    }
    setLoading(false);
  };

  const handlePriceChange = (id: string, field: keyof LocalPackage, value: string) => {
    setEditedPrices((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: parseFloat(value) || 0,
      },
    }));
  };

  const handleSaveRow = async (pkg: LocalPackage) => {
    const updates = editedPrices[pkg.id];
    if (!updates || Object.keys(updates).length === 0) {
      toast.info('No changes to save');
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from('local_rental_packages')
      .update(updates)
      .eq('id', pkg.id);

    if (error) {
      toast.error('Failed to save');
    } else {
      toast.success('Package updated');
      setEditedPrices((prev) => {
        const newState = { ...prev };
        delete newState[pkg.id];
        return newState;
      });
      fetchPackages();
    }
    setSaving(false);
  };

  const handleAddPackage = async () => {
    if (!formData.hours || !formData.km_limit) {
      toast.error('Please fill all required fields');
      return;
    }

    setSaving(true);
    const packageKey = `${formData.hours}hr-${formData.km_limit}km`;

    try {
      if (editingPackage) {
        const { error } = await supabase
          .from('local_rental_packages')
          .update({
            hours: parseInt(formData.hours),
            km_limit: parseInt(formData.km_limit),
            sedan_price: parseFloat(formData.sedan_price) || 0,
            suv_price: parseFloat(formData.suv_price) || 0,
            maxi_cab_price: parseFloat(formData.maxi_cab_price) || 0,
            package_key: packageKey,
          })
          .eq('id', editingPackage.id);

        if (error) throw error;
        toast.success('Package updated');
      } else {
        const maxOrder = packages.length > 0 ? Math.max(...packages.map((p) => p.sort_order)) : 0;
        const { error } = await supabase.from('local_rental_packages').insert({
          package_key: packageKey,
          hours: parseInt(formData.hours),
          km_limit: parseInt(formData.km_limit),
          sedan_price: parseFloat(formData.sedan_price) || 0,
          suv_price: parseFloat(formData.suv_price) || 0,
          maxi_cab_price: parseFloat(formData.maxi_cab_price) || 0,
          sort_order: maxOrder + 1,
        });

        if (error) throw error;
        toast.success('Package added');
      }

      setIsDialogOpen(false);
      setEditingPackage(null);
      setFormData({ hours: '', km_limit: '', sedan_price: '', suv_price: '', maxi_cab_price: '' });
      fetchPackages();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this package?')) return;

    const { error } = await supabase.from('local_rental_packages').delete().eq('id', id);

    if (error) {
      toast.error('Failed to delete');
    } else {
      toast.success('Package deleted');
      fetchPackages();
    }
  };

  const handleToggleActive = async (pkg: LocalPackage) => {
    const { error } = await supabase
      .from('local_rental_packages')
      .update({ is_active: !pkg.is_active })
      .eq('id', pkg.id);

    if (error) {
      toast.error('Failed to update');
    } else {
      fetchPackages();
    }
  };

  const openEditDialog = (pkg: LocalPackage) => {
    setEditingPackage(pkg);
    setFormData({
      hours: pkg.hours.toString(),
      km_limit: pkg.km_limit.toString(),
      sedan_price: pkg.sedan_price.toString(),
      suv_price: pkg.suv_price.toString(),
      maxi_cab_price: pkg.maxi_cab_price.toString(),
    });
    setIsDialogOpen(true);
  };

  const getValue = (pkg: LocalPackage, field: keyof LocalPackage) => {
    return editedPrices[pkg.id]?.[field] ?? pkg[field];
  };

  const hasChanges = (id: string) => {
    return editedPrices[id] && Object.keys(editedPrices[id]).length > 0;
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Local Rental Packages
        </CardTitle>
        <CardDescription>Fixed-price packages for local city travel</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end mb-4">
          <Button
            onClick={() => {
              setEditingPackage(null);
              setFormData({ hours: '', km_limit: '', sedan_price: '', suv_price: '', maxi_cab_price: '' });
              setIsDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Package
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Package</TableHead>
              <TableHead>Sedan (₹)</TableHead>
              <TableHead>SUV (₹)</TableHead>
              <TableHead>Maxi Cab (₹)</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {packages.map((pkg) => (
              <TableRow key={pkg.id} className={!pkg.is_active ? 'opacity-50' : ''}>
                <TableCell className="font-medium">
                  {pkg.hours} Hours / {pkg.km_limit} KM
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-24"
                    value={getValue(pkg, 'sedan_price') as number}
                    onChange={(e) => handlePriceChange(pkg.id, 'sedan_price', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-24"
                    value={getValue(pkg, 'suv_price') as number}
                    onChange={(e) => handlePriceChange(pkg.id, 'suv_price', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-24"
                    value={getValue(pkg, 'maxi_cab_price') as number}
                    onChange={(e) => handlePriceChange(pkg.id, 'maxi_cab_price', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Switch checked={pkg.is_active} onCheckedChange={() => handleToggleActive(pkg)} />
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant={hasChanges(pkg.id) ? 'default' : 'outline'}
                      onClick={() => handleSaveRow(pkg)}
                      disabled={saving || !hasChanges(pkg.id)}
                    >
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => openEditDialog(pkg)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => handleDelete(pkg.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingPackage ? 'Edit Package' : 'Add New Package'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Hours</Label>
                  <Input
                    type="number"
                    value={formData.hours}
                    onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                    placeholder="e.g., 4"
                  />
                </div>
                <div>
                  <Label>KM Limit</Label>
                  <Input
                    type="number"
                    value={formData.km_limit}
                    onChange={(e) => setFormData({ ...formData, km_limit: e.target.value })}
                    placeholder="e.g., 40"
                  />
                </div>
              </div>
              <div>
                <Label>Sedan Price (₹)</Label>
                <Input
                  type="number"
                  value={formData.sedan_price}
                  onChange={(e) => setFormData({ ...formData, sedan_price: e.target.value })}
                  placeholder="e.g., 1300"
                />
              </div>
              <div>
                <Label>SUV Price (₹)</Label>
                <Input
                  type="number"
                  value={formData.suv_price}
                  onChange={(e) => setFormData({ ...formData, suv_price: e.target.value })}
                  placeholder="e.g., 2000"
                />
              </div>
              <div>
                <Label>Maxi Cab Price (₹)</Label>
                <Input
                  type="number"
                  value={formData.maxi_cab_price}
                  onChange={(e) => setFormData({ ...formData, maxi_cab_price: e.target.value })}
                  placeholder="e.g., 3500"
                />
              </div>
              <Button onClick={handleAddPackage} disabled={saving} className="w-full">
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {editingPackage ? 'Update Package' : 'Add Package'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
