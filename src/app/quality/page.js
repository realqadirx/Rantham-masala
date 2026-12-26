import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { homeTests, labelChecks, reasons, verified } from "@/data/quality";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Quality",
  description:
    "What RANTHAM pays attention to, what to look for on a spice label, and three checks you can do at home with a glass of water.",
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <PageHeader
        title="Our quality"
        text="What we pay attention to, and how you can check any spice for yourself."
      />

      <section aria-labelledby="attention-heading" className="section">
        <div className="wrap grid items-start gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="stick lg:col-span-5">
            <h2 id="attention-heading" className="text-title text-forest">
              What we pay attention to
            </h2>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-cream-deep">
              <Image
                src="/images/story/spoons-of-spice.jpg"
                alt="Spoons of whole and ground spices on a dark wooden table"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
          <dl className="border-b border-sand lg:col-span-6 lg:col-start-7">
            {reasons.map(({ title, text }) => (
              <div key={title} className="border-t border-sand py-7">
                <dt className="font-serif text-[1.6rem] leading-tight text-forest">{title}</dt>
                <dd className="mt-2 text-lead">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {verified.length > 0 && (
        <section aria-labelledby="documents-heading" className="section bg-white">
          <div className="wrap">
            <h2 id="documents-heading" className="text-title text-forest">
              Licences and certificates
            </h2>
            <ul className="mt-8 border-b border-sand">
              {verified.map(({ title, text, href }) => (
                <li key={title} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-sand py-5">
                  <h3 className="text-[1.4rem] text-forest">{title}</h3>
                  <p>{text}</p>
                  {href && (
                    <a href={href} className="link">
                      View document
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="tests-heading" className="scallop-top scallop-bottom on-dark my-3 bg-forest text-cream">
        <div className="jaali section">
          <div className="wrap">
            <h2 id="tests-heading" className="text-title">
              Three checks with a glass of water
            </h2>
            <p className="mt-4 max-w-2xl text-lead text-cream/90">
              These work on any brand, ours included. They come from India’s food safety authority.
            </p>
            <ul className="mt-11 grid gap-x-12 gap-y-9 md:grid-cols-3">
              {homeTests.items.map(({ spice, method, look }) => (
                <li key={spice} className="border-t border-gold/60 pt-5">
                  <h3 className="text-[1.55rem] text-gold">{spice}</h3>
                  <p className="mt-2.5">{method}</p>
                  <p className="mt-2.5 text-cream/85">{look}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-cream/85">
              Home checks are a first look, not a lab test.{" "}
              <a
                href={homeTests.source}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cream underline decoration-gold underline-offset-4 hover:text-gold"
              >
                See the full guide from Eat Right India, FSSAI
              </a>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="label-heading" className="section">
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-2">
          <div>
            <h2 id="label-heading" className="text-title text-forest">
              Read the label first
            </h2>
            <p className="mt-4 max-w-lg text-lead text-ash">
              Before you buy any packed spice in India, look for these five things.
            </p>
            <Link href="/enquiry" className="btn btn-primary mt-8 max-lg:hidden">
              Send Enquiry
            </Link>
          </div>
          <ul className="border-b border-sand">
            {labelChecks.map((check) => (
              <li key={check} className="border-t border-sand py-4 font-serif text-[1.3rem] text-forest">
                {check}
              </li>
            ))}
          </ul>
          <Link href="/enquiry" className="btn btn-primary justify-self-start lg:hidden">
            Send Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
