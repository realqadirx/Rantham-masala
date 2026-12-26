// The product range, as printed on the RANTHAM retail packs.
// Longer copy (ingredients, taste, uses, storage) lives in product-details.js.
//
// This is an enquiry catalogue for trade buyers: there are no prices on the site.
// Prices, case quantities and terms are quoted in reply to each enquiry.
//
// `colour` tints the niche behind each pack. It follows the colour of the box.
// `featured` picks the products shown first on the home page.
// `sizes` lists the pack sizes a product comes in, e.g. sizes: ["100g", "500g"].
// Leave it out and the product comes in every size below.

// Smallest first: the first size is the one a quick "Add to Enquiry" uses.
// `value` is saved in enquiry lists, so don't rename one that is in use.
// Labels use a non-breaking space (\u00a0) so "1 kg" never splits across two lines.
export const PACK_SIZES = [
  { value: "100g", label: "100\u00a0g" },
  { value: "500g", label: "500\u00a0g" },
  { value: "1kg", label: "1\u00a0kg" },
];

const catalogue = [
  {
    slug: "garam-masala",
    name: "Shahi Garam Masala",
    hindi: "शाही गरम मसाला",
    colour: "#1f4f8f",
    categories: ["blended-spices"],
    short: "A warm, all-purpose finishing blend for curries, dals and sabzis.",
    featured: true,
    keywords: ["garam masala", "curry", "all purpose", "shahi"],
  },
  {
    slug: "kitchen-king-masala",
    name: "Kitchen King Masala",
    hindi: "किचन किंग मसाला",
    colour: "#b3263e",
    categories: ["blended-spices"],
    short: "The everyday all-rounder for paneer, mixed veg and gravies.",
    featured: true,
    keywords: ["paneer", "sabzi", "sabji", "vegetable", "mix spices"],
  },
  {
    slug: "kadhai-paneer-masala",
    name: "Kadhai Paneer Masala",
    hindi: "कड़ाई पनीर मसाला",
    colour: "#c79a12",
    categories: ["blended-spices"],
    short: "Bold, coarse-style seasoning for kadhai paneer and kadhai vegetables.",
    featured: true,
    keywords: ["kadai", "karahi", "paneer", "capsicum"],
  },
  {
    slug: "shahi-paneer-masala",
    name: "Shahi Paneer Masala",
    hindi: "शाही पनीर मसाला",
    colour: "#3f7fae",
    categories: ["blended-spices"],
    short: "A mild, rich blend for creamy paneer gravies.",
    featured: true,
    keywords: ["paneer", "butter paneer", "makhani", "gravy"],
  },
  {
    slug: "dal-makhani-masala",
    name: "Dal Makhani Masala",
    hindi: "दाल मखनी मसाला",
    colour: "#8a7a1c",
    categories: ["blended-spices"],
    short: "For slow-cooked black dal and rajma with a buttery finish.",
    keywords: ["dal", "daal", "makhni", "urad", "black dal"],
  },
  {
    slug: "chana-masala",
    name: "Chana Masala",
    hindi: "चना मसाला",
    colour: "#0f6b67",
    categories: ["blended-spices"],
    short: "Dark, tangy and robust, for chhole and chana.",
    featured: true,
    keywords: ["chole", "chhole", "choley", "chickpea", "kabuli"],
  },
  {
    slug: "rajma-masala",
    name: "Rajma Masala",
    hindi: "राजमा मसाला",
    colour: "#c4461b",
    categories: ["blended-spices"],
    short: "A homestyle blend for rajma chawal and other bean curries.",
    keywords: ["rajma chawal", "kidney beans", "beans"],
  },
  {
    slug: "sambhar-masala",
    name: "Sambhar Masala",
    hindi: "सांभर मसाला",
    colour: "#c2386f",
    categories: ["blended-spices"],
    short: "Toasted lentil-and-spice blend for sambhar with idli and dosa.",
    keywords: ["sambar", "south indian", "dosa", "idli"],
  },
  {
    slug: "pav-bhaji-masala",
    name: "Pav Bhaji Masala",
    hindi: "पाव भाजी मसाला",
    colour: "#9a4d1c",
    categories: ["blended-spices"],
    short: "Bright, tangy and a little smoky, for Mumbai-style bhaji.",
    keywords: ["street food", "mumbai", "bombay", "bhaji"],
  },
  {
    slug: "sabji-masala",
    name: "Zaikedar Sabji Masala",
    hindi: "ज़ायकेदार सब्जी मसाला",
    colour: "#2e7d32",
    categories: ["blended-spices"],
    short: "A multipurpose masala for dry and gravy vegetables.",
    keywords: ["sabzi", "sabji", "vegetable", "multipurpose", "zaikedar"],
  },
  {
    slug: "meat-masala",
    name: "Nawabi Meat Masala",
    hindi: "नवाबी मीट मसाला",
    colour: "#7a1f2b",
    categories: ["blended-spices"],
    short: "A deep, aromatic blend for mutton and chicken curries.",
    featured: true,
    keywords: ["meat", "mutton", "chicken", "non veg", "nawabi"],
  },
  {
    slug: "kashmiri-chilli-powder",
    name: "Kashmiri Chilli Powder",
    hindi: "कश्मीरी मिर्च पाउडर",
    colour: "#b3221c",
    categories: ["pure-spices"],
    short: "Fine quality chilli powder for deep red colour with a mild heat.",
    featured: true,
    keywords: ["mirch", "lal mirch", "chili", "chilly", "red", "kashmiri mirch"],
  },
  {
    slug: "black-pepper-powder",
    name: "Black Pepper Powder",
    hindi: "काली मिर्च पाउडर",
    colour: "#4f5a3a",
    categories: ["pure-spices"],
    short: "Sharp, woody pepper powder for seasoning, soups and marinades.",
    keywords: ["kali mirch", "pepper", "peppercorn"],
  },
  {
    slug: "ginger-powder",
    name: "Sonth (Ginger Powder)",
    hindi: "सौंठ पाउडर",
    colour: "#8c7a3c",
    categories: ["pure-spices"],
    short: "Dry ginger powder for chai, chutneys, laddoos and gravies.",
    keywords: ["sonth", "saunth", "ginger", "adrak", "dry ginger"],
  },
  {
    slug: "amchur-powder",
    name: "Amchur Powder",
    hindi: "अमचूर पाउडर",
    colour: "#c9773a",
    categories: ["pure-spices"],
    short: "Dry mango powder that adds a clean sour note without liquid.",
    keywords: ["amchoor", "aamchur", "mango", "sour"],
  },
  {
    slug: "kasoori-methi",
    name: "Kasoori Methi",
    hindi: "कसूरी मेथी",
    colour: "#6a3d8f",
    categories: ["pure-spices"],
    short: "Dried fenugreek leaves to finish gravies, parathas and dals.",
    keywords: ["kasuri methi", "fenugreek", "methi leaves"],
  },
  {
    slug: "chaat-masala",
    name: "Chatkara Chat Masala",
    hindi: "चटकारा चाट मसाला",
    colour: "#3c8a2e",
    categories: ["seasonings"],
    short: "Salty, sour and sharp, for chaat, fruit, salads and snacks.",
    featured: true,
    keywords: ["chaat masala", "chat masala", "fruit", "street food", "salad", "chatkara"],
  },
  {
    slug: "jaljeera-masala",
    name: "Chatpata Jaljeera Masala",
    hindi: "चटपटा जलजीरा मसाला",
    colour: "#5b2a86",
    categories: ["seasonings"],
    short: "A tangy cumin-and-mint style mix for jaljeera and summer drinks.",
    keywords: ["jaljira", "jal jeera", "drink", "summer", "chatpata"],
  },
];

export const products = catalogue.map(({ sizes, ...product }) => ({
  featured: false,
  ...product,
  sizes: sizes ? PACK_SIZES.filter(({ value }) => sizes.includes(value)) : PACK_SIZES,
  image: `/images/products/${product.slug}-angle.webp`,
  imageFlat: `/images/products/${product.slug}-front.webp`,
}));

const bySlug = new Map(products.map((product) => [product.slug, product]));

export const getProduct = (slug) => bySlug.get(slug);

/** The product's pack size for `value`. No value gives its first size; one it doesn't come in gives null. */
export function findPackSize(product, value) {
  if (value === undefined || value === null || value === "") return product.sizes[0];
  return product.sizes.find((size) => size.value === value) ?? null;
}

/** "100 g · 500 g · 1 kg", for compact product lines. */
export const sizeTags = (sizes) => sizes.map(({ label }) => label).join(" · ");

/** "100 g, 500 g and 1 kg", for sentences. */
export function sizeList(sizes) {
  const labels = sizes.map(({ label }) => label);
  return labels.length < 2 ? labels.join("") : `${labels.slice(0, -1).join(", ")} and ${labels.at(-1)}`;
}
