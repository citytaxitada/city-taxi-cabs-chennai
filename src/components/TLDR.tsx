import { Sparkles } from "lucide-react";

interface TLDRProps {
  /** 30–50 word direct, definitive answer for AI Overviews / Perplexity / ChatGPT Search. */
  children: React.ReactNode;
  /** Optional override for the leading label. */
  label?: string;
  className?: string;
}

/**
 * Lead-with-answer block placed directly under the H1 of high-intent pages.
 *
 * Carries the `speakable-answer` class so the homepage `Speakable` JSON-LD
 * (and per-route schemas) can target it. Renders as a semantic <aside> so
 * screen readers and AI crawlers treat it as a self-contained summary
 * chunk independent of surrounding prose. Zero JS, single-element render.
 */
const TLDR = ({ children, label = "Quick answer", className = "" }: TLDRProps) => {
  return (
    <aside
      role="note"
      aria-label={label}
      className={`speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 ${className}`}
    >
      <div className="flex items-start gap-2">
        <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" aria-hidden="true" />
        <div className="text-sm md:text-base leading-relaxed text-foreground">
          <span className="font-semibold text-primary">{label}: </span>
          {children}
        </div>
      </div>
    </aside>
  );
};

export default TLDR;
