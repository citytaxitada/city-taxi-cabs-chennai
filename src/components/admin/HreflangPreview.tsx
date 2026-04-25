import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Globe, Copy, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { HREFLANG_LOCALES, buildHreflangUrl } from "@/config/hreflangLocales";
import { siteConfig } from "@/config/seoConfig";

interface HreflangPreviewProps {
  defaultPath?: string;
}

const HreflangPreview = ({ defaultPath = "/chennai-to-pondicherry-taxi" }: HreflangPreviewProps) => {
  const [path, setPath] = useState(defaultPath);

  const rows = useMemo(
    () =>
      HREFLANG_LOCALES.map((locale) => ({
        ...locale,
        url: buildHreflangUrl(siteConfig.siteUrl, path.startsWith("/") ? path : `/${path}`),
      })),
    [path],
  );

  const allTagsHtml = useMemo(
    () =>
      rows
        .map((r) => `<link rel="alternate" hrefLang="${r.hrefLang}" href="${r.url}" />`)
        .join("\n"),
    [rows],
  );

  const copy = (value: string, label: string) => {
    navigator.clipboard.writeText(value).then(
      () => toast.success(`${label} copied`),
      () => toast.error("Copy failed"),
    );
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          <div>
            <CardTitle className="text-lg">Hreflang Preview</CardTitle>
            <CardDescription className="text-xs">
              Locales mapped to a given page. Self-referencing URLs target English-speaking
              audiences worldwide.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <div className="flex-1">
            <Label htmlFor="hreflang-path" className="text-xs">
              Page path
            </Label>
            <Input
              id="hreflang-path"
              value={path}
              onChange={(e) => setPath(e.target.value)}
              placeholder="/chennai-to-pondicherry-taxi"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copy(allTagsHtml, "All hreflang tags")}
            className="gap-2"
          >
            <Copy className="h-4 w-4" />
            Copy all tags
          </Button>
        </div>

        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[110px]">Locale</TableHead>
                <TableHead className="w-[160px]">Region</TableHead>
                <TableHead>Target audience</TableHead>
                <TableHead>Resolved URL</TableHead>
                <TableHead className="w-[110px]">Status</TableHead>
                <TableHead className="w-[60px] text-right">Copy</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.hrefLang}>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-xs">
                      {row.hrefLang}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{row.region}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.audience}</TableCell>
                  <TableCell className="text-xs font-mono break-all">{row.url}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1 text-xs">
                      <CheckCircle2 className="h-3 w-3 text-primary" />
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() =>
                        copy(
                          `<link rel="alternate" hrefLang="${row.hrefLang}" href="${row.url}" />`,
                          `${row.hrefLang} tag`,
                        )
                      }
                      aria-label={`Copy ${row.hrefLang} hreflang tag`}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-muted-foreground">
          {rows.length} locales · self-referencing canonical strategy · synced with{" "}
          <code className="font-mono">SEOHead.tsx</code>.
        </p>
      </CardContent>
    </Card>
  );
};

export default HreflangPreview;
