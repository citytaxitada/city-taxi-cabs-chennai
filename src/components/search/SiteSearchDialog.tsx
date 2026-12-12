import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, MapPin, Route as RouteIcon, Sparkles, IndianRupee, Hotel, Map, BookOpen, Clock, CornerDownLeft } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SEARCH_INDEX, searchSite, type SearchGroup, type SearchItem } from "@/lib/search/siteSearchIndex";

const PILLS = ["Airport", "Bangalore", "Pondicherry", "Tirupati", "Tariff", "Sri City", "Tempo Traveller", "One Way"];
const ORDER: SearchGroup[] = ["Pages", "Routes", "Fares", "Hotels", "Areas", "Districts", "Guides"];
const GROUP_LABEL: Record<SearchGroup, string> = { Pages: "Services & pages", Routes: "Routes", Fares: "Fare pages", Hotels: "Hotel airport transfers", Areas: "Chennai areas", Districts: "Tamil Nadu districts", Guides: "Travel guides" };
const ICONS: Record<SearchGroup, typeof Search> = { Pages: Sparkles, Routes: RouteIcon, Fares: IndianRupee, Hotels: Hotel, Areas: MapPin, Districts: Map, Guides: BookOpen };
const RECENT_KEY = "cc-recent-search";
const readRecent = (): string[] => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; } };

function Mark({ text, q }: { text: string; q: string }) {
  const w = q.trim().split(/\s+/).filter((x) => x.length > 1).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!w.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${w.join("|")})`, "ig"));
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i} className="bg-transparent text-primary font-semibold">{p}</mark> : p))}</>;
}

export default function SiteSearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const keyboardMove = useRef(false);

  useEffect(() => { if (open) setRecent(readRecent()); }, [open]);

  const results = useMemo(() => searchSite(q, SEARCH_INDEX.length), [q]);
  const grouped = useMemo(() => {
    const out: { group: SearchGroup; items: SearchItem[] }[] = [];
    for (const g of ORDER) {
      const items = results.filter((r) => r.group === g);
      if (items.length) out.push({ group: g, items });
    }
    return out;
  }, [results]);
  const flat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);
  useEffect(() => {
    setActive(0);
    keyboardMove.current = false;
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [q]);
  useEffect(() => {
    if (keyboardMove.current) {
      listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
      keyboardMove.current = false;
    }
  }, [active]);

  const go = (href: string) => {
    const t = q.trim();
    if (t.length > 1) {
      const next = [t, ...readRecent().filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 5);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    }
    onOpenChange(false);
    setQ("");
    navigate(href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && flat.length) {
      e.preventDefault();
      keyboardMove.current = true;
      inputRef.current?.focus({ preventScroll: true });
      const direction = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + direction + flat.length) % flat.length);
    } else if (e.key === "Enter" && e.target === inputRef.current && flat[active]) {
      e.preventDefault(); go(flat[active].href);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onKeyDown={onKey} className="!flex flex-col max-h-[calc(82dvh-1rem)] top-[18%] translate-y-0 max-w-[calc(100%-2rem)] sm:max-w-lg rounded-2xl bg-background border-border/60 p-0 gap-0 shadow-xl shadow-primary/10 overflow-hidden [&>button]:hidden">
        <DialogTitle className="sr-only">Search City Cabs Chennai</DialogTitle>
        <DialogDescription className="sr-only">Find routes, fares, areas and services</DialogDescription>
        <div className="flex shrink-0 items-center gap-2 px-4 py-3 border-b border-border/60">
          <Search className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={flat.length > 0}
            aria-controls="site-search-results"
            aria-activedescendant={flat[active] ? `ss-opt-${active}` : undefined}
            placeholder="Search routes, fares, areas, hotels, services…"
            aria-label="Search the website"
            className="min-w-0 flex-1 bg-transparent text-base border-0 outline-none shadow-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/70"
          />
          <button
            type="button"
            onClick={() => (q ? setQ("") : onOpenChange(false))}
            aria-label={q ? "Clear search" : "Close search"}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {flat.length === 0 ? (
          <div className="min-h-0 overflow-y-auto px-4 py-4 space-y-3">
            {q.trim().length >= 2 && (
              <p className="text-sm text-muted-foreground">No results for “{q.trim()}”. Try a city, area or service:</p>
            )}
            {q.trim().length < 2 && recent.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-1.5">Recent</p>
                <div className="flex flex-wrap gap-2">
                  {recent.map((r) => (
                    <button key={r} type="button" onClick={() => setQ(r)} className="min-h-9 px-3 rounded-full border border-border/60 text-sm text-foreground/80 hover:text-primary inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />{r}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-1.5">Popular</p>
              <div className="flex flex-wrap gap-2">
                {PILLS.map((p) => (
                  <button key={p} type="button" onClick={() => setQ(p)} className="min-h-9 px-3.5 rounded-full bg-primary/5 text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <ul ref={listRef} id="site-search-results" className="min-h-0 max-h-[60dvh] overflow-y-auto overscroll-contain py-1" role="listbox" aria-label="Search results">
              {(() => {
                let idx = -1;
                return grouped.map(({ group, items }) => {
                  const Icon = ICONS[group];
                  return (
                    <li key={group} role="presentation">
                      <p className="px-4 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{GROUP_LABEL[group]}</p>
                      <ul role="group" aria-label={GROUP_LABEL[group]}>
                        {items.map((r) => {
                          idx += 1;
                          const i = idx;
                          const on = i === active;
                          return (
                            <li key={r.href + r.label} id={`ss-opt-${i}`} role="option" aria-selected={on}>
                              <button type="button" data-idx={i} onMouseMove={() => setActive(i)} onClick={() => go(r.href)}
                                className={`w-full flex items-center gap-3 px-4 py-2 text-left outline-none ${on ? "bg-primary/5" : ""}`}>
                                <span className="h-8 w-8 shrink-0 rounded-full bg-muted inline-flex items-center justify-center">
                                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-medium truncate"><Mark text={r.label} q={q} /></span>
                                  {r.sub && <span className="block text-xs text-muted-foreground truncate">{r.sub}</span>}
                                </span>
                                {on && <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                });
              })()}
            </ul>
            <div className="flex shrink-0 items-center justify-between px-4 py-2 border-t border-border/60 text-[11px] text-muted-foreground">
              <span role="status">{flat.length} result{flat.length === 1 ? "" : "s"}</span>
              <span className="hidden sm:inline">↑↓ to move · Enter to open · Esc to close</span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
