import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import AdminSettings from "./pages/AdminSettings";
import Reports from "./pages/Reports";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Tariff from "./pages/Tariff";
import SriCity from "./pages/SriCity";
import TravelGuide from "./pages/TravelGuide";
import BookReliableCab from "./pages/BookReliableCab";
import ReliableCabService from "./pages/ReliableCabService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CancellationPolicy from "./pages/CancellationPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import DeliveryPolicy from "./pages/DeliveryPolicy";
import TermsConditions from "./pages/TermsConditions";
import BestPractices from "./pages/BestPractices";
import ServicesPage from "./pages/ServicesPage";
import FAQPage from "./pages/FAQPage";
import DataDeletion from "./pages/DataDeletion";
import HotelComparison from "./pages/HotelComparison";
import RoutesPage from "./pages/Routes";
import NotFound from "./pages/NotFound";
import FloatingButtons from "./components/FloatingButtons";
import Chatbot from "./components/Chatbot";
import VoiceAssistant from "./components/VoiceAssistant";
import ScrollToTop from "./components/ScrollToTop";
import CookieConsent from "./components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <FloatingButtons />
        <Chatbot />
        <VoiceAssistant />
        <CookieConsent />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tariff" element={<Tariff />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/sri-city" element={<SriCity />} />
          <Route path="/travel-guide" element={<TravelGuide />} />
          <Route path="/book-reliable-cab-in-chennai" element={<BookReliableCab />} />
          <Route path="/reliable-cab-booking-service" element={<ReliableCabService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cancellation-policy" element={<CancellationPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/delivery-policy" element={<DeliveryPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/best-practices" element={<BestPractices />} />
          <Route path="/data-deletion" element={<DataDeletion />} />
          <Route path="/hotel-comparison" element={<HotelComparison />} />
          <Route path="/routes" element={<RoutesPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
