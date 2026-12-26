// Why Choose RANTHAM (homepage) and Our Quality (/quality).
// Worded as what buyers and their customers can check for themselves. Add certificates, test results
// or process details to `verified` only once the documents are in hand.

export const reasons = [
  {
    title: "A complete spice shelf",
    text: "Eighteen products across dish-specific blends, pure spice powders and chaat and drink masalas, from a single supplier.",
  },
  {
    title: "Three pack sizes",
    text: "Every product in 100 g, 500 g and 1 kg packs. The bright, colour-coded 100 g cartons carry the name in English and Hindi, easy to find on a crowded shelf.",
  },
  {
    title: "Consistent blends",
    text: "The same spoon should give the same dish. We aim for a blend that cooks alike from one batch to the next.",
  },
  {
    title: "Clear labelling",
    text: "Product name in English and Hindi and net weight on the front of every pack, with full label details on the back.",
  },
];

// Example: { title: "FSSAI licence", text: "Licence no. 12345678901234", href: "/docs/fssai.pdf" }
export const verified = [];

// From the Detect Adulteration with Rapid Test (DART) guide by FSSAI's Eat Right India.
export const homeTests = {
  source: "https://eatrightindia.gov.in/dart",
  items: [
    {
      spice: "Turmeric powder",
      method: "Add a teaspoon to a glass of water and let it settle.",
      look: "Natural turmeric leaves a light yellow as it sinks. A strong yellow suggests added colour.",
    },
    {
      spice: "Chilli powder",
      method: "Sprinkle a little on the surface of a glass of water.",
      look: "Streaks of colour running down straight away suggest artificial colour.",
    },
    {
      spice: "Whole black pepper",
      method: "Drop some peppercorns into a glass of water.",
      look: "Pepper settles at the bottom. Papaya seeds, sometimes mixed in, float.",
    },
  ],
};

export const labelChecks = [
  "The FSSAI licence number, which has 14 digits",
  "Batch or lot number",
  "Best-before or expiry date",
  "Full ingredient list, with allergens",
  "Net weight and the maker’s address",
];
