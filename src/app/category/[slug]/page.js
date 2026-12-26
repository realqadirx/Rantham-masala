import Image from "next/image";
import Link from "next/link";
import { ArchFrame } from "@/components/common/Arch";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import SectionHeading from "@/components/common/SectionHeading";
import ShopExplorer from "@/components/products/ShopExplorer";
import RecipeCard from "@/components/recipes/RecipeCard";
import { categories, getCategory } from "@/data/categories";
import { getRecipe } from "@/data/recipes";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const category = getCategory((await params).slug);
  return pageMetadata({
    title: category.name,
    description: category.intro,
    path: `/category/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoryPage({ params }) {
  const category = getCategory((await params).slug);
  const others = categories.filter(({ slug }) => slug !== category.slug);

  return (
    <>
      <section className="on-dark overflow-hidden bg-forest text-cream">
        <div className="jaali">
          <div className="wrap grid items-end gap-x-16 md:grid-cols-[1fr_minmax(0,20rem)] lg:grid-cols-[1fr_minmax(0,25rem)]">
            <div className="self-center pt-5 pb-10 md:pb-14 lg:pt-8">
              <Breadcrumbs
                trail={[{ label: "Products", href: "/products" }, { label: category.name }]}
                className="[&_a:hover]:text-gold [&_ol]:text-cream/75 [&_span]:text-cream"
              />
              <h1 className="mt-7 text-title lg:mt-12 lg:text-[4rem]">{category.name}</h1>
              <p className="mt-5 max-w-xl text-lead text-cream/90">{category.intro}</p>
            </div>
            <div className="px-3 pt-4 max-md:mx-auto max-md:w-[72%] md:pt-12">
              <ArchFrame shape="card" className="-mb-3">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 70vw"
                  className="object-cover"
                />
              </ArchFrame>
            </div>
          </div>
        </div>
      </section>

      <ShopExplorer category={category.slug} />

      <section aria-labelledby="recipes-heading" className="section bg-white">
        <div className="wrap">
          <SectionHeading
            id="recipes-heading"
            title="Cook with them"
            link={{ href: "/recipes", label: "All recipes" }}
          />
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {category.recipes.map((slug) => (
              <li key={slug} className="sm:max-lg:last:hidden">
                <RecipeCard recipe={getRecipe(slug)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="section">
        <div className="wrap">
          <SectionHeading id="related-heading" title="More categories" />
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug} className="border-t border-sand">
                <Link href={`/category/${other.slug}`} className="group flex items-center gap-5 py-5">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-full">
                    <Image src={other.image} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-serif text-[1.4rem] leading-tight text-forest transition-colors group-hover:text-chilli">
                      {other.name}
                    </span>
                    <span className="mt-1 block leading-snug text-ash">{other.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
