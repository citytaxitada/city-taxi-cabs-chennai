# Lead system: check of the six controls

Checked against the live database, the live public data endpoint and the source code. Fares, routes, SEO, booking/payment and the 60-page baseline are untouched.

## Results

| # | Control | Result |
|---|---------|--------|
| 1 | Phone and WhatsApp taps never create leads | **FAIL at the server.** The website never does it, but the server would still accept one |
| 2 | Only explicit enquiry, callback, contact or quote submissions create leads | PASS |
| 3 | The public cannot read or change leads directly | PASS. Protected by row-level security; the table permissions are broader than needed |
| 4 | Duplicate submissions blocked by the server | PASS |
| 5 | The lead is saved before any alert is sent | PASS |
| 6 | A failed alert never removes the lead | PASS |

## Evidence

1. **Phone and WhatsApp taps.** On the website, tap tracking only sends an analytics event. `phone_click` and `whatsapp_click` are not sent to the database from anywhere. The only callers of the lead-saving code are the quick callback form, the route enquiry form, the "callback for this quote" form and the contact page. **The gap:** the server's lead function (`create_public_lead`) still lists `whatsapp_click` and `phone_click` as valid contact methods. Anyone calling the public endpoint directly with one of those values gets a lead created.
2. **Explicit submissions only.** A code search finds exactly 4 places that save a lead, each behind a form submit button. The step that counts a price as "shown" contains no lead-saving call, and a test checks this.
3. **Direct access to leads.**
   - Row-level security is on.
   - The only rules are "staff can view" and "staff can update", and both apply only to signed-in staff.
   - Live checks as a public visitor:
     - Reading leads returned an empty list.
     - Adding a lead directly returned 401 (refused).
     - Changing or deleting leads returned 204 but affected no rows.
   - Public lead creation only works through the checked lead function.
   - **Hardening gap:** the database still grants the public role read, add, change and delete permissions on the table, and grants signed-in users add and delete. Row-level security is the only thing blocking access. No data is exposed today.
4. **Duplicates.** The server function returns the existing lead when the same phone, contact method and pickup/drop arrive within 10 minutes. It also limits each phone to 6 leads per hour and the whole site to 60 per minute. In the live test, the second identical request returned the same reference with no new notification token, so no second alert was sent.
5. **Save before alert.** The notification token is created inside the same database step that saves the lead. The website only calls the alert function after the save comes back successfully. The alert function refuses (401) without a valid token, and a replayed token was also refused in the live test.
6. **Alert failures.** The alert function only ever updates the delivery status and error fields. It never deletes anything. In the live test the WhatsApp alert failed and the lead stayed saved, with the failure recorded on it.

## Patch (control 1, plus the permission hardening for control 3)

One database change:
- The lead function (`create_public_lead`) will accept only `quick_callback`, `web_enquiry`, `quote_request` and `contact_form`. `phone_click` and `whatsapp_click` are refused.
- Public role: all permissions on `public.leads` revoked.
- Signed-in users: add and delete permissions revoked. Read and change are kept, and still limited to staff by row-level security.
- The website keeps working, because it only ever creates leads through the lead function.

No other code changes, except one new test assertion.

## Verification after the patch

- A live call to the lead function with `phone_click` is refused. `quick_callback` still succeeds.
- Public read, add, change and delete attempts on leads are all refused.
- Full test suite, type check, both fare-truth audits and a production build.
- Test rows will be marked or removed if permissions allow; otherwise I will name them in the report.
