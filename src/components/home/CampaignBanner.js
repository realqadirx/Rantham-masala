import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/common/Logo";

export default function CampaignBanner() {
  return (
    <section
      aria-labelledby="campaign-heading"
      className="on-dark relative overflow-hidden bg-[#122f22] text-cream"
    >
      <div className="relative aspect-[5/4] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/hero/campaign.jpg"
          alt="A brass-handled pan of makhani gravy with whole spices around it"
          fill
          sizes="(min-width: 1024px) 100vw, 200vw"
          quality={82}
          className="object-cover object-[12%_50%] lg:object-left"
        />
      </div>

      <div className="wrap relative pb-16 lg:flex lg:min-h-[44rem] lg:items-center lg:py-20">
        <div className="pt-10 lg:ml-auto lg:w-[38%] lg:pt-0">
          <Logo title="RANTHAM Spices" className="h-auto w-full max-w-52 lg:max-w-60" />
          <h2 id="campaign-heading" className="mt-5 text-[1.7rem] leading-tight text-gold lg:text-[2.1rem]">
            The Authentic Taste of Tradition
          </h2>
          <p className="mt-4 max-w-md text-lead text-cream/90">
            Bring RANTHAM to your customers. Send us your enquiry for trade prices, case sizes and supply
            terms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/enquiry" className="btn btn-gold">
              Send Enquiry
            </Link>
            <Link href="/products" className="btn btn-outline-light">
              View Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
