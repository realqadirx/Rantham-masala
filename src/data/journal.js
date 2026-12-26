// Kitchen journal. Each section becomes a heading with paragraphs and an optional list.

export const articles = [
  {
    slug: "how-to-store-spices",
    title: "How to store spices so they still smell like something",
    topic: "Spice storage",
    short: "Light, heat and steam flatten a masala faster than time does. A few small changes keep it lively.",
    image: "/images/story/masala-dabba-cooking.jpg",
    imageAlt: "A masala dabba beside a pan on the stove",
    minutes: 3,
    products: ["garam-masala", "kitchen-king-masala", "kashmiri-chilli-powder"],
    sections: [
      {
        paragraphs: [
          "Open your oldest jar of masala and smell it. If you have to lean in, it won’t do much for your dinner either. Spices rarely go off in a dangerous way. They simply fade.",
        ],
      },
      {
        heading: "Keep them away from the stove",
        paragraphs: [
          "The rack above the hob is the handiest spot in the kitchen and the worst one for spices. Every time you cook, they warm up and catch the steam. Move them one cupboard along.",
        ],
      },
      {
        heading: "Small tin out, big jar away",
        paragraphs: [
          "A masala dabba gets opened several times a day, so only keep two weeks’ worth in it. Leave the rest sealed in a dark cupboard and top up the dabba when it runs low.",
        ],
      },
      {
        heading: "Never shake the jar over the pot",
        paragraphs: [
          "Steam gets into the jar and the powder cakes. Spoon it out instead, and make sure the spoon is dry.",
        ],
      },
      {
        heading: "How long do they last?",
        paragraphs: ["Follow the best-before date on the pack. As a rough guide for flavour once opened:"],
        list: [
          "Ground spices and blends: best within six months",
          "Whole spices: a year or more, if kept airtight",
          "Saffron: up to two years, in the dark",
        ],
      },
    ],
  },
  {
    slug: "blooming-spices-in-oil",
    title: "Tadka: what hot oil does for a spice",
    topic: "Cooking advice",
    short: "Ten seconds in hot fat changes everything that comes after. Here’s how to time it.",
    image: "/images/recipes/dal-makhani.jpg",
    imageAlt: "A bowl of dal finished with a tempering",
    minutes: 4,
    products: ["kashmiri-chilli-powder", "black-pepper-powder"],
    sections: [
      {
        paragraphs: [
          "Many of the flavours in spices dissolve in fat and barely move in water. That’s why a spoon of cumin boiled in dal tastes dusty, while the same spoon crackled in ghee fills the house.",
        ],
      },
      {
        heading: "Go in order of size",
        paragraphs: [
          "Whole spices first, because they take longest. Then onion, ginger and garlic. Powders go last, when there’s moisture in the pan to stop them burning.",
        ],
      },
      {
        heading: "Listen to the pan",
        paragraphs: [
          "Drop in a single cumin seed. If it sinks and sits there, wait. If it sizzles and floats, go ahead. If it turns black, take the pan off the heat and start again.",
        ],
      },
      {
        heading: "A quick timing guide",
        paragraphs: ["On a medium flame, in hot oil or ghee:"],
        list: [
          "Cinnamon, cloves, cardamom, bay: 30 to 45 seconds, until they swell",
          "Mustard seeds: until the popping slows",
          "Cumin seeds: 10 to 15 seconds, one shade darker",
          "Chilli and turmeric powder: under 10 seconds, then add something wet",
        ],
      },
      {
        heading: "Save some for the end",
        paragraphs: [
          "Pour a second, small tadka over the finished dish just before serving. You cook with the first one and you smell the second.",
        ],
      },
    ],
  },
  {
    slug: "whole-or-ground",
    title: "Whole or ground? When to use which",
    topic: "Cooking advice",
    short: "The same spice behaves differently as a seed and as a powder. Choose by how long the pot will cook.",
    image: "/images/story/stone-mortar.jpg",
    imageAlt: "Spices in a stone mortar",
    minutes: 3,
    products: ["black-pepper-powder", "ginger-powder", "amchur-powder"],
    sections: [
      {
        paragraphs: [
          "Grinding a spice opens it up. You get flavour at once, and you start losing it at once too. Leaving it whole slows both down.",
        ],
      },
      {
        heading: "Whole, for long cooking",
        paragraphs: [
          "Biryani, pulao, stock and slow gravies have the time to draw flavour out of a cinnamon stick or a clove. Whole spices also stay put, so the dish isn’t muddy.",
        ],
      },
      {
        heading: "Ground, for body and speed",
        paragraphs: [
          "Powders thicken a gravy and season it evenly. They suit dals, dry sabzis and marinades, and anything that’s done in half an hour.",
        ],
      },
      {
        heading: "Both, for depth",
        paragraphs: [
          "Plenty of good recipes use cumin seeds at the start and cumin powder in the middle. You taste them as two different things.",
        ],
      },
      {
        heading: "Grinding at home",
        paragraphs: [
          "Warm the spices on a dry pan over a low flame until you can smell them, about two minutes. Cool them fully before grinding, or the powder turns damp. Make small batches.",
        ],
      },
    ],
  },
  {
    slug: "build-a-masala-dabba",
    title: "Build your first masala dabba",
    topic: "Kitchen tips",
    short: "Seven small bowls cover most of the week’s cooking. These are the seven we’d start with.",
    image: "/images/story/spice-table.jpg",
    imageAlt: "Bowls of spices laid out on a table",
    minutes: 3,
    products: ["garam-masala", "kashmiri-chilli-powder", "amchur-powder", "kasoori-methi"],
    sections: [
      {
        paragraphs: [
          "A masala dabba is a round tin with seven small bowls inside. It puts everything you need within one arm’s reach, which matters when the oil is already hot.",
        ],
      },
      {
        heading: "The seven",
        paragraphs: ["There’s no single correct set. This one handles most north and west Indian home cooking:"],
        list: [
          "Cumin seeds",
          "Mustard seeds",
          "Turmeric powder",
          "Red or Kashmiri chilli powder",
          "Coriander powder",
          "Garam masala",
          "Salt",
        ],
      },
      {
        heading: "Make it yours",
        paragraphs: [
          "If you cook South Indian food most days, swap garam masala for sambhar masala and keep curry leaves nearby. If you fry a lot of snacks, give chaat masala a bowl.",
        ],
      },
      {
        heading: "Keep it fresh",
        paragraphs: [
          "Fill the bowls halfway. Wipe out the tin every couple of weeks, and give each bowl its own spoon if you can, so the turmeric doesn’t travel.",
        ],
      },
    ],
  },
];

const bySlug = new Map(articles.map((article) => [article.slug, article]));

export const getArticle = (slug) => bySlug.get(slug);
