// Top Chennai pickup areas surfaced on every route page for internal linking.
// Each entry maps to an existing locality page so search engines see strong
// route ↔ locality cross-linking.
export interface PickupArea {
  name: string;
  slug: string; // path under /
}

export const chennaiPickupAreas: PickupArea[] = [
  { name: "Tambaram", slug: "tambaram" },
  { name: "Velachery", slug: "velachery" },
  { name: "OMR (Old Mahabalipuram Road)", slug: "omr" },
  { name: "Anna Nagar", slug: "anna-nagar" },
  { name: "T. Nagar", slug: "t-nagar" },
  { name: "Adyar", slug: "adyar" },
  { name: "Porur", slug: "porur" },
  { name: "Guindy", slug: "guindy" },
  { name: "ECR (East Coast Road)", slug: "ecr" },
  { name: "Chennai Airport", slug: "chennai-airport-taxi" },
];
