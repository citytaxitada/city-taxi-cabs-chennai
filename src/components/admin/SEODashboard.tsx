import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  AlertTriangle, 
  Link2,
  Key,
  RefreshCw
} from 'lucide-react';
import SEOValidator from './SEOValidator';
import URLIssuesTable from './URLIssuesTable';
import KeywordsAnalyzer from './KeywordsAnalyzer';

const SEODashboard = () => {
  const [activeTab, setActiveTab] = useState('issues');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">SEO Dashboard</CardTitle>
              <CardDescription className="text-xs">
                Unified SEO validation, issues, meta tags & keywords analysis
              </CardDescription>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefresh}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="issues" className="gap-2">
              <AlertTriangle className="h-4 w-4" />
              SEO Issues
            </TabsTrigger>
            <TabsTrigger value="urls" className="gap-2">
              <Link2 className="h-4 w-4" />
              URL Analysis
            </TabsTrigger>
            <TabsTrigger value="keywords" className="gap-2">
              <Key className="h-4 w-4" />
              Keywords
            </TabsTrigger>
          </TabsList>

          <TabsContent value="issues" className="mt-0 space-y-4" key={`issues-${refreshKey}`}>
            <SEOValidator />
          </TabsContent>

          <TabsContent value="urls" className="mt-0 space-y-4" key={`urls-${refreshKey}`}>
            <URLIssuesTable />
          </TabsContent>

          <TabsContent value="keywords" className="mt-0 space-y-4" key={`keywords-${refreshKey}`}>
            <KeywordsAnalyzer />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SEODashboard;
