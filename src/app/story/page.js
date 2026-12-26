import Image from "next/image";
import Link from "next/link";
import { ArchFrame } from "@/components/common/Arch";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { milestones } from "@/data/story";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "Rooted in tradition, crafted for every kitchen. The everyday habits of Indian cooking behind RANTHAM.",
  path: "/story",
  image: "/images/story/grinding-turmeric.jpg",
});

export default function StoryPage() {
  return (
    <article>
      <div className="wrap pt-5 lg:pt-7">
        <Breadcrumbs trail={[{ label: "Our Story" }]} />
        <h1 className="mt-6 max-w-5xl text-display text-forest lg:mt-10">
          Rooted in Tradition, Crafted for Every Kitchen
        </h1>
      </div>

      <div className="relative mt-10 aspect-[4/3] overflow-hidden sm:aspect-[2/1] lg:mt-14 lg:aspect-[21/9]">
        <Image
          src="/images/story/grinding-turmeric.jpg"
          alt="Hands grinding turmeric on a stone slab"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="drift scale-110 object-cover"
        />
      </div>

      <div className="section wrap grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <p className="font-serif text-[1.6rem] leading-snug text-forest lg:col-span-5 lg:text-[2.1rem]">
          Nobody in an Indian kitchen says “one and a half teaspoons”. They say “andaaz se”: by feel.
        </p>
        <div className="max-w-2xl space-y-5 text-lead lg:col-span-6 lg:col-start-7">
          <p>
            That feel gets handed down sideways. You stand next to someone at the stove. You learn the colour
            an onion should reach, the sound of cumin when the oil is ready, the moment a masala stops smelling
            raw. Nobody writes it down.
          </p>
          <p>
            RANTHAM starts there. We think a spice should support what you already know, and make it easier to
            learn the parts you don’t.
          </p>
          <p>
            So our blends are built around real dishes, and our packs are named plainly. You shouldn’t need a
            glossary to make dinner.
          </p>
        </div>
      </div>

      <section aria-labelledby="kitchen-heading" className="scallop-top scallop-bottom on-dark my-3 bg-forest text-cream">
        <div className="jaali section">
          <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
            <div className="mx-auto w-full max-w-md px-3 pt-4 lg:col-span-5 lg:max-w-none">
              <ArchFrame shape="card">
                <Image
                  src="/images/story/stone-mortar.jpg"
                  alt="Hands grinding spices in a stone mortar"
                  fill
                  sizes="(min-width: 1024px) 36vw, 88vw"
                  className="object-cover object-top"
                />
              </ArchFrame>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 id="kitchen-heading" className="text-title">
                Old habits, weeknight pace
              </h2>
              <div className="mt-6 max-w-xl space-y-5 text-lead text-cream/90">
                <p>
                  Roasting and pounding your own masala is a lovely way to spend a Sunday. On a Tuesday, with
                  rice on one burner and homework at the table, you need something ready.
                </p>
                <p>
                  That’s what our blends are for: a masala that’s ready when the cook isn’t, in a pack that’s easy
                  to find on the shelf.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/category/blended-spices" className="btn btn-gold">
                  View Blended Masalas
                </Link>
                <Link href="/category/pure-spices" className="btn btn-outline-light">
                  View Pure Spice Powders
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {milestones.length > 0 && (
        <section aria-labelledby="timeline-heading" className="section">
          <div className="wrap">
            <h2 id="timeline-heading" className="text-title text-forest">
              How we got here
            </h2>
            <ol className="mt-10 border-b border-sand">
              {milestones.map(({ year, title, text }) => (
                <li key={year} className="grid gap-x-10 gap-y-1 border-t border-sand py-6 md:grid-cols-[8rem_1fr]">
                  <p className="font-serif text-[1.7rem] leading-none text-gold-deep">{year}</p>
                  <div>
                    <h3 className="text-[1.4rem] text-forest">{title}</h3>
                    <p className="mt-1.5 max-w-2xl">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap text-center">
          <p className="mx-auto max-w-3xl font-serif text-[1.7rem] leading-snug text-forest lg:text-[2.4rem]">
            The best compliment for a masala is an empty pot.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/recipes" className="btn btn-primary">
              Find a recipe
            </Link>
            <Link href="/quality" className="btn btn-outline">
              How we think about quality
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
