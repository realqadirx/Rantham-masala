import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import JsonLd from "@/components/common/JsonLd";
import ProductRow from "@/components/products/ProductRow";
import { articles, getArticle } from "@/data/journal";
import { articleJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const article = getArticle((await params).slug);
  return pageMetadata({
    title: article.title,
    description: article.short,
    path: `/journal/${article.slug}`,
    image: article.image,
    type: "article",
  });
}

export default async function ArticlePage({ params }) {
  const article = getArticle((await params).slug);
  const others = articles.filter(({ slug }) => slug !== article.slug);

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <article className="wrap pt-5 pb-16 lg:pt-7 lg:pb-24">
        <Breadcrumbs
          trail={[
            { label: "Recipes & Journal", href: "/recipes" },
            { label: "Journal", href: "/recipes#journal" },
            { label: article.title },
          ]}
        />
        <div className="mt-8 grid items-start gap-x-20 gap-y-10 lg:mt-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="stick">
            <h1 className="text-title text-forest">{article.title}</h1>
            <p className="mt-4 text-lead text-ash">{article.short}</p>
            <p className="mt-3 text-gold-deep">
              {article.topic}, {article.minutes} min read
            </p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-cream-deep lg:aspect-[4/5] lg:max-h-[30rem] lg:w-full">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="prose text-lead lg:pt-2">
            {article.sections.flatMap(({ heading, paragraphs, list }) =>
              [
                heading && <h2 key={heading}>{heading}</h2>,
                ...paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
                list && (
                  <ul key={`${heading}-list`}>
                    {list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              ].filter(Boolean),
            )}
          </div>
        </div>
      </article>

      <div className="bg-white">
        <div className="section wrap grid gap-x-20 gap-y-14 lg:grid-cols-2">
          <section aria-labelledby="spices-heading">
            <h2 id="spices-heading" className="text-heading text-forest">
              From the RANTHAM range
            </h2>
            <ul className="mt-7 grid gap-y-6">
              {article.products.map((slug) => (
                <li key={slug}>
                  <ProductRow slug={slug} />
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="reads-heading">
            <h2 id="reads-heading" className="text-heading text-forest">
              Keep reading
            </h2>
            <ul className="mt-5 border-b border-sand">
              {others.map((other) => (
                <li key={other.slug} className="border-t border-sand">
                  <Link href={`/journal/${other.slug}`} className="group block py-5">
                    <span className="block font-serif text-[1.35rem] leading-tight text-forest transition-colors group-hover:text-chilli">
                      {other.title}
                    </span>
                    <span className="mt-1.5 block text-ash">{other.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
