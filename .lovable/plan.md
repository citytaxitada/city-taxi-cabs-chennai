# Vehicle selection fix — status and final check

The approved vehicle-selection plan is already applied in this project only. No other project, database table, price rule or page was changed.

## Already done
- Four categories always shown: Sedan, SUV, Premium SUV, Maxi Cab. The list does not depend on the database.
- On a One Way trip, Premium SUV and Maxi Cab ask the customer to switch to Round Trip. All entered details are kept, and the fare is recalculated only after the customer confirms.
- Verified images are labelled with the model they show. SUV shows a labelled placeholder.
- Tested through the customer details step on desktop and phone sizes.

## Remaining step (if approved)
1. Read the latest build result and confirm the preview builds cleanly.
2. Re-run only the vehicle tests to confirm they still pass.
3. Make no further code changes and do not publish. Publishing waits for your separate approval.

## Files in scope (already changed, nothing new)
- src/data/vehicleCatalogue.ts
- src/components/booking/QuotationModal.tsx
- src/components/HeroBookingPanel.tsx (one line: the Round Trip switch)
- src/lib/__tests__/vehicleCatalogue.test.ts
- AGENTS.md (one project note)
