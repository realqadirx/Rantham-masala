import Image from "next/image";
import Link from "next/link";
import { ChefHat, Store, Truck, Warehouse } from "lucide-react";
import { buyers, enquirySteps } from "@/data/trade";

const ICONS = { ChefHat, Store, Truck, Warehouse };

/** Who we supply, and how an enquiry works. Shared by the home page and /wholesale. */
export function BuyerList({ className = "" }) {
  return (
    <ul className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${className}`}>
      {buyers.map(({ icon, title, text }) => {
        const Icon = ICONS[icon];
        return (
          <li key={title} className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream-deep text-forest ring-1 ring-gold">
              <Icon aria-hidden="true" className="size-5.5" />
            </span>
            <div>
              <h3 className="text-[1.3rem] leading-tight text-forest">{title}</h3>
              <p className="mt-1 leading-snug text-ash">{text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function EnquirySteps({ className = "" }) {
  return (
    <ol className={`grid gap-x-12 gap-y-9 md:grid-cols-3 ${className}`}>
      {enquirySteps.map((step, index) => (
        <li key={step.title} className="double-rule pt-5">
          <h3 className="text-[1.5rem] text-forest">
            <span className="mr-2.5 text-gold-deep">{index + 1}</span>
            {step.title}
          </h3>
          <p className="mt-2">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function TradeSection() {
  return (
    <section aria-labelledby="trade-heading" className="section">
      <div className="wrap">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="trade-heading" className="text-title text-forest">
              Who we supply
            </h2>
            <p className="mt-4 max-w-2xl text-lead text-ash">
              RANTHAM works with businesses that buy in bulk. Whatever the size of your order, the first step
              is the same: send us an enquiry.
            </p>
            <BuyerList className="mt-10" />
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/enquiry" className="btn btn-primary">
                Send Enquiry
              </Link>
              <Link href="/wholesale" className="btn btn-outline">
                Wholesale & distribution
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-lg lg:col-span-5 lg:max-w-none">
            <Image
              src="/images/range/full-range-angle.jpg"
              alt="Sixteen RANTHAM 100 g masala and spice packs arranged in a circle"
              fill
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-20 lg:mt-24">
          <h2 className="text-heading text-forest">How a trade enquiry works</h2>
          <EnquirySteps className="mt-8" />
        </div>
      </div>
    </section>
  );
}
