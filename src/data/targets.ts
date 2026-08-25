// ── Configurable target locations ──────────────────────────────────────────
export interface Target {
  state: string;   // must match NAME_1 property in GeoJSON exactly
  city: string;
  latitude: number;
  longitude: number;
  description?: string;
}

export const TARGETS: Target[] = [
  {
    state: "Maharashtra",
    city: "Mumbai",
    latitude: 19.076,
    longitude: 72.8777,
    description: "Financial Capital of India",
  },
  {
    state: "Karnataka",
    city: "Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    description: "Silicon Valley of India",
  },
  {
    state: "Delhi",
    city: "New Delhi",
    latitude: 28.6139,
    longitude: 77.209,
    description: "Capital Territory of India",
  },
  {
    state: "Tamil Nadu",
    city: "Chennai",
    latitude: 13.0827,
    longitude: 80.2707,
    description: "Gateway of South India",
  },
];

// ── Configurable scan order (subset of GeoJSON NAME_1 values) ──────────────
// States listed here will be scanned in this order; others are skipped.
export const SCAN_ORDER: string[] = [
  "Jammu and Kashmir",
  "Himachal Pradesh",
  "Punjab",
  "Uttaranchal",
  "Haryana",
  "Delhi",
  "Rajasthan",
  "Uttar Pradesh",
  "Bihar",
  "Sikkim",
  "Arunachal Pradesh",
  "Nagaland",
  "Manipur",
  "Mizoram",
  "Tripura",
  "Meghalaya",
  "Assam",
  "West Bengal",
  "Jharkhand",
  "Orissa",
  "Chhattisgarh",
  "Madhya Pradesh",
  "Gujarat",
  "Maharashtra",
  "Andhra Pradesh",
  "Karnataka",
  "Goa",
  "Kerala",
  "Tamil Nadu",
];
