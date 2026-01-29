import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Loader2, MapPin, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface OutstationPrice {
  id: string;
  trip_type: string;
  vehicle_type: string;
  base_km: number;
  base_price: number;
  extra_per_km: number;
  driver_bata: number;
  is_active: boolean;
}

const VEHICLE_LABELS: Record<string, string> = {
  sedan: 'Sedan (Dzire/Etios)',
  suv: 'SUV (Innova/Crysta)',
  maxi_cab: 'Maxi Cab (Tempo)',
};

export default function OutstationPricingManager() {
  const [pricing, setPricing] = useState<OutstationPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editedPricing, setEditedPricing] = useState<Record<string, Partial<OutstationPrice>>>({});

  useEffect(() => {
    fetchPricing();
  }, []);

  const fetchPricing = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('outstation_pricing')
      .select('*')
      .order('trip_type')
      .order('vehicle_type');

    if (error) {
      toast.error('Failed to load outstation pricing');
      console.error(error);
    } else {
      setPricing(data || []);
    }
    setLoading(false);
  };

  const handleFieldChange = (id: string, field: keyof OutstationPrice, value: string) => {
    setEditedPricing((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: parseFloat(value) || 0,
      },
    }));
  };

  const handleSave = async (price: OutstationPrice) => {
    const updates = editedPricing[price.id];
    if (!updates || Object.keys(updates).length === 0) {
      toast.info('No changes to save');
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from('outstation_pricing')
      .update(updates)
      .eq('id', price.id);

    if (error) {
      toast.error('Failed to save');
    } else {
      toast.success('Pricing updated');
      setEditedPricing((prev) => {
        const newState = { ...prev };
        delete newState[price.id];
        return newState;
      });
      fetchPricing();
    }
    setSaving(false);
  };

  const handleToggleActive = async (price: OutstationPrice) => {
    const { error } = await supabase
      .from('outstation_pricing')
      .update({ is_active: !price.is_active })
      .eq('id', price.id);

    if (error) {
      toast.error('Failed to update');
    } else {
      fetchPricing();
    }
  };

  const getValue = (price: OutstationPrice, field: keyof OutstationPrice) => {
    return editedPricing[price.id]?.[field] ?? price[field];
  };

  const hasChanges = (id: string) => {
    return editedPricing[id] && Object.keys(editedPricing[id]).length > 0;
  };

  const calculateSamplePrice = (price: OutstationPrice, distance: number, days: number = 1) => {
    const baseKm = getValue(price, 'base_km') as number;
    const basePrice = getValue(price, 'base_price') as number;
    const extraPerKm = getValue(price, 'extra_per_km') as number;
    const bata = getValue(price, 'driver_bata') as number;

    if (price.trip_type === 'one_way') {
      const extraKm = Math.max(0, distance - baseKm);
      return basePrice + (extraKm * extraPerKm);
    } else {
      const totalBaseKm = baseKm * days;
      const extraKm = Math.max(0, distance - totalBaseKm);
      return (basePrice * days) + (extraKm * extraPerKm) + (bata * days);
    }
  };

  const renderPricingTable = (tripType: string) => {
    const tripPricing = pricing.filter((p) => p.trip_type === tripType);

    return (
      <div className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Base KM</TableHead>
              <TableHead>Base Price (₹)</TableHead>
              <TableHead>Extra/KM (₹)</TableHead>
              <TableHead>Driver Bata (₹)</TableHead>
              <TableHead>Active</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tripPricing.map((price) => (
              <TableRow key={price.id} className={!price.is_active ? 'opacity-50' : ''}>
              <TableCell className="font-medium">
                  {VEHICLE_LABELS[price.vehicle_type] || price.vehicle_type}
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-20"
                    value={getValue(price, 'base_km') as number}
                    onChange={(e) => handleFieldChange(price.id, 'base_km', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-24"
                    value={getValue(price, 'base_price') as number}
                    onChange={(e) => handleFieldChange(price.id, 'base_price', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-20"
                    value={getValue(price, 'extra_per_km') as number}
                    onChange={(e) => handleFieldChange(price.id, 'extra_per_km', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    className="w-20"
                    value={getValue(price, 'driver_bata') as number}
                    onChange={(e) => handleFieldChange(price.id, 'driver_bata', e.target.value)}
                  />
                </TableCell>
                <TableCell>
                  <Switch
                    checked={price.is_active}
                    onCheckedChange={() => handleToggleActive(price)}
                  />
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    variant={hasChanges(price.id) ? 'default' : 'outline'}
                    onClick={() => handleSave(price)}
                    disabled={saving || !hasChanges(price.id)}
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Sample Price Calculator */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-medium mb-2">Sample Price Preview</h4>
          <div className="grid grid-cols-3 gap-4 text-sm">
            {tripPricing.map((price) => (
              <div key={price.id} className="space-y-1">
                <p className="font-medium">{VEHICLE_LABELS[price.vehicle_type]?.split(' ')[0]}</p>
                <p className="text-muted-foreground">
                  {tripType === 'one_way' ? '200km' : '300km (1 day)'}: ₹
                  {calculateSamplePrice(price, tripType === 'one_way' ? 200 : 300, 1).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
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
          <MapPin className="h-5 w-5" />
          Outstation Pricing
        </CardTitle>
        <CardDescription>
          Configure one-way and round-trip pricing formulas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="one_way">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="one_way">One Way</TabsTrigger>
            <TabsTrigger value="round_trip">Round Trip</TabsTrigger>
          </TabsList>
          <TabsContent value="one_way" className="mt-4">
            <div className="mb-4 p-3 bg-primary/5 rounded-lg text-sm">
              <strong>Formula:</strong> Base Price + (Extra KM × Rate per KM)
              <br />
              <span className="text-muted-foreground">Driver Bata included in Base Price</span>
            </div>
            {renderPricingTable('one_way')}
          </TabsContent>
          <TabsContent value="round_trip" className="mt-4">
            <div className="mb-4 p-3 bg-primary/5 rounded-lg text-sm">
              <strong>Formula:</strong> (Base Price × Days) + (Extra KM × Rate) + (Bata × Days)
              <br />
              <span className="text-muted-foreground">Base KM is per day minimum</span>
            </div>
            {renderPricingTable('round_trip')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
