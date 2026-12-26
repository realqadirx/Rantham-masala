// Business details used across the site.
//
// Anything in [square brackets] is a placeholder. It shows on the site as plain
// text (never as a working link) until it is replaced. Run `npm run check:launch`
// to list everything that still needs a real value.

export const site = {
  name: "RANTHAM",
  tagline: "The Authentic Taste of Tradition",
  description:
    "RANTHAM blended masalas and pure spice powders for wholesalers, distributors, retailers and food businesses. Send a trade enquiry for prices and supply terms.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),

  contact: {
    email: "[Business email]",
    phone: "[Business phone number]",
    address: ["AC/O PUSHPA DEVI W/O PARMA NAND NEAR SIMRAN KANDER TOHANA,", "FATEHABAD, HARYANA - 125120."],
    hours: "[Business hours]",
    fssai: "[FSSAI licence number]",
    gstin: "[GSTIN]",
  },

  // Digits only, with country code: 91XXXXXXXXXX. Set in the environment.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),

  // Add the full profile URL to switch an icon on.
  social: [
    { name: "Instagram", url: "https://www.instagram.com/rantham.spices?knvt=enpubWR5YXFkNzlp" },
    { name: "Facebook", url: "" },
    { name: "YouTube", url: "" },
  ],
};

// Trade terms shown to buyers. Leave a value as null and the site says it is
// "confirmed with your quote" instead of showing a number.
//   cartonSizes: how many packs of each size go in one carton, e.g. { "100g": 100, "500g": 24, "1kg": 12 }
//   minimumOrder: e.g. "10 cartons, mixed products allowed"
export const trade = {
  cartonSizes: { "100g": null, "500g": null, "1kg": null },
  minimumOrder: null,
};

// The units a buyer can ask for on the enquiry form. The pack size is chosen separately.
export const ENQUIRY_UNITS = [
  { value: "cartons", label: "Cartons" },
  { value: "packs", label: "Packs" },
];

// What kind of business is asking. Used on the enquiry form and in the email.
export const BUSINESS_TYPES = [
  "Wholesaler",
  "Distributor",
  "Super stockist",
  "Retailer / kirana store",
  "Supermarket or chain",
  "Hotel, restaurant or caterer",
  "Exporter",
  "Other",
];

export const isPlaceholder = (value) => !value || String(value).trim().startsWith("[");
