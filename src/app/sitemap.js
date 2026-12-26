import { categories } from "@/data/categories";
import { articles } from "@/data/journal";
import { products } from "@/data/products";
import { recipes } from "@/data/recipes";
import { site } from "@/data/site";

const pages = [
  "/",
  "/products",
  "/wholesale",
  "/enquiry",
  "/about",
  "/story",
  "/quality",
  "/recipes",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
];

export default function sitemap() {
  return [
    ...pages,
    ...categories.map(({ slug }) => `/category/${slug}`),
    ...products.map(({ slug }) => `/product/${slug}`),
    ...recipes.map(({ slug }) => `/recipes/${slug}`),
    ...articles.map(({ slug }) => `/journal/${slug}`),
  ].map((path) => ({ url: new URL(path, site.url).toString() }));
}
