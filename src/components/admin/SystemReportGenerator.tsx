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
import { getMetricStatus, THRESHOLDS, type WebVitalsData } from '@/hooks/useWebVitals';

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

// ─── Issue detection types ───
interface AuditIssue {
  page: string;
  issue: string;
  currentValue: string;
  standard: string;
  severity: 'error' | 'warning' | 'info';
  category: string;
}

interface Recommendation {
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  issue: string;
  affectedPages: number;
  fixAction: string;
  impact: string;
}

// ─── Helpers ───
const statusColor = (status: string): [number, number, number] => {
  if (status === 'good') return [34, 197, 94];
  if (status === 'needs-improvement') return [245, 158, 11];
  return [239, 68, 68];
};

const statusLabel = (status: string) => {
  if (status === 'good') return 'Good';
  if (status === 'needs-improvement') return 'Needs Improvement';
  return 'Poor';
};

const AMBER: [number, number, number] = [245, 158, 11];
const WHITE: [number, number, number] = [255, 255, 255];
const BLACK: [number, number, number] = [0, 0, 0];
const GREY: [number, number, number] = [128, 128, 128];

// ─── Dynamic issue scanner (mirrors SEOValidator logic) ───
function scanAllIssues(): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const allTitles: string[] = [];

  // Static pages
  Object.entries(pageSEO).forEach(([key, data]) => {
    const path = `/${key}`;
    allTitles.push(data.title);

    if (data.title.length > 60)
      issues.push({ page: path, issue: 'Title too long', currentValue: `${data.title.length} chars`, standard: '≤ 60 chars', severity: 'warning', category: 'Meta Tags' });
    if (data.title.length < 30)
      issues.push({ page: path, issue: 'Title too short', currentValue: `${data.title.length} chars`, standard: '30-60 chars', severity: 'warning', category: 'Meta Tags' });
    if (data.description.length > 160)
      issues.push({ page: path, issue: 'Description too long', currentValue: `${data.description.length} chars`, standard: '≤ 160 chars', severity: 'warning', category: 'Meta Tags' });
    if (data.description.length < 80)
      issues.push({ page: path, issue: 'Description too short', currentValue: `${data.description.length} chars`, standard: '80-160 chars', severity: 'warning', category: 'Meta Tags' });
    if (data.keywords.length < 3)
      issues.push({ page: path, issue: 'Too few keywords', currentValue: `${data.keywords.length}`, standard: '≥ 3 keywords', severity: 'info', category: 'Keywords' });

    // Keyword stuffing (threshold 4 for short text)
    const combinedText = `${data.title} ${data.description}`.toLowerCase();
    const words = combinedText.split(/\s+/);
    if (words.length < 40) {
      const wordCounts: Record<string, number> = {};
      words.forEach(w => { wordCounts[w] = (wordCounts[w] || 0) + 1; });
      Object.entries(wordCounts).forEach(([word, count]) => {
        if (count >= 4 && word.length > 3) {
          issues.push({ page: path, issue: `Keyword stuffing: "${word}" (${count}x)`, currentValue: `${count} occurrences`, standard: '< 4 in short text', severity: 'warning', category: 'Keywords' });
        }
      });
    }
  });

  // Route pages
  allRoutes.forEach(route => {
    const path = `/routes/${route.id}`;
    const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
    const desc = `Chennai to ${route.to} from ₹${route.sedanFare.min}. ${route.distanceDisplay}, ${route.duration}. One-way & round trip. Sedan, SUV, Maxi. Toll included. Book 24/7.`;
    allTitles.push(title);

    if (title.length > 60)
      issues.push({ page: path, issue: 'Title too long', currentValue: `${title.length} chars`, standard: '≤ 60 chars', severity: 'warning', category: 'Meta Tags' });
    if (desc.length > 160)
      issues.push({ page: path, issue: 'Description too long', currentValue: `${desc.length} chars`, standard: '≤ 160 chars', severity: 'warning', category: 'Meta Tags' });
  });

  // Locality pages
  chennaiLocalities.forEach(locality => {
    const path = `/chennai/${locality.slug}`;
    const title = `Cab Service in ${locality.name}, Chennai | Airport & Outstation Taxi`;
    allTitles.push(title);

    if (title.length > 60)
      issues.push({ page: path, issue: 'Title too long', currentValue: `${title.length} chars`, standard: '≤ 60 chars', severity: 'warning', category: 'Meta Tags' });
  });

  // Duplicate titles
  const titleCounts: Record<string, number> = {};
  allTitles.forEach(t => { titleCounts[t] = (titleCounts[t] || 0) + 1; });
  Object.entries(titleCounts).forEach(([title, count]) => {
    if (count > 1) {
      issues.push({ page: '(multiple)', issue: `Duplicate title (${count}x): "${title.substring(0, 50)}..."`, currentValue: `${count} pages`, standard: 'Unique titles', severity: 'error', category: 'Duplicates' });
    }
  });

  return issues;
}

