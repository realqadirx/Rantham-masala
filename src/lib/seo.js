import { isPlaceholder, site } from "@/data/site";

const absolute = (path) => new URL(path, site.url).toString();

/** Title, description, canonical URL and share tags for one page. */
export function pageMetadata({ title, description, path, image, type = "website", noindex = false }) {
  const images = [image ?? "/images/share-rantham.jpg"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title ?? `${site.name}: ${site.tagline}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type,
      images,
    },
    twitter: { card: "summary_large_image", images },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

/* --------------------------------------------------- Structured data */

export function organizationJsonLd() {
  const { contact, social } = site;
  const links = social.map(({ url }) => url).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: absolute("/apple-icon.png"),
    slogan: site.tagline,
    ...(links.length > 0 && { sameAs: links }),
    ...(!isPlaceholder(contact.phone) && { telephone: contact.phone }),
    ...(!isPlaceholder(contact.email) && { email: contact.email }),
  };
}

export const breadcrumbJsonLd = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ label, href }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: label,
    ...(href && { item: absolute(href) }),
  })),
});

// No offers: the site shows no prices, and prices are quoted per enquiry.
export function productJsonLd(product, details) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${site.name} ${product.name}`,
    description: details.description[0],
    image: absolute(product.image),
    brand: { "@type": "Brand", name: site.name },
    url: absolute(`/product/${product.slug}`),
    size: product.sizes.map(({ label }) => label),
  };
}

export const recipeJsonLd = (recipe, mealName) => ({
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: recipe.title,
  description: recipe.short,
  image: absolute(recipe.image),
  author: { "@type": "Organization", name: site.name },
  recipeCuisine: "Indian",
  recipeCategory: mealName,
  recipeYield: `${recipe.serves} servings`,
  prepTime: `PT${recipe.prep}M`,
  cookTime: `PT${recipe.cook}M`,
  totalTime: `PT${recipe.prep + recipe.cook}M`,
  recipeIngredient: recipe.ingredients.flatMap(({ items }) => items),
  recipeInstructions: recipe.steps.map((text) => ({ "@type": "HowToStep", text })),
});

export const articleJsonLd = (article) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.short,
  image: absolute(article.image),
  author: { "@type": "Organization", name: site.name },
  publisher: { "@type": "Organization", name: site.name },
});

export const faqJsonLd = (questions) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
