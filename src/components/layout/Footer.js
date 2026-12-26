import Link from "next/link";
import BrandIcon from "@/components/common/BrandIcons";
import Logo from "@/components/common/Logo";
import { footerNav } from "@/data/navigation";
import { isPlaceholder, site } from "@/data/site";
import NewsletterForm from "./NewsletterForm";

function ContactLine({ value, href }) {
  if (isPlaceholder(value)) return <span>{value}</span>;
  return (
    <a href={href} className="transition-colors hover:text-gold">
      {value}
    </a>
  );
}

export default function Footer() {
  const { contact, social } = site;

  return (
    <footer>
      <section aria-labelledby="newsletter-heading" className="bg-gold text-forest-deep">
        <div className="wrap grid items-end gap-x-16 gap-y-7 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-18">
          <div>
            <h2 id="newsletter-heading" className="text-title">
              Trade updates, by email
            </h2>
            <p className="mt-3 max-w-xl text-lead">
              New products, seasonal ranges and news for stockists. One short note, only when there’s something to tell.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <div
        className="scallop-top on-dark bg-forest-deep text-cream/85 [--scallop:var(--color-forest-deep)]"
      >
        <div className="jaali">
          <div className="wrap grid gap-x-10 gap-y-12 pt-18 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.15fr_1.15fr]">
            <div>
              <Link href="/" aria-label="RANTHAM, home" className="inline-block">
                <Logo className="h-24 w-auto" />
              </Link>
              <p className="mt-3 font-serif text-[1.15rem] text-gold">{site.tagline}</p>

              <address className="mt-6 space-y-1.5 not-italic">
                <p>
                  <ContactLine value={contact.phone} href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} />
                </p>
                <p>
                  <ContactLine value={contact.email} href={`mailto:${contact.email}`} />
                </p>
                {contact.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              <ul className="mt-6 flex gap-3">
                {social.map(({ name, url }) => {
                  const box = "grid size-11 place-items-center border border-cream/30";
                  return (
                    <li key={name}>
                      {url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`RANTHAM on ${name}`}
                          className={`${box} transition-colors hover:border-gold hover:text-gold`}
                        >
                          <BrandIcon name={name} />
                        </a>
                      ) : (
                        // No profile link yet: shown as a placeholder, not as a dead link.
                        <span className={`${box} border-dashed text-cream/60`}>
                          <BrandIcon name={name} />
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-[1.3rem] text-cream">{group.title}</h2>
                <ul className="mt-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-9 items-center transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="wrap double-rule flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-[0.98rem] text-cream/75">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <p>FSSAI licence no. {contact.fssai}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
