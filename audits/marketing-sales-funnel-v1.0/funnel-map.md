# Funnel Map (as-built)

```text
TRAFFIC SOURCE (unattributed)
  organic search · Google Business/Maps · direct · referral · social · AI search
        |
        v
LANDING PAGE  (homepage, route pages, locality pages, hub pages, blog)
        |
        +--> DISCOVERY (PopularRoutes, ServiceCoverage, TamilNaduDistrictHubs,
        |               RouteDetailModal, FareClusterPage, Tariff)
        v
CTA LAYER
  |  A. Hero booking panel (search -> quote -> form)      [tracked: funnel_*]
  |  B. Quick callback strip (name + phone)               [tracked: 1 event]
  |  C. tel: links (header, footer, floating, 40+ pages)  [UNTRACKED]
  |  D. wa.me links (footer, floating, 40+ pages)         [UNTRACKED]
  |  E. Contact form (/contact)                           [UNTRACKED, UNSTORED]
  |  F. Chatbot / Voice assistant                         [no lead write observed]
        |
        v
CAPTURE
  A/B --> supabase.rpc('create_public_booking') --> public.bookings
  C/D --> phone / WhatsApp app; no system record
  E   --> edge fn 'send-contact-email' --> email only; no DB row
  F   --> conversation only
        |
        v
ROUTING / NOTIFICATION
  bookings row --> edge fn 'send-booking-notification' (email; sms_sent_at never set)
               --> 'check-pending-bookings' escalation stages (pending_alert_stages)
               --> Admin console (BookingsTable / BookingDrawer / BookingDetailsDialog)
        |
        v
SALES WORK (manual, largely invisible to the system)
  quote by phone/WhatsApp --> no QUOTED state, no follow-up log,
  no owner/assignee, no response-time capture
        |
        v
BOOKING  (status: pending -> confirmed -> completed | cancelled)
  driver assignment: driver_name / driver_phone / cab_number  (14 rows)
        |
        v
PAYMENT
  Razorpay wired (create-razorpay-order / verify-razorpay-payment / razorpay-webhook)
  payment_orders rows: 0  --> no online payment has completed to date
        |
        v
COMPLETION --> send-invoice (2 invoices sent)
        |
        v
CANCELLATION --> status cancelled (19 live rows), reason captured: 0
        |
        v
REVIEW / REPEAT --> /review page exists; no repeat-customer linkage
  (no customer entity; phone is the only de-dupe key and it is not indexed as one)
```

## Structural observations

- **Single-object funnel (OBSERVED).** Every automated path that persists anything writes a `bookings` row. There is no `leads`, `enquiries` or `quotes` table.
- **Three channels leave no trace (OBSERVED).** Phone, WhatsApp and the contact form produce zero database evidence, so any conversion originating there is invisible and, if it later books, appears as an unattributed direct booking.
- **The escalation layer is the only automated follow-up (OBSERVED).** `pending_alert_stages` + `check-pending-bookings` chase unactioned bookings; there is no equivalent for un-quoted or un-contacted leads because those states do not exist.
- **Repeat-customer analysis is not possible (INFERRED).** Bookings carry `customer_phone` but no customer identity; the callback path even synthesises a unique email per phone, which would defeat email-based matching.
