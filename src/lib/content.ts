/**
 * Central content file for Azurean Agadir.
 *
 * WHY THIS FILE EXISTS:
 * Every piece of editable text (room names, prices, restaurant copy,
 * testimonials) lives here instead of being hardcoded inside components.
 * When the client wants to change a price or rename a suite, this is the
 * only file that needs editing — no need to touch JSX/TSX component code.
 */

export const navLinks = [
  { label: "Our Story", href: "#about" },
  { label: "Suites", href: "#suites" },
  { label: "Wellness", href: "#wellness" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gastronomy", href: "#gastronomy" },
];

export const resortContact = {
  address: "Boulevard Mohammed V, Agadir 80000, Morocco",
  phone: "+212 528 XXX XXX",
  email: "reservations@azurean-agadir.com",
  conciergeHours: "24 hours · 7 days",
};

export const aboutStats = [
  { value: "48", label: "Suites & Villas" },
  { value: "∞", label: "Ocean Views" },
  { value: "3", label: "Infinity Pools" },
];

export type Room = {
  id: string;
  type: string;
  name: string;
  priceFrom: number;
  currency: string;
  size: string;
  amenities: string[];
  artVariant:
    | "ocean-suite"
    | "garden-villa"
    | "sunset-suite"
    | "royal-villa";
  featured?: boolean;
};

export const rooms: Room[] = [
  {
    id: "royal-ocean-villa",
    type: "Signature Collection",
    name: "Royal Ocean Villa",
    priceFrom: 890,
    currency: "€",
    size: "220 m²",
    amenities: ["Ocean Terrace", "Private Pool", "220 m²"],
    artVariant: "royal-villa",
    featured: true,
  },
  {
    id: "atlantic-suite",
    type: "Deluxe Suite",
    name: "Atlantic Suite",
    priceFrom: 320,
    currency: "€",
    size: "90 m²",
    amenities: ["Sea View", "Hammam", "90 m²"],
    artVariant: "ocean-suite",
  },
  {
    id: "sunset-dune-suite",
    type: "Luxury Suite",
    name: "Sunset Dune Suite",
    priceFrom: 280,
    currency: "€",
    size: "75 m²",
    amenities: ["Sunset View", "Bath Ritual", "75 m²"],
    artVariant: "sunset-suite",
  },
  {
    id: "palm-oasis-villa",
    type: "Garden Villa",
    name: "Palm Oasis Villa",
    priceFrom: 550,
    currency: "€",
    size: "160 m²",
    amenities: ["Private Garden", "Plunge Pool", "160 m²"],
    artVariant: "garden-villa",
  },
];

export type WellnessRitual = {
  number: string;
  name: string;
  description: string;
};

export const wellnessRituals: WellnessRitual[] = [
  {
    number: "01",
    name: "Royal Hammam Ritual",
    description:
      "A traditional Moroccan steam ceremony with black soap, kessa scrub, and rose water — a 2,000-year-old healing art.",
  },
  {
    number: "02",
    name: "Argan Gold Therapy",
    description:
      "Liquid gold from the Souss valley — pressed by Berber women — is woven into a full-body restoration treatment.",
  },
  {
    number: "03",
    name: "Ocean Yoga & Breathwork",
    description:
      "Sunrise sessions on the beach or our ocean-facing yoga deck, guided by a resident wellness practitioner.",
  },
  {
    number: "04",
    name: "Silent Pool Meditation",
    description:
      "Floating meditation in our mineral-rich infinity pool, with guided audio journeys at dusk.",
  },
];

export type Experience = {
  id: string;
  category: string;
  name: string;
  description: string;
  artVariant:
    | "surf"
    | "camel"
    | "desert-camp"
    | "medina"
    | "yoga";
};

export const experiences: Experience[] = [
  {
    id: "surf",
    category: "Ocean Adventure",
    name: "Atlantic Surf Sessions",
    description:
      "Agadir's legendary waves await. Beginner to expert — our certified instructors guide every session.",
    artVariant: "surf",
  },
  {
    id: "camel",
    category: "Desert Journey",
    name: "Saharan Camel Trail",
    description:
      "Drift into the golden dunes at sunset, guided by Berber nomads who have walked these paths for generations.",
    artVariant: "camel",
  },
  {
    id: "desert-camp",
    category: "Overnight Escape",
    name: "Desert Camp Under Stars",
    description:
      "A luxury bivouac in the Sahara — traditional Berber dinner, stargazing, and silence you can feel.",
    artVariant: "desert-camp",
  },
  {
    id: "medina",
    category: "Cultural Immersion",
    name: "Medina & Souk Tour",
    description:
      "Navigate Agadir's vibrant souks, taste local street cuisine, and meet the artisans behind Morocco's crafts.",
    artVariant: "medina",
  },
  {
    id: "yoga",
    category: "Sunrise Ritual",
    name: "Beach Yoga & Meditation",
    description:
      "Begin each day in stillness — barefoot on the shore, breathing the Atlantic air, guided into presence.",
    artVariant: "yoga",
  },
];

export type Restaurant = {
  id: string;
  cuisine: string;
  name: string;
  description: string;
  artVariant:
    | "beachfront-restaurant"
    | "rooftop-restaurant"
    | "garden-restaurant";
  wide?: boolean;
};

export const restaurants: Restaurant[] = [
  {
    id: "horizon-bleu",
    cuisine: "Atlantic Moroccan · Seafood",
    name: "L'Horizon Bleu",
    description:
      "Barefoot dining at the ocean's edge — freshest catch, Moroccan spices, and the sound of waves as your soundtrack.",
    artVariant: "beachfront-restaurant",
    wide: true,
  },
  {
    id: "ciel-de-sel",
    cuisine: "Contemporary · Fine Dining",
    name: "Ciel de Sel",
    description:
      "Rooftop dining above the Atlantic — where modern Moroccan cuisine meets the entire Agadir skyline.",
    artVariant: "rooftop-restaurant",
  },
  {
    id: "riad-jasmine",
    cuisine: "Traditional · Garden Setting",
    name: "Riad Jasmine",
    description:
      "A walled garden sanctuary — tagines, couscous, and mint tea served under a canopy of jasmine and bougainvillea.",
    artVariant: "garden-restaurant",
  },
];

export type Testimonial = {
  id: string;
  text: string;
  author: string;
  origin: string;
  initial: string;
  accentFrom: string;
  accentTo: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "sophie",
    text: "From the first breath of jasmine-scented air to the final morning hammam — Azurean restored something I didn't even know was lost. The most quietly extraordinary place I have ever stayed.",
    author: "Sophie Marchand",
    origin: "Paris, France",
    initial: "S",
    accentFrom: "#4ECDC4",
    accentTo: "#1B6CA8",
  },
  {
    id: "james",
    text: "Agadir's ocean, the hammam at dusk, a camel trail into silence — I came for a holiday and left with a completely different relationship to slowness. Azurean understands what rest really means.",
    author: "James Whitmore",
    origin: "London, UK",
    initial: "J",
    accentFrom: "#E8956D",
    accentTo: "#C4694A",
  },
  {
    id: "laila",
    text: "The team remembered my daughter's name on day two. The food was a love letter to Morocco. The sunset from our infinity pool — I have no words. Only gratitude, and plans to return.",
    author: "Laila Al-Rashid",
    origin: "Dubai, UAE",
    initial: "L",
    accentFrom: "#4A7C59",
    accentTo: "#4ECDC4",
  },
];

export const bookingPromises = [
  "Best rate guaranteed — always",
  "Complimentary airport transfer for stays of 3+ nights",
  "Flexible cancellation up to 48 hours before arrival",
  "Private concierge assigned from first inquiry",
];

export const footerLinks = {
  resort: [
    { label: "Our Story", href: "#about" },
    { label: "Suites & Villas", href: "#suites" },
    { label: "Spa & Wellness", href: "#wellness" },
    { label: "Experiences", href: "#experiences" },
    { label: "Gastronomy", href: "#gastronomy" },
    { label: "Weddings & Events", href: "#" },
  ],
  planning: [
    { label: "Reserve a Suite", href: "#booking" },
    { label: "Gift Experiences", href: "#" },
    { label: "Group Retreats", href: "#" },
    { label: "Getting Here", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Press & Media", href: "#" },
  ],
};
