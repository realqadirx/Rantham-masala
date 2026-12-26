import Link from "next/link";
import BrandIcon from "@/components/common/BrandIcons";
import ContactForm from "@/components/common/ContactForm";
import PageHeader from "@/components/common/PageHeader";
import { isPlaceholder, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "@/services/whatsappService";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Questions about wholesale prices, distributorship or a product? Write to RANTHAM.",
  path: "/contact",
});

function Detail({ title, children }) {
  return (
    <div className="border-t border-sand py-5">
      <dt className="font-serif text-[1.25rem] text-forest">{title}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

const linkStyle = "underline decoration-gold underline-offset-4 hover:text-chilli";

export default function ContactPage() {
  const { phone, email, address, hours } = site.contact;

  return (
    <>
      <PageHeader title="Contact us" text="Ask about wholesale prices, distributorship or a product. We’ll write back." />
      <div className="wrap grid items-start gap-x-20 gap-y-14 py-12 lg:grid-cols-[1.25fr_1fr] lg:py-18">
        <section aria-labelledby="form-heading">
          <h2 id="form-heading" className="mb-6 text-heading text-forest">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <section aria-labelledby="details-heading">
          <h2 id="details-heading" className="mb-5 text-heading text-forest">
            Reach us directly
          </h2>
          <dl className="border-b border-sand">
            <Detail title="Phone">
              {isPlaceholder(phone) ? phone : <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={linkStyle}>{phone}</a>}
            </Detail>
            <Detail title="Email">
              {isPlaceholder(email) ? email : <a href={`mailto:${email}`} className={linkStyle}>{email}</a>}
            </Detail>
            <Detail title="Address">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Detail>
            <Detail title="Hours">{hours}</Detail>
          </dl>
          {isWhatsAppConfigured() && (
            <a
              href={buildWhatsAppUrl("Hello RANTHAM, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-forest mt-7"
            >
              <BrandIcon name="WhatsApp" className="size-5" />
              Chat on WhatsApp
            </a>
          )}
          <p className="mt-7 text-ash">
            Your answer may already be in the{" "}
            <Link href="/faq" className="link">
              FAQ
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
