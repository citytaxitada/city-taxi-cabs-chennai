

## Security Audit Results

### Active Protections (Working Well)
- **Sanitize trigger**: Active on bookings — prevents manipulation of status, deleted_at, payment fields on insert
- **Booking reference trigger**: Auto-generates references (CC2603082 format)
- **INSERT policy**: Correctly allows anon + authenticated to create bookings
- **UPDATE policies**: Restricted to admin/manager roles only
- **DELETE**: No delete policy exists — nobody can delete bookings via API
- **reCAPTCHA**: Non-blocking but still runs verification when available

### CRITICAL THREAT: Anonymous Data Leak

The **"Anon can read own insert"** SELECT policy has `USING(true)` for the `anon` role. This means **any anonymous visitor can query and read ALL booking records** — including customer names, phone numbers, email addresses, and pickup addresses.

**Risk**: Anyone can run a simple API call to dump all customer PII from the bookings table.

### Fix

Replace the overly broad `USING(true)` SELECT policy with a time-limited one that only allows reading bookings created in the last 30 seconds. This still supports the `.insert().select()` pattern (which needs to read back the row immediately after insert) but prevents bulk data access.

```sql
DROP POLICY "Anon can read own insert" ON public.bookings;

CREATE POLICY "Anon can read recent insert" ON public.bookings
FOR SELECT TO anon
USING (created_at >= now() - interval '30 seconds');
```

This way:
- The booking form still works (reads back reference immediately after insert)
- Anonymous users cannot browse or dump older booking data
- Admin/manager SELECT policies remain unchanged

### Summary
One migration to fix the data leak. No code changes needed — the BookingForm already reads the result immediately after insert.

