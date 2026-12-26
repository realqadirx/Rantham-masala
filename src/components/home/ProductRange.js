import Image from "next/image";
import Link from "next/link";
import { ArchShape } from "@/components/common/Arch";
import SectionHeading from "@/components/common/SectionHeading";
import Tabs from "@/components/common/Tabs";
import AddToEnquiryButton from "@/components/enquiry/AddToEnquiryButton";
import ProductRow from "@/components/products/ProductRow";
import { categories } from "@/data/categories";
import { PACK_SIZES, sizeList } from "@/data/products";
import { getInCategory } from "@/lib/catalog";

/** One product given the full stage, with the rest of the category listed beside it. */
function Showcase({ category, products }) {
  const [lead, ...others] = products;

  return (
    <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.02fr_1fr] xl:gap-x-20">
      <article
        style={{ "--tint": lead.colour }}
        className="group niche-fill relative grid overflow-hidden sm:grid-cols-[1fr_1.05fr]"
      >
        <div className="order-2 flex flex-col p-7 sm:order-1 sm:justify-end sm:pr-0 lg:p-9 lg:pr-0">
          <p lang="hi" className="font-serif text-[1.35rem] text-forest">
            {lead.hindi}
          </p>
          <h3 className="mt-1 text-[2rem] leading-[1.08] text-forest lg:text-[2.4rem]">{lead.name}</h3>
          <p className="mt-3 text-charcoal">{lead.short}</p>
          <p className="mt-4 font-semibold">{sizeList(lead.sizes)} packs · Trade prices on request</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <AddToEnquiryButton slug={lead.slug} className="btn btn-primary" />
            <Link href={`/product/${lead.slug}`} className="btn btn-outline">
              View Product<span className="sr-only">: {lead.name}</span>
            </Link>
          </div>
        </div>
        <div className="relative order-1 min-h-84 sm:order-2 sm:min-h-124">
          <ArchShape
            shape="door"
            filled
            className="absolute inset-x-[5%] top-[6%] h-[94%] w-[90%] text-[color-mix(in_oklab,var(--tint)_44%,var(--color-cream))]"
          />
          <Image
            src={lead.image}
            alt={`A pack of RANTHAM ${lead.name}`}
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 86vw"
            className="origin-bottom scale-[1.12] object-contain object-bottom pb-[4%] max-lg:pt-[8%] transition-transform duration-1000 ease-glide group-hover:scale-[1.16]"
          />
        </div>
      </article>

      <div className="flex flex-col">
        <ul className="grid content-start gap-y-6 max-lg:md:grid-cols-2 max-lg:md:gap-x-10">
          {others.slice(0, 4).map((product) => (
            <li key={product.slug}>
              <ProductRow slug={product.slug} />
            </li>
          ))}
        </ul>
        {products.length > 5 && (
          <Link href={`/category/${category.slug}`} className="link mt-8 self-start">
            All {products.length} {category.name.toLowerCase()}
          </Link>
        )}
      </div>
    </div>
  );
}

export default function ProductRange() {
  return (
    <section aria-labelledby="range-heading" className="section bg-white">
      <div className="wrap">
        <SectionHeading
          id="range-heading"
          title="Our Product Range"
          text={`Every product comes in ${sizeList(PACK_SIZES)} packs. Add products to your enquiry list for trade prices.`}
          link={{ href: "/products", label: "View all products" }}
        />
        <Tabs
          label="Product categories"
          className="mt-7"
          tabs={categories.map((category) => ({
            id: category.slug,
            label: category.name,
            content: <Showcase category={category} products={getInCategory(category.slug)} />,
          }))}
        />
      </div>
    </section>
  );
}
