import Image from "next/image";
import Link from "next/link";
import { ArchShape } from "@/components/common/Arch";
import AddToEnquiryButton from "@/components/enquiry/AddToEnquiryButton";
import { getProduct, sizeTags } from "@/data/products";

const DEFAULT_SIZES = "(min-width: 1280px) 300px, (min-width: 768px) 31vw, 46vw";

export default function ProductCard({ slug, sizes = DEFAULT_SIZES, eager = false }) {
  const product = getProduct(slug);
  const href = `/product/${slug}`;

  return (
    <article className="group flex h-full flex-col" style={{ "--tint": product.colour }}>
      {/* The product name below is the real link; this one is for pointers only. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/5] overflow-hidden bg-cream-deep"
      >
        <ArchShape shape="tall" filled className="niche absolute inset-x-[7%] top-[5%] h-[95%] w-[86%]" />
        <Image
          src={product.image}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="translate-y-[5%] object-contain transition-transform duration-700 ease-glide group-hover:translate-y-[3%] group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-[1.2rem] leading-tight text-forest sm:text-[1.4rem]">
          <Link href={href} className="transition-colors hover:text-chilli">
            {product.name}
          </Link>
        </h3>
        <p lang="hi" className="mt-0.5 text-[0.95rem] text-gold-deep">
          {product.hindi}
        </p>
        <p className="mt-1.5 leading-snug text-ash max-sm:text-[0.95rem]">{product.short}</p>

        <div className="mt-auto pt-3.5">
          <p className="text-[0.95rem] text-ash">
            <span className="sr-only">Pack sizes: </span>
            <span className="font-semibold text-charcoal tabular-nums">{sizeTags(product.sizes)}</span>
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <AddToEnquiryButton
              slug={slug}
              className="btn btn-forest min-h-11 w-full px-4 sm:w-auto sm:flex-1"
            />
            <Link href={href} className="link whitespace-nowrap">
              View Product
              <span className="sr-only">: {product.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