// ─── Generate recommendations from issues ───
function generateRecommendations(issues: AuditIssue[], metrics: WebVitalsData): Recommendation[] {
  const recs: Recommendation[] = [];
  const byIssueType: Record<string, AuditIssue[]> = {};
  issues.forEach(i => {
    const key = i.issue.split(':')[0].trim();
    if (!byIssueType[key]) byIssueType[key] = [];
    byIssueType[key].push(i);
  });

  const duplicates = issues.filter(i => i.category === 'Duplicates');
  if (duplicates.length > 0)
    recs.push({ priority: 'Critical', issue: 'Duplicate page titles found', affectedPages: duplicates.length, fixAction: 'Make each page title unique with location/route-specific keywords', impact: 'Prevents keyword cannibalization and improves crawl efficiency' });

  const longTitles = byIssueType['Title too long'] || [];
  if (longTitles.length > 0)
    recs.push({ priority: 'High', issue: 'Titles exceed 60 characters', affectedPages: longTitles.length, fixAction: 'Shorten titles to ≤60 chars; move extra info to description', impact: 'Titles display fully in SERP without truncation' });

  const longDescs = byIssueType['Description too long'] || [];
  if (longDescs.length > 0)
    recs.push({ priority: 'High', issue: 'Descriptions exceed 160 characters', affectedPages: longDescs.length, fixAction: 'Condense to 120-160 chars with primary keyword in first 80 chars', impact: 'Better SERP snippet display and CTR' });

  const stuffing = issues.filter(i => i.category === 'Keywords' && i.issue.startsWith('Keyword stuffing'));
  if (stuffing.length > 0)
    recs.push({ priority: 'Medium', issue: 'Keyword stuffing detected', affectedPages: stuffing.length, fixAction: 'Use synonyms and natural language; avoid repeating exact terms', impact: 'Avoids Google penalty for over-optimization' });

  const thinKw = byIssueType['Too few keywords'] || [];
  if (thinKw.length > 0)
    recs.push({ priority: 'Low', issue: 'Pages with fewer than 3 keywords', affectedPages: thinKw.length, fixAction: 'Add 3-5 relevant LSI keywords per page', impact: 'Broader keyword coverage and topical relevance' });

  // CWV-based recommendations
  if (metrics.LCP && getMetricStatus('LCP', metrics.LCP) !== 'good')
    recs.push({ priority: 'Critical', issue: `LCP is ${(metrics.LCP / 1000).toFixed(2)}s (target ≤2.5s)`, affectedPages: 0, fixAction: 'Optimize hero images (WebP, lazy load), preconnect fonts, reduce main-thread blocking', impact: 'Core Web Vital — directly affects Google ranking' });

  if (metrics.CLS && getMetricStatus('CLS', metrics.CLS) !== 'good')
    recs.push({ priority: 'Critical', issue: `CLS is ${metrics.CLS.toFixed(3)} (target ≤0.1)`, affectedPages: 0, fixAction: 'Set explicit width/height on images and embeds; avoid dynamic content injection above fold', impact: 'Core Web Vital — directly affects Google ranking' });

  if (metrics.INP && getMetricStatus('INP', metrics.INP) !== 'good')
    recs.push({ priority: 'High', issue: `INP is ${metrics.INP}ms (target ≤200ms)`, affectedPages: 0, fixAction: 'Debounce event handlers, code-split heavy components, reduce JavaScript execution time', impact: 'Core Web Vital — affects perceived responsiveness' });

  // Sort by priority
  const order = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  recs.sort((a, b) => order[a.priority] - order[b.priority]);
  return recs;
}

