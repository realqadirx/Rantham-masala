import Link from "next/link";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import JsonLd from "@/components/common/JsonLd";
import SectionHeading from "@/components/common/SectionHeading";
import ProductCard from "@/components/products/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import ProductPurchase from "@/components/products/ProductPurchase";
import RecipeCard from "@/components/recipes/RecipeCard";
import { getCategory } from "@/data/categories";
import { productDetails } from "@/data/product-details";
import { getProduct, products, sizeList } from "@/data/products";
import { isPlaceholder, trade } from "@/data/site";
import { cartonSizeText } from "@/lib/enquiry";
import { getRecipesUsing } from "@/data/recipes";
import { getRelatedProducts } from "@/lib/catalog";
import { pageMetadata, productJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const product = getProduct((await params).slug);
  return pageMetadata({
    title: product.name,
    description: `${product.short} Available in ${sizeList(product.sizes)} packs. Send a trade enquiry for wholesale prices.`,
    path: `/product/${product.slug}`,
    image: product.image,
  });
}

const confirmed = (value, show) => (value === null || isPlaceholder(String(value)) ? "Confirmed with your quote" : show(value));

function tradeFacts(product) {
  return [
    [product.sizes.length > 1 ? "Pack sizes" : "Pack size", sizeList(product.sizes)],
    ["Case size", cartonSizeText(product.sizes) ?? "Confirmed with your quote"],
    ["Minimum order", confirmed(trade.minimumOrder, (minimum) => minimum)],
    ["Price", "On request"],
  ];
}

function Detail({ title, children }) {
  return (
    <section className="border-t border-sand py-6">
      <h3 className="text-[1.35rem] text-forest">{title}</h3>
      <div className="mt-2 text-charcoal">{children}</div>
    </section>
  );
}

export default async function ProductPage({ params }) {
  const product = getProduct((await params).slug);
  const details = productDetails[product.slug];
  const category = getCategory(product.categories[0]);
  const recipes = getRecipesUsing(product.slug).slice(0, 3);

  const images = [
    { src: product.image, alt: `A pack of RANTHAM ${product.name}` },
    { src: product.imageFlat, alt: `The front of the RANTHAM ${product.name} pack` },
  ];

  return (
    <div style={{ "--tint": product.colour }}>
      <JsonLd data={productJsonLd(product, details)} />

      <div className="wrap pt-5 pb-16 lg:pt-7 lg:pb-24">
        <Breadcrumbs
          trail={[
            { label: "Products", href: "/products" },
            { label: category.name, href: `/category/${category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="mt-5 grid gap-x-16 gap-y-9 lg:mt-7 lg:grid-cols-[1.08fr_1fr] xl:gap-x-24">
          <ProductGallery images={images} name={product.name} />

          <div className="lg:pt-6">
            <p lang="hi" className="font-serif text-[1.5rem] text-gold-deep">
              {product.hindi}
            </p>
            <h1 className="mt-1 text-title text-forest lg:text-[3.6rem]">{product.name}</h1>
            <p className="mt-4 text-lead text-ash">{product.short}</p>
            <div className="double-rule mt-7 pt-7">
              <ProductPurchase slug={product.slug} />
            </div>
            <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 bg-cream-deep px-5 py-4">
              {tradeFacts(product).map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="font-semibold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-ash">
              Wholesaler, distributor or retailer? Prices depend on volume and location, so we quote each
              enquiry.{" "}
              <Link href="/wholesale" className="font-semibold text-forest underline decoration-gold underline-offset-4 hover:text-chilli">
                How trade supply works
              </Link>
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="about-heading" className="section bg-white">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.08fr] xl:gap-x-24">
          <div>
            <h2 id="about-heading" className="text-title text-forest">
              About {product.name}
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lead">
              {details.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="border-b border-sand">
            <Detail title="Ingredients">
              <p>{details.ingredients}</p>
              {!details.ingredientsConfirmed && (
                <p className="mt-2 text-ash">
                  The full ingredient and allergen list is on the pack. If you have an allergy,{" "}
                  <Link href="/contact" className="link">
                    ask us
                  </Link>{" "}
                  for the specification.
                </p>
              )}
            </Detail>
            <Detail title="Taste and aroma">
              <p>{details.taste}</p>
            </Detail>
            <Detail title="Recommended uses">
              <ul className="list-disc space-y-1 pl-5 marker:text-gold-deep">
                {details.uses.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
            </Detail>
            {details.processing && (
              <Detail title="How it’s made">
                <p>{details.processing}</p>
              </Detail>
            )}
            <Detail title="Storage">
              <p>{details.storage}</p>
            </Detail>
            {details.nutrition && (
              <Detail title="Nutritional information">
                <table className="w-full max-w-sm">
                  <caption className="mb-2 text-left text-ash">Per {details.nutrition.per}</caption>
                  <tbody>
                    {details.nutrition.rows.map(([label, amount]) => (
                      <tr key={label} className="border-b border-sand">
                        <th scope="row" className="py-1.5 text-left font-normal">
                          {label}
                        </th>
                        <td className="py-1.5 text-right tabular-nums">{amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Detail>
            )}
          </div>
        </div>
      </section>

      {recipes.length > 0 && (
        <section aria-labelledby="recipes-heading" className="section">
          <div className="wrap">
            <SectionHeading id="recipes-heading" title={`Cook with ${product.name}`} />
            <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {recipes.map((recipe) => (
                <li key={recipe.slug}>
                  <RecipeCard recipe={recipe} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="related-heading" className="section bg-white">
        <div className="wrap">
          <SectionHeading
            id="related-heading"
            title="More from the range"
            link={{ href: `/category/${category.slug}`, label: `More ${category.name}` }}
          />
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
            {getRelatedProducts(product).map((related) => (
              <li key={related.slug}>
                <ProductCard slug={related.slug} sizes="(min-width: 1024px) 23vw, 46vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
