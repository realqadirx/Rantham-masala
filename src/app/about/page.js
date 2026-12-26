import Image from "next/image";
import Link from "next/link";
import { ArchFrame } from "@/components/common/Arch";
import PageHeader from "@/components/common/PageHeader";
import { EnquirySteps } from "@/components/home/TradeSection";
import { categories } from "@/data/categories";
import { PACK_SIZES, products, sizeList } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    `RANTHAM makes Indian masalas and spice powders in ${sizeList(PACK_SIZES)} packs, supplied to wholesalers, distributors, retailers and food businesses.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About RANTHAM" text="Indian masalas and spice powders from Tohana, Haryana, for the trade and the kitchens it serves." />

      <section aria-labelledby="make-heading" className="section">
        <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="make-heading" className="text-title text-forest">
              A shelf you’ll actually use
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lead">
              <p>
                RANTHAM is an Indian spice brand. Our range has {products.length} products, each in{" "}
                {sizeList(PACK_SIZES)} packs, and every one of them earns its place on a shop shelf.
              </p>
              <p>
                There are blends for the dishes people ask for by name: chana, rajma, sambhar, pav bhaji, shahi
                paneer, dal makhani. There are pure spice powders for cooks who like to season by hand. And
                there are chaat and jaljeera masalas for snacks and summer drinks.
              </p>
              <p>
                We sell to the trade: wholesalers, distributors, retailers and food businesses. Prices and
                supply terms are agreed directly with each buyer.
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md px-3 pt-4 lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <ArchFrame shape="card">
              <Image
                src="/images/story/spice-table.jpg"
                alt="Star anise, cinnamon and dried chillies on a wooden board beside a spice cabinet"
                fill
                sizes="(min-width: 1024px) 36vw, 88vw"
                className="object-cover"
              />
            </ArchFrame>
          </div>
        </div>
      </section>

      <section aria-labelledby="range-heading" className="section bg-white">
        <div className="wrap">
          <h2 id="range-heading" className="text-title text-forest">
            What we make
          </h2>
          <ul className="mt-8 border-b border-sand">
            {categories.map((category) => (
              <li key={category.slug} className="border-t border-sand">
                <Link
                  href={`/category/${category.slug}`}
                  className="group grid items-baseline gap-x-10 gap-y-1 py-5 md:grid-cols-[20rem_1fr_auto]"
                >
                  <span className="font-serif text-[1.5rem] leading-tight text-forest transition-colors group-hover:text-chilli">
                    {category.name}
                  </span>
                  <span className="text-ash">{category.short}</span>
                  <span className="link link-group justify-self-start max-md:mt-2">Explore</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ordering-heading" className="section">
        <div className="wrap">
          <h2 id="ordering-heading" className="text-title text-forest">
            How to buy from us
          </h2>
          <EnquirySteps className="mt-10" />
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/enquiry" className="btn btn-primary">
              Send Enquiry
            </Link>
            <Link href="/story" className="btn btn-outline">
              Read our story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
