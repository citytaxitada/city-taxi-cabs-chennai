# Geographic Conflicts

Kerala (authority: DROP_OFF_ONLY from TN/AP/KA; **not** a regional operating state).

| Source | Current value | Canonical value | Action | Status |
|---|---|---|---|---|
| `Hero.tsx`, `index.html` prerender intro | "across Chennai, TN, AP, Karnataka, Kerala and Puducherry" | Kerala = drop-off only | Reworded to "…TN, AP, Karnataka and Puducherry, plus one-way drops into Kerala" | FIXED |
| `FAQ.tsx`, `FAQPage.tsx` (driver-routes + tour-package answers) | "routes across …and Kerala", "Kerala backwaters exploration" | drop-off only | Reworded, drop-off semantics preserved | FIXED |
| `Services.tsx`, `ServicesPage.tsx`, `About.tsx` (×3), `Contact.tsx` (×2), `OutstationTaxiChennai.tsx` (×2), `TempoTravellerChennai.tsx` | Kerala listed as an operating state | drop-off only | Reworded | FIXED |
| `serviceNetworkContent.ts` coverage hierarchy | "…Karnataka and Kerala border districts" | drop-off only | Reworded | FIXED |
| JSON-LD `areaServed` State "Kerala" in `Index.tsx`, `OutstationTaxiChennai.tsx`, `DropTaxiChennai.tsx` | blanket Kerala service area | not an operating state | Replaced with Puducherry (an actual operating area) | FIXED |
| Route content Kerala extensions (Kanyakumari→Trivandrum, Theni→Munnar) | TN-origin drops into Kerala | legitimate drop-off | Left unchanged | OK |

Hard gates verified after repair (audit-regional-authority 48/48):
Kerala not REGIONAL · Telangana not REGIONAL · Sri City physical presence retained and
still CORE_CORRIDOR (not CORE) · CORE = Chennai + MAA · exactly 4 CORE_CORRIDORS
(Gummidipoondi, Sri City, Tada, Sullurpeta) · Pondicherry & Nellore remain
SUPPORTED_DESTINATION · no new claims for Ponneri, Kavaraipettai, Karanodai,
Thiruvallur, Chengalpattu, Sri Kalahasthi, Naidupeta, Guntur.
