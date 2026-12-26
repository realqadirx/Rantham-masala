import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { BuyerList, EnquirySteps } from "@/components/home/TradeSection";
import { categories } from "@/data/categories";
import { PACK_SIZES, products, sizeList } from "@/data/products";
import { isPlaceholder, trade } from "@/data/site";
import { getInCategory } from "@/lib/catalog";
import { cartonSizeText } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wholesale & Distribution",
  description:
    "Stock or distribute RANTHAM masalas. Trade supply for wholesalers, distributors, retailers, supermarkets and food businesses. Send an enquiry for prices and terms.",
  path: "/wholesale",
  image: "/images/range/full-range.jpg",
});

const orConfirmed = (value, show) =>
  value === null || isPlaceholder(String(value)) ? "Confirmed with your quotation" : show(value);

export default function WholesalePage() {
  const everySize = products.every(({ sizes }) => sizes.length === PACK_SIZES.length);
  const terms = [
    ["Range", `${products.length} products in ${categories.length} categories`],
    ["Pack sizes", `${sizeList(PACK_SIZES)}${everySize ? " for every product" : ""}`],
    ["Case size", cartonSizeText(PACK_SIZES) ?? "Confirmed with your quotation"],
    ["Minimum order", orConfirmed(trade.minimumOrder, (minimum) => minimum)],
    ["Prices", "Quoted per enquiry, by volume and location"],
  ];

  return (
    <>
      <PageHeader
        title="Wholesale & distribution"
        text="RANTHAM supplies businesses that buy in bulk. Send us an enquiry and we’ll reply with trade prices, case sizes and supply terms."
        trail={[{ label: "Wholesale" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/enquiry" className="btn btn-primary">
            Send Enquiry
          </Link>
          <Link href="/products" className="btn btn-outline">
            View Products
          </Link>
        </div>
      </PageHeader>

      <section aria-labelledby="who-heading" className="section">
        <div className="wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="who-heading" className="text-title text-forest">
              Who we supply
            </h2>
            <BuyerList className="mt-10" />
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-lg lg:col-span-5 lg:max-w-none">
            <Image
              src="/images/range/full-range.jpg"
              alt="Sixteen RANTHAM 100 g masala and spice packs arranged in a circle"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="terms-heading" className="section bg-white">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="terms-heading" className="text-title text-forest">
              At a glance
            </h2>
            <dl className="mt-8 border-b border-sand">
              {terms.map(([label, value]) => (
                <div key={label} className="grid gap-x-8 gap-y-1 border-t border-sand py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-semibold text-forest">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-title text-forest">The range</h2>
            <ul className="mt-8 space-y-7">
              {categories.map((category) => (
                <li key={category.slug}>
                  <h3 className="text-[1.35rem] text-forest">
                    <Link href={`/category/${category.slug}`} className="transition-colors hover:text-chilli">
                      {category.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-ash">
                    {getInCategory(category.slug)
                      .map(({ name }) => name)
                      .join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="section">
        <div className="wrap">
          <h2 id="how-heading" className="text-title text-forest">
            How a trade enquiry works
          </h2>
          <EnquirySteps className="mt-10" />
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/enquiry" className="btn btn-primary">
              Send Enquiry
            </Link>
            <Link href="/faq" className="btn btn-outline">
              Trade FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
