import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Plus, Edit2, Trash2, Loader2, Plane } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface AirportSlab {
  id: string;
  vehicle_type: string;
  max_km: number;
  price: number;
  is_active: boolean;
}

export default function AirportTransferSlabsManager() {
  const [slabs, setSlabs] = useState<AirportSlab[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingSlab, setEditingSlab] = useState<AirportSlab | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ max_km: '', price: '', vehicle_type: 'sedan' });

  useEffect(() => {
    fetchSlabs();
  }, []);

  const fetchSlabs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('airport_transfer_slabs')
      .select('*')
      .order('max_km', { ascending: true });

    if (error) {
      toast.error('Failed to load airport slabs');
      console.error(error);
    } else {
      setSlabs(data || []);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!formData.max_km || !formData.price) {
      toast.error('Please fill all fields');
      return;
    }

    setSaving(true);
    try {
      if (editingSlab) {
        const { error } = await supabase
          .from('airport_transfer_slabs')
          .update({
            max_km: parseFloat(formData.max_km),
            price: parseFloat(formData.price),
          })
          .eq('id', editingSlab.id);

        if (error) throw error;
        toast.success('Slab updated');
      } else {
        const { error } = await supabase
          .from('airport_transfer_slabs')
          .insert({
            vehicle_type: formData.vehicle_type,
            max_km: parseFloat(formData.max_km),
            price: parseFloat(formData.price),
          });

        if (error) throw error;
        toast.success('Slab added');
      }

      setIsDialogOpen(false);
      setEditingSlab(null);
      setFormData({ max_km: '', price: '', vehicle_type: 'sedan' });
      fetchSlabs();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this slab?')) return;

    const { error } = await supabase
      .from('airport_transfer_slabs')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete');
    } else {
      toast.success('Slab deleted');
      fetchSlabs();
    }
  };

  const handleToggleActive = async (slab: AirportSlab) => {
    const { error } = await supabase
      .from('airport_transfer_slabs')
      .update({ is_active: !slab.is_active })
      .eq('id', slab.id);

    if (error) {
      toast.error('Failed to update');
    } else {
      fetchSlabs();
    }
  };

  const openEditDialog = (slab: AirportSlab) => {
    setEditingSlab(slab);
    setFormData({
      max_km: slab.max_km.toString(),
      price: slab.price.toString(),
      vehicle_type: slab.vehicle_type,
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = (vehicleType: string) => {
    setEditingSlab(null);
    setFormData({ max_km: '', price: '', vehicle_type: vehicleType });
    setIsDialogOpen(true);
  };

  const getSlabsForVehicle = (vehicleType: string) =>
    slabs.filter((s) => s.vehicle_type === vehicleType);

  const renderTable = (vehicleType: string) => {
    const vehicleSlabs = getSlabsForVehicle(vehicleType);

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {vehicleSlabs.length} slab{vehicleSlabs.length !== 1 ? 's' : ''} configured
          </p>
          <Button size="sm" onClick={() => openAddDialog(vehicleType)}>
            <Plus className="h-4 w-4 mr-1" /> Add Slab
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Up to KM</TableHead>
              <TableHead>Price (₹)</TableHead>
              <TableHead>Active</TableHead>
              <TableHead className="w-24">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicleSlabs.map((slab) => (
              <TableRow key={slab.id} className={!slab.is_active ? 'opacity-50' : ''}>
                <TableCell className="font-medium">{slab.max_km} km</TableCell>
                <TableCell>₹{slab.price.toLocaleString()}</TableCell>
                <TableCell>
                  <Switch
                    checked={slab.is_active}
                    onCheckedChange={() => handleToggleActive(slab)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEditDialog(slab)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => handleDelete(slab.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {vehicleSlabs.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                  No slabs configured
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    );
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
          <Plane className="h-5 w-5" />
          Airport Transfer Slabs
        </CardTitle>
        <CardDescription>
          Distance-based pricing for airport pickups/drops
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="sedan">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="sedan">Sedan</TabsTrigger>
            <TabsTrigger value="suv">SUV</TabsTrigger>
            <TabsTrigger value="maxi_cab">Maxi Cab</TabsTrigger>
          </TabsList>
          <TabsContent value="sedan" className="mt-4">
            {renderTable('sedan')}
          </TabsContent>
          <TabsContent value="suv" className="mt-4">
            {renderTable('suv')}
          </TabsContent>
          <TabsContent value="maxi_cab" className="mt-4">
            {renderTable('maxi_cab')}
          </TabsContent>
        </Tabs>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingSlab ? 'Edit Slab' : 'Add New Slab'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Maximum Distance (km)</Label>
                <Input
                  type="number"
                  value={formData.max_km}
                  onChange={(e) => setFormData({ ...formData, max_km: e.target.value })}
                  placeholder="e.g., 25"
                />
              </div>
              <div>
                <Label>Price (₹)</Label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g., 850"
                />
              </div>
              <Button onClick={handleSave} disabled={saving} className="w-full">
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {editingSlab ? 'Update Slab' : 'Add Slab'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
