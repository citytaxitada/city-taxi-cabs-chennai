import { z } from "zod";

/** Store an unformatted E.164 number; only bare Indian mobiles infer a country. */
export function normalizeContactPhone(value: string): string {
  const input = value.trim();
  if (!/^[+\d\s()-]+$/.test(input)) return "";
  let phone = input.replace(/[\s()-]/g, "");
  if (/^[6-9]\d{9}$/.test(phone)) phone = `+91${phone}`;
  else if (/^91[6-9]\d{9}$/.test(phone)) phone = `+${phone}`;
  return /^\+[1-9]\d{6,14}$/.test(phone) ? phone : "";
}

export const contactPhoneSchema = z.string().transform(normalizeContactPhone).refine(
  (phone) => phone.length > 0,
  "Enter an Indian mobile number or international number with + country code",
);