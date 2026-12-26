import Link from "next/link";
import { Plus } from "lucide-react";
import JsonLd from "@/components/common/JsonLd";
import PageHeader from "@/components/common/PageHeader";
import { faqGroups } from "@/data/faqs";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description: "Answers for wholesalers, distributors and retailers: enquiries, prices, minimum orders, delivery, labelling and storage.",
  path: "/faq",
});

export default function FaqPage() {
  const answered = faqGroups
    .flatMap(({ questions }) => questions)
    .filter(({ answer }) => !answer.includes("["));

  return (
    <>
      <JsonLd data={faqJsonLd(answered)} />
      <PageHeader title="Questions, answered" trail={[{ label: "FAQ" }]} />
      <div className="wrap space-y-16 py-14 lg:space-y-20 lg:py-20">
        {faqGroups.map((group) => (
          <section key={group.title} className="grid gap-x-16 gap-y-5 lg:grid-cols-[18rem_1fr]">
            <h2 className="text-heading text-forest">{group.title}</h2>
            <div className="max-w-3xl border-b border-sand">
              {group.questions.map(({ question, answer }) => (
                <details key={question} className="group border-t border-sand">
                  <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-serif text-[1.3rem] leading-snug text-forest transition-colors hover:text-chilli [&::-webkit-details-marker]:hidden">
                    {question}
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 text-gold-deep transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="max-w-2xl pr-8 pb-6">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <p className="text-lead">
          Still wondering?{" "}
          <Link href="/contact" className="link">
            Write to us
          </Link>
        </p>
      </div>
    </>
  );
}
