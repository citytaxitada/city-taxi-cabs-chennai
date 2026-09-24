/**
 * CANONICAL cancellation policy.
 *
 * Source of truth: src/pages/CancellationPolicy.tsx (the published policy page).
 * Every other surface — FAQs, FAQPage schema, route pages, booking copy,
 * llms.txt — MUST render these strings rather than restating slabs inline.
 * scripts/audit-p0-truth-sync.mjs blocks the build if a contradicting slab
 * (25% for 3–6 hours, 50% under 3 hours, 100% no-show) reappears anywhere.
 */

export const CANCELLATION_SLABS = [
  { window: '12–24 hours before pickup', charge: '0% of the total fare' },
  { window: '6–12 hours before pickup', charge: '0% of the total fare' },
  { window: 'Less than 6 hours before pickup', charge: '10% of the total fare' },
  { window: 'No-show', charge: '25% of the total fare' },
] as const;

export const CANCELLATION_SUMMARY =
  'Cancellation is free of charge up to 6 hours before the scheduled pickup — there is no fee at any point between 24 hours and 6 hours before pickup. Cancellations made less than 6 hours before pickup are charged 10% of the total fare, and a no-show is charged 25%. If City Cabs cancels for any reason on our side, you receive a full refund within 5–7 business days.';

export const CANCELLATION_SHORT =
  'Free cancellation up to 6 hours before pickup · 10% under 6 hours · 25% no-show';

export const CANCELLATION_REFUND =
  'Approved refunds are processed within 5–7 business days to the original payment method.';
