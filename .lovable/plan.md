

# Update Knowledge Base & Topic Shuffle for Chatbot + Voice Assistant

## What's Changing

The chatbot edge function and both client-side assistants need to reflect the full current website content (as of April 2, 2026) — including new pages, all 30+ routes, luxury fleet, hotel comparison tool, travel guides, and policies. Topic suggestions will be shuffled based on user interaction history.

## Current Gaps Identified

**Knowledge Base (Edge Function)** is missing:
- Luxury Car Rental service (Crysta, Hycross, Fortuner, Mercedes, Vellfire)
- Hotel Comparison tool
- Travel Guide (Mahabalipuram, Kanchipuram)
- 20+ newer routes (Thanjavur, Mysore, Kanyakumari, Hyderabad, Yelagiri, etc.)
- Tamil Nadu 350+ location pages
- Policy pages (Privacy, Refund, Cancellation, Delivery, Terms, Best Practices)
- Blog page reference
- Updated date (still says 2025 implicitly)

**Chatbot.tsx** topics are static with no shuffle/personalization (unlike VoiceAssistant which already has `getSmartTopics` + localStorage tracking).

**VoiceAssistant.tsx** topics are missing luxury, hotel comparison, and travel guide topics.

---

## Implementation Plan

### 1. Update Edge Function Knowledge Base (`supabase/functions/chatbot/index.ts`)

Expand `KNOWLEDGE_BASE` with:
- **Luxury Car Rental** section: fleet (Crysta, Hycross, Fortuner, Mercedes C/E-Class, Vellfire, Luxury Tempo Traveller), pricing (from 18/km), corporate billing, wedding cars
- **All 30+ Routes** with current fare ranges from `allRoutes.ts` data (replace the 7 hardcoded examples with the full set)
- **Hotel Comparison Tool** reference (cabschennai.in/hotel-comparison)
- **Travel Guide** reference (Mahabalipuram, Kanchipuram from airport)
- **Policy Pages** summary (cancellation, refund, privacy, terms — key points)
- **Tamil Nadu Locations** service coverage (350+ locations across 30+ districts)
- **Updated website pages** list with URLs
- Update date to April 2, 2026

### 2. Add Topic Shuffle + Personalization to Chatbot (`src/components/Chatbot.tsx`)

- Add new topic categories: `'luxury'` and `'travel'`
- Add new topics: Luxury Cars, Hotel Comparison, Travel Guide, Kanyakumari, Mysore, Thanjavur, Hyderabad, Corporate Travel, Wedding Cars, Refund Policy, Privacy Policy
- Implement `getSmartTopics()` with localStorage-based personalization (same pattern as VoiceAssistant)
- `trackTopicSelection()` to save user preferences
- Shuffle topics on each open, with user-preferred topics first, then priority topics, then remaining shuffled

### 3. Add Missing Topics to Voice Assistant (`src/components/VoiceAssistant.tsx`)

Add to existing topic arrays:
- **SERVICE_TOPICS**: Luxury Car Rental, Hotel Comparison Tool
- **ROUTE_TOPICS**: Thanjavur, Kanyakumari, Mysore, Hyderabad, Vijayawada, Yelagiri, Hosur, Auroville
- **FAQ_TOPICS**: Refund Policy, Privacy Policy, Wedding Car Booking, Corporate Billing
- **GENERAL_TOPICS**: Travel Guide
- Update `PRIORITY_LABELS` to include "Luxury Cars"

---

## Files Changed

1. **`supabase/functions/chatbot/index.ts`** — Expand knowledge base with luxury fleet, all routes, hotel tool, travel guide, policies, TN locations, updated date
2. **`src/components/Chatbot.tsx`** — Add new topics, implement `getSmartTopics()` shuffle + localStorage personalization (mirror VoiceAssistant pattern), add `'luxury'` and `'travel'` category styles
3. **`src/components/VoiceAssistant.tsx`** — Add luxury, hotel, travel guide, and new route/FAQ topics to existing arrays

