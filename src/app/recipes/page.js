import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import RecipeCard from "@/components/recipes/RecipeCard";
import RecipeFacts from "@/components/recipes/RecipeFacts";
import { articles } from "@/data/journal";
import { getRecipesByMeal, meals } from "@/data/recipes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Recipes & Journal",
  description:
    "Indian recipes for breakfast, lunch, dinner and snacks, with notes on storing, blooming and grinding spices.",
  path: "/recipes",
  image: "/images/recipes/vegetable-dum-biryani.jpg",
});

/** The first recipe of a meal, shown large. */
function LeadRecipe({ recipe, eager }) {
  return (
    <article className="group h-full">
      <Link href={`/recipes/${recipe.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[3/2] overflow-hidden bg-cream-deep lg:aspect-auto lg:min-h-96 lg:flex-1">
          <Image
            src={recipe.image}
            alt={recipe.imageAlt}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 56vw, 92vw"
            className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-103"
          />
        </div>
        <h3 className="mt-5 text-[1.7rem] leading-tight text-forest transition-colors group-hover:text-chilli lg:text-[2.2rem]">
          {recipe.title}
        </h3>
        <p className="mt-2 text-lead text-ash">{recipe.short}</p>
        <RecipeFacts recipe={recipe} className="mt-3" />
      </Link>
    </article>
  );
}

function MealSection({ meal, flipped, first }) {
  const [lead, ...rest] = getRecipesByMeal(meal.slug);
  return (
    <section id={meal.slug} aria-labelledby={`${meal.slug}-heading`} className="section border-b border-sand">
      <div className="wrap">
        <h2 id={`${meal.slug}-heading`} className="text-title text-forest">
          {meal.name}
        </h2>
        <p className="mt-2 text-lead text-ash">{meal.blurb}</p>
        <div className={`mt-9 grid gap-x-10 gap-y-11 ${flipped ? "lg:grid-cols-[1fr_1.75fr]" : "lg:grid-cols-[1.75fr_1fr]"}`}>
          <div className={flipped ? "lg:order-2" : ""}>
            <LeadRecipe recipe={lead} eager={first} />
          </div>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((recipe) => (
              <li key={recipe.slug}>
                <RecipeCard recipe={recipe} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" />
              </li>
            ))}
          </ul>
        </div>
        {rest.length > 2 && (
          <ul className="mt-11 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(2).map((recipe) => (
              <li key={recipe.slug}>
                <RecipeCard recipe={recipe} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function RecipesPage() {
  return (
    <>
      <PageHeader title="Recipes & Journal" text="Dishes we’d happily cook tonight, and a few notes on getting more out of your spices.">
        <nav aria-label="On this page" className="no-scrollbar -mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          {[...meals, { slug: "journal", name: "Journal" }].map(({ slug, name }) => (
            <a
              key={slug}
              href={`#${slug}`}
              className="flex min-h-11 shrink-0 items-center border border-sand bg-white px-5 transition-colors hover:border-forest hover:text-forest"
            >
              {name}
            </a>
          ))}
        </nav>
      </PageHeader>

      {meals.map((meal, index) => (
        <MealSection key={meal.slug} meal={meal} flipped={index % 2 === 1} first={index === 0} />
      ))}

      <section id="journal" aria-labelledby="journal-heading" className="section bg-white">
        <div className="wrap">
          <h2 id="journal-heading" className="text-title text-forest">
            Kitchen journal
          </h2>
          <p className="mt-2 text-lead text-ash">Short reads for while the dal simmers.</p>
          <ul className="mt-8 border-b border-sand">
            {articles.map((article) => (
              <li key={article.slug} className="border-t border-sand">
                <Link href={`/journal/${article.slug}`} className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 py-6 sm:grid-cols-[13rem_1fr] sm:gap-10">
                  <span className="relative aspect-square overflow-hidden bg-cream-deep sm:aspect-[3/2]">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 208px, 104px"
                      className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-105"
                    />
                  </span>
                  <span>
                    <span className="block font-serif text-[1.3rem] leading-tight text-forest transition-colors group-hover:text-chilli sm:text-[1.7rem]">
                      {article.title}
                    </span>
                    <span className="mt-2 hidden max-w-2xl text-ash sm:block">{article.short}</span>
                    <span className="mt-2 block text-[1rem] text-gold-deep">
                      {article.topic}, {article.minutes} min read
                    </span>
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
