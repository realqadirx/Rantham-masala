import Image from "next/image";
import Link from "next/link";
import RecipeFacts from "./RecipeFacts";

export default function RecipeCard({ recipe, sizes = "(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" }) {
  return (
    <article className="group">
      <Link href={`/recipes/${recipe.slug}`} className="block">
        <div className="relative aspect-[3/2] overflow-hidden bg-cream-deep">
          <Image
            src={recipe.image}
            alt={recipe.imageAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-105"
          />
        </div>
        <h3 className="mt-5 text-[1.45rem] leading-tight text-forest transition-colors group-hover:text-chilli lg:text-[1.6rem]">
          {recipe.title}
        </h3>
        <p className="mt-1.5 leading-snug text-ash">{recipe.short}</p>
        <RecipeFacts recipe={recipe} className="mt-3 text-[1rem]" />
      </Link>
    </article>
  );
}
