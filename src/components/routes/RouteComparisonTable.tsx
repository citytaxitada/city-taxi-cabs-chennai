import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GitCompare } from "lucide-react";
import type { RouteComparisonSet } from "@/data/routeComparisons";

/**
 * Route Comparison Table — Phase 1 SEO/AEO v3 (Section F).
 *
 * Side-by-side sibling route comparison. Each row deep-links to the relevant
 * route page (contextual anchor text). Adds AI-friendly tabular data.
 */
export default function RouteComparisonTable({ set }: { set: RouteComparisonSet }) {
  return (
    <section
      aria-labelledby={`compare-${set.hubSlug}-heading`}
      className="container px-4 py-8 md:py-12"
    >
      <div className="flex items-center gap-2 mb-3">
        <GitCompare className="w-5 h-5 text-primary" aria-hidden />
        <h2
          id={`compare-${set.hubSlug}-heading`}
          className="text-2xl md:text-3xl font-bold"
        >
          {set.hubTitle}
        </h2>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{set.intro}</p>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Compare distance, fare and best season</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Destination</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Drive Time</TableHead>
                <TableHead>Highway</TableHead>
                <TableHead className="text-right">Sedan Fare</TableHead>
                <TableHead>Best Vehicle</TableHead>
                <TableHead>Best Season</TableHead>
                <TableHead>Ideal For</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {set.rows.map((r) => (
                <TableRow key={r.slug}>
                  <TableCell className="font-medium">
                    <Link
                      to={`/${r.slug}`}
                      className="text-primary hover:underline"
                    >
                      Book Chennai to {r.destination}
                    </Link>
                  </TableCell>
                  <TableCell>{r.distanceKm} km</TableCell>
                  <TableCell>{r.durationHrs}</TableCell>
                  <TableCell className="text-xs">{r.highway}</TableCell>
                  <TableCell className="text-right">
                    ₹{r.sedanFareRupees.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>{r.bestVehicle}</TableCell>
                  <TableCell className="text-xs">{r.bestSeason}</TableCell>
                  <TableCell className="text-xs">{r.idealFor}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  );
}
