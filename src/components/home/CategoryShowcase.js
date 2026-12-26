import Image from "next/image";
import Link from "next/link";
import { ArchFrame } from "@/components/common/Arch";
import SectionHeading from "@/components/common/SectionHeading";
import { categories } from "@/data/categories";

export default function CategoryShowcase() {
  return (
    <section id="collections" aria-labelledby="categories-heading" className="section">
      <div className="wrap">
        <SectionHeading
          id="categories-heading"
          title="Our Product Categories"
          text="Dish-specific blends, pure spice powders and tangy chaat and drink masalas: one brand for the whole spice shelf."
        />
      </div>

      {/* A row of arches: side by side on desktop, swipeable on smaller screens. */}
      <ul className="no-scrollbar mx-auto mt-10 flex snap-x snap-mandatory scroll-px-5 gap-7 overflow-x-auto px-5 pt-4 pb-3 sm:gap-9 lg:mt-12 lg:grid lg:w-[min(100%-5rem,84rem)] lg:grid-cols-3 lg:gap-10 lg:overflow-visible lg:px-0 xl:gap-16">
        {categories.map((category) => (
          <li key={category.slug} className="w-[66vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link href={`/category/${category.slug}`} className="group flex h-full flex-col px-2.5 lg:px-0">
              <ArchFrame shape="tall">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 270px, 62vw"
                  className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-107"
                />
              </ArchFrame>
              <h3 className="mt-7 text-[1.4rem] leading-tight text-forest lg:text-[1.3rem] xl:text-[1.5rem]">
                {category.name}
              </h3>
              <p className="mt-2 mb-4 leading-snug text-ash">{category.short}</p>
              <span className="link link-group mt-auto self-start">View products</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
