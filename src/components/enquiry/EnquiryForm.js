"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle, Send } from "lucide-react";
import { LoadingState } from "@/components/common/EmptyState";
import Field, { FormMessage, Honeypot } from "@/components/common/Field";
import { useEnquiry } from "@/context/EnquiryContext";
import { BUSINESS_TYPES } from "@/data/site";
import { states } from "@/data/states";
import { saveLastEnquiry } from "@/lib/last-enquiry";
import { useHydrated } from "@/lib/use-hydrated";
import { useSubmission } from "@/lib/use-submission";
import { validateEnquiry } from "@/lib/validation";
import EnquiryLine from "./EnquiryLine";

const CHECK_FIELDS = "Please check the highlighted fields.";

function Section({ title, text, children }) {
  return (
    <fieldset className="border-t border-sand pt-7">
      <legend className="float-left mb-5 w-full">
        <h2 className="text-[1.6rem] leading-tight text-forest">{title}</h2>
        {text && <p className="mt-1.5 text-ash">{text}</p>}
      </legend>
      <div className="clear-both grid gap-5 sm:grid-cols-6">{children}</div>
    </fieldset>
  );
}

export default function EnquiryForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { lines, clearEnquiry } = useEnquiry();
  const { status, code, message, errors, submit, fail, clearError } = useSubmission("/api/enquiry");
  const sending = status === "sending";

  if (!hydrated) return <LoadingState label="Loading your enquiry…" tall />;

  if (status === "sent") return <LoadingState label="Enquiry sent. Opening your confirmation…" />;

  const hasItems = lines.length > 0;

  const field = (name) => ({
    name,
    error: errors[name],
    onChange: () => clearError(name),
  });

  async function sendEnquiry(buyer, website, form) {
    const items = lines.map(({ slug, size, qty, unit }) => ({ slug, size, qty, unit }));
    const result = await submit({ buyer, items, website });
    if (result.ok) {
      saveLastEnquiry(result.enquiry);
      clearEnquiry();
      router.push("/enquiry/sent");
    } else if (result.errors) {
      form.elements[Object.keys(result.errors)[0]]?.focus();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const { website, ...fields } = Object.fromEntries(new FormData(form));
    const { values: buyer, errors: problems, valid } = validateEnquiry(fields, { hasItems });

    if (!valid) {
      fail(problems, CHECK_FIELDS);
      form.elements[Object.keys(problems)[0]]?.focus();
    } else {
      await sendEnquiry(buyer, website, form);
    }
  }

  // If the connection drops after sending, the enquiry may still have arrived.
  const notice =
    code === "NETWORK"
      ? "We couldn’t confirm that your enquiry reached us. If you gave an email address, check your inbox for a copy before you try again, so it isn’t sent twice."
      : message;

  return (
    <div className="wrap grid items-start gap-x-16 gap-y-10 py-8 lg:grid-cols-[1fr_22rem] lg:py-14 xl:gap-x-24">
      <form onSubmit={handleSubmit} noValidate className="relative space-y-9">
        <Honeypot />

        <section aria-labelledby="products-heading">
          <h2 id="products-heading" className="text-[1.6rem] leading-tight text-forest">
            Products
          </h2>
          {hasItems ? (
            <>
              <p className="mt-1.5 text-ash">Quantities are a guide. Change them here, or remove what you don’t need.</p>
              <ul className="mt-4 divide-y divide-sand border-y border-sand">
                {lines.map((line) => (
                  <EnquiryLine key={line.id} line={line} large />
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-3 bg-white px-5 py-4">
              No products on your list yet. You can still send a general enquiry: tell us what you need in the
              message below.
            </p>
          )}
          <Link href="/products" className="link mt-5 inline-block">
            {hasItems ? "Add more products" : "Browse products"}
          </Link>
        </section>

        <Section title="Your business">
          <Field
            {...field("businessName")}
            label="Business or shop name"
            autoComplete="organization"
            className="sm:col-span-4"
          />
          <Field {...field("businessType")} as="select" label="Type of business" className="sm:col-span-2">
            <option value="">Choose one</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </Field>
          <Field {...field("city")} label="City or town" autoComplete="address-level2" className="sm:col-span-3" />
          <Field {...field("state")} as="select" label="State" autoComplete="address-level1" className="sm:col-span-3">
            <option value="">Choose a state</option>
            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </Field>
          <Field
            {...field("gstin")}
            optional
            label="GSTIN"
            hint="Helps us prepare a GST invoice quote."
            maxLength={15}
            autoCapitalize="characters"
            spellCheck={false}
            className="sm:col-span-3"
          />
        </Section>

        <Section title="Contact person">
          <Field {...field("fullName")} label="Full name" autoComplete="name" className="sm:col-span-6" />
          <Field
            {...field("mobile")}
            label="Mobile number"
            hint="We usually reply by phone or WhatsApp."
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            className="sm:col-span-3"
          />
          <Field
            {...field("email")}
            optional
            label="Email address"
            hint="Add it to get a copy of your enquiry."
            type="email"
            autoComplete="email"
            placeholder="name@business.com"
            className="sm:col-span-3"
          />
        </Section>

        <Section title="Message">
          <Field
            {...field("message")}
            as="textarea"
            rows={4}
            optional={hasItems}
            label={hasItems ? "Anything else we should know?" : "What are you looking for?"}
            placeholder="Monthly volumes, delivery location, distributorship interest, private label or export questions"
            className="sm:col-span-6"
          />
        </Section>

        <section aria-labelledby="send-heading" className="border-t border-sand pt-7">
          <h2 id="send-heading" className="text-[1.6rem] text-forest">
            Send your enquiry
          </h2>
          <p className="mt-2 text-ash">One click sends it straight to our trade team. This is a request for a quote, not an order.</p>

          <div aria-live="assertive" className="mt-5">
            <FormMessage>{status === "failed" ? notice : ""}</FormMessage>
          </div>

          <button type="submit" disabled={sending} className="btn btn-primary mt-5 min-h-14 w-full sm:w-auto sm:min-w-72">
            {sending ? (
              <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            ) : (
              <Send aria-hidden="true" className="size-5" />
            )}
            {sending ? "Sending your enquiry…" : "Send Enquiry"}
          </button>

          <p className="mt-7 text-[1rem] text-ash">
            We use these details only to reply to your enquiry. Read our{" "}
            <Link href="/privacy-policy" className="underline decoration-gold underline-offset-4 hover:text-chilli">
              privacy policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="underline decoration-gold underline-offset-4 hover:text-chilli">
              terms
            </Link>
            .
          </p>
        </section>
      </form>

      <aside aria-labelledby="next-heading" className="bg-white p-6 sm:p-8 stick">
        <h2 id="next-heading" className="text-[1.5rem] text-forest">
          What happens next
        </h2>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:text-gold-deep">
          <li>Our trade team reads your enquiry.</li>
          <li>We contact you with trade prices, case sizes, minimum order and delivery terms for your area.</li>
          <li>Once you’re happy with the quote, we confirm the order and dispatch.</li>
        </ol>
        <p className="mt-5 text-[1rem] leading-snug text-ash">
          Prices are not shown on this website because they depend on volume and location.
        </p>
      </aside>
    </div>
  );
}
