import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import JsonLd from "@/components/common/JsonLd";
import SectionHeading from "@/components/common/SectionHeading";
import ProductRow from "@/components/products/ProductRow";
import RecipeCard from "@/components/recipes/RecipeCard";
import RecipeFacts from "@/components/recipes/RecipeFacts";
import { getMealName, getRecipe, recipes } from "@/data/recipes";
import { pageMetadata, recipeJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => recipes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const recipe = getRecipe((await params).slug);
  return pageMetadata({
    title: `${recipe.title} Recipe`,
    description: recipe.short,
    path: `/recipes/${recipe.slug}`,
    image: recipe.image,
    type: "article",
  });
}

export default async function RecipePage({ params }) {
  const recipe = getRecipe((await params).slug);
  const meal = getMealName(recipe.meal);
  const others = recipes
    .filter(({ slug }) => slug !== recipe.slug)
    .toSorted((a, b) => Number(b.meal === recipe.meal) - Number(a.meal === recipe.meal))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={recipeJsonLd(recipe, meal)} />
      <article>
        <header className="wrap grid items-center gap-x-16 gap-y-9 pt-5 pb-14 lg:grid-cols-[1fr_1.25fr] lg:pt-7 lg:pb-20">
          <div>
            <Breadcrumbs
              trail={[
                { label: "Recipes & Journal", href: "/recipes" },
                { label: meal, href: `/recipes#${recipe.meal}` },
                { label: recipe.title },
              ]}
            />
            <h1 className="mt-7 text-title text-forest lg:mt-12 lg:text-[4rem]">{recipe.title}</h1>
            <p className="mt-4 max-w-lg text-lead text-ash">{recipe.short}</p>
            <RecipeFacts recipe={recipe} full className="double-rule mt-7 max-w-lg pt-6" />
          </div>
          <div className="relative aspect-[3/2] overflow-hidden bg-cream-deep">
            <Image
              src={recipe.image}
              alt={recipe.imageAlt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 92vw"
              quality={82}
              className="object-cover"
            />
          </div>
        </header>

        <div className="bg-white">
          <div className="section wrap grid items-start gap-x-20 gap-y-14 lg:grid-cols-[22rem_1fr]">
            <section aria-labelledby="ingredients-heading" className="stick">
              <h2 id="ingredients-heading" className="text-heading text-forest">
                Ingredients
              </h2>
              {recipe.ingredients.map(({ group, items }) => (
                <div key={group ?? "all"} className="mt-5">
                  {group && <h3 className="font-sans text-[1.05rem] font-semibold">{group}</h3>}
                  <ul className="mt-1">
                    {items.map((item) => (
                      <li key={item} className="border-b border-sand py-2.5 leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section aria-labelledby="method-heading">
              <h2 id="method-heading" className="text-heading text-forest">
                Method
              </h2>
              <ol className="mt-6 max-w-2xl space-y-7">
                {recipe.steps.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2.75rem_1fr] text-lead">
                    <span aria-hidden="true" className="font-serif text-[1.8rem] leading-tight text-gold-deep">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <aside className="mt-10 max-w-2xl bg-cream-deep p-6 sm:p-8">
                <h3 className="text-[1.4rem] text-forest">A tip before you start</h3>
                <p className="mt-2 text-lead">{recipe.tip}</p>
              </aside>
            </section>
          </div>
        </div>
      </article>

{recipe.uses.length > 0 && (
      <section aria-labelledby="products-heading" className="section">
        <div className="wrap">
          <SectionHeading
            id="products-heading"
            title="Spices for this recipe"
            link={{ href: "/products", label: "View all products" }}
          />
          <ul className="mt-9 grid gap-x-16 gap-y-7 lg:grid-cols-2">
            {recipe.uses.map((slug) => (
              <li key={slug}>
                <ProductRow slug={slug} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      <section aria-labelledby="more-heading" className="section bg-white">
        <div className="wrap">
          <h2 id="more-heading" className="text-title text-forest">
            More to cook
          </h2>
          <ul className="mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug} className="sm:max-lg:last:hidden">
                <RecipeCard recipe={other} />
              </li>
            ))}
          </ul>
          <Link href="/recipes" className="btn btn-outline mt-11">
            All recipes
          </Link>
        </div>
      </section>
    </>
  );
}
