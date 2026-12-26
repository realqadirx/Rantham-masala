import Image from "next/image";
import Link from "next/link";
import { ArchFrame } from "@/components/common/Arch";

export default function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="section">
      <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="relative mx-auto w-full max-w-md pt-3 pr-14 pl-3 lg:col-span-5 lg:max-w-none lg:pr-20">
          <ArchFrame shape="card" className="reveal">
            <Image
              src="/images/story/grinding-turmeric-tall.jpg"
              alt="Hands grinding turmeric on a stone slab"
              fill
              sizes="(min-width: 1024px) 34vw, 80vw"
              className="object-cover"
            />
          </ArchFrame>
          <div className="absolute right-0 -bottom-8 aspect-square w-[42%] border-6 border-cream">
            <Image
              src="/images/story/spoons-of-spice.jpg"
              alt="Spoons filled with ground spices"
              fill
              sizes="(min-width: 1024px) 15vw, 36vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="max-lg:pt-4 lg:col-span-6 lg:col-start-7">
          <h2 id="story-heading" className="text-title text-forest">
            Rooted in Tradition, Crafted for Every Kitchen
          </h2>
          <p className="mt-6 font-serif text-[1.3rem] leading-snug text-charcoal lg:text-[1.5rem]">
            In most Indian homes, you smell dinner before you hear what it is.
          </p>
          <div className="mt-5 max-w-xl space-y-4 text-lead text-ash">
            <p>
              Cumin meeting hot oil. Cardamom cracked under a thumb. Someone calling out for a little
              more haldi. Those small moments are where RANTHAM begins.
            </p>
            <p>
              We keep the range close to how people cook: blends for the dishes families come back to,
              and pure spice powders for everyday pots. That’s what makes it easy to sell.
            </p>
          </div>
          <Link href="/story" className="btn btn-forest mt-8">
            Know Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
