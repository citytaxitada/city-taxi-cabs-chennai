import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PricingRulesManager from '@/components/admin/pricing/PricingRulesManager';
import SeasonalPricingManager from '@/components/admin/pricing/SeasonalPricingManager';
import SurchargesManager from '@/components/admin/pricing/SurchargesManager';
import { ReportScheduler } from '@/components/admin/ReportScheduler';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AdminSettings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/admin')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <Settings className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Dashboard Settings</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="pricing" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">Pricing Management</h2>
                <p className="text-muted-foreground">
                  Configure base rates, seasonal pricing, and additional surcharges. These settings directly affect the quotations shown to customers in the booking form.
                </p>
              </div>
              
              <PricingRulesManager />
              <SeasonalPricingManager />
              <SurchargesManager />
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <ReportScheduler />
            
            <Card>
              <CardHeader>
                <CardTitle>Other Notification Settings</CardTitle>
                <CardDescription>
                  Configure SMS, WhatsApp notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Set up automated notifications for booking confirmations, reminders, and invoices.
                </p>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">Coming soon: Configure notification templates and delivery preferences</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>
                  General system settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Configure system-wide settings including date formats, time zones, and more.
                </p>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm">Coming soon: System configuration options</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
