export const categories = [
  {
    slug: "blended-spices",
    name: "Blended Masalas",
    short: "Dish-specific masalas: garam, kitchen king, paneer, chana, rajma, sambhar, pav bhaji and more.",
    intro:
      "Eleven ready blends, each built around a dish or a style of cooking. They are the everyday sellers of any spice shelf, and the shortcut busy restaurant kitchens rely on.",
    image: "/images/categories/blended-spices.jpg",
    imageAlt: "Bowls of ground masala beside whole spices",
    recipes: ["punjabi-chole", "pav-bhaji", "kadhai-paneer"],
  },
  {
    slug: "pure-spices",
    name: "Pure Spice Powders",
    short: "Kashmiri chilli, black pepper, sonth, amchur and kasoori methi.",
    intro:
      "Single-ingredient powders and leaves for cooks who build flavour themselves: Kashmiri chilli for colour, black pepper and sonth for warmth, amchur for sourness and kasoori methi to finish.",
    image: "/images/categories/pure-spices.jpg",
    imageAlt: "Dried red chillies and ground chilli powder",
    recipes: ["dal-makhani", "paneer-tikka", "masala-chai"],
  },
  {
    slug: "seasonings",
    name: "Chaat & Drink Masalas",
    short: "Chatkara chat masala and chatpata jaljeera for snacks, fruit and summer drinks.",
    intro:
      "Tangy table-top seasonings. Chat masala goes over fruit, chaat and snacks; jaljeera turns cold water and lemon into a summer drink.",
    image: "/images/categories/seasonings.jpg",
    imageAlt: "A plate of chaat with sev and chutneys",
    recipes: ["samosa", "pav-bhaji"],
  },
];

export const getCategory = (slug) => categories.find((category) => category.slug === slug);
