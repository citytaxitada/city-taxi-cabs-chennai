
Goal: make every floating action icon match the Chatbot launcher size (48px) without changing behavior.

What I validated in code:
- `Chatbot` launcher is already `w-12 h-12` (48px).
- Larger buttons still exist:
  - `VoiceAssistant` launcher: `w-14 h-14`
  - `FloatingButtons` Translate / WhatsApp / Call / Back-to-top: `w-14 h-14`
- `FloatingBackButton` is already `w-12 h-12`.

Implementation plan (safe, UI-only, no logic changes):
1. Normalize floating button container size to Chatbot size (48px)
- Update these to `w-12 h-12 min-w-[48px] min-h-[48px]`:
  - `src/components/VoiceAssistant.tsx` (launcher button)
  - `src/components/FloatingButtons.tsx` (Translate, WhatsApp, Call, Back-to-top)
- Keep existing gradients, shadows, hover, z-index, positions, handlers, and ARIA labels unchanged.

2. Normalize icon glyph scale for visual parity
- Ensure internal icon SVGs match Chatbot visual weight (`h-5 w-5`) where needed:
  - Translate icon (`h-6 w-6` → `h-5 w-5`)
  - Back-to-top arrow (`h-6 w-6` → `h-5 w-5`)
- Keep WhatsApp/Phone/Mic as-is if already `h-5 w-5`.

3. Protect existing interactions
- Do not touch any click handlers, modals, assistant state logic, translation logic, or routing.
- Do not modify spacing anchors (`bottom-*`, `right-*`) unless overlap appears after resize.

4. Validation checklist (desktop + mobile)
- Desktop: confirm all floating icons have same outer diameter as Chatbot.
- Mobile: confirm same sizing and no overlap/cutoff.
- Functional regression:
  - Chatbot opens/closes
  - Voice assistant opens/closes
  - Translate dropdown opens and language select works
  - WhatsApp and Call actions still trigger
  - Back-to-top and back button still work

Files to update:
- `src/components/FloatingButtons.tsx`
- `src/components/VoiceAssistant.tsx`
(Optionally tiny consistency touch in `src/components/Chatbot.tsx` to add `min-w/min-h` only, no visual change expected.)
