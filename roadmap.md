# Current task

- [x] Make homepage secondary navigation non-sticky while retaining other pages' default.
- [x] Add accessible header call action using the existing primary contact; preserve navigation and booking.
- [x] Verify desktop/mobile interaction, P0 truth sync, test suite, and scoped diff.

All other previously discussed priorities remain deferred outside this task.

# Approved booking conversion recovery

- [x] Implement context-aware trip defaults, inline Places validation and route-preserving callback.
- [x] Separate premium preference from journey type; inspect actual vehicle relationships and prevent unsupported enums.
- [x] Normalize phone numbers across booking and enquiry forms; stage necessary backend alignment without deployment.
- [x] Inspect payment recovery and preserve existing verification safeguards without credential changes or deployment.
- [x] Run regression checks and desktop/mobile control verification; document live-record/payment blockers.
- [x] Provide exact changed files and acceptance report; do not publish or deploy.
- [ ] Apply and validate staged phone alignment — blocked by separate shared-backend deployment approval.
- [ ] Verify actual persisted booking/enquiry records — blocked by owner's no-live-test-records restriction.
- [ ] Guarantee provider-order reuse, pending failure status and concurrent-payment reconciliation — blocked by connector setup and separate payment-service deployment approval.
- [ ] Verify live Razorpay order/capture and merchant domains — blocked by merchant configuration confirmation and real-payment approval.
- [ ] Confirm rental enum split (currently ≤6 hours Half Day, 7–12 Full Day) — awaiting owner answer; prices unchanged.