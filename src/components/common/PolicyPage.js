import Link from "next/link";
import { POLICIES_APPROVED } from "@/data/policies";
import PageHeader from "./PageHeader";

const slugOf = (heading) => heading.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export default function PolicyPage({ policy }) {
  return (
    <>
      <PageHeader title={policy.title} text={`Last updated: ${policy.updated}`} />
      <div className="wrap grid gap-x-20 gap-y-10 py-12 lg:grid-cols-[17rem_1fr] lg:py-18">
        <nav aria-label="On this page" className="stick lg:self-start">
          <h2 className="font-sans text-[1rem] font-semibold">On this page</h2>
          <ul className="mt-2">
            {policy.sections.map(({ heading }) => (
              <li key={heading}>
                <a href={`#${slugOf(heading)}`} className="inline-block py-1.5 text-ash transition-colors hover:text-chilli">
                  {heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          {!POLICIES_APPROVED && (
            <p className="mb-10 max-w-2xl border-l-2 border-gold bg-white px-5 py-4">
              <strong className="font-semibold">Draft.</strong> This policy is waiting for the business to
              review and approve it. Details in [brackets] still need to be filled in.
            </p>
          )}
          <div className="prose">
            {policy.sections.flatMap(({ heading, body, list }) =>
              [
                <h2 key={heading} id={slugOf(heading)}>
                  {heading}
                </h2>,
                ...body.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
                list && (
                  <ul key={`${heading}-list`}>
                    {list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              ].filter(Boolean),
            )}
            <h2>Questions?</h2>
            <p>
              <Link href="/contact">Contact us</Link> and we’ll help.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
