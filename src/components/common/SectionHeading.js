import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Section title with optional supporting text and a link on the right. */
export default function SectionHeading({ id, title, text, link, className = "" }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-12 gap-y-4 ${className}`}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-title text-forest">
          {title}
        </h2>
        {text && <p className="mt-3 text-lead text-ash">{text}</p>}
      </div>
      {link && (
        <Link href={link.href} className="link inline-flex items-center gap-2">
          {link.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  );
}
