import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  SRI_CITY_BRANCH, SRI_CITY_FIXED_DROPS, SRI_CITY_HUB_LINKS, SRI_CITY_LOCAL_PACKAGES, SRI_CITY_QUOTE_DROPS, SRI_CITY_CHENNAI_DROP_ANSWER, sriCityQuoteUrl,
} from "@/data/sriCityAuthority";

/** Shared Sri City trust + fare + link block for the hub and the reverse route. */
const SriCityAuthorityBlock = ({ currentPath }: { currentPath: string }) => (
  <section id="sri-city-authority" aria-labelledby="sri-city-authority-h" className="container px-4 py-8 space-y-6">
    <h2 id="sri-city-authority-h" className="text-2xl font-bold">Sri City local taxi and Chennai drop fares</h2>

    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-lg border bg-card p-4 overflow-x-auto">
        <h3 className="font-semibold mb-2">Sri City → Chennai fixed fares (all-inclusive)</h3>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-muted-foreground"><th className="p-1">Drop</th><th className="p-1">Sedan</th><th className="p-1">SUV</th><th className="p-1">Crysta</th><th className="p-1">Tempo</th></tr></thead>
          <tbody>
            {SRI_CITY_FIXED_DROPS.map((d) => (
              <tr key={d.place} className="border-t"><td className="p-1 font-medium">{d.place}</td><td className="p-1">{d.fares.sedan}</td><td className="p-1">{d.fares.suv}</td><td className="p-1">{d.fares.crysta}</td><td className="p-1">{d.fares.tempo}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground mt-2">Toll, permit, GST, parking and driver bata included. Same fares Chennai → Sri City.</p>
      </div>

      <div className="rounded-lg border bg-card p-4 overflow-x-auto">
        <h3 className="font-semibold mb-2">Local taxi inside Sri City, Tada &amp; Sullurupeta</h3>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-muted-foreground"><th className="p-1">Package</th><th className="p-1">Sedan</th><th className="p-1">SUV</th></tr></thead>
          <tbody>
            {SRI_CITY_LOCAL_PACKAGES.map((p) => (
              <tr key={p.label} className="border-t"><td className="p-1 font-medium">{p.label}</td><td className="p-1">{p.sedan}</td><td className="p-1">{p.suv}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground mt-2">Gate-to-gate plant moves, Krea University events and temple trips. <Link to="/tariff" className="text-primary underline">All packages</Link></p>
      </div>
    </div>

    <div className="rounded-lg border bg-card p-4 space-y-2">
      <h3 className="font-semibold">Chennai city sedan drops — 90 km radius</h3>
      <p className="text-sm text-muted-foreground">{SRI_CITY_CHENNAI_DROP_ANSWER}</p>
      <p className="text-sm text-muted-foreground">{SRI_CITY_QUOTE_DROPS.join(" · ")}</p>
      <a href={sriCityQuoteUrl("Sri City to Chennai drop")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
        <MessageCircle className="h-4 w-4" /> Get a WhatsApp quote
      </a>
    </div>

    <div className="rounded-lg border bg-card p-4 text-sm space-y-1">
      <h3 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Our local office: {SRI_CITY_BRANCH.name}</h3>
      <p className="text-muted-foreground">{SRI_CITY_BRANCH.address}</p>
      <a href={SRI_CITY_BRANCH.tel} className="inline-flex min-h-12 items-center gap-2 text-primary"><Phone className="h-4 w-4" /> {SRI_CITY_BRANCH.phone}</a>
    </div>

    <nav aria-label="Sri City pages">
      <h3 className="font-semibold mb-2">Sri City pages, tariff and guides</h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
        {SRI_CITY_HUB_LINKS.filter((l) => l.href !== currentPath).map((l) => (
          <li key={l.href}><Link to={l.href} className="flex items-center min-h-12 px-3 rounded-md border bg-card hover:text-primary">{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  </section>
);

export default SriCityAuthorityBlock;
