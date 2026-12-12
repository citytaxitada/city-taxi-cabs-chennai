import { lazy, Suspense, useEffect, useState } from "react";

// The dialog and its route/area index load only after the first click or Ctrl/⌘+K,
// so the initial page carries just this small button.
const SiteSearchDialog = lazy(() => import("./SiteSearchDialog"));

export default function SiteSearchButton() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => { setLoaded(true); setOpen(true); }}
        aria-label="Search the website"
        title="Search (Ctrl+K)"
        className="group relative h-6 w-6 shrink-0 inline-flex items-center justify-center rounded-full border border-border/60 bg-muted/40 hover:bg-muted transition-colors after:absolute after:inset-[-10px_-10px_0px] after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:h-9 sm:w-9 sm:after:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] sm:h-[18px] sm:w-[18px]" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="#4285F4" strokeWidth="2.4" />
          <path d="M15.5 15.5L21 21" stroke="#EA4335" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <SiteSearchDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  );
}
