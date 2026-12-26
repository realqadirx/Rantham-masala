// Lists everything that still needs a real value or an approval before launch.
// Run with: npm run check:launch
//
// Exits with code 1 while anything is open, so a deploy can depend on it.
// Values from the environment are tested but never printed.

import { faqGroups } from "../src/data/faqs.js";
import { POLICIES_APPROVED, policies } from "../src/data/policies.js";
import { productDetails } from "../src/data/product-details.js";
import { products } from "../src/data/products.js";
import { site, trade } from "../src/data/site.js";

for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // Not there. On a host, the values come from its own settings.
  }
}

const groups = new Map();
const open = (group, message) => groups.set(group, [...(groups.get(group) ?? []), message]);

/** Every [placeholder] inside a value, however deeply nested. */
function placeholders(value) {
  if (typeof value === "string") return value.match(/\[[^\]]+\]/g) ?? [];
  if (value && typeof value === "object") return Object.values(value).flatMap(placeholders);
  return [];
}

/* ---------------------------------------------------------- Environment */

const env = process.env;

if (!/^https:\/\/(?!localhost)/.test(env.NEXT_PUBLIC_SITE_URL ?? "")) {
  open("Environment", "NEXT_PUBLIC_SITE_URL: set the live https:// address");
}
if (!/^[1-9]\d{10,14}$/.test((env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""))) {
  open("Environment", "NEXT_PUBLIC_WHATSAPP_NUMBER: set it with the country code (91XXXXXXXXXX), or the WhatsApp chat link stays hidden");
}
for (const name of ["WHATSAPP_ACCESS_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "WHATSAPP_TEMPLATE_NAME"]) {
  if (!env[name]) open("Environment", `${name}: missing, so enquiries aren’t sent to WhatsApp (email only)`);
}
for (const name of ["SMTP_USER", "SMTP_PASS"]) {
  if (!env[name]) open("Environment", `${name}: missing, so email enquiries and the contact form can’t be sent`);
}

/* -------------------------------------------------------------- Content */

for (const text of placeholders(site.contact)) open("Contact details (src/data/site.js)", text);
for (const { name, url } of site.social) {
  if (!url) open("Contact details (src/data/site.js)", `${name} link is empty, so its icon is hidden`);
}

// cartonSizes holds one number per pack size, so check each of them.
const tradeValues = Object.entries(trade).flatMap(([name, value]) =>
  value !== null && typeof value === "object"
    ? Object.entries(value).map(([key, inner]) => [`${name}["${key}"]`, inner])
    : [[name, value]],
);
for (const [name, value] of tradeValues) {
  if (value === null) open("Trade terms (src/data/site.js)", `${name} is not set, so the site says “Confirmed with your quote”`);
}
const unconfirmed = products.filter(({ slug }) => !productDetails[slug]?.ingredientsConfirmed);
if (unconfirmed.length > 0) {
  open(
    "Products (src/data/product-details.js)",
    `Ingredients to check against the pack label: ${unconfirmed.map(({ name }) => name).join(", ")}`,
  );
}

for (const { question, answer } of faqGroups.flatMap(({ questions }) => questions)) {
  for (const text of placeholders(answer)) open("FAQ (src/data/faqs.js)", `${text} in “${question}”`);
}

for (const policy of Object.values(policies)) {
  const missing = [...new Set(placeholders(policy))];
  if (missing.length > 0) open("Policies (src/data/policies.js)", `${policy.title}: ${missing.join(", ")}`);
}
if (!POLICIES_APPROVED) {
  open("Policies (src/data/policies.js)", "Not approved yet. After review, set POLICIES_APPROVED to true to remove the draft notice");
}

/* --------------------------------------------------------------- Report */

if (groups.size === 0) {
  console.log("\nNo placeholders left. Check final approvals by hand, then launch.\n");
} else {
  const total = [...groups.values()].flat().length;
  console.log(`\n${total} ${total === 1 ? "item needs" : "items need"} attention before launch`);
  for (const [group, messages] of groups) {
    console.log(`\n${group}`);
    for (const message of messages) console.log(`  - ${message}`);
  }
  console.log("\nAlso check by hand: trade copy, hero claims and policies are approved before publishing.\n");
  process.exitCode = 1;
}