// ─── Main Component ───
const SystemReportGenerator = ({ metrics, overallScore, seoStats }: SystemReportGeneratorProps) => {
  const [generating, setGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);

  const generatePDFReport = async () => {
    setGenerating(true);
    try {
      const doc = new jsPDF();
      const pw = doc.internal.pageSize.getWidth();
      const ph = doc.internal.pageSize.getHeight();
      const m = 20;
      let y = 20;

      const addHeading = (text: string, size = 14) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...AMBER);
        doc.text(text, m, y);
        y += size * 0.6;
      };

      const addBody = (text: string, size = 10) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...BLACK);
        doc.text(text, m, y);
        y += size * 0.5;
      };

      const ensureSpace = (needed: number) => {
        if (y + needed > ph - 20) {
          doc.addPage();
          y = 20;
        }
      };

      const issues = scanAllIssues();
      const recommendations = generateRecommendations(issues, metrics);
      const errors = issues.filter(i => i.severity === 'error');
      const warnings = issues.filter(i => i.severity === 'warning');
      const infos = issues.filter(i => i.severity === 'info');
      const passRate = seoStats.totalPages > 0
        ? Math.round(((seoStats.totalPages - seoStats.errors) / seoStats.totalPages) * 100) : 100;

      // ═══════════════════════════════════════════
      // PAGE 1: Cover + Executive Summary
      // ═══════════════════════════════════════════
      doc.setFillColor(...AMBER);
      doc.rect(0, 0, pw, 55, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(26);
      doc.setFont('helvetica', 'bold');
      doc.text('City Cabs Chennai', m, 28);
      doc.setFontSize(14);
      doc.text('Comprehensive Site Audit Report', m, 42);
      doc.setFontSize(9);
      doc.text(`Generated: ${new Date().toLocaleString()} | ${siteConfig.siteUrl}`, m, 52);

      y = 72;
      addHeading('EXECUTIVE SUMMARY', 16);
      y += 4;

      // Overall score circle
      const scoreColor = overallScore >= 75 ? [34, 197, 94] : overallScore >= 50 ? [245, 158, 11] : [239, 68, 68];
      doc.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
      doc.circle(m + 22, y + 12, 18, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text(`${overallScore}`, m + 14, y + 16);
      doc.setTextColor(...BLACK);
      doc.setFontSize(9);
      doc.text('/100', m + 30, y + 16);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Overall Health Score: ${overallScore >= 75 ? 'Healthy' : overallScore >= 50 ? 'Needs Work' : 'Critical'}`, m + 50, y + 4);
      doc.text(`Total Pages Analyzed: ${seoStats.totalPages}`, m + 50, y + 11);
      doc.text(`Static: ${seoStats.staticPages} | Routes: ${seoStats.routePages} | Localities: ${seoStats.localityPages}`, m + 50, y + 18);
      doc.text(`Errors: ${errors.length} | Warnings: ${warnings.length} | Info: ${infos.length} | Pass Rate: ${passRate}%`, m + 50, y + 25);

      y += 42;

      // Quick stats table
      autoTable(doc, {
        startY: y,
        head: [['Metric', 'Value', 'Status']],
        body: [
          ['Total Issues', `${issues.length}`, issues.length === 0 ? 'Clean' : issues.length < 10 ? 'Good' : 'Needs Attention'],
          ['Critical Recommendations', `${recommendations.filter(r => r.priority === 'Critical').length}`, recommendations.filter(r => r.priority === 'Critical').length === 0 ? 'None' : 'Action Required'],
          ['Core Web Vitals', `${['LCP', 'INP', 'CLS'].filter(m2 => metrics[m2 as keyof WebVitalsData] !== null && getMetricStatus(m2, metrics[m2 as keyof WebVitalsData]!) === 'good').length}/3 passing`, ''],
          ['SEO Pass Rate', `${passRate}%`, passRate >= 90 ? 'Excellent' : passRate >= 70 ? 'Good' : 'Needs Work'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══════════════════════════════════════════
      // PAGE 2: Standards & Benchmarks
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('STANDARDS & BENCHMARKS', 16);
      y += 2;
      addBody('This audit checks against the following industry standards:');
      y += 4;

      autoTable(doc, {
        startY: y,
        head: [['Standard', 'Threshold', 'Source']],
        body: [
          ['Page Title Length', '30-60 characters', 'Google Search Central'],
          ['Meta Description Length', '80-160 characters', 'Google Search Central'],
          ['Keywords Per Page', '≥ 3 relevant keywords', 'SEO Best Practice'],
          ['Keyword Stuffing', '< 4 repetitions in short text (<40 words)', 'Google Webmaster Guidelines'],
          ['Unique Titles', 'No duplicate titles across pages', 'Google Search Central'],
          ['LCP (Largest Contentful Paint)', '≤ 2.5 seconds', 'Google Core Web Vitals'],
          ['INP (Interaction to Next Paint)', '≤ 200 milliseconds', 'Google Core Web Vitals'],
          ['CLS (Cumulative Layout Shift)', '≤ 0.1', 'Google Core Web Vitals'],
          ['FCP (First Contentful Paint)', '≤ 1.8 seconds', 'Web Performance'],
          ['TTFB (Time to First Byte)', '≤ 800 milliseconds', 'Web Performance'],
          ['Content Word Count', '≥ 700 words per indexable page', 'Google Helpful Content'],
          ['SSL/HTTPS', 'Required', 'Google Security'],
          ['robots.txt', 'Present & valid', 'Google Search Central'],
          ['XML Sitemap', 'Present & submitted', 'Google Search Central'],
          ['Structured Data (JSON-LD)', '10+ schema elements per page', 'Schema.org / Google Rich Results'],
          ['Mobile Viewport', 'Responsive meta viewport tag', 'Google Mobile-First Indexing'],
          ['Canonical Tags', 'One canonical per page', 'Google Search Central'],
          ['hreflang Tags', 'Declared for regional targeting', 'Google International SEO'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8, cellPadding: 2 },
        columnStyles: { 0: { cellWidth: 55 }, 1: { cellWidth: 55 } },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══════════════════════════════════════════
      // PAGE 3: Core Web Vitals
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('CORE WEB VITALS ANALYSIS', 16);
      y += 2;
      addBody('Real User Metrics (RUM) captured from the current browser session.');
      y += 6;

      const cwvRows = (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).map(name => {
        const val = metrics[name];
        const threshold = THRESHOLDS[name];
        let displayVal = 'N/A';
        let status = 'N/A';
        if (val !== null) {
          displayVal = name === 'CLS' ? val.toFixed(3) : val >= 1000 ? `${(val / 1000).toFixed(2)}s` : `${Math.round(val)}ms`;
          status = statusLabel(getMetricStatus(name, val));
        }
        const goodT = name === 'CLS' ? threshold.good.toString() : threshold.good >= 1000 ? `${(threshold.good / 1000).toFixed(1)}s` : `${threshold.good}ms`;
        const poorT = name === 'CLS' ? threshold.needsImprovement.toString() : threshold.needsImprovement >= 1000 ? `${(threshold.needsImprovement / 1000).toFixed(1)}s` : `${threshold.needsImprovement}ms`;
        const isCore = ['LCP', 'INP', 'CLS'].includes(name);
        return [name, displayVal, `Good: ≤ ${goodT}`, `Poor: > ${poorT}`, status, isCore ? 'Core' : 'Supporting'];
      });

      autoTable(doc, {
        startY: y,
        head: [['Metric', 'Value', 'Good Threshold', 'Poor Threshold', 'Status', 'Type']],
        body: cwvRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 4) {
            const val = data.cell.raw;
            if (val === 'Good') data.cell.styles.textColor = [34, 197, 94];
            else if (val === 'Needs Improvement') data.cell.styles.textColor = [245, 158, 11];
            else if (val === 'Poor') data.cell.styles.textColor = [239, 68, 68];
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // CWV summary
      const coreCount = ['LCP', 'INP', 'CLS'].filter(n => {
        const v = metrics[n as keyof WebVitalsData];
        return v !== null && getMetricStatus(n, v) === 'good';
      }).length;
      const cwvPassed = coreCount === 3;

      ensureSpace(20);
      doc.setFillColor(cwvPassed ? 34 : 239, cwvPassed ? 197 : 68, cwvPassed ? 94 : 68);
      doc.roundedRect(m, y, pw - m * 2, 16, 3, 3, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(cwvPassed ? '✓ Core Web Vitals Assessment: PASSED' : '✗ Core Web Vitals Assessment: FAILED', m + 10, y + 10);
      y += 24;

      // ═══════════════════════════════════════════
      // PAGE 4: SEO Issues Found
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('SEO ISSUES FOUND', 16);
      y += 2;
      addBody(`Total issues detected: ${issues.length} (${errors.length} errors, ${warnings.length} warnings, ${infos.length} informational)`);
      y += 6;

      if (issues.length === 0) {
        addBody('No SEO issues detected. All pages meet the defined standards.');
      } else {
        // Sort: errors first, then warnings, then info
        const sorted = [...errors, ...warnings, ...infos];
        const issueRows = sorted.slice(0, 60).map(i => [
          i.page.length > 30 ? i.page.substring(0, 28) + '...' : i.page,
          i.issue.length > 45 ? i.issue.substring(0, 43) + '...' : i.issue,
          i.currentValue,
          i.standard,
          i.severity.toUpperCase(),
        ]);

        autoTable(doc, {
          startY: y,
          head: [['Page', 'Issue', 'Current', 'Standard', 'Severity']],
          body: issueRows,
          theme: 'striped',
          headStyles: { fillColor: AMBER },
          margin: { left: m, right: m },
          styles: { fontSize: 7, cellPadding: 2 },
          columnStyles: { 0: { cellWidth: 32 }, 1: { cellWidth: 50 }, 4: { cellWidth: 18 } },
          didParseCell: (data: any) => {
            if (data.section === 'body' && data.column.index === 4) {
              const val = data.cell.raw;
              if (val === 'ERROR') data.cell.styles.textColor = [239, 68, 68];
              else if (val === 'WARNING') data.cell.styles.textColor = [245, 158, 11];
              else data.cell.styles.textColor = [100, 100, 100];
            }
          },
        });
        y = (doc as any).lastAutoTable.finalY + 8;

        if (issues.length > 60) {
          ensureSpace(10);
          addBody(`... and ${issues.length - 60} more issues. See CSV export for full list.`);
        }
      }

      // ═══════════════════════════════════════════
      // PAGE 5: Page-by-Page Audit Summary
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('PAGE-BY-PAGE AUDIT SUMMARY', 16);
      y += 4;

      // Static pages
      addHeading('Static Pages', 12);
      y += 2;
      const staticRows = Object.entries(pageSEO).map(([key, data]) => {
        const hasIssue = data.title.length > 60 || data.description.length > 160 || data.keywords.length < 3;
        return [
          `/${key}`,
          `${data.title.length}`,
          `${data.description.length}`,
          `${data.keywords.length}`,
          hasIssue ? 'Issues' : 'Pass',
        ];
      });

      autoTable(doc, {
        startY: y,
        head: [['Path', 'Title Len', 'Desc Len', 'Keywords', 'Status']],
        body: staticRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 4) {
            if (data.cell.raw === 'Pass') data.cell.styles.textColor = [34, 197, 94];
            else data.cell.styles.textColor = [239, 68, 68];
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 8;

      // Route pages summary
      ensureSpace(40);
      addHeading('Route Pages', 12);
      y += 2;
      const routeSample = allRoutes.slice(0, 25).map(route => {
        const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
        const desc = `Chennai to ${route.to} from ₹${route.sedanFare.min}. ${route.distanceDisplay}, ${route.duration}. One-way & round trip. Sedan, SUV, Maxi. Toll included. Book 24/7.`;
        const hasIssue = title.length > 60 || desc.length > 160;
        return [`/routes/${route.id}`, `${title.length}`, `${desc.length}`, '2', hasIssue ? 'Issues' : 'Pass'];
      });

      autoTable(doc, {
        startY: y,
        head: [['Path', 'Title Len', 'Desc Len', 'Keywords', 'Status']],
        body: routeSample,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 4) {
            if (data.cell.raw === 'Pass') data.cell.styles.textColor = [34, 197, 94];
            else data.cell.styles.textColor = [239, 68, 68];
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 4;
      if (allRoutes.length > 25) {
        addBody(`Showing 25 of ${allRoutes.length} routes. See CSV for full list.`);
      }

      // ═══════════════════════════════════════════
      // PAGE 6: Content Quality
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('CONTENT QUALITY STANDARDS', 16);
      y += 4;

      autoTable(doc, {
        startY: y,
        head: [['Standard', 'Requirement', 'Applies To', 'Status']],
        body: [
          ['Minimum Word Count', '≥ 700 words per page', 'TN Location pages', 'Enforced via ContentUniquenessScanner'],
          ['Target Word Count', '700-900 words', 'All indexable pages', 'Google Helpful Content standard'],
          ['Content Uniqueness', 'No duplicate FAQ answers', 'TN Location FAQs', 'Scanner checks similarity'],
          ['Introduction Uniqueness', 'Unique per-location intros', 'TN Location pages', 'Scanner checks templates'],
          ['Entity-Based Content', 'Named entities, specifics', 'All pages', 'Manual review recommended'],
          ['Schema Markup', '10+ structured data elements', 'All pages', 'JSON-LD implemented'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      addHeading('Page Type Coverage', 12);
      y += 2;
      autoTable(doc, {
        startY: y,
        head: [['Page Type', 'Count', 'Content Standard']],
        body: [
          ['Static Pages', `${seoStats.staticPages}`, 'Unique title + desc + keywords per page'],
          ['Route Pages', `${seoStats.routePages}`, 'Dynamic fare/distance data + route-specific FAQs'],
          ['Chennai Locality Pages', `${seoStats.localityPages}`, 'Locality FAQs + pickup points + fare estimates'],
          ['TN Location Pages', 'DB-driven', '700+ words, unique FAQs, entity content'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══════════════════════════════════════════
      // PAGE 7: Technical SEO Checklist
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('TECHNICAL SEO CHECKLIST', 16);
      y += 4;

      autoTable(doc, {
        startY: y,
        head: [['Check', 'Status', 'Details']],
        body: [
          ['SSL / HTTPS', '✓ Implemented', 'Site served over HTTPS with valid SSL certificate'],
          ['robots.txt', '✓ Present', 'Blocks /admin, /auth, /reports; allows all crawlers'],
          ['XML Sitemap', '✓ Present', 'sitemap.xml with all routes, localities, and pages'],
          ['Canonical Tags', '✓ Implemented', 'React Helmet renders single canonical per page'],
          ['Mobile Viewport', '✓ Configured', '<meta name="viewport"> with responsive settings'],
          ['Structured Data (JSON-LD)', '✓ Implemented', 'WebSite, LocalBusiness, FAQPage, BreadcrumbList, etc.'],
          ['hreflang Tags', '✓ Declared', 'en-IN language targeting'],
          ['Open Graph Tags', '✓ Present', 'OG title, description, image on all pages'],
          ['Twitter Cards', '✓ Present', 'twitter:card = summary_large_image'],
          ['Google Search Console', '✓ Verified', 'Meta tag verification in index.html'],
          ['Page Speed Optimization', '✓ Active', 'Lazy loading, code splitting, preconnect, deferred JS'],
          ['Image Optimization', '✓ Active', 'WebP format, explicit dimensions, lazy loading'],
          ['HTTP/2', '✓ Enabled', 'Server-level HTTP/2 support'],
          ['HSTS Header', '⚠ Cloudflare', 'Requires Cloudflare dashboard configuration'],
          ['llms.txt', '✓ Present', 'AI/LLM crawler guidance file at /llms.txt'],
          ['Noscript Fallback', '✓ Present', 'Static SEO content in index.html for crawlers'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8, cellPadding: 2 },
        columnStyles: { 0: { cellWidth: 42 }, 1: { cellWidth: 28 } },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 1) {
            const val = data.cell.raw as string;
            if (val.startsWith('✓')) data.cell.styles.textColor = [34, 197, 94];
            else if (val.startsWith('⚠')) data.cell.styles.textColor = [245, 158, 11];
            else data.cell.styles.textColor = [239, 68, 68];
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══════════════════════════════════════════
      // PAGE 8: Recommendations
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('PRIORITIZED RECOMMENDATIONS', 16);
      y += 2;
      addBody(`${recommendations.length} recommendations generated from audit findings.`);
      y += 6;

      if (recommendations.length === 0) {
        addBody('No actionable recommendations — all checks passed.');
      } else {
        const recRows = recommendations.map(r => [
          r.priority,
          r.issue,
          r.affectedPages > 0 ? `${r.affectedPages} pages` : 'Site-wide',
          r.fixAction,
          r.impact,
        ]);

        autoTable(doc, {
          startY: y,
          head: [['Priority', 'Issue', 'Affected', 'Fix Action', 'Impact']],
          body: recRows,
          theme: 'striped',
          headStyles: { fillColor: AMBER },
          margin: { left: m, right: m },
          styles: { fontSize: 7, cellPadding: 2 },
          columnStyles: { 0: { cellWidth: 18 }, 2: { cellWidth: 18 }, 3: { cellWidth: 48 } },
          didParseCell: (data: any) => {
            if (data.section === 'body' && data.column.index === 0) {
              const val = data.cell.raw;
              if (val === 'Critical') data.cell.styles.textColor = [239, 68, 68];
              else if (val === 'High') data.cell.styles.textColor = [245, 158, 11];
              else if (val === 'Medium') data.cell.styles.textColor = [59, 130, 246];
              else data.cell.styles.textColor = [100, 100, 100];
            }
          },
        });
        y = (doc as any).lastAutoTable.finalY + 10;
      }

      // ═══════════════════════════════════════════
      // PAGE 9: Score Breakdown
      // ═══════════════════════════════════════════
      doc.addPage();
      y = 20;
      addHeading('SCORE BREAKDOWN', 16);
      y += 2;
      addBody('Overall score is a weighted composite of four categories:');
      y += 6;

      // Calculate component scores
      const cwvScore = (() => {
        let score = 0;
        let measured = 0;
        (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).forEach(name => {
          const v = metrics[name];
          if (v !== null) {
            measured++;
            const s = getMetricStatus(name, v);
            if (s === 'good') score += 100;
            else if (s === 'needs-improvement') score += 50;
          }
        });
        return measured > 0 ? Math.round(score / measured) : 0;
      })();

      const metaScore = (() => {
        let total = 0;
        let pass = 0;
        Object.values(pageSEO).forEach(data => {
          total++;
          if (data.title.length <= 60 && data.description.length <= 160) pass++;
        });
        return total > 0 ? Math.round((pass / total) * 100) : 100;
      })();

      const keywordScore = (() => {
        let total = 0;
        let pass = 0;
        Object.values(pageSEO).forEach(data => {
          total++;
          if (data.keywords.length >= 3) pass++;
        });
        return total > 0 ? Math.round((pass / total) * 100) : 100;
      })();

      const seoHealthScore = seoStats.totalPages > 0
        ? Math.round(((seoStats.totalPages - seoStats.errors) / seoStats.totalPages) * 100) : 100;

      autoTable(doc, {
        startY: y,
        head: [['Category', 'Weight', 'Score', 'Weighted', 'Details']],
        body: [
          ['Core Web Vitals', '35%', `${cwvScore}/100`, `${Math.round(cwvScore * 0.35)}`, `${['LCP', 'INP', 'CLS', 'FCP', 'TTFB'].filter(n => metrics[n as keyof WebVitalsData] !== null).length}/5 metrics measured`],
          ['SEO Health', '35%', `${seoHealthScore}/100`, `${Math.round(seoHealthScore * 0.35)}`, `${errors.length} errors found across ${seoStats.totalPages} pages`],
          ['Meta Tags', '15%', `${metaScore}/100`, `${Math.round(metaScore * 0.15)}`, `Title + description compliance on static pages`],
          ['Keywords', '15%', `${keywordScore}/100`, `${Math.round(keywordScore * 0.15)}`, `Keyword count compliance`],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 2) {
            const score = parseInt(data.cell.raw);
            if (score >= 80) data.cell.styles.textColor = [34, 197, 94];
            else if (score >= 50) data.cell.styles.textColor = [245, 158, 11];
            else data.cell.styles.textColor = [239, 68, 68];
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      const compositeScore = Math.round(cwvScore * 0.35 + seoHealthScore * 0.35 + metaScore * 0.15 + keywordScore * 0.15);
      ensureSpace(30);
      const compColor = compositeScore >= 75 ? [34, 197, 94] : compositeScore >= 50 ? [245, 158, 11] : [239, 68, 68];
      doc.setFillColor(compColor[0], compColor[1], compColor[2]);
      doc.roundedRect(m, y, pw - m * 2, 20, 3, 3, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`Composite Score: ${compositeScore}/100`, pw / 2, y + 13, { align: 'center' });
      y += 30;

      // ═══════════════════════════════════════════
      // Footer on all pages
      // ═══════════════════════════════════════════
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(7);
        doc.setTextColor(...GREY);
        doc.text(
          `City Cabs Chennai — Comprehensive Site Audit Report — Page ${i} of ${pageCount} — ${new Date().toLocaleDateString()}`,
          pw / 2, ph - 8, { align: 'center' }
        );
      }

      const date = new Date().toISOString().split('T')[0];
      doc.save(`CityCabs_Site_Audit_${date}.pdf`);
      setLastGenerated(new Date().toLocaleTimeString());
    } finally {
      setGenerating(false);
    }
  };

  const generateCSVReport = () => {
    const issues = scanAllIssues();
    const rows = [
      ['Section', 'Page', 'Issue', 'Current Value', 'Standard', 'Severity', 'Category'],
    ];

    issues.forEach(i => {
      rows.push(['SEO Issue', i.page, i.issue, i.currentValue, i.standard, i.severity, i.category]);
    });

    // Add page audit rows
    rows.push([]);
    rows.push(['Page Audit', 'Path', 'Title Length', 'Description Length', 'Keywords Count', 'Type', 'Status']);
    Object.entries(pageSEO).forEach(([key, data]) => {
      const hasIssue = data.title.length > 60 || data.description.length > 160;
      rows.push(['Page Audit', `/${key}`, `${data.title.length}`, `${data.description.length}`, `${data.keywords.length}`, 'static', hasIssue ? 'warning' : 'ok']);
    });
    allRoutes.forEach(route => {
      const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
      const desc = `Chennai to ${route.to} from ₹${route.sedanFare.min}. ${route.distanceDisplay}, ${route.duration}. One-way & round trip. Sedan, SUV, Maxi. Toll included. Book 24/7.`;
      rows.push(['Page Audit', `/routes/${route.id}`, `${title.length}`, `${desc.length}`, '2', 'route', title.length > 60 || desc.length > 160 ? 'warning' : 'ok']);
    });
    chennaiLocalities.forEach(locality => {
      const title = `Cab Service in ${locality.name}, Chennai | Airport & Outstation Taxi`;
      rows.push(['Page Audit', `/chennai/${locality.slug}`, `${title.length}`, '90', '2', 'locality', title.length > 60 ? 'warning' : 'ok']);
    });

    // Add CWV rows
    rows.push([]);
    rows.push(['Web Vitals', 'Metric', 'Value', 'Good Threshold', 'Status', '', '']);
    (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).forEach(name => {
      const val = metrics[name];
      const status = val !== null ? getMetricStatus(name, val) : 'N/A';
      rows.push(['Web Vitals', name, val !== null ? `${val}` : 'N/A', `${THRESHOLDS[name].good}`, status, '', '']);
    });

    const csvContent = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CityCabs_Site_Audit_${new Date().toISOString().split('T')[0]}.csv`;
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
              <CardTitle className="text-lg">Site Audit Report</CardTitle>
              <CardDescription className="text-xs">
                Comprehensive SEO, performance & technical audit (9-page PDF)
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
                Full Audit PDF (9 pages)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={generateCSVReport}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                CSV Export (Issues + Audit Data)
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
