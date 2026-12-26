import Image from "next/image";
import Link from "next/link";
import AddToEnquiryButton from "@/components/enquiry/AddToEnquiryButton";
import { getProduct, sizeTags } from "@/data/products";

/** A compact product line: small pack, name, pack sizes and a quick enquiry button. */
export default function ProductRow({ slug }) {
  const product = getProduct(slug);

  return (
    <article className="group flex items-center gap-4 sm:gap-5" style={{ "--tint": product.colour }}>
      <Link
        href={`/product/${slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="niche-fill relative h-30 w-24 shrink-0 overflow-hidden sm:h-36 sm:w-29"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="120px"
          className="scale-110 object-contain transition-transform duration-500 ease-glide group-hover:scale-[1.17]"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <h3 className="text-[1.2rem] leading-tight text-forest sm:text-[1.3rem]">
          <Link href={`/product/${slug}`} className="transition-colors hover:text-chilli">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[1rem] leading-snug text-ash">{product.short}</p>
        <p className="mt-2 text-[0.95rem] font-semibold text-charcoal tabular-nums">
          <span className="sr-only">Pack sizes: </span>
          {sizeTags(product.sizes)}
        </p>
      </div>
      <AddToEnquiryButton
        slug={slug}
        iconOnly
        className="grid size-11 shrink-0 place-items-center border border-forest text-forest transition-colors hover:bg-forest hover:text-cream"
      />
    </article>
  );
}
