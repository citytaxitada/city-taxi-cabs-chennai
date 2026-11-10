/**
 * Centralised sender configuration for all outbound email.
 *
 * The verified sending domain is configured once via the RESEND_FROM_EMAIL
 * secret. There is deliberately NO fallback to onboarding@resend.dev — that
 * shared test address only delivers to the provider account owner, so using it
 * as a production fallback silently drops customer mail.
 */

export const DEFAULT_FROM_EMAIL = "booking@cabschennai.in";

/** The bare verified sender address, e.g. "booking@cabschennai.in". */
export function getFromEmail(): string {
  const configured = Deno.env.get("RESEND_FROM_EMAIL")?.trim();
  if (configured && configured.includes("@")) {
    if (configured.includes("resend.dev")) {
      throw new Error(
        "RESEND_FROM_EMAIL is set to a resend.dev test address; configure the verified domain sender instead."
      );
    }
    return configured;
  }
  return DEFAULT_FROM_EMAIL;
}

/** A display-name wrapped sender, e.g. `City Cabs Chennai <booking@cabschennai.in>`. */
export function getFrom(displayName = "City Cabs Chennai"): string {
  return `${displayName} <${getFromEmail()}>`;
}

/** Inbox that should receive business-facing mail (enquiries, alerts, copies). */
export function getBusinessInbox(): string {
  return Deno.env.get("BUSINESS_INBOX_EMAIL")?.trim() || DEFAULT_FROM_EMAIL;
}

/**
 * Normalises a Resend SDK result ({ data, error }) into a thrown-free check.
 * Resend returns rejections in the response body rather than throwing, so every
 * send must be inspected independently.
 */
export function readSendResult(
  label: string,
  result: { data?: { id?: string } | null; error?: unknown } | null | undefined
): { ok: boolean; id?: string; error?: string } {
  // Never write recipient addresses to logs: mask anything email-shaped.
  label = label.replace(/[^\s@<>()"',;:]+@[^\s@<>()"',;:]+/g, "[redacted-email]");
  const err = result?.error as { message?: string; name?: string } | undefined;
  if (err) {
    const message = err.message || err.name || JSON.stringify(err);
    console.error(`[email] ${label} rejected: ${message}`);
    return { ok: false, error: message };
  }
  const id = result?.data?.id;
  console.log(`[email] ${label} accepted${id ? ` (${id})` : ""}`);
  return { ok: true, id };
}
