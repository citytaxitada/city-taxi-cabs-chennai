import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Loader2, MapPin, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { calculateFare, applyTariffOverride, type TariffRow } from '@/lib/pricing';

interface OutstationPrice {
  id: string;
  trip_type: string;
  vehicle_type: string;
  per_km: number;
  driver_bata: number;
  margin: number;
  garage_buffer_km: number;
  min_km_per_day: number;
  min_billable_km: number;
  force_round_trip: boolean;
  is_active: boolean;
}

const VEHICLE_LABELS: Record<string, string> = {
  sedan: 'Sedan — Swift Dzire / Aura',
  suv: 'SUV — Ertiga / Xylo',
  crysta: 'Crysta — Innova Crysta (Premium)',
  tempo: 'Tempo Traveller (Round-trip only)',
};

const NUMERIC_FIELDS: (keyof OutstationPrice)[] = [
  'per_km', 'driver_bata', 'margin', 'garage_buffer_km', 'min_km_per_day', 'min_billable_km',
];

export default function OutstationPricingManager() {
  const [pricing, setPricing] = useState<OutstationPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [edited, setEdited] = useState<Record<string, Partial<OutstationPrice>>>({});

  useEffect(() => { fetchPricing(); }, []);

  const fetchPricing = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('outstation_pricing')
      .select('*')
      .order('trip_type')
      .order('vehicle_type');
    if (error) {
      toast.error('Failed to load outstation pricing');
    } else {
      const rows = (data || []) as unknown as OutstationPrice[];
      setPricing(rows);
      applyTariffOverride(rows as unknown as TariffRow[]);
    }
    setLoading(false);
  };

  const handleFieldChange = (id: string, field: keyof OutstationPrice, value: string) => {
    setEdited((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: parseFloat(value) || 0 },
    }));
  };

  const handleSave = async (row: OutstationPrice) => {
    const updates = edited[row.id];
    if (!updates || Object.keys(updates).length === 0) {
      toast.info('No changes to save');
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from('outstation_pricing')
      .update(updates as never)
      .eq('id', row.id);
    if (error) {
      toast.error('Failed to save');
    } else {
      toast.success('Pricing updated');
      setEdited((prev) => { const n = { ...prev }; delete n[row.id]; return n; });
      fetchPricing();
    }
    setSaving(false);
  };

  const handleToggleActive = async (row: OutstationPrice) => {
    const { error } = await supabase
      .from('outstation_pricing')
      .update({ is_active: !row.is_active } as never)
      .eq('id', row.id);
    if (error) toast.error('Failed to update');
    else fetchPricing();
  };

  const getValue = (row: OutstationPrice, field: keyof OutstationPrice) =>
    edited[row.id]?.[field] ?? row[field];
  const hasChanges = (id: string) =>
    edited[id] && Object.keys(edited[id]).length > 0;

  const renderTable = (tripType: string) => {
    const rows = pricing.filter((p) => p.trip_type === tripType);
    return (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle</TableHead>
                <TableHead>₹/km</TableHead>
                <TableHead>Driver Bata</TableHead>
                <TableHead>Operational / Premium Charges</TableHead>
                <TableHead>Garage Buffer km</TableHead>
                {tripType === 'round_trip' && <TableHead>Min km/day</TableHead>}
                {tripType === 'one_way' && <TableHead>Min billable km</TableHead>}
                <TableHead>Active</TableHead>
                <TableHead>Save</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} className={!row.is_active ? 'opacity-50' : ''}>
                  <TableCell className="font-medium whitespace-nowrap">
                    {VEHICLE_LABELS[row.vehicle_type] || row.vehicle_type}
                  </TableCell>
                  {(['per_km', 'driver_bata', 'margin', 'garage_buffer_km'] as const).map((f) => (
                    <TableCell key={f}>
                      <Input
                        type="number"
                        className="w-24"
                        value={getValue(row, f) as number}
                        onChange={(e) => handleFieldChange(row.id, f, e.target.value)}
                      />
                    </TableCell>
                  ))}
                  {tripType === 'round_trip' && (
                    <TableCell>
                      <Input
                        type="number"
                        className="w-24"
                        value={getValue(row, 'min_km_per_day') as number}
                        onChange={(e) => handleFieldChange(row.id, 'min_km_per_day', e.target.value)}
                      />
                    </TableCell>
                  )}
                  {tripType === 'one_way' && (
                    <TableCell>
                      <Input
                        type="number"
                        className="w-24"
                        value={getValue(row, 'min_billable_km') as number}
                        onChange={(e) => handleFieldChange(row.id, 'min_billable_km', e.target.value)}
                      />
                    </TableCell>
                  )}
                  <TableCell>
                    <Switch
                      checked={row.is_active}
                      onCheckedChange={() => handleToggleActive(row)}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant={hasChanges(row.id) ? 'default' : 'outline'}
                      onClick={() => handleSave(row)}
                      disabled={saving || !hasChanges(row.id)}
                    >
                      <Save className="h-4 w-4 mr-1" /> Save
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-medium mb-2">Sample Fare Preview (193 km)</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            {(['sedan', 'suv', 'crysta', 'tempo'] as const).map((v) => {
              const b = calculateFare({
                serviceType: tripType === 'one_way' ? 'outstation_oneway' : 'outstation_roundtrip',
                vehicleType: v,
                distanceKm: 193,
                days: 1,
              });
              return (
                <div key={v} className="p-2 bg-background rounded border">
                  <p className="font-semibold capitalize">{v}</p>
                  <p className="text-lg font-bold text-primary">₹{b.total.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-muted-foreground">{b.formula}</p>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground mt-2">
            Note: sample uses in-memory values from this table. Save changes to persist.
          </p>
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
          <MapPin className="h-5 w-5" /> Outstation Pricing
        </CardTitle>
        <CardDescription>
          Central tariff for one-way and round-trip. Every quote, invoice, and AI response uses these values.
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
              <strong>Formula:</strong> billableKm × ₹/km + Driver Bata + Operational Charges.<br />
              <span className="text-muted-foreground">
                Sedan / SUV: minimum 130 km billable. Innova Crysta: minimum 250 km billable. Tempo Traveller is round trip only — one-way is auto-billed as round-trip.
              </span>
            </div>
            {renderTable('one_way')}
          </TabsContent>
          <TabsContent value="round_trip" className="mt-4">
            <div className="mb-4 p-3 bg-primary/5 rounded-lg text-sm">
              <strong>Formula:</strong> 1 day → (distance × 2 + total buffer) × ₹/km + bata + operational.<br />
              <span className="text-muted-foreground">
                Multi-day: days × Min km/day × ₹/km + (bata × days) + operational.
              </span>
            </div>
            {renderTable('round_trip')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
