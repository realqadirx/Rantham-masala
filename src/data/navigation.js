import { categories } from "./categories";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    wide: true,
    href: "/products",
    items: [
      {
        label: "All products",
        href: "/products",
        text: "The full range of masalas and spice powders in 100 g, 500 g and 1 kg packs.",
        image: "/images/range/full-range.jpg",
      },
      ...categories.map((category) => ({
        label: category.name,
        href: `/category/${category.slug}`,
        text: category.short,
        image: category.image,
      })),
    ],
  },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Our Quality", href: "/quality" },
  { label: "Recipes", href: "/recipes" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNav = [
  {
    title: "RANTHAM",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/story" },
      { label: "Our Quality", href: "/quality" },
      { label: "Recipes & Journal", href: "/recipes" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "All products", href: "/products" },
      ...categories.map((category) => ({
        label: category.name,
        href: `/category/${category.slug}`,
      })),
    ],
  },
  {
    title: "Trade",
    links: [
      { label: "Wholesale & distribution", href: "/wholesale" },
      { label: "Send an enquiry", href: "/enquiry" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];
