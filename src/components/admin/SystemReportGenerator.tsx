import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { pageSEO, siteConfig } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import { getMetricStatus, type WebVitalsData } from '@/hooks/useWebVitals';

interface SystemReportGeneratorProps {
  metrics: WebVitalsData;
  overallScore: number;
  seoStats: {
    totalPages: number;
    errors: number;
    warnings: number;
    staticPages: number;
    routePages: number;
    localityPages: number;
  };
}

const SystemReportGenerator = ({ metrics, overallScore, seoStats }: SystemReportGeneratorProps) => {
  const [generating, setGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);

  const generatePDFReport = async () => {
    setGenerating(true);
    
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      let yPos = 20;

      // Helper to add text
      const addText = (text: string, size: number, style: 'normal' | 'bold' = 'normal', color: number[] = [0, 0, 0]) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', style);
        doc.setTextColor(color[0], color[1], color[2]);
        doc.text(text, margin, yPos);
        yPos += size * 0.5;
      };

      // Cover Page
      doc.setFillColor(245, 158, 11);
      doc.rect(0, 0, pageWidth, 50, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('City Cabs Chennai', margin, 30);
      doc.setFontSize(14);
      doc.text('SEO & Performance Report', margin, 42);

      yPos = 70;
      doc.setTextColor(0, 0, 0);
      
      // Report metadata
      addText(`Generated: ${new Date().toLocaleString()}`, 10);
      addText(`Site: ${siteConfig.siteUrl}`, 10);
      yPos += 10;

      // Overall Score Section
      addText('EXECUTIVE SUMMARY', 16, 'bold', [245, 158, 11]);
      yPos += 5;
      
      const scoreColor = overallScore >= 75 ? [34, 197, 94] : overallScore >= 50 ? [245, 158, 11] : [239, 68, 68];
      doc.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
      doc.circle(margin + 25, yPos + 15, 20, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text(`${overallScore}`, margin + 19, yPos + 18);
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text('/100', margin + 35, yPos + 18);
      
      doc.setFontSize(11);
      doc.text(`Overall Health Score: ${overallScore >= 75 ? 'Good' : overallScore >= 50 ? 'Needs Work' : 'Poor'}`, margin + 55, yPos + 10);
      doc.text(`Total Pages Analyzed: ${seoStats.totalPages}`, margin + 55, yPos + 18);
      doc.text(`SEO Issues: ${seoStats.errors} errors, ${seoStats.warnings} warnings`, margin + 55, yPos + 26);
      
      yPos += 45;

      // Core Web Vitals Section
      addText('CORE WEB VITALS', 14, 'bold', [245, 158, 11]);
      yPos += 3;

      const vitalsData = [
        ['Metric', 'Value', 'Threshold (Good)', 'Status'],
        ['LCP (Largest Contentful Paint)', metrics.LCP ? `${(metrics.LCP / 1000).toFixed(2)}s` : 'N/A', '≤ 2.5s', metrics.LCP ? getMetricStatus('LCP', metrics.LCP) : 'N/A'],
        ['INP (Interaction to Next Paint)', metrics.INP ? `${metrics.INP.toFixed(0)}ms` : 'N/A', '≤ 200ms', metrics.INP ? getMetricStatus('INP', metrics.INP) : 'N/A'],
        ['CLS (Cumulative Layout Shift)', metrics.CLS ? metrics.CLS.toFixed(3) : 'N/A', '≤ 0.1', metrics.CLS ? getMetricStatus('CLS', metrics.CLS) : 'N/A'],
        ['FCP (First Contentful Paint)', metrics.FCP ? `${(metrics.FCP / 1000).toFixed(2)}s` : 'N/A', '≤ 1.8s', metrics.FCP ? getMetricStatus('FCP', metrics.FCP) : 'N/A'],
        ['TTFB (Time to First Byte)', metrics.TTFB ? `${metrics.TTFB.toFixed(0)}ms` : 'N/A', '≤ 800ms', metrics.TTFB ? getMetricStatus('TTFB', metrics.TTFB) : 'N/A'],
      ];

      autoTable(doc, {
        startY: yPos,
        head: [vitalsData[0]],
        body: vitalsData.slice(1),
        theme: 'striped',
        headStyles: { fillColor: [245, 158, 11] },
        margin: { left: margin, right: margin },
        styles: { fontSize: 9 },
      });

      yPos = (doc as any).lastAutoTable.finalY + 15;

      // SEO Analysis Section
      addText('SEO ANALYSIS', 14, 'bold', [245, 158, 11]);
      yPos += 3;

      const seoData = [
        ['Category', 'Count', 'Status'],
        ['Static Pages', seoStats.staticPages.toString(), 'Analyzed'],
        ['Route Pages', seoStats.routePages.toString(), 'Analyzed'],
        ['Locality Pages', seoStats.localityPages.toString(), 'Analyzed'],
        ['Critical Errors', seoStats.errors.toString(), seoStats.errors > 0 ? 'Needs Fix' : 'Good'],
        ['Warnings', seoStats.warnings.toString(), seoStats.warnings > 0 ? 'Review' : 'Good'],
      ];

      autoTable(doc, {
        startY: yPos,
        head: [seoData[0]],
        body: seoData.slice(1),
        theme: 'striped',
        headStyles: { fillColor: [245, 158, 11] },
        margin: { left: margin, right: margin },
        styles: { fontSize: 9 },
      });

      yPos = (doc as any).lastAutoTable.finalY + 15;

      // Recommendations Section
      if (yPos > 230) {
        doc.addPage();
        yPos = 20;
      }

      addText('RECOMMENDATIONS', 14, 'bold', [245, 158, 11]);
      yPos += 5;

      const recommendations = [
        ['Priority', 'Action', 'Impact'],
        ['High', 'Fix duplicate titles on route pages', 'Improves crawl efficiency'],
        ['High', 'Add alt text to all images', 'Better accessibility & SEO'],
        ['Medium', 'Shorten titles over 60 characters', 'Better SERP display'],
        ['Medium', 'Add more keywords to thin pages', 'Improved relevance'],
        ['Low', 'Implement structured data for FAQs', 'Rich snippets in search'],
      ];

      autoTable(doc, {
        startY: yPos,
        head: [recommendations[0]],
        body: recommendations.slice(1),
        theme: 'striped',
        headStyles: { fillColor: [245, 158, 11] },
        margin: { left: margin, right: margin },
        styles: { fontSize: 9 },
      });

      // Footer
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
          `City Cabs Chennai SEO Report - Page ${i} of ${pageCount}`,
          pageWidth / 2,
          doc.internal.pageSize.getHeight() - 10,
          { align: 'center' }
        );
      }

      // Save
      const date = new Date().toISOString().split('T')[0];
      doc.save(`CityCabs_SEO_Report_${date}.pdf`);
      setLastGenerated(new Date().toLocaleTimeString());
    } finally {
      setGenerating(false);
    }
  };

  const generateCSVReport = () => {
    const rows = [
      ['Page URL', 'Title', 'Title Length', 'Description Length', 'Keywords Count', 'Type', 'Status'],
    ];

    // Add static pages
    Object.entries(pageSEO).forEach(([key, data]) => {
      const hasIssue = data.title.length > 60 || data.description.length > 160;
      rows.push([
        `/${key}`,
        data.title,
        data.title.length.toString(),
        data.description.length.toString(),
        data.keywords.length.toString(),
        'static',
        hasIssue ? 'warning' : 'ok'
      ]);
    });

    // Add routes
    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      rows.push([
        `/routes/${route.id}`,
        title,
        title.length.toString(),
        '80',
        '2',
        'route',
        title.length > 60 ? 'warning' : 'ok'
      ]);
    });

    // Add localities
    chennaiLocalities.forEach(locality => {
      const title = `Cab Service in ${locality.name}, Chennai | Airport & Outstation Taxi`;
      rows.push([
        `/locations/${locality.slug}`,
        title,
        title.length.toString(),
        '90',
        '2',
        'locality',
        title.length > 60 ? 'warning' : 'ok'
      ]);
    });

    const csvContent = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CityCabs_SEO_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setLastGenerated(new Date().toLocaleTimeString());
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Download Report</CardTitle>
              <CardDescription className="text-xs">
                Export comprehensive SEO & performance data
              </CardDescription>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button disabled={generating}>
                {generating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={generatePDFReport}>
                <FileText className="h-4 w-4 mr-2" />
                PDF Report (Detailed)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={generateCSVReport}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                CSV Export (Raw Data)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      {lastGenerated && (
        <CardContent className="pt-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Last generated at {lastGenerated}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default SystemReportGenerator;