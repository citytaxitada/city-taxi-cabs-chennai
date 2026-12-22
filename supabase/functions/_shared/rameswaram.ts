// Deno-safe owner fare mirror. rameswaramFares.test.ts checks against src/data/rameswaramFacts.ts.
export const RAMESWARAM_OPTIONS = [
  { id: "via-pudukkottai-karaikudi", via: "Pudukkottai and Karaikudi", km: 540, hours: 10, sedan: 9500, suv: 13500 },
  { id: "via-madurai", via: "Madurai", km: 610, hours: 11, sedan: 10500, suv: 15000 },
] as const;

export function rameswaramEndpoints(from: string, to: string): boolean {
  const chennai = /\bchennai\b|\bmaa\b|meenambakkam/i, rameswaram = /\bramesh?waram\b/i;
  return (chennai.test(from) && !rameswaram.test(from) && rameswaram.test(to) && !chennai.test(to))
    || (chennai.test(to) && !rameswaram.test(to) && rameswaram.test(from) && !chennai.test(from));
}

export function rameswaramFare(service: string, vehicle: string, from: string, to: string, notes = "") {
  if (!["outstation_oneway", "airport_transfer"].includes(service) || !rameswaramEndpoints(from, to)) return null;
  if (vehicle !== "sedan" && vehicle !== "suv") return null;
  const id = /Rameswaram route:\s*([a-z-]+)/i.exec(notes)?.[1];
  // Unknown/missing selections cannot inherit a discounted route fare.
  const option = RAMESWARAM_OPTIONS.find(o => o.id === id);
  return option ? { fare: option[vehicle], km: option.km } : null;
}

export const RAMESWARAM_ASSISTANT_FACTS = "Chennai / Chennai Airport (MAA) to Rameswaram: " + RAMESWARAM_OPTIONS.map(o =>
  `${o.km} km via ${o.via}, about ${o.hours} hours, Sedan ₹${o.sedan.toLocaleString("en-IN")} / SUV ₹${o.suv.toLocaleString("en-IN")}`
).join("; ") + ". Both are fixed one-way fares inclusive of all charges (driver allowance, tolls, parking, permits and GST). Ask which road route before quoting; never add extra charges to these fares.";