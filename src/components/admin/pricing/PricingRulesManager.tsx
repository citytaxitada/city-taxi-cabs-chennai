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
import { Plus, Edit, Trash2, Car } from 'lucide-react';

interface PricingRule {
  id: string;
  route_name: string;
  base_distance_km: number;
  sedan_rate: number;
  suv_rate: number;
  maxi_cab_rate: number;
  night_surcharge_percent: number;
  is_active: boolean;
}

export default function PricingRulesManager() {
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    route_name: '',
    base_distance_km: '',
    sedan_rate: '',
    suv_rate: '',
    maxi_cab_rate: '',
    night_surcharge_percent: '20',
    is_active: true
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      const { data, error } = await supabase
        .from('pricing_rules')
        .select('*')
        .order('route_name');

      if (error) throw error;
      setRules(data || []);
    } catch (error) {
      console.error('Error fetching pricing rules:', error);
      toast({
        title: "Error",
        description: "Failed to load pricing rules",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const ruleData = {
        route_name: formData.route_name,
        base_distance_km: parseFloat(formData.base_distance_km),
        sedan_rate: parseFloat(formData.sedan_rate),
        suv_rate: parseFloat(formData.suv_rate),
        maxi_cab_rate: parseFloat(formData.maxi_cab_rate),
        night_surcharge_percent: parseFloat(formData.night_surcharge_percent),
        is_active: formData.is_active
      };

      if (editingRule) {
        const { error } = await supabase
          .from('pricing_rules')
          .update(ruleData)
          .eq('id', editingRule.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Pricing rule updated successfully"
        });
      } else {
        const { error } = await supabase
          .from('pricing_rules')
          .insert([ruleData]);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Pricing rule added successfully"
        });
      }

      setDialogOpen(false);
      resetForm();
      fetchRules();
    } catch (error) {
      console.error('Error saving pricing rule:', error);
      toast({
        title: "Error",
        description: "Failed to save pricing rule",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (rule: PricingRule) => {
    setEditingRule(rule);
    setFormData({
      route_name: rule.route_name,
      base_distance_km: rule.base_distance_km.toString(),
      sedan_rate: rule.sedan_rate.toString(),
      suv_rate: rule.suv_rate.toString(),
      maxi_cab_rate: rule.maxi_cab_rate.toString(),
      night_surcharge_percent: rule.night_surcharge_percent.toString(),
      is_active: rule.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this pricing rule?')) return;

    try {
      const { error } = await supabase
        .from('pricing_rules')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Pricing rule deleted successfully"
      });

      fetchRules();
    } catch (error) {
      console.error('Error deleting pricing rule:', error);
      toast({
        title: "Error",
        description: "Failed to delete pricing rule",
        variant: "destructive"
      });
    }
  };

  const toggleActive = async (rule: PricingRule) => {
    try {
      const { error } = await supabase
        .from('pricing_rules')
        .update({ is_active: !rule.is_active })
        .eq('id', rule.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Pricing rule ${!rule.is_active ? 'activated' : 'deactivated'}`
      });

      fetchRules();
    } catch (error) {
      console.error('Error toggling pricing rule:', error);
      toast({
        title: "Error",
        description: "Failed to update pricing rule",
        variant: "destructive"
      });
    }
  };

  const resetForm = () => {
    setFormData({
      route_name: '',
      base_distance_km: '',
      sedan_rate: '',
      suv_rate: '',
      maxi_cab_rate: '',
      night_surcharge_percent: '20',
      is_active: true
    });
    setEditingRule(null);
  };

  if (loading) {
    return <div className="p-4">Loading pricing rules...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5" />
              Base Pricing Rules
            </CardTitle>
            <CardDescription>
              Set per-kilometer rates for different vehicle types and routes
            </CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Pricing Rule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingRule ? 'Edit Pricing Rule' : 'Add New Pricing Rule'}
                </DialogTitle>
                <DialogDescription>
                  Configure rates per kilometer for different vehicle types
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Label htmlFor="route_name">Route Name or Area</Label>
                    <Input
                      id="route_name"
                      value={formData.route_name}
                      onChange={(e) => setFormData({ ...formData, route_name: e.target.value })}
                      placeholder="e.g., Chennai City, Chennai-Bangalore"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="base_distance_km">Base Distance (km)</Label>
                    <Input
                      id="base_distance_km"
                      type="number"
                      step="0.01"
                      value={formData.base_distance_km}
                      onChange={(e) => setFormData({ ...formData, base_distance_km: e.target.value })}
                      placeholder="e.g., 100"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="night_surcharge_percent">Night Surcharge (%)</Label>
                    <Input
                      id="night_surcharge_percent"
                      type="number"
                      step="0.01"
                      value={formData.night_surcharge_percent}
                      onChange={(e) => setFormData({ ...formData, night_surcharge_percent: e.target.value })}
                      placeholder="e.g., 20"
                      required
                    />
                  </div>
                </div>

                <div className="border rounded-lg p-4 space-y-3">
                  <h4 className="font-semibold">Vehicle Rates (₹ per km)</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="sedan_rate">Sedan Rate</Label>
                      <Input
                        id="sedan_rate"
                        type="number"
                        step="0.01"
                        value={formData.sedan_rate}
                        onChange={(e) => setFormData({ ...formData, sedan_rate: e.target.value })}
                        placeholder="e.g., 10"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="suv_rate">SUV Rate</Label>
                      <Input
                        id="suv_rate"
                        type="number"
                        step="0.01"
                        value={formData.suv_rate}
                        onChange={(e) => setFormData({ ...formData, suv_rate: e.target.value })}
                        placeholder="e.g., 12"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxi_cab_rate">Maxi Cab Rate</Label>
                      <Input
                        id="maxi_cab_rate"
                        type="number"
                        step="0.01"
                        value={formData.maxi_cab_rate}
                        onChange={(e) => setFormData({ ...formData, maxi_cab_rate: e.target.value })}
                        placeholder="e.g., 15"
                        required
                      />
                    </div>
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
                    {editingRule ? 'Update' : 'Add'} Pricing Rule
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {rules.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No pricing rules configured. Add your first pricing rule to get started.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route/Area</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Sedan</TableHead>
                <TableHead>SUV</TableHead>
                <TableHead>Maxi Cab</TableHead>
                <TableHead>Night (%)</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rules.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.route_name}</TableCell>
                  <TableCell>{rule.base_distance_km} km</TableCell>
                  <TableCell>₹{rule.sedan_rate}/km</TableCell>
                  <TableCell>₹{rule.suv_rate}/km</TableCell>
                  <TableCell>₹{rule.maxi_cab_rate}/km</TableCell>
                  <TableCell>{rule.night_surcharge_percent}%</TableCell>
                  <TableCell>
                    <Switch
                      checked={rule.is_active}
                      onCheckedChange={() => toggleActive(rule)}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(rule)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(rule.id)}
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
