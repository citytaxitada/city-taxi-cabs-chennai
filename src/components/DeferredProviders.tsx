// Perf Recovery Plan v2 · step 5 (finalisation):
// Isolates TooltipProvider, Toaster, Sonner, QueryClientProvider and the
// heavy floating UI (Chatbot, VoiceAssistant, CookieConsent, FloatingButtons)
// into a single lazy-loaded module. Because nothing here is imported
// statically from App.tsx, Vite no longer emits modulepreload hints for
// `ui-core`, `ui-forms`, `ui-display`, `query`, `helmet` on `/` — they are
// fetched only when this component actually mounts (idle callback).
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AssistantStateProvider } from "@/hooks/useAssistantState";

const FloatingButtons = lazy(() => import("./FloatingButtons"));
const Chatbot = lazy(() => import("./Chatbot"));
const VoiceAssistant = lazy(() => import("./VoiceAssistant"));
const CookieConsent = lazy(() => import("./CookieConsent"));

// One shared QueryClient for the lazy consumers (Admin, Reports, Contact,
// Booking). React Query is tiny; the heavy consumers live behind their
// own route-level <Suspense> boundaries.
const queryClient = new QueryClient();

const DeferredProviders = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Suspense fallback={null}>
        <AssistantStateProvider>
          <FloatingButtons />
          <Chatbot />
          <VoiceAssistant />
        </AssistantStateProvider>
        <CookieConsent />
      </Suspense>
    </TooltipProvider>
  </QueryClientProvider>
);

export default DeferredProviders;
