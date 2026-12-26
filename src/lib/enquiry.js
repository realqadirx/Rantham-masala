import { findPackSize, getProduct } from "@/data/products";
import { ENQUIRY_UNITS, isPlaceholder, trade } from "@/data/site";

// Shared by the browser (enquiry list, WhatsApp) and the server (email enquiries),
// so both describe the products from the catalogue and never from submitted text.

export const MAX_QTY = 9999;
export const MAX_LINES = 40;
export const DEFAULT_UNIT = ENQUIRY_UNITS[0].value;

export function clampQty(qty) {
  const whole = Math.floor(Number(qty));
  return Number.isFinite(whole) ? Math.min(Math.max(whole, 1), MAX_QTY) : 1;
}

export const cleanUnit = (unit) =>
  ENQUIRY_UNITS.some((option) => option.value === unit) ? unit : DEFAULT_UNIT;

/** A size the product comes in. A missing or unknown size becomes its first one. */
export function cleanSize(slug, size) {
  const product = getProduct(slug);
  if (!product) return size;
  return (findPackSize(product, size) ?? product.sizes[0]).value;
}

/** One line per product and pack size, so 100 g and 1 kg can be asked for together. */
export const lineKey = (slug, size) => `${slug}:${size}`;

export const unitLabel = (unit) =>
  (ENQUIRY_UNITS.find((option) => option.value === unit) ?? ENQUIRY_UNITS[0]).label;

/** "25 Cartons", but "1 Carton" and "1 Pack" rather than "1 Cartons". */
export function quantityText({ qty, unit }) {
  const label = unitLabel(unit);
  if (qty !== 1) return `${qty} ${label}`;
  return `1 ${label.replace(/^Cartons$/, "Carton").replace(/^Packs$/, "Pack")}`;
}

/** "100 g: 100 packs per carton; 1 kg: confirmed with your quote", or null if no size has a number yet. */
export function cartonSizeText(sizes) {
  const count = (size) => {
    const value = trade.cartonSizes?.[size.value];
    return value === null || value === undefined || isPlaceholder(String(value)) ? null : value;
  };
  if (sizes.every((size) => count(size) === null)) return null;
  return sizes
    .map((size) => `${size.label}: ${count(size) === null ? "confirmed with your quote" : `${count(size)} packs per carton`}`)
    .join("; ");
}

// A line without a size comes from a list saved before pack sizes existed, when
// every pack was 100 g, so it gets the first size. A size the product doesn't come
// in returns null, and the server rejects the enquiry rather than guess.
function resolveLine({ id, slug, size, qty, unit }) {
  const product = getProduct(slug);
  const pack = product && findPackSize(product, size);
  if (!pack) return null;

  return {
    // `id` is the browser's own handle for a line on the list; the server never gets one.
    ...(typeof id === "string" && { id }),
    key: lineKey(slug, pack.value),
    slug,
    size: pack.value,
    packSize: pack.label,
    qty: clampQty(qty),
    unit: cleanUnit(unit),
    name: product.name,
    image: product.image,
    colour: product.colour,
  };
}

export function describeEnquiry(items) {
  const lines = items.map(resolveLine).filter(Boolean);
  return { lines, count: lines.length };
}
