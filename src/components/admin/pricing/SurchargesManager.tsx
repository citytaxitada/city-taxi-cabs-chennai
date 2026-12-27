import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, DollarSign } from 'lucide-react';

interface Surcharge {
  id: string;
  name: string;
  charge_type: string;
  amount: number;
  description: string | null;
  is_active: boolean;
}

export default function SurchargesManager() {
  const [surcharges, setSurcharges] = useState<Surcharge[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSurcharge, setEditingSurcharge] = useState<Surcharge | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    charge_type: 'fixed',
    amount: '',
    description: '',
    is_active: true
  });

  useEffect(() => {
    fetchSurcharges();
  }, []);

  const fetchSurcharges = async () => {
    try {
      const { data, error } = await supabase
        .from('surcharges')
        .select('*')
        .order('name');

      if (error) throw error;
      setSurcharges((data || []).filter((row) => !/child[ -]?seat|baby[ -]?seat|infant carrier/i.test(row.name)));
    } catch (error) {
      console.error('Error fetching surcharges:', error);
      toast({
        title: "Error",
        description: "Failed to load surcharges",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const surchargeData = {
        name: formData.name,
        charge_type: formData.charge_type,
        amount: parseFloat(formData.amount),
        description: formData.description || null,
        is_active: formData.is_active
      };

      if (editingSurcharge) {
        const { error } = await supabase
          .from('surcharges')
          .update(surchargeData)
          .eq('id', editingSurcharge.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Surcharge updated successfully"
        });
      } else {
        const { error } = await supabase
          .from('surcharges')
          .insert([surchargeData]);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Surcharge added successfully"
        });
      }

      setDialogOpen(false);
      resetForm();
      fetchSurcharges();
    } catch (error) {
      console.error('Error saving surcharge:', error);
      toast({
        title: "Error",
        description: "Failed to save surcharge",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (surcharge: Surcharge) => {
    setEditingSurcharge(surcharge);
    setFormData({
      name: surcharge.name,
      charge_type: surcharge.charge_type,
      amount: surcharge.amount.toString(),
      description: surcharge.description || '',
      is_active: surcharge.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this surcharge?')) return;

    try {
      const { error } = await supabase
        .from('surcharges')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Surcharge deleted successfully"
      });

      fetchSurcharges();
    } catch (error) {
      console.error('Error deleting surcharge:', error);
      toast({
        title: "Error",
        description: "Failed to delete surcharge",
        variant: "destructive"
      });
    }
  };

  const toggleActive = async (surcharge: Surcharge) => {
    try {
      const { error } = await supabase
        .from('surcharges')
        .update({ is_active: !surcharge.is_active })
        .eq('id', surcharge.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Surcharge ${!surcharge.is_active ? 'activated' : 'deactivated'}`
      });

      fetchSurcharges();
    } catch (error) {
      console.error('Error toggling surcharge:', error);
      toast({
        title: "Error",
        description: "Failed to update surcharge",
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      charge_type: 'fixed',
      amount: '',
      description: '',
      is_active: true
    });
    setEditingSurcharge(null);
  };

  if (loading) {
    return <div className="p-4">Loading surcharges...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Additional Surcharges
            </CardTitle>
            <CardDescription>
              Manage extra charges for baggage, tolls, and other services
            </CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Surcharge
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingSurcharge ? 'Edit Surcharge' : 'Add New Surcharge'}
                </DialogTitle>
                <DialogDescription>
                  Configure additional charges for specific services or items
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Surcharge Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Extra Baggage (23kg), Roof Carrier"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="charge_type">Charge Type</Label>
                  <Select
                    value={formData.charge_type}
                    onValueChange={(value) => setFormData({ ...formData, charge_type: value })}
                  >
                    <SelectTrigger id="charge_type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fixed">Fixed Amount</SelectItem>
                      <SelectItem value="per_item">Per Item</SelectItem>
                      <SelectItem value="percentage">Percentage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="e.g., 50"
                    required
                  />
                  {formData.charge_type === 'percentage' && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Enter percentage value (e.g., 5 for 5%)
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Additional details about this surcharge"
                    rows={3}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                  />
                  <Label htmlFor="is_active">Active</Label>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingSurcharge ? 'Update' : 'Add'} Surcharge
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {surcharges.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No surcharges configured. Add surcharges for extra services or items.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {surcharges.map((surcharge) => (
                <TableRow key={surcharge.id}>
                  <TableCell className="font-medium">{surcharge.name}</TableCell>
                  <TableCell className="capitalize">{surcharge.charge_type.replace('_', ' ')}</TableCell>
                  <TableCell>
                    ₹{surcharge.amount}
                    {surcharge.charge_type === 'percentage' && '%'}
                    {surcharge.charge_type === 'per_item' && '/item'}
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {surcharge.description || '-'}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={surcharge.is_active}
                      onCheckedChange={() => toggleActive(surcharge)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(surcharge)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(surcharge.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
