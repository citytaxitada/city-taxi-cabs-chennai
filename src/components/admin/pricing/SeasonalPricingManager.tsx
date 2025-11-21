import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface SeasonalPricing {
  id: string;
  name: string;
  multiplier: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

export default function SeasonalPricingManager() {
  const [seasonalPrices, setSeasonalPrices] = useState<SeasonalPricing[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPrice, setEditingPrice] = useState<SeasonalPricing | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    multiplier: '',
    start_date: '',
    end_date: '',
    is_active: true
  });

  useEffect(() => {
    fetchSeasonalPrices();
  }, []);

  const fetchSeasonalPrices = async () => {
    try {
      const { data, error } = await supabase
        .from('seasonal_pricing')
        .select('*')
        .order('start_date', { ascending: false });

      if (error) throw error;
      setSeasonalPrices(data || []);
    } catch (error) {
      console.error('Error fetching seasonal pricing:', error);
      toast({
        title: "Error",
        description: "Failed to load seasonal pricing",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const priceData = {
        name: formData.name,
        multiplier: parseFloat(formData.multiplier),
        start_date: formData.start_date,
        end_date: formData.end_date,
        is_active: formData.is_active
      };

      if (editingPrice) {
        const { error } = await supabase
          .from('seasonal_pricing')
          .update(priceData)
          .eq('id', editingPrice.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Seasonal pricing updated successfully"
        });
      } else {
        const { error } = await supabase
          .from('seasonal_pricing')
          .insert([priceData]);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Seasonal pricing added successfully"
        });
      }

      setDialogOpen(false);
      resetForm();
      fetchSeasonalPrices();
    } catch (error) {
      console.error('Error saving seasonal pricing:', error);
      toast({
        title: "Error",
        description: "Failed to save seasonal pricing",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (price: SeasonalPricing) => {
    setEditingPrice(price);
    setFormData({
      name: price.name,
      multiplier: price.multiplier.toString(),
      start_date: price.start_date,
      end_date: price.end_date,
      is_active: price.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this seasonal pricing?')) return;

    try {
      const { error } = await supabase
        .from('seasonal_pricing')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Seasonal pricing deleted successfully"
      });

      fetchSeasonalPrices();
    } catch (error) {
      console.error('Error deleting seasonal pricing:', error);
      toast({
        title: "Error",
        description: "Failed to delete seasonal pricing",
        variant: "destructive"
      });
    }
  };

  const toggleActive = async (price: SeasonalPricing) => {
    try {
      const { error } = await supabase
        .from('seasonal_pricing')
        .update({ is_active: !price.is_active })
        .eq('id', price.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Seasonal pricing ${!price.is_active ? 'activated' : 'deactivated'}`
      });

      fetchSeasonalPrices();
    } catch (error) {
      console.error('Error toggling seasonal pricing:', error);
      toast({
        title: "Error",
        description: "Failed to update seasonal pricing",
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      multiplier: '',
      start_date: '',
      end_date: '',
      is_active: true
    });
    setEditingPrice(null);
  };

  if (loading) {
    return <div className="p-4">Loading seasonal pricing...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Seasonal Pricing
            </CardTitle>
            <CardDescription>
              Apply pricing multipliers during peak seasons, festivals, or special events
            </CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Seasonal Pricing
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingPrice ? 'Edit Seasonal Pricing' : 'Add Seasonal Pricing'}
                </DialogTitle>
                <DialogDescription>
                  Set pricing multipliers for specific date ranges
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Season Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Pongal Festival, Summer Peak"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="multiplier">Price Multiplier</Label>
                  <Input
                    id="multiplier"
                    type="number"
                    step="0.01"
                    value={formData.multiplier}
                    onChange={(e) => setFormData({ ...formData, multiplier: e.target.value })}
                    placeholder="e.g., 1.5 for 50% increase"
                    required
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    1.0 = normal price, 1.5 = 50% increase, 0.9 = 10% discount
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input
                      id="start_date"
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="end_date">End Date</Label>
                    <Input
                      id="end_date"
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      required
                    />
                  </div>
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
                    {editingPrice ? 'Update' : 'Add'} Seasonal Pricing
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {seasonalPrices.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No seasonal pricing configured. Add seasonal pricing to manage peak season rates.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Season Name</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Multiplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {seasonalPrices.map((price) => (
                <TableRow key={price.id}>
                  <TableCell className="font-medium">{price.name}</TableCell>
                  <TableCell>{format(new Date(price.start_date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>{format(new Date(price.end_date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    <span className={price.multiplier > 1 ? 'text-red-600 font-semibold' : price.multiplier < 1 ? 'text-green-600 font-semibold' : ''}>
                      {price.multiplier}x {price.multiplier > 1 && `(+${((price.multiplier - 1) * 100).toFixed(0)}%)`}
                      {price.multiplier < 1 && `(${((price.multiplier - 1) * 100).toFixed(0)}%)`}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={price.is_active}
                      onCheckedChange={() => toggleActive(price)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(price)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(price.id)}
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
