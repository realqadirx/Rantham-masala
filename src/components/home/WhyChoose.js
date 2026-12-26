import Image from "next/image";
import Link from "next/link";
import { ArchShape } from "@/components/common/Arch";
import { reasons } from "@/data/quality";

function Reason({ title, text, side }) {
  return (
    <li className={`border-t border-gold/45 pt-5 ${side === "left" ? "lg:text-right" : ""}`}>
      <h3 className="text-[1.4rem] leading-tight text-gold lg:text-[1.55rem]">{title}</h3>
      <p className="mt-2.5 text-cream/85">{text}</p>
    </li>
  );
}

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="why-heading"
      className="scallop-top scallop-bottom on-dark my-3 bg-forest text-cream"
    >
      <div className="jaali section">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="why-heading" className="text-title">
              Why Choose RANTHAM?
            </h2>
            <p className="mt-4 text-lead text-cream/85">
              What makes RANTHAM easy to stock, and easy for your customers to come back to.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-x-14 gap-y-12 lg:mt-16 lg:grid-cols-[1fr_minmax(0,24rem)_1fr] xl:gap-x-20">
            <ul className="order-2 grid gap-9 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-14">
              {reasons.slice(0, 2).map((reason) => (
                <Reason key={reason.title} {...reason} side="left" />
              ))}
            </ul>

            <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[17rem] lg:order-2 lg:max-w-none">
              <ArchShape filled className="absolute inset-0 size-full text-forest-deep" />
              <ArchShape className="absolute inset-0 size-full text-gold" />
              <Image
                src="/images/products/kitchen-king-masala-angle.webp"
                alt="A pack of RANTHAM Kitchen King Masala"
                fill
                sizes="(min-width: 1024px) 384px, 272px"
                className="translate-y-[4%] object-contain"
              />
            </div>

            <ul className="order-3 grid gap-9 sm:grid-cols-2 lg:grid-cols-1 lg:gap-14">
              {reasons.slice(2).map((reason) => (
                <Reason key={reason.title} {...reason} side="right" />
              ))}
            </ul>
          </div>

          <p className="mt-12 text-center lg:mt-14">
            <Link href="/quality" className="link link-light">
              How we think about quality
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
