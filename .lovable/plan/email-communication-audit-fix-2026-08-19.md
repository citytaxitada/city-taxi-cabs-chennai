# Email Communication Audit & Fix

## What I checked

Every backend function that sends email was inspected for sender address, recipients, and error handling.


| Function                                    | Sends from               | Status     |
| ------------------------------------------- | ------------------------ | ---------- |
| Booking notification (admin + customer)     | `booking@cabschennai.in` | OK         |
| Booking reminder                            | `booking@cabschennai.in` | OK         |
| Invoice                                     | `booking@cabschennai.in` | OK         |
| Pending-booking alerts                      | `booking@cabschennai.in` | OK         |
| **Contact form (business + customer copy)** | `onboarding@resend.dev`  | **Broken** |
| **Scheduled admin reports**                 | `onboarding@resend.dev`  | **Broken** |


`onboarding@resend.dev` is the shared test sender — it only delivers to the email-provider account owner, so every contact enquiry and scheduled report is rejected and silently lost.

A second, related defect: the contact function does not inspect the send result. The provider returns rejections in the response body rather than throwing, so the function logs "Emails sent successfully" and returns `success: true` even when both emails were rejected. That's why nobody noticed the failures.

## Fix

1. **Contact form emails** (`supabase/functions/send-contact-email/index.ts`)
  - Change both senders to the verified domain: business copy `City Cabs Chennai <booking@cabschennai.in>`, customer copy `City Cabs Chennai <booking@cabschennai.in>`.
  - Set `reply_to` on the business copy to the visitor's address so replies go straight back to them.
  - Check the returned error on each send; if the business copy fails, return a non-200 with the provider's message so the failure is visible instead of silent.
2. **Scheduled report emails** (`supabase/functions/send-scheduled-report/index.ts`)
  - Change the sender to `City Cabs Reports <booking@cabschennai.in>`.
  - Log the provider error when a report send is rejected.
3. Deploy both functions.

## Not changing

Booking, reminder, invoice and alert emails already use the verified domain and are left untouched. No frontend, schema, SEO, content or pricing changes.

The revised plan should essentially say:

Fix the email system at the configuration level, not merely replace onboarding@resend.dev in two files.

Use the verified booking@cabschennai.in sender through RESEND_FROM_EMAIL, remove all production fallbacks to onboarding@resend.dev, check Resend errors independently for every email, handle partial success safely, and verify both successful and failed delivery paths after deployment.

This is particularly important because your earlier audit already found that the problem was broader than just the contact form: the missing RESEND_FROM_EMAIL configuration was allowing the test sender to become the production fallback.

## Verification

- Confirm no `onboarding@resend.dev` reference remains anywhere in the repository.
- Submit a test contact enquiry and confirm the business inbox receives it and the visitor receives the confirmation, with a clear error surfaced if the provider rejects.