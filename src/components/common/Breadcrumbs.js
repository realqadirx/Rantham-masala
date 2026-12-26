import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "./JsonLd";

/** `trail` lists the pages after Home. The last one is the current page. */
export default function Breadcrumbs({ trail, className = "" }) {
  const steps = [{ label: "Home", href: "/" }, ...trail];

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 text-[0.98rem] text-ash">
        {steps.map(({ label, href }, index) => (
          <li key={label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-3.5" />}
            {index < steps.length - 1 ? (
              <Link href={href} className="py-1.5 transition-colors hover:text-chilli">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="text-charcoal">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbJsonLd(steps)} />
    </nav>
  );
}
