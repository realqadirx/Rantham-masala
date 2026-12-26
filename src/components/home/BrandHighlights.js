import Image from "next/image";

const highlights = [
  {
    title: "18 Products",
    text: "Blended masalas, pure spice powders, and chaat and drink masalas.",
    image: "/images/story/round-pav-bhaji.jpg",
  },
  {
    title: "Three Pack Sizes",
    text: "100 g, 500 g and 1 kg packs, for shop shelves and food businesses.",
    image: "/images/story/round-turmeric.jpg",
  },
  {
    title: "Trade Supply",
    text: "For wholesalers, distributors, retailers and food businesses.",
    image: "/images/story/round-coriander.jpg",
  },
  {
    title: "Prices on Request",
    text: "Send an enquiry and we’ll reply with prices and terms.",
    image: "/images/story/round-cardamom.jpg",
  },
];

export default function BrandHighlights() {
  return (
    <section aria-label="RANTHAM for trade buyers" className="border-b border-sand">
      <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-9 py-11 lg:grid-cols-4 lg:gap-x-10 lg:py-13">
        {highlights.map(({ title, text, image }) => (
          <li key={title} className="flex flex-col gap-4 xl:flex-row xl:gap-5">
            <span className="relative size-21 shrink-0 overflow-hidden rounded-full ring-1 ring-gold ring-offset-4 ring-offset-cream">
              <Image src={image} alt="" fill sizes="84px" className="object-cover" />
            </span>
            <div className="xl:pt-2">
              <h2 className="text-[1.25rem] leading-tight text-forest lg:text-[1.35rem]">{title}</h2>
              <p className="mt-1 text-[1rem] leading-snug text-ash">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
