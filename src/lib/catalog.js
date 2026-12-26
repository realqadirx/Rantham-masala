import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name: A to Z" },
];

export const DEFAULT_FILTERS = { category: "", q: "", sort: "featured" };

/* ---------------------------------------------------------------- Search */

const normalise = (text) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");

const words = (text) => normalise(text).match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];

const categoryNames = new Map(categories.map(({ slug, name }) => [slug, name]));

// Pack sizes in a query, however they are typed ("1 kg", "1000 gm", "0.5 kilo",
// "500 grams"), become one word in the form the catalogue uses: "1kg", "500g".
// Only a number followed by a unit counts, so "gram masala" still finds garam masala.
const SIZE_IN_QUERY = /(\d+(?:\.\d+)?)\s*(kilograms?|kilos?|kgs?|grams?|gms?|g)(?![\p{L}\p{N}])/giu;

function normaliseSizes(query) {
  return query.replace(SIZE_IN_QUERY, (_, amount, unit) => {
    const grams = Math.round(Number(amount) * (unit.toLowerCase().startsWith("k") ? 1000 : 1));
    return grams % 1000 === 0 ? ` ${grams / 1000}kg ` : ` ${grams}g `;
  });
}

// Product names count most, then everyday names (kali mirch, amchoor), then categories and pack sizes.
const searchIndex = products.map((product) => ({
  product,
  fields: [
    { weight: 6, words: [...words(product.name), ...words(product.hindi)] },
    { weight: 4, words: product.keywords.flatMap(words) },
    { weight: 1, words: product.categories.flatMap((slug) => words(categoryNames.get(slug))) },
    { weight: 1, words: product.sizes.map(({ value }) => value), strict: true },
  ],
}));

function editDistance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const swap = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, swap);
    }
    previous = current;
  }
  return previous[b.length];
}

/** How well one typed word matches one indexed word, from 0 (no match) to 4.
 *  A `strict` field (pack sizes) matches whole words, or a number still being typed. */
function matchWord(typed, word, strict = false) {
  if (word === typed) return 4;
  if (strict) return /^\d/.test(typed) && word.startsWith(typed) ? 3 : 0;
  if (word.startsWith(typed)) return 3;
  if (typed.length >= 3 && word.includes(typed)) return 2;
  // Forgive small slips such as "sambar" or "kasuri".
  const allowed = typed.length >= 7 ? 2 : typed.length >= 4 ? 1 : 0;
  return allowed && editDistance(typed, word, allowed) <= allowed ? 1 : 0;
}

export function searchProducts(query) {
  const typed = words(normaliseSizes(query));
  if (typed.length === 0) return [];

  return searchIndex
    .map(({ product, fields }) => {
      const scores = typed.map((term) =>
        Math.max(
          ...fields.map(
            (field) => field.weight * Math.max(...field.words.map((word) => matchWord(term, word, field.strict))),
          ),
        ),
      );
      const matched = scores.every((score) => score > 0);
      return { product, score: matched ? scores.reduce((sum, score) => sum + score, 0) : 0 };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ product }) => product);
}

/* --------------------------------------------------------------- Filters */

/** Reads filters from URL params, ignoring anything the catalogue does not offer. */
export function parseFilters(params) {
  const pick = (name, options) => {
    const value = params.get(name) ?? "";
    return options.some((option) => option === value) ? value : "";
  };
  return {
    category: pick("category", categories.map(({ slug }) => slug)),
    q: (params.get("q") ?? "").slice(0, 60),
    sort: pick("sort", SORTS.map(({ value }) => value)) || DEFAULT_FILTERS.sort,
  };
}

export function filtersToQuery(filters) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value && value !== DEFAULT_FILTERS[name]) params.set(name, value);
  }
  return params.toString();
}

export function filterProducts({ category, q, sort }) {
  const list = (q.trim() ? searchProducts(q) : products).filter(
    (product) => !category || product.categories.includes(category),
  );

  if (sort === "name") return list.toSorted((a, b) => a.name.localeCompare(b.name));
  return list;
}

/* --------------------------------------------------------------- Related */

export const getFeatured = () => products.filter((product) => product.featured);
export const getInCategory = (slug) => products.filter((product) => product.categories.includes(slug));

export function getRelatedProducts(product, limit = 4) {
  const shared = (other) => other.categories.filter((slug) => product.categories.includes(slug)).length;
  return products
    .filter((other) => other.slug !== product.slug)
    .toSorted((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}
