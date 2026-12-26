"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";
import EmptyState, { LoadingState } from "@/components/common/EmptyState";
import { isPlaceholder, site } from "@/data/site";
import { quantityText } from "@/lib/enquiry";
import { useLastEnquiry } from "@/lib/last-enquiry";
import { useHydrated } from "@/lib/use-hydrated";

const nextSteps = [
  "Our trade team reads your enquiry.",
  "We contact you with prices, case sizes, minimum order and delivery terms.",
  "When you’re happy with the quote, we confirm the order together.",
];

function Status({ icon: Icon, tone, children }) {
  return (
    <p className={`inline-flex items-center gap-2 px-3.5 py-1.5 font-semibold ${tone}`}>
      <Icon aria-hidden="true" className="size-4.5" />
      {children}
    </p>
  );
}

function sentVia({ email, whatsapp }) {
  if (email && whatsapp) return "by email and WhatsApp";
  return email ? "by email" : "on WhatsApp";
}

/** Only reachable after the server confirms at least one channel accepted it. */
function SentStatus({ enquiry }) {
  const firstName = enquiry.buyer.fullName.split(" ")[0];
  return (
    <>
      <Status icon={CircleCheck} tone="bg-forest text-cream">
        Enquiry sent
      </Status>
      <h1 className="mt-5 text-title text-forest">Thank you, {firstName}. Your enquiry is with us.</h1>
      <p className="mt-4 text-lead">
        It reached our trade team {sentVia(enquiry.delivered ?? { email: true })}. Your reference is{" "}
        <strong className="font-semibold whitespace-nowrap">{enquiry.reference}</strong>.{" "}
        {enquiry.copySent
          ? `We’ve also emailed a copy to ${enquiry.buyer.email}.`
          : "Please note it down in case you need to follow up."}
      </p>
      <h2 className="mt-9 text-[1.5rem] text-forest">What happens next</h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 marker:text-gold-deep">
        {nextSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="mt-5 text-ash">This website doesn’t store enquiries, so this page goes when you close the tab.</p>
    </>
  );
}

export default function EnquirySent() {
  const hydrated = useHydrated();
  const enquiry = useLastEnquiry();

  if (!hydrated) return <LoadingState label="Loading your enquiry…" />;

  if (!enquiry) {
    return (
      <EmptyState
        heading="h1"
        title="No enquiry to show"
        text="Enquiry details appear here right after you send one, and clear when you close the tab."
      >
        <Link href="/enquiry" className="btn btn-primary">
          Send an enquiry
        </Link>
        <Link href="/products" className="btn btn-outline">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  const { buyer, lines } = enquiry;
  const contactParts = [
    !isPlaceholder(site.contact.phone) && `call ${site.contact.phone}`,
    !isPlaceholder(site.contact.email) && `write to ${site.contact.email}`,
  ].filter(Boolean);

  return (
    <div className="wrap grid items-start gap-x-16 gap-y-12 py-12 lg:grid-cols-[1fr_27rem] lg:py-20 xl:gap-x-24">
      <div>
        <SentStatus enquiry={enquiry} />

        <div className="mt-10 grid gap-8 border-t border-sand pt-8 sm:grid-cols-2">
          <section>
            <h2 className="text-[1.35rem] text-forest">Business</h2>
            <p className="mt-2 leading-relaxed">
              {buyer.businessName}
              <br />
              {buyer.businessType}
              <br />
              {buyer.city}, {buyer.state}
              {buyer.gstin && (
                <>
                  <br />
                  GSTIN {buyer.gstin}
                </>
              )}
            </p>
          </section>
          <section>
            <h2 className="text-[1.35rem] text-forest">Contact</h2>
            <p className="mt-2 leading-relaxed break-words">
              {buyer.fullName}
              <br />
              +91 {buyer.mobile}
              {buyer.email && (
                <>
                  <br />
                  {buyer.email}
                </>
              )}
            </p>
          </section>
          {buyer.message && (
            <section className="sm:col-span-2">
              <h2 className="text-[1.35rem] text-forest">Message</h2>
              <p className="mt-2 whitespace-pre-line">{buyer.message}</p>
            </section>
          )}
          {contactParts.length > 0 && (
            <section className="sm:col-span-2">
              <h2 className="text-[1.35rem] text-forest">Need to follow up?</h2>
              <p className="mt-2">
                {contactParts.join(" or ").replace(/^./, (letter) => letter.toUpperCase())}
                {enquiry.reference && `, and mention ${enquiry.reference}`}.
              </p>
            </section>
          )}
        </div>

        <Link href="/products" className="btn btn-forest mt-10">
          Back to products
        </Link>
      </div>

      <section aria-labelledby="enquired-heading" className="bg-white p-6 sm:p-8">
        <h2 id="enquired-heading" className="mb-2 text-[1.6rem] text-forest">
          What you asked about
        </h2>
        {lines.length === 0 ? (
          <p className="text-ash">A general enquiry, with no products listed.</p>
        ) : (
          <ul className="divide-y divide-sand">
            {lines.map((line) => (
              <li key={line.key} className="flex items-baseline justify-between gap-4 py-3">
                <span>
                  <span className="font-semibold">{line.name}</span>
                  <span className="text-ash">, {line.packSize}</span>
                </span>
                <span className="shrink-0 tabular-nums">{quantityText(line)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
