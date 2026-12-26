// Long-form copy for each product page, keyed by product slug.
//
// TO CONFIRM BEFORE LAUNCH
// - `ingredients` describes the usual spices in that style of masala, not the
//   RANTHAM recipe. Check each one against the approved recipe and the pack label,
//   then add `ingredientsConfirmed: true` to that product. Until then the page asks
//   buyers to read the pack, or ask us, for the full ingredient and allergen list.
// - `processing` and `nutrition` stay empty until there is a verified source.
//   The page leaves those sections out while they are empty.
//     processing: "One or two sentences."
//     nutrition: { per: "100 g", rows: [["Energy", "312 kcal"], ["Protein", "9.7 g"]] }

const STORE_POWDER =
  "Store in a cool, dry place away from direct sunlight and moisture. Keep cartons off the floor and away from strong odours. Once opened, keep in an airtight container and use a dry spoon.";
const STORE_LEAF =
  "Store in a cool, dry place away from direct sunlight and moisture. Once opened, keep in an airtight container so the leaves stay crisp and green.";

export const productDetails = {
  "garam-masala": {
    description: [
      "Shahi Garam Masala is the blend most kitchens reach for last. Stirred in during the final minutes, it lifts a dal or a curry without adding much heat.",
      "Garam masala is a staple on kirana shelves and in restaurant and dhaba kitchens alike.",
    ],
    ingredients:
      "A blend of warm spices such as coriander, cumin, black pepper, cardamom, cinnamon, clove and bay leaf.",
    taste: "Warm and sweet-woody, with a peppery finish. Aromatic more than hot.",
    uses: [
      "Finishing dal, rajma and onion-tomato gravies",
      "Paratha, kebab and tikki mixtures",
      "Vegetable and non-vegetarian curries",
    ],
    storage: STORE_POWDER,
  },
  "kitchen-king-masala": {
    description: [
      "Kitchen King is the all-rounder: one blend for paneer, mixed veg, aloo matar and anything else that starts with onion and tomato.",
      "Because it suits so many dishes, it is a practical single masala for retail shelves, canteens and caterers.",
    ],
    ingredients:
      "A mixed spice powder, typically with coriander, cumin, turmeric, chilli, fenugreek leaf, dry ginger, black pepper and cardamom.",
    taste: "Rounded and savoury, with a gentle fenugreek note and medium heat.",
    uses: [
      "Paneer dishes and mixed vegetable curry",
      "Dry sabzis such as aloo gobi or bhindi",
      "Everyday gravies in home and commercial kitchens",
    ],
    storage: STORE_POWDER,
  },
  "kadhai-paneer-masala": {
    description: [
      "Kadhai Paneer Masala brings the bold, coriander-forward flavour of a restaurant-style kadhai dish to paneer, mushroom and mixed vegetables.",
      "A popular choice for restaurant menus and for shoppers who want that dhaba taste at home.",
    ],
    ingredients:
      "A blend in the kadhai style, typically with coriander, dried red chilli, cumin, fenugreek leaf, black pepper and dry ginger.",
    taste: "Bold and savoury, with toasted coriander, a medium heat and a fenugreek finish.",
    uses: ["Kadhai paneer and kadhai mushroom", "Capsicum and mixed vegetable stir-fries", "Semi-dry gravies"],
    storage: STORE_POWDER,
  },
  "shahi-paneer-masala": {
    description: [
      "Shahi Paneer Masala is made for creamy, mildly spiced paneer gravies, the kind that sit at the centre of a wedding or party menu.",
      "It also works for malai kofta and other rich, cream- or cashew-based gravies.",
    ],
    ingredients:
      "A mild blend, typically with coriander, cumin, Kashmiri chilli, cardamom, cinnamon, fenugreek leaf and other spices.",
    taste: "Mild, rich and gently sweet-spiced, with more aroma than heat.",
    uses: ["Shahi paneer and paneer butter masala", "Malai kofta and navratan korma", "Cream- and cashew-based gravies"],
    storage: STORE_POWDER,
  },
  "dal-makhani-masala": {
    description: [
      "Dal Makhani Masala gives slow-cooked black dal its deep, rounded flavour, ready for the butter and cream at the end.",
      "A dependable blend for restaurants and caterers who serve dal makhani every day.",
    ],
    ingredients:
      "A blend for black dal, typically with coriander, cumin, Kashmiri chilli, dry ginger, fenugreek leaf, cardamom and clove.",
    taste: "Earthy and warm, with a mild heat and a smoky, buttery character once cooked.",
    uses: ["Dal makhani and maa ki dal", "Rajma and lobia", "Mixed dal tadka"],
    storage: STORE_POWDER,
  },
  "chana-masala": {
    description: [
      "Chana Masala gives chickpeas the dark colour and tangy depth that Punjabi chhole is known for.",
      "Chhole is a staple across North India, from home kitchens to chhole-bhature and chhole-kulche counters.",
    ],
    ingredients:
      "A tangy blend, typically with coriander, cumin, dried mango, pomegranate seed, chilli, black cardamom, clove and black pepper.",
    taste: "Tangy and earthy, with a dark, slightly smoky base.",
    uses: ["Punjabi chhole and pindi chana", "Kala chana and lobia", "Chhole for bhature, kulche and tikki chaat"],
    storage: STORE_POWDER,
  },
  "rajma-masala": {
    description: [
      "Rajma Masala is a homestyle blend for kidney-bean curry, the North Indian comfort dish served with plain rice.",
      "It suits home cooks, dhabas and thali kitchens alike.",
    ],
    ingredients:
      "A blend for bean curries, typically with coriander, cumin, chilli, turmeric, dry ginger, black pepper, clove and cinnamon.",
    taste: "Warm and savoury, with a medium heat and a gentle sweetness from whole-spice notes.",
    uses: ["Rajma chawal", "Lobia, kala chana and mixed bean curries", "Thick onion-tomato gravies"],
    storage: STORE_POWDER,
  },
  "sambhar-masala": {
    description: [
      "Good sambhar tastes of toasted coriander, lentils and curry leaf before it tastes of chilli. This blend is made for that balance.",
      "Made for South Indian menus, tiffin centres and households that serve idli and dosa.",
    ],
    ingredients:
      "A toasted blend, typically with coriander, chana dal, toor dal, fenugreek seed, chilli, cumin, black pepper, curry leaf and asafoetida.",
    taste: "Toasty and savoury, with gentle bitterness from fenugreek and a slow heat.",
    uses: ["Sambhar for idli, dosa, vada and rice", "Vegetable kootu and poriyal", "Tiffin and canteen menus"],
    storage: STORE_POWDER,
  },
  "pav-bhaji-masala": {
    description: [
      "Pav Bhaji Masala gives street-style bhaji its tang and its bright orange-red look.",
      "A core product for street-food stalls, fast-food counters and city retail shelves.",
    ],
    ingredients:
      "A tangy blend, typically with coriander, cumin, chilli, dried mango, fennel, black pepper, turmeric, clove and dry ginger.",
    taste: "Bright and tangy, with fennel sweetness and a medium kick.",
    uses: ["Pav bhaji", "Masala pav and tawa pulao", "Masala corn, sandwiches and street snacks"],
    storage: STORE_POWDER,
  },
  "sabji-masala": {
    description: [
      "Zaikedar Sabji Masala is a multipurpose masala for everyday vegetables, dry or in gravy.",
      "One pack covers most of the vegetable dishes a household or a canteen cooks in a week.",
    ],
    ingredients:
      "A multipurpose mix, typically with coriander, cumin, turmeric, chilli, fennel, dry mango, black pepper and other spices.",
    taste: "Balanced and savoury, with a medium heat and a light tang.",
    uses: ["Aloo, gobi, bhindi and other dry sabzis", "Mixed vegetable gravies", "Stuffed parathas and vegetable fillings"],
    storage: STORE_POWDER,
  },
  "meat-masala": {
    description: [
      "Nawabi Meat Masala is a deep, aromatic blend for mutton and chicken curries, rich enough for slow-cooked gravies.",
      "A practical choice for non-vegetarian restaurants, dhabas and meat shops that stock spices at the counter.",
    ],
    ingredients:
      "A rich blend, typically with coriander, chilli, cumin, black pepper, cardamom, clove, cinnamon, bay leaf, dry ginger and nutmeg.",
    taste: "Deep, warm and aromatic, with a medium-to-strong heat.",
    uses: ["Mutton curry and rogan josh-style gravies", "Chicken curry and keema", "Egg curry and soya chaap"],
    storage: STORE_POWDER,
  },
  "kashmiri-chilli-powder": {
    description: [
      "Kashmiri Chilli Powder gives a deep red colour with only a mild, rounded heat, so dishes look rich without becoming too hot.",
      "Restaurants use it for colour in gravies, tandoori marinades and tadkas.",
    ],
    ingredients: "Ground Kashmiri red chilli.",
    taste: "Mild, fruity heat with a deep red colour.",
    uses: ["Gravies and curries that need colour", "Tandoori and tikka marinades", "Tadka for dal and chutneys"],
    storage: STORE_POWDER,
  },
  "black-pepper-powder": {
    description: [
      "Black Pepper Powder is a multipurpose powder for seasoning, soups, marinades and finishing.",
      "Ground pepper is used across Indian, Chinese and continental menus, so it suits restaurants, cafés and caterers as well as retail shelves.",
    ],
    ingredients: "Ground black pepper.",
    taste: "Sharp and pungent, with a woody aroma.",
    uses: ["Soups, salads and eggs", "Marinades, tikkas and pepper chicken", "Chaas, raita and fruit"],
    storage: STORE_POWDER,
  },
  "ginger-powder": {
    description: [
      "Sonth, or dry ginger powder, adds warm ginger flavour without the moisture of fresh ginger.",
      "It is used in chai, sweets and laddoos, chutneys and gravies, and is in steady demand through the winter months.",
    ],
    ingredients: "Ground dry ginger.",
    taste: "Warm, pungent and gently sweet.",
    uses: ["Masala chai and kadha", "Laddoos, panjiri and winter sweets", "Chutneys, gravies and pickles"],
    storage: STORE_POWDER,
  },
  "amchur-powder": {
    description: [
      "Amchur is dry mango powder. It adds a clean, fruity sourness to a dish without adding liquid.",
      "It is used in dry sabzis, chaat, chutneys and snack seasonings.",
    ],
    ingredients: "Ground dried raw mango.",
    taste: "Tart and fruity.",
    uses: ["Dry sabzis such as bhindi and aloo", "Chaat, samosa fillings and pakoras", "Chutneys and marinades"],
    storage: STORE_POWDER,
  },
  "kasoori-methi": {
    description: [
      "Kasoori Methi is dried fenugreek leaf. Crushed between the palms and stirred into a gravy at the end, it gives that familiar restaurant-style finish.",
      "Restaurants use it in paneer and dal dishes, and households buy it again and again.",
    ],
    ingredients: "Dried fenugreek leaves.",
    taste: "Savoury and slightly bitter, with a sweet, hay-like aroma.",
    uses: ["Finishing paneer gravies and butter masalas", "Dal makhani and mixed dal", "Methi parathas, theplas and mathri"],
    storage: STORE_LEAF,
  },
  "chaat-masala": {
    description: [
      "Chatkara Chat Masala belongs on the table, next to the salt. Shake it over cut fruit, chaat, salads, pakoras or fries.",
      "Popular with chaat counters, fruit vendors, snack makers and retail shoppers alike.",
    ],
    ingredients:
      "A tangy seasoning, typically with dried mango, black salt, salt, cumin, coriander, dried mint, black pepper and dry ginger.",
    taste: "Sour, salty and sharp, with the tang of black salt.",
    uses: ["Fruit chaat, sev puri and papdi chaat", "Pakoras, fries and roasted corn", "Salads, raita and chaas"],
    storage: STORE_POWDER,
  },
  "jaljeera-masala": {
    description: [
      "Chatpata Jaljeera Masala makes the tangy, cumin-forward summer drink in moments: stir it into cold water with lemon and serve.",
      "Demand rises sharply in summer, at juice and chaat counters, in restaurants and on retail shelves.",
    ],
    ingredients:
      "A tangy mix, typically with roasted cumin, black salt, salt, dried mango, dried mint, black pepper and dry ginger.",
    taste: "Tangy, salty and refreshing, with roasted cumin and mint.",
    uses: ["Jaljeera and nimbu pani", "Chaas, lassi and soda", "A sprinkle over fruit and chaat"],
    storage: STORE_POWDER,
  },
};
