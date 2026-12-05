// Menu data layer — all dish data for the TGI Fridays menu guide.
// Source of truth: workspace/your_files/tgi-fridays-menu-spec/04-CONTENT-DATA.md
// (prices last checked November 2026; nutrition/allergens from the official
// TGI Fridays Nutrition & Allergen Guide, 17 February 2026, as presented on
// the competitor site). Unknown figures are null/absent + todo, never guessed.
// All descriptions are original wording written for this site.

import type { Allergen, CategoryMeta, Dish } from "./types";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "fridays-united",
    name: "Fridays United",
    title: "Fridays United Menu: Group Platters & Combo Deals",
  },
  {
    slug: "apps",
    name: "Apps",
    title: "Appetizers & Starters: Menu, Dips and Portion Guide",
  },
  {
    slug: "hot-off-the-grill",
    name: "Hot Off the Grill",
    title: "Flame-Grilled Entrees: Cuts, Doneness & Pairings",
  },
  {
    slug: "mains",
    name: "Mains",
    title: "Main Entrees Menu: Sides, Swaps and Lighter Options",
  },
  {
    slug: "burgers-sandwiches",
    name: "Burgers & Sandwiches",
    title: "Burgers & Sandwiches: Prices, Calories & What's Inside",
  },
  {
    slug: "salad-bowls",
    name: "Salad Bowls",
    title: "Salad Bowls Menu: Dressings, Proteins & Calories",
  },
  {
    slug: "meal-deals",
    name: "Meal Deals",
    title: "Meal Deals & Combo Bundles: Savings Explained",
  },
  {
    slug: "kids-meals",
    name: "Kids Meals",
    title: "Kids Menu: Meals, Portions and Allergy Guide",
  },
  {
    slug: "desserts",
    name: "Desserts",
    title: "Desserts Menu: Cakes, Warm Bakes and Sundaes",
  },
  {
    slug: "drinks",
    name: "Drinks",
    title: "Drinks Menu: Cocktails, Mocktails & Refill Policy",
  },
  {
    slug: "sides",
    name: "Sides",
    title: "Sides Menu: Prices, Calories & What Comes With Your Meal",
  },
  {
    slug: "platters-trays",
    name: "Platters & Trays",
    title: "Catering Platters & Party Trays: Sizes and Ordering",
  },
];

const TODO_TEXT =
  "Data pending re-crawl — price, calories and allergens not yet verified.";
const TODO_DESC =
  "Menu details for this dish are still being verified and will be added once confirmed.";

function img(slug: string): string {
  return `/images/dishes/${slug}.webp`;
}

/** Placeholder entry for a dish page that failed to fetch (39) or is unidentified (1). */
function todoDish(slug: string, name: string, category: string): Dish {
  return {
    slug,
    name,
    category,
    description: TODO_DESC,
    prices: [],
    allergens: [],
    allergenSource: "none",
    image: img(slug),
    todo: TODO_TEXT,
  };
}

export const DISHES: Dish[] = [
  // ---------------------------------------------------------------- Fridays United
  {
    slug: "wing-bites",
    name: "Wing Bites",
    category: "fridays-united",
    description:
      "A shareable starter of bone-in or boneless wings tossed in your choice of sauce, served with a cool dip on the side. The portion is built for passing around the table, with six bone-in or eight boneless pieces, and it works as a light opening before bigger plates arrive.",
    prices: [{ label: "Regular", price: 8.99 }],
    allergens: [],
    allergenSource: "none",
    serving: "Starter for 2–3 to share",
    image: img("wing-bites"),
  },
  {
    slug: "chicken-finger-bites",
    name: "Chicken Finger Bites",
    category: "fridays-united",
    description:
      "Crisp chicken fingers cut down to sharing size, served with fries and a dip for the table. Three fingers arrive golden and crunchy, making this a straightforward starter for two or three people to pick at while deciding on mains.",
    prices: [{ label: "Regular", price: 8.99 }],
    allergens: ["Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Starter for 2–3 to share",
    image: img("chicken-finger-bites"),
  },
  {
    slug: "slider-bites",
    name: "Slider Bites",
    category: "fridays-united",
    description:
      "Three small sliders with fries, sized for sharing rather than a full meal. Each one carries the familiar burger flavour in a smaller bite, and the plate is an easy way to open a group order without committing anyone to a whole sandwich.",
    prices: [{ label: "Regular", price: 9.99 }],
    allergens: ["Dairy", "Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Starter for 2–3 to share",
    image: img("slider-bites"),
  },
  {
    slug: "korean-rib-bites",
    name: "Korean Rib Bites",
    category: "fridays-united",
    description:
      "Four tender ribs coated in a Korean-style glaze, served as a starter for the table. The flavour leans sweet and savoury with a sesame finish, and the small plate gives two or three people a taste before the main courses land.",
    prices: [{ label: "Regular", price: 12.99 }],
    allergens: ["Sesame"],
    allergenSource: "estimated",
    serving: "Starter for 2–3 to share",
    image: img("korean-rib-bites"),
  },
  {
    slug: "all-star-platter",
    name: "All-Star Platter",
    category: "fridays-united",
    description:
      "A mixed sharing platter that pulls together several starter favourites on one board for the group. It is sized for four to six people to graze from, so everyone gets a little of everything without ordering a separate appetizer each.",
    prices: [{ label: "Regular", price: 15.99 }],
    allergens: ["Dairy"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("all-star-platter"),
  },
  {
    slug: "captain-s-platter",
    name: "Captain's Platter",
    category: "fridays-united",
    description:
      "A seafood-leaning sharing platter built for a group of four to six, with a mix of fish and shellfish starters on one tray. It suits tables that want something from the sea to start, with enough variety to keep everyone reaching in.",
    prices: [{ label: "Regular", price: 16.99 }],
    allergens: ["Shellfish", "Fish"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("captain-s-platter"),
  },
  {
    slug: "loud-loaded-nachos-platter",
    name: "Loud Loaded Nachos Platter",
    category: "fridays-united",
    description:
      "Crisp tostada halves layered with refried beans, seasoned beef and jalapeno, finished with melted cheese for a savoury, lightly spicy bite. The platter is built for the table rather than one person, so it works best as a shared opener while everyone decides on mains.",
    prices: [{ label: "Regular", price: 14.99 }],
    allergens: ["Dairy", "Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("loud-loaded-nachos-platter"),
  },
  todoDish("goal-line-platter", "Goal Line Platter", "fridays-united"),

  // ---------------------------------------------------------------- Apps
  {
    slug: "classic-fridaystm-combo",
    name: "Classic FRIDAYS Combo",
    category: "apps",
    description:
      "A generous sampler that gathers the restaurant's best-known starters onto a single plate, made for sharing across the table. It brings together several textures and flavours at once, so a group can taste the range without ordering each appetizer separately.",
    prices: [{ label: "Regular", price: 18.09 }],
    allergens: [],
    allergenSource: "none",
    serving: "Starter for 2–3 to share",
    image: img("classic-fridaystm-combo"),
  },
  {
    slug: "mozzarella-sticks",
    name: "Mozzarella Sticks",
    category: "apps",
    description:
      "Four golden-fried mozzarella sticks with a crisp coating and a melting centre, served with a choice of dipping sauce. Garlic parmesan is the richest option, while marinara keeps things lighter, and the plate works as a starter for one or to share.",
    prices: [{ label: "Regular", price: 10.79 }],
    nutrition: {
      calories: 900,
      proteinG: 28,
      carbsG: 40,
      fatG: 64,
      sodiumMg: 2130,
      note: "4pc, garlic parmesan sauce",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("mozzarella-sticks"),
  },
  {
    slug: "fridaystm-signature-whiskey-glaze-sampler",
    name: "FRIDAYS Signature Whiskey-Glaze Sampler",
    category: "apps",
    description:
      "A full sampler built around the signature whiskey glaze, combining several glazed starters on one plate. It is the biggest appetizer on the menu, with enough food to open a group meal, and the sweet, smoky glaze runs through the whole selection.",
    prices: [{ label: "Regular", price: 21.49 }],
    nutrition: {
      calories: 1570,
      proteinG: 86,
      carbsG: 192,
      fatG: 53,
      note: "full sampler",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Starter for 2–3 to share",
    image: img("fridaystm-signature-whiskey-glaze-sampler"),
  },
  {
    slug: "boneless-wings",
    name: "Boneless Wings",
    category: "apps",
    description:
      "Breaded boneless wings tossed in one of seven sauces, from mild buffalo to garlic parmesan, with ranch or blue cheese for dipping. Order eight as a starter or twelve or sixteen for a bigger share, and note the price varies by location.",
    prices: [],
    priceNote: "Price varies by location",
    nutrition: {
      calories: 610,
      proteinG: 31,
      carbsG: 43,
      fatG: 30,
      sodiumMg: 1800,
      note: "8pc plain",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("boneless-wings"),
  },
  {
    slug: "traditional-wings",
    name: "Traditional Wings",
    category: "apps",
    description:
      "Bone-in wings cooked until the skin turns crisp, then tossed in a sauce of your choice, from mild to hot. They come in starter, regular or large portions, and the six-piece order is a light, protein-rich starter for two or three people to share before a main course.",
    prices: [],
    priceNote: "Price varies by location",
    nutrition: {
      calories: 250,
      proteinG: 36,
      carbsG: 0,
      fatG: 11,
      note: "6-piece order",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Starter for 2–3 to share",
    image: img("traditional-wings"),
  },
  todoDish("pan-seared-pot-stickers", "Pan-Seared Pot Stickers", "apps"),
  todoDish("crispy-green-bean-fries", "Crispy Green Bean Fries", "apps"),
  todoDish("spinach-artichoke-dip", "Spinach Artichoke Dip", "apps"),
  {
    slug: "pretzel-bites",
    name: "Pretzel Bites",
    category: "apps",
    description:
      "Warm, soft pretzel bites dusted with cinnamon sugar and served with poblano queso for dunking. The mix of sweet coating and smoky, savoury cheese makes this an eight-piece starter for two or three people to share before the rest of the food arrives.",
    prices: [{ label: "Regular", price: 12.49 }],
    nutrition: {
      calories: 400,
      proteinG: 12,
      carbsG: 49,
      fatG: 16,
      note: "8-piece with poblano queso",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Starter for 2–3 to share",
    image: img("pretzel-bites"),
    priceRangeNote: "Philadelphia menu lists $13.49",
  },

  // ---------------------------------------------------------------- Hot Off the Grill
  {
    slug: "fridays-feast-pick-2",
    name: "Fridays Feast Pick 2",
    category: "hot-off-the-grill",
    description:
      "A two-item feast that lets you pair two grill favourites on one plate, with sides included. It is a flexible way to build your own combination from the grill menu, sized as a full main for one hungry diner.",
    prices: [{ label: "Regular", price: 19.39 }],
    allergens: [],
    allergenSource: "none",
    image: img("fridays-feast-pick-2"),
  },
  {
    slug: "fridays-feast-pick-3",
    name: "Fridays Feast Pick 3",
    category: "hot-off-the-grill",
    description:
      "A three-item feast from the grill, combining three choices into a single generous plate with sides. It suits diners who want to sample across the grill range, or anyone with a big appetite looking for variety in one order.",
    prices: [{ label: "Regular", price: 22.69 }],
    allergens: [],
    allergenSource: "none",
    image: img("fridays-feast-pick-3"),
  },
  {
    slug: "the-classic",
    name: "The Classic",
    category: "hot-off-the-grill",
    description:
      "A half rack of whiskey-glazed ribs served as a hearty grill main, with the sweet, smoky glaze the restaurant is known for. It arrives with sides, and the portion is built as a full meal for one rather than a sharing plate.",
    prices: [{ label: "Regular", price: 24.79 }],
    allergens: ["Alcohol"],
    allergenSource: "estimated",
    image: img("the-classic"),
  },
  {
    slug: "fridaystm-big-ribs",
    name: "FRIDAYS Big Ribs",
    category: "hot-off-the-grill",
    description:
      "A full rack of ribs finished with whiskey glaze or apple butter barbecue, served with fries and slaw. The full rack is the largest rib portion on the menu, with prices ranging by location, and it is a rich, filling main for serious rib fans.",
    prices: [],
    priceNote: "$14.99–$20",
    nutrition: {
      calories: 1290,
      proteinG: 60,
      carbsG: 95,
      fatG: 75,
      sodiumMg: 4920,
      note: "Full rack, whiskey glaze, with fries and slaw",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("fridaystm-big-ribs"),
  },
  {
    slug: "dragon-glazed-salmon",
    name: "Dragon-Glazed Salmon",
    category: "hot-off-the-grill",
    description:
      "A salmon fillet finished with a sweet-spiced dragon glaze and served with your choice of side. The fish stays moist under the glaze, and swapping in mashed potatoes trims the plate slightly, making it one of the lighter grill mains.",
    prices: [{ label: "Regular", price: 19.79 }],
    nutrition: {
      calories: 800,
      proteinG: 48,
      carbsG: 75,
      fatG: 35,
      note: "790 with mashed potatoes",
    },
    allergens: ["Fish", "Milk", "Sesame", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("dragon-glazed-salmon"),
  },
  {
    slug: "salmon-filet",
    name: "Salmon Filet",
    category: "hot-off-the-grill",
    description:
      "A plain grilled salmon fillet served with sides, kept simple so the fish itself carries the plate. It is a lighter choice from the grill, with mashed potatoes as the slightly lower-calorie side option, and it suits diners avoiding heavy sauces.",
    prices: [{ label: "Regular", price: 19.79 }],
    nutrition: {
      calories: 780,
      proteinG: 45,
      carbsG: 57,
      fatG: 42,
      note: "770 with mashed potatoes",
    },
    allergens: ["Fish", "Milk", "Soy"],
    allergenSource: "official",
    image: img("salmon-filet"),
  },
  {
    slug: "12oz-new-york-strip",
    name: "12oz New York Strip",
    category: "hot-off-the-grill",
    description:
      "A twelve-ounce New York strip grilled to order and served with sides, with an optional whiskey glaze. It is the biggest steak cut on the menu, rich in protein, and the glaze version adds sweetness and extra calories to the plate.",
    prices: [{ label: "Regular", price: 28.59 }],
    nutrition: {
      calories: 970,
      proteinG: 78,
      carbsG: 68,
      fatG: 44,
      note: "1,120 with whiskey glaze",
    },
    allergens: ["Milk", "Soy"],
    allergenSource: "official",
    image: img("12oz-new-york-strip"),
  },
  {
    slug: "8oz-sirloin",
    name: "8oz Sirloin",
    category: "hot-off-the-grill",
    description:
      "An eight-ounce sirloin grilled to order with sides, a middle-weight steak that balances portion and richness. The whiskey-glaze finish adds a sweet, smoky layer, while the plain version keeps the plate a little lighter.",
    prices: [{ label: "Regular", price: 22.19 }],
    nutrition: {
      calories: 780,
      proteinG: 51,
      carbsG: 69,
      fatG: 36,
      note: "830 with whiskey glaze",
    },
    allergens: ["Milk", "Soy"],
    allergenSource: "official",
    image: img("8oz-sirloin"),
  },
  {
    slug: "whiskey-glazed-chicken",
    name: "Whiskey-Glazed Chicken",
    category: "hot-off-the-grill",
    description:
      "A grilled chicken breast coated in the signature whiskey glaze, served with sides as a lighter grill main. The glaze brings sweet and smoky notes to lean chicken, making it a good middle ground between a salad and a steak.",
    prices: [{ label: "Regular", price: 14.79 }],
    allergens: ["Gluten/Wheat", "Sesame", "Alcohol"],
    allergenSource: "estimated",
    image: img("whiskey-glazed-chicken"),
  },

  // ---------------------------------------------------------------- Mains
  {
    slug: "cajun-shrimp-chicken-pasta",
    name: "Cajun Shrimp & Chicken Pasta",
    category: "mains",
    description:
      "A Cajun-spiced pasta loaded with shrimp and chicken in a creamy sauce, served with a breadstick. It is one of the richest mains on the menu, with a generous protein portion and a spicy kick that carries through every forkful.",
    prices: [{ label: "Regular", price: 18.49 }],
    nutrition: {
      calories: 1410,
      proteinG: 81,
      carbsG: 135,
      fatG: 58,
      note: "with breadstick",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("cajun-shrimp-chicken-pasta"),
  },
  {
    slug: "fried-shrimp",
    name: "Fried Shrimp",
    category: "mains",
    description:
      "Crisp fried shrimp served in a six-piece starter portion or a twelve-piece main, with a light, golden coating. The smaller size works as a snack or side to a bigger meal, while the dozen makes a full plate on its own.",
    prices: [
      { label: "6 pc", price: 6.29 },
      { label: "12 pc", price: 17.49 },
    ],
    nutrition: {
      calories: 210,
      proteinG: 10,
      carbsG: 21,
      fatG: 9,
      note: "6pc",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("fried-shrimp"),
  },
  {
    slug: "sizzling-chicken-shrimp",
    name: "Sizzling Chicken & Shrimp",
    category: "mains",
    description:
      "Chicken and shrimp served sizzling on a hot plate with mashed potatoes, arriving steaming at the table. The combination pairs lean protein with shellfish, and the sizzle keeps everything hot through the first few bites.",
    prices: [{ label: "Regular", price: 18.69 }],
    nutrition: {
      calories: 970,
      proteinG: 62,
      carbsG: 47,
      fatG: 61,
      note: "with mashed potatoes",
    },
    allergens: ["Milk", "Shellfish", "Soy"],
    allergenSource: "official",
    image: img("sizzling-chicken-shrimp"),
  },
  {
    slug: "sizzling-chicken-cheese",
    name: "Sizzling Chicken & Cheese",
    category: "mains",
    description:
      "Chicken served sizzling with melted cheese on a hot plate, a comfort-style main built around rich, savoury flavour. It arrives steaming and is best eaten straight away, while the cheese is still soft and the chicken hot.",
    prices: [{ label: "Regular", price: 19.59 }],
    allergens: ["Dairy"],
    allergenSource: "estimated",
    image: img("sizzling-chicken-cheese"),
  },
  {
    slug: "fish-chips",
    name: "Fish & Chips",
    category: "mains",
    description:
      "Battered fish fried crisp and golden, served with chips as a classic pub-style main. The coating stays crunchy against the flaky fish inside, and it is a filling, straightforward plate for fans of fried seafood.",
    prices: [{ label: "Regular", price: 17.79 }],
    nutrition: { calories: 1240, proteinG: 40, carbsG: 98, fatG: 77 },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("fish-chips"),
  },
  {
    slug: "crispy-chicken-fingers",
    name: "Crispy Chicken Fingers",
    category: "mains",
    description:
      "Three crisp chicken fingers served as a main with sides, with a crunchy coating and tender chicken inside. The classic version without dressing is the lightest way to order them, and the price varies across locations.",
    prices: [],
    priceNote: "$17.41–$20.61",
    nutrition: {
      calories: 240,
      proteinG: 19.7,
      carbsG: 13.2,
      fatG: 11.6,
      note: "3pc classic, no dressing",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("crispy-chicken-fingers"),
  },
  {
    slug: "bruschetta-chicken-pasta",
    name: "Bruschetta Chicken Pasta",
    category: "mains",
    description:
      "Pasta topped with grilled chicken and fresh bruschetta-style tomato, served with a breadstick. It is a lighter-tasting pasta than the cream-based options, with bright tomato flavour cutting through the richness of the dish.",
    prices: [{ label: "Regular", price: 13.99 }],
    nutrition: {
      calories: 1250,
      proteinG: 46,
      carbsG: 145,
      fatG: 54,
      note: "with breadstick",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("bruschetta-chicken-pasta"),
  },

  // ---------------------------------------------------------------- Burgers & Sandwiches
  {
    slug: "the-frrib-sandwich",
    name: "The FRRIB Sandwich",
    category: "burgers-sandwiches",
    description:
      "A rib-meat sandwich finished with whiskey glaze, served with a side of glaze for dipping. It packs the flavour of the grill into a handheld format, and the sweet glaze makes it one of the richest sandwiches on the menu.",
    prices: [{ label: "Regular", price: 17.09 }],
    nutrition: {
      calories: 1240,
      proteinG: 46,
      carbsG: 170,
      fatG: 40,
      note: "with whiskey glaze side",
    },
    allergens: ["Milk", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("the-frrib-sandwich"),
  },
  {
    slug: "cheeseburger",
    name: "Cheeseburger",
    category: "burgers-sandwiches",
    description:
      "A classic cheeseburger with a grilled patty, melted cheese and the usual toppings, served with a side. It is the straightforward option on the burger list, familiar and filling without the extras that push other burgers higher.",
    prices: [{ label: "Regular", price: 13.09 }],
    allergens: ["Dairy", "Gluten/Wheat"],
    allergenSource: "estimated",
    image: img("cheeseburger"),
  },
  {
    slug: "truffle-mushroom-burger",
    name: "Truffle Mushroom Burger",
    category: "burgers-sandwiches",
    description:
      "A burger topped with mushrooms and truffle flavour, giving it a rich, earthy character. It is one of the most calorie-dense burgers on the menu, so it suits diners looking for something indulgent rather than light.",
    prices: [{ label: "Regular", price: 15.49 }],
    nutrition: { calories: 1280, proteinG: 49, carbsG: 49, fatG: 100 },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("truffle-mushroom-burger"),
  },
  {
    slug: "fridaystm-signature-whiskey-glaze-burger",
    name: "FRIDAYS Signature Whiskey Glaze Burger",
    category: "burgers-sandwiches",
    description:
      "A beef burger topped with hickory-smoked bacon, cheddar, lettuce, tomato, red onion and pickles, finished with the signature whiskey glaze. The sweet, smoky sauce is what sets it apart from a plain bacon cheeseburger, and at 1,210 calories without a side it is one of the largest burgers on the menu.",
    prices: [],
    priceNote: "$15.29–$18.49 by location",
    nutrition: {
      calories: 1210,
      proteinG: 47,
      carbsG: 118,
      fatG: 62,
      sodiumMg: 2840,
      note: "without side",
    },
    allergens: ["Dairy", "Gluten/Wheat", "Alcohol"],
    allergenSource: "estimated",
    serving: "Single main",
    image: img("fridaystm-signature-whiskey-glaze-burger"),
  },
  {
    slug: "philly-cheesesteak-sandwich",
    name: "Philly Cheesesteak Sandwich",
    category: "burgers-sandwiches",
    description:
      "Thin-sliced steak griddled with onions and peppers, then tucked into a soft toasted roll under melted provolone. It is the priciest sandwich in the section and one of the heaviest plates too, built as a single filling main for guests who want a sandwich instead of a burger.",
    prices: [{ label: "Regular", price: 17.29 }],
    nutrition: { calories: 1200, proteinG: 52, carbsG: 74, fatG: 79 },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("philly-cheesesteak-sandwich"),
    priceRangeNote: "Philadelphia menu lists $18.79",
  },
  {
    slug: "fridays-crispy-chicken-sandwich",
    name: "FRIDAYS Crispy Chicken Sandwich",
    category: "burgers-sandwiches",
    description:
      "A crunchy fried chicken breast with pickles and the house TGI sauce over fresh lettuce, served on a soft bun. It is the cheapest hand-held main in the section, and the published 1,020 calories cover the sandwich as served with seasoned fries.",
    prices: [{ label: "Regular", price: 10.39 }],
    nutrition: {
      calories: 1020,
      proteinG: 42,
      carbsG: 96,
      fatG: 54,
      note: "as served with seasoned fries",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("fridays-crispy-chicken-sandwich"),
    priceRangeNote: "Philadelphia menu lists $12.59",
  },
  todoDish("fridaystm-signature-whiskey-glazed-chicken-sandwich", "FRIDAYS Signature Whiskey-Glazed Chicken Sandwich", "burgers-sandwiches"),
  todoDish("bacon-ranch-chicken-sandwich", "Bacon Ranch Chicken Sandwich", "burgers-sandwiches"),
  {
    slug: "bacon-cheeseburger",
    name: "Bacon Cheeseburger",
    category: "burgers-sandwiches",
    description:
      "A classic beef patty with hickory-smoked bacon, cheddar, lettuce and tomato on a soft bun. It is the lighter of the bacon burgers at 970 calories, and the go-to order for guests who always add bacon but do not want the heavier barbecue version.",
    prices: [{ label: "Regular", price: 14.69 }],
    nutrition: { calories: 970, proteinG: 44, carbsG: 48, fatG: 67 },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("bacon-cheeseburger"),
    priceRangeNote: "Philadelphia menu lists $16.19",
  },
  {
    slug: "texas-bbq-bacon-cheeseburger",
    name: "Texas BBQ Bacon Cheeseburger",
    category: "burgers-sandwiches",
    description:
      "A beef burger layered with barbecue sauce, hickory-smoked bacon and melted cheddar for a smoky, sweet finish. It sits in the middle of the burger range on calories, and suits guests who want extra barbecue flavour on top of the usual bacon and cheese build.",
    prices: [{ label: "Regular", price: 16.09 }],
    nutrition: { calories: 1170, proteinG: 46, carbsG: 76, fatG: 73 },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("texas-bbq-bacon-cheeseburger"),
    priceRangeNote: "Philadelphia menu lists $17.29",
  },

  // ---------------------------------------------------------------- Salad Bowls (all 5 TODO)
  todoDish("million-dollar-cobb", "Million Dollar Cobb", "salad-bowls"),
  todoDish("thai-mango-salad", "Thai Mango Salad", "salad-bowls"),
  todoDish("white-cheddar-broccoli-soup", "White Cheddar Broccoli Soup", "salad-bowls"),
  todoDish("french-onion-soup", "French Onion Soup", "salad-bowls"),
  todoDish("chicken-bacon-ranch-salad", "Chicken Bacon Ranch Salad", "salad-bowls"),

  // ---------------------------------------------------------------- Meal Deals
  {
    slug: "6oz-center-cut-sirloin",
    name: "6oz Center-Cut Sirloin",
    category: "meal-deals",
    description:
      "A grilled 6 oz USDA Choice sirloin with a charred outside and tender centre, served with seasoned fries. It is the smallest steak option on the menu, made for guests who want beef without a big portion, and at 500 calories it is also one of the lighter meal deals.",
    prices: [{ label: "Regular", price: 17.99 }],
    nutrition: {
      calories: 500,
      proteinG: 33,
      carbsG: 23,
      fatG: 31,
      note: "as served with seasoned fries",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("6oz-center-cut-sirloin"),
  },
  {
    slug: "grilled-salmon",
    name: "Grilled Salmon",
    category: "meal-deals",
    description:
      "A 6 oz sustainably raised salmon fillet, grilled until tender and flaky, served with garlic-butter broccoli. At 430 calories it is the lightest meal deal on the menu, picked by guests who want a lighter dinner with plenty of protein.",
    prices: [{ label: "Regular", price: 16.49 }],
    nutrition: {
      calories: 430,
      proteinG: 40,
      carbsG: 10,
      fatG: 25,
      note: "6 oz fillet with garlic-butter broccoli",
    },
    allergens: ["Fish", "Milk", "Soy"],
    allergenSource: "official",
    serving: "Single main",
    image: img("grilled-salmon"),
  },
  {
    slug: "crispy-chicken-fingers",
    name: "Crispy Chicken Fingers",
    category: "meal-deals",
    description:
      "Three crispy chicken fingers with seasoned fries, fresh coleslaw and a dipping sauce of your choice. The published 240 calories cover the classic three-piece fingers without dressing, so the fries and sauce add to the plate beyond that figure.",
    prices: [{ label: "Regular", price: 10.49 }],
    nutrition: {
      calories: 240,
      proteinG: 19.7,
      carbsG: 13.2,
      fatG: 11.6,
      note: "classic, 3-piece, without dressing",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("crispy-chicken-fingers"),
  },
  todoDish("cheeseburger-meal", "Cheeseburger Meal", "meal-deals"),
  todoDish("bacon-ranch-chicken-sandwich-meal", "Bacon Ranch Chicken Sandwich Meal", "meal-deals"),
  {
    slug: "boneless-wing-basket",
    name: "Boneless Wing Basket",
    category: "meal-deals",
    description:
      "Eight boneless wings in a sauce of your choice, served with seasoned fries and a dip as a full meal. The breaded chicken bites are crisp outside and tender inside, and the published 700 calories cover the basket with fries before any sauce or dressing is added.",
    prices: [{ label: "Regular", price: 10.99 }],
    nutrition: {
      calories: 700,
      proteinG: 27,
      carbsG: 54,
      fatG: 41,
      note: "8-piece basket with seasoned fries, without sauce or dressing",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Single main",
    image: img("boneless-wing-basket"),
  },
  todoDish("blackened-chicken-alfredo", "Blackened Chicken Alfredo", "meal-deals"),
  {
    slug: "chicken-caesar-salad",
    name: "Chicken Caesar Salad",
    category: "meal-deals",
    description:
      "A Caesar salad topped with grilled chicken, available as a lighter lunch portion or a larger dinner serving. Crisp lettuce, dressing and chicken make it a filling salad, with the lunch price offering the better value of the two.",
    prices: [
      { label: "Lunch", price: 11.99 },
      { label: "Dinner", price: 16.39 },
    ],
    nutrition: { calories: 730, proteinG: 23, carbsG: 20, fatG: 63 },
    allergens: ["Egg", "Fish", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("chicken-caesar-salad"),
  },

  // ---------------------------------------------------------------- Kids Meals
  {
    slug: "kid-s-cheese-sliders",
    name: "Kid's Cheese Sliders",
    category: "kids-meals",
    description:
      "Two small cheese sliders sized for a child, served as a main with a side. They carry the familiar burger flavour in a portion a younger diner can finish, with a modest calorie count for a kids meal.",
    prices: [{ label: "Regular", price: 7.49 }],
    nutrition: {
      calories: 580,
      proteinG: 28,
      carbsG: 38,
      fatG: 38,
      note: "no side",
    },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-cheese-sliders"),
    priceRangeNote:
      "A guide post lists this at $7.89 at one location — the dish-page figure is shown here; verify before publishing.",
  },
  {
    slug: "kid-s-crispy-chicken-fingers",
    name: "Kid's Crispy Chicken Fingers",
    category: "kids-meals",
    description:
      "Crisp chicken fingers sized for kids, served with honey mustard and a side of their choice. The coating stays crunchy, the portion is manageable for one child, and it is one of the most popular picks on the kids menu.",
    prices: [{ label: "Regular", price: 7.49 }],
    nutrition: {
      calories: 460,
      proteinG: 19,
      carbsG: 32,
      fatG: 28,
      note: "with honey mustard, no side",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-crispy-chicken-fingers"),
    priceRangeNote:
      "A guide post lists this at $7.89 at one location — the dish-page figure is shown here; verify before publishing.",
  },
  {
    slug: "kid-s-cheddar-mac-cheese",
    name: "Kid's Cheddar Mac & Cheese",
    category: "kids-meals",
    description:
      "A creamy cheddar mac and cheese made for younger diners, served as a main with a side. It is comfort food in a child-sized portion, mild in flavour and easy to eat, with no spicy or complicated ingredients.",
    prices: [{ label: "Regular", price: 7.19 }],
    nutrition: {
      calories: 560,
      proteinG: 24,
      carbsG: 49,
      fatG: 32,
      note: "no side",
    },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-cheddar-mac-cheese"),
    priceRangeNote:
      "A guide post lists this at $7.59 at one location — the dish-page figure is shown here; verify before publishing.",
  },
  {
    slug: "kid-s-pasta",
    name: "Kid's Pasta",
    category: "kids-meals",
    description:
      "A simple pasta for kids, served with a butter sauce or a marinara sauce and a side. The butter version is the richer of the two, while marinara keeps it lighter, and either way the portion is sized for one child.",
    prices: [{ label: "Regular", price: 7.19 }],
    nutrition: {
      calories: 380,
      proteinG: 11,
      carbsG: 45,
      fatG: 18,
      note: "butter option, no side; 280 calories with marinara",
    },
    allergens: ["Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-pasta"),
    priceRangeNote:
      "A guide post lists this at $7.59 at one location — the dish-page figure is shown here; verify before publishing.",
  },
  {
    slug: "kid-s-cup-of-dirt",
    name: "Kid's Cup of Dirt",
    category: "kids-meals",
    description:
      "A chocolate dessert cup layered like garden dirt, made as a fun finish for a kids meal. It is sweet and playful, sized for one child, and a lighter-priced way to end the meal on a treat.",
    prices: [{ label: "Regular", price: 3.29 }],
    nutrition: { calories: 370, proteinG: 4, carbsG: 65, fatG: 10 },
    allergens: ["Milk", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-cup-of-dirt"),
    priceRangeNote:
      "A guide post lists this at $3.39 at one location — the dish-page figure is shown here; verify before publishing.",
  },
  {
    slug: "kid-s-fried-shrimp",
    name: "Kid's Fried Shrimp",
    category: "kids-meals",
    description:
      "Fried shrimp in a child-sized portion, served as a kids main with a side. The shrimp are crisp and mild, but the listed price is far above the other kids meals, so it should be verified before publishing.",
    prices: [{ label: "Regular", price: 17.49 }],
    nutrition: {
      calories: 210,
      proteinG: 10,
      carbsG: 21,
      fatG: 9,
      note: "no side",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Feeds 1 child",
    image: img("kid-s-fried-shrimp"),
    todo: "Price $17.49 is an outlier vs other kids meals — verify before publishing",
    priceRangeNote:
      "A guide post lists this at $7.89 at one location — the dish-page figure is shown here; verify before publishing.",
  },

  // ---------------------------------------------------------------- Desserts
  {
    slug: "gooey-butter-cake",
    name: "Gooey Butter Cake",
    category: "desserts",
    description:
      "A warm, rich butter cake with a soft, gooey centre, served as a dessert for one or to share. It is dense and sweet, with a buttery flavour that makes it one of the most indulgent finishes on the menu.",
    prices: [{ label: "Regular", price: 9.89 }],
    nutrition: { calories: 890, proteinG: 8, carbsG: 142, fatG: 33 },
    allergens: ["Egg", "Milk", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("gooey-butter-cake"),
  },
  {
    slug: "cinnamon-sugar-pretzel-bites",
    name: "Cinnamon Sugar Pretzel Bites",
    category: "desserts",
    description:
      "Warm pretzel bites rolled in cinnamon sugar, served in a regular or large portion for dessert. They are sweet, soft and easy to share, with the larger size built for a table that wants a sweet finish together.",
    prices: [
      { label: "Regular", price: 9.49 },
      { label: "Large", price: 12.49 },
    ],
    nutrition: { calories: 890, proteinG: 15, carbsG: 146, fatG: 24 },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("cinnamon-sugar-pretzel-bites"),
  },
  {
    slug: "todo-dessert",
    name: "Third dessert — to be identified",
    category: "desserts",
    description:
      "Menu details for this dish are still being verified and will be added once confirmed.",
    prices: [],
    allergens: [],
    allergenSource: "none",
    image: img("todo-dessert"),
    todo: TODO_TEXT,
  },

  // ---------------------------------------------------------------- Drinks
  {
    slug: "fountain-drink",
    name: "Fountain Drink",
    category: "drinks",
    description:
      "A regular fountain drink with free refills, served with ice alongside your meal. It covers the usual soft-drink range, and the refill policy makes it the simplest drink choice for a dine-in visit.",
    prices: [{ label: "Regular", price: 3.29 }],
    priceNote: "Free refills",
    allergens: [],
    allergenSource: "none",
    image: img("fountain-drink"),
  },
  {
    slug: "dasani-bottled-water",
    name: "Dasani Bottled Water",
    category: "drinks",
    description:
      "A twenty-fluid-ounce bottle of Dasani water, chilled and served sealed. It is the plain, zero-calorie drink option, useful when you want something cold and simple without sugar or refills.",
    prices: [{ label: "20 fl oz (591 ml)", price: 3.9 }],
    allergens: [],
    allergenSource: "none",
    image: img("dasani-bottled-water"),
  },
  todoDish("freshly-brewed-unsweet-iced-tea-1-2-gallon-jug", "Freshly Brewed Unsweet Iced Tea (1/2 Gallon Jug)", "drinks"),
  todoDish("freshly-brewed-sweet-iced-tea-1-2-gallon-jug", "Freshly Brewed Sweet Iced Tea (1/2 Gallon Jug)", "drinks"),
  todoDish("signature-slushes", "Signature Slushes", "drinks"),
  {
    slug: "red-bull-passion-slush",
    name: "Red Bull Passion Slush",
    category: "drinks",
    description:
      "A frozen slush made with Red Bull and passion flavour, served as a regular-sized icy drink. It is sweet and energising, with a fruity finish, and it sits between a soft drink and a dessert in character.",
    prices: [{ label: "Regular", price: 5.89 }],
    nutrition: { calories: 210, proteinG: 1, carbsG: 54, fatG: 0 },
    allergens: [],
    allergenSource: "none",
    image: img("red-bull-passion-slush"),
  },
  {
    slug: "freshly-brewed-gold-peak-sweet-black-iced-tea",
    name: "Freshly Brewed Gold Peak Sweet Black Iced Tea",
    category: "drinks",
    description:
      "Gold Peak black tea brewed fresh and lightly sweetened, served over ice. It is the default iced tea order for guests who like it sweetened rather than plain, with 120 calories and 31 grams of carbohydrates in a glass.",
    prices: [{ label: "Regular", price: 3.19 }],
    nutrition: { calories: 120, proteinG: 0, carbsG: 31, fatG: 0 },
    allergens: [],
    allergenSource: "none",
    image: img("freshly-brewed-gold-peak-sweet-black-iced-tea"),
  },
  {
    slug: "freshly-brewed-gold-peak-unsweet-black-iced-tea",
    name: "Freshly Brewed Gold Peak Unsweet Black Iced Tea",
    category: "drinks",
    description:
      "Freshly brewed Gold Peak unsweet black iced tea, served cold with no sugar and no calories. It is the lightest drink on the menu, a straightforward choice for diners who want iced tea without sweetness.",
    prices: [{ label: "Regular", price: 3.19 }],
    nutrition: { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 },
    allergens: [],
    allergenSource: "none",
    image: img("freshly-brewed-gold-peak-unsweet-black-iced-tea"),
  },
  {
    slug: "strawberry-lemonade-12-gallon-jug",
    name: "Strawberry Lemonade (1/2 Gallon Jug)",
    category: "drinks",
    description:
      "A half-gallon jug of strawberry lemonade, made for sharing across the table or taking home. The jug format gives several servings at once, and the strawberry flavour keeps it sweeter than plain lemonade.",
    prices: [{ label: "1/2 Gallon Jug", price: 4.59 }],
    allergens: [],
    allergenSource: "none",
    image: img("strawberry-lemonade-12-gallon-jug"),
  },

  // ---------------------------------------------------------------- Sides
  {
    slug: "plain-broccoli",
    name: "Plain Broccoli",
    category: "sides",
    description:
      "A simple side of plain broccoli, steamed and served without heavy sauces or toppings. It is the lightest side on the menu, a good swap when you want vegetables instead of fries with your main.",
    prices: [{ label: "Regular", price: 4.09 }],
    allergens: [],
    allergenSource: "none",
    image: img("plain-broccoli"),
  },
  {
    slug: "caesar-side-salad",
    name: "Caesar Side Salad",
    category: "sides",
    description:
      "A small Caesar salad served with a breadstick, with crisp lettuce, dressing and parmesan. It works as a lighter side to a rich main, or as a small starter when you want something fresh before the main course.",
    prices: [{ label: "Regular", price: 4.79 }],
    nutrition: {
      calories: 540,
      proteinG: 16,
      carbsG: 37,
      fatG: 37,
      sodiumMg: 1060,
      note: "with breadstick",
    },
    allergens: ["Dairy"],
    allergenSource: "estimated",
    image: img("caesar-side-salad"),
  },
  {
    slug: "house-side-salad",
    name: "House Side Salad",
    category: "sides",
    description:
      "A small house salad with a breadstick, served without dressing unless you ask for one. It is a fresh, light side that pairs with almost any main, and keeping the dressing off keeps the calories down.",
    prices: [{ label: "Regular", price: 4.59 }],
    nutrition: {
      calories: 300,
      proteinG: 9,
      carbsG: 37,
      fatG: 13,
      sodiumMg: 520,
      note: "no dressing, with breadstick",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    image: img("house-side-salad"),
  },
  todoDish("garlic-butter-broccoli-cheese", "Garlic Butter Broccoli Cheese", "sides"),
  {
    slug: "basket-of-breadsticks",
    name: "Basket of Breadsticks",
    category: "sides",
    description:
      "A basket of six warm breadsticks with a soft, fluffy centre and a lightly golden outside. They arrive fresh from the oven as a shareable side to start the meal or to mop up sauces alongside a main course.",
    prices: [{ label: "Regular", price: 3.69 }],
    nutrition: {
      calories: 210,
      proteinG: 5,
      carbsG: 27,
      fatG: 10,
      note: "6 breadsticks",
    },
    allergens: ["Wheat", "Milk"],
    allergenSource: "official",
    image: img("basket-of-breadsticks"),
    priceRangeNote: "Philadelphia menu lists $4.09",
  },
  {
    slug: "side-of-sauce",
    name: "Side of Sauce",
    category: "sides",
    description:
      "An extra portion of whichever dipping or glaze sauce is already on your order, for guests who want more of it. Sweet, tangy, spicy or smoky, it is an easy way to customise every bite, and the price varies by location so no figure is published here.",
    prices: [],
    priceNote: "Price varies by location",
    allergens: [],
    allergenSource: "none",
    image: img("side-of-sauce"),
  },

  // ---------------------------------------------------------------- Platters & Trays
  {
    slug: "4-cheese-mac-cheese-party-tray",
    name: "4 Cheese Mac & Cheese Party Tray",
    category: "platters-trays",
    description:
      "A party tray of mac and cheese made with four cheeses, in a small tray or a large one for a crowd. The small tray suits a family side, while the large tray feeds a gathering, with a rich, creamy sauce throughout.",
    prices: [
      { label: "Small", price: 6.29 },
      { label: "Large", price: 22.99 },
    ],
    nutrition: {
      calories: 590,
      proteinG: 27,
      carbsG: 40,
      fatG: 37,
      note: "small tray",
    },
    allergens: ["Egg", "Milk", "Wheat"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("4-cheese-mac-cheese-party-tray"),
  },
  {
    slug: "slaw-party-tray",
    name: "Slaw Party Tray",
    category: "platters-trays",
    description:
      "A party tray of coleslaw, cool and crunchy, made to sit alongside grilled meats and fried mains. It is a simple, crowd-friendly side for a group order, adding freshness to heavier platters.",
    prices: [{ label: "Regular", price: 12.09 }],
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("slaw-party-tray"),
  },
  {
    slug: "jasmine-rice-party-tray",
    name: "Jasmine Rice Party Tray",
    category: "platters-trays",
    description:
      "A party tray of jasmine rice, lightly fragrant and fluffy, in a small tray that serves two or three or a large tray for a group. It is a plain, flexible base that pairs with saucy mains and grilled dishes alike.",
    prices: [
      { label: "Small", price: 3.09 },
      { label: "Large", price: 8.49 },
    ],
    nutrition: {
      calories: 350,
      proteinG: 5,
      carbsG: 46,
      fatG: 16,
      note: "small",
    },
    allergens: ["Soy"],
    allergenSource: "official",
    serving: "Serves 2–3 (small tray)",
    image: img("jasmine-rice-party-tray"),
  },
  todoDish("loaded-mash-potatoes-party-tray", "Loaded Mash Potatoes Party Tray", "platters-trays"),
  {
    slug: "the-bones-platter",
    name: "The Bones Platter",
    category: "platters-trays",
    description:
      "A ribs platter built for sharing, with a generous portion of bones for the table to pick through together. The price varies by location, so check with your local restaurant before ordering it for a group.",
    prices: [],
    priceNote: "Price varies by location",
    allergens: ["Alcohol"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("the-bones-platter"),
  },
  {
    slug: "wings-combo-platter",
    name: "Wings Combo Platter",
    category: "platters-trays",
    description:
      "A combination wings platter mixing bone-in and boneless wings for a group to share. It gives a table both styles at once, so nobody has to choose, and it works as a centrepiece for a casual group order.",
    prices: [{ label: "Regular", price: 18.09 }],
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("wings-combo-platter"),
  },
  {
    slug: "traditional-wings-platter",
    name: "Traditional Wings Platter",
    category: "platters-trays",
    description:
      "A platter of traditional bone-in wings for a group, served with a dip for the table. The price varies by location, so check locally, and the portion is built for sharing across four to six people.",
    prices: [],
    priceNote: "Price varies by location",
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("traditional-wings-platter"),
  },
  {
    slug: "boneless-wings-platter",
    name: "Boneless Wings Platter",
    category: "platters-trays",
    description:
      "A platter of boneless wings for a group, breaded and tossed in sauce with dips on the side. The price ranges by location, and the tray is sized for four to six people to share as a starter or a main.",
    prices: [],
    priceNote: "$20–$30",
    allergens: ["Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("boneless-wings-platter"),
  },
  {
    slug: "fridaystm-classic-app-platter",
    name: "Fridays™ Classic App Platter",
    category: "platters-trays",
    description:
      "A classic appetizer platter gathering several starters onto one tray for the group. It is built for sharing across four to six people, with enough variety that everyone finds something to pick at.",
    prices: [{ label: "Regular", price: 28.43 }],
    allergens: ["Dairy"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("fridaystm-classic-app-platter"),
  },
  {
    slug: "mozzarella-sticks-platter",
    name: "Mozzarella Sticks Platter",
    category: "platters-trays",
    description:
      "Golden-fried mozzarella and asiago sticks with a crisp shell and melted cheese inside, served with a dipping sauce of your choice in a platter portion. The small size suits a table snack, while the twelve-piece party size feeds a group.",
    prices: [
      { label: "Small", price: 10.79 },
      { label: "Party Size (12pc)", price: 23.99 },
    ],
    nutrition: { calories: 840, proteinG: 41, carbsG: 59, fatG: 47 },
    allergens: ["Milk", "Wheat", "Egg", "Soy"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("mozzarella-sticks-platter"),
  },
  {
    slug: "fridaystm-whiskey-glaze-sesame-chicken-strips-platter",
    name: "Fridays™ Whiskey Glaze Sesame Chicken Strips Platter",
    category: "platters-trays",
    description:
      "Panko-crusted chicken strips tossed in the signature whiskey glaze with sesame seasoning, served as a full platter for the table. The crunchy coating and sticky-sweet glaze carry the restaurant's best-known flavour across a sharing portion for four to six people.",
    prices: [{ label: "Regular", price: 31.09 }],
    nutrition: { calories: 810, proteinG: 38, carbsG: 119, fatG: 22 },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("fridaystm-whiskey-glaze-sesame-chicken-strips-platter"),
  },
  {
    slug: "loaded-potato-skins-platter",
    name: "Loaded Potato Skins Platter",
    category: "platters-trays",
    description:
      "Potato skins loaded with cheese, bacon and toppings, in a small tray or a party-size tray for a crowd. The party size is a substantial shareable, rich and filling, and it works as a starter for a large table.",
    prices: [
      { label: "Small", price: 12.19 },
      { label: "Party Size", price: 21.79 },
    ],
    nutrition: {
      calories: 1590,
      proteinG: 46,
      carbsG: 217,
      fatG: 62,
      sodiumMg: 2620,
      note: "party size",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("loaded-potato-skins-platter"),
  },
  {
    slug: "dessert-platter",
    name: "Dessert Platter",
    category: "platters-trays",
    description:
      "A dessert platter with a mix of sweet finishes for the table to share, so a group can taste several desserts at once. The price varies by location, and the tray is sized for four to six people to finish a meal together.",
    prices: [],
    priceNote: "Price varies by location",
    allergens: ["Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("dessert-platter"),
  },
  {
    slug: "whiskey-glaze-bbq-ribs-platter",
    name: "Whiskey Glaze & BBQ Ribs Platter",
    category: "platters-trays",
    description:
      "A large ribs platter combining whiskey-glazed and barbecue ribs for a group of four to six. It is one of the biggest sharing plates on the menu, built for a table that wants ribs as the main event.",
    prices: [{ label: "Regular", price: 70.49 }],
    allergens: ["Alcohol"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("whiskey-glaze-bbq-ribs-platter"),
  },
  {
    slug: "grilled-chicken-ribs-bundle",
    name: "Grilled Chicken & Ribs Bundle",
    category: "platters-trays",
    description:
      "A bundle of grilled chicken and barbecue ribs with salad, sized as a full meal for a group. Two racks of ribs and six chicken breasts make it a substantial order, suited to family gatherings and larger tables.",
    prices: [{ label: "Regular", price: 83.99 }],
    allergens: ["Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("grilled-chicken-ribs-bundle"),
  },
  {
    slug: "bones-bundle",
    name: "TGI Fridays Bones Bundle",
    category: "platters-trays",
    description:
      "A bundle pairing whiskey-glazed big ribs with barbecue wings, built for a group that wants both. It is one of the largest orders on the menu, with a price to match, and it feeds a crowd rather than a single diner.",
    prices: [{ label: "Regular", price: 94.29 }],
    allergens: ["Gluten/Wheat", "Alcohol"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("bones-bundle"),
  },
  {
    slug: "fridaystm-bbq-ribs-party-tray",
    name: "Fridays™ BBQ Ribs Party Tray",
    category: "platters-trays",
    description:
      "A party tray of barbecue ribs, sauced and ready to serve a group. It brings the grill flavour to a gathering without anyone cooking, and it pairs well with the other party trays on the table.",
    prices: [{ label: "Regular", price: 58.99 }],
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("fridaystm-bbq-ribs-party-tray"),
  },
  todoDish("fridaystm-cajun-shrimp-chicken-pasta-party-tray", "Fridays™ Cajun Shrimp & Chicken Pasta Party Tray", "platters-trays"),
  todoDish("fridaystm-crispy-chicken-fingers-party-tray", "Fridays™ Crispy Chicken Fingers Party Tray", "platters-trays"),
  {
    slug: "fridaystm-fried-shrimp-party-tray",
    name: "Fridays™ Fried Shrimp Party Tray",
    category: "platters-trays",
    description:
      "Fried shrimp by the dozen or in a thirty-six-piece party tray, made for sharing at a gathering. The dozen suits a small group, while the party tray covers a larger crowd with a crisp, easy-to-eat seafood option.",
    prices: [
      { label: "Dozen (12pc)", price: 17.49 },
      { label: "Party Tray (36pc)", price: 49.39 },
    ],
    allergens: ["Dairy", "Gluten/Wheat", "Shellfish"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("fridaystm-fried-shrimp-party-tray"),
  },
  {
    slug: "fridaystm-hickory-seasoned-grilled-chicken-party-tray",
    name: "Fridays™ Hickory-Seasoned Grilled Chicken Party Tray",
    category: "platters-trays",
    description:
      "Grilled chicken seasoned with hickory and sea salt, sized for a party tray. The smoky, simply grilled chicken is the lighter protein option for larger gatherings, and the whole tray carries 1,130 calories with 106 grams of protein.",
    prices: [{ label: "Regular", price: 48.09 }],
    nutrition: {
      calories: 1130,
      proteinG: 106,
      carbsG: 1,
      fatG: 26,
      note: "whole tray",
    },
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("fridaystm-hickory-seasoned-grilled-chicken-party-tray"),
  },
  {
    slug: "fridaystm-house-salad-with-chicken-party-tray",
    name: "Fridays™ House Salad with Chicken Party Tray",
    category: "platters-trays",
    description:
      "Grilled chicken over mixed greens with carrots, red cabbage, tomatoes and red onion, made as a party tray for the table. It is the lighter, salad-based option for gatherings, though no published nutrition figure exists for this tray, so no calorie count is shown here.",
    prices: [{ label: "Regular", price: 25.19 }],
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("fridaystm-house-salad-with-chicken-party-tray"),
  },
  {
    slug: "fridaystm-million-dollar-cobb-party-tray",
    name: "Fridays™ Million Dollar Cobb Party Tray",
    category: "platters-trays",
    description:
      "A Cobb-style party tray with chicken, egg and cheese, in a standard or large size for a group. It is a hearty salad tray that works as a lighter counterpoint to fried platters, with plenty of protein throughout.",
    prices: [
      { label: "Standard", price: 14.79 },
      { label: "Large", price: 16.89 },
    ],
    nutrition: {
      calories: 920,
      proteinG: 49,
      carbsG: 22,
      fatG: 73,
      note: "standard",
    },
    allergens: ["Egg", "Milk", "Soy"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("fridaystm-million-dollar-cobb-party-tray"),
  },
  {
    slug: "fridaystm-garlic-bread-sticks-party-tray",
    name: "Fridays™ Garlic Bread Sticks Party Tray",
    category: "platters-trays",
    description:
      "A dozen garlic bread sticks in a party tray, warm and soft with a garlic-butter finish. They are an easy addition to any group order, filling gaps and giving everyone something to reach for.",
    prices: [{ label: "12pc / Dozen", price: 9.69 }],
    allergens: ["Dairy", "Gluten/Wheat"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("fridaystm-garlic-bread-sticks-party-tray"),
  },
  {
    slug: "fridaystm-pan-seared-pot-stickers-party-tray",
    name: "Fridays™ Pan Seared Pot Stickers Party Tray",
    category: "platters-trays",
    description:
      "Pan-seared pot stickers in a five-piece individual portion or a twenty-four-piece party tray. The small size works as a starter for one, while the tray feeds a group with a crisp, savoury bite.",
    prices: [
      { label: "Individual (5pc)", price: 12.19 },
      { label: "Party Tray (24pc)", price: 34.89 },
    ],
    nutrition: {
      calories: 420,
      proteinG: 11,
      carbsG: 42,
      fatG: 23,
      note: "individual 5pc",
    },
    allergens: ["Fish", "Sesame", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("fridaystm-pan-seared-pot-stickers-party-tray"),
  },
  {
    slug: "mega-onion-rings",
    name: "Mega Onion Rings",
    category: "platters-trays",
    description:
      "A shareable pile of onion rings, crisp and golden, sized for four to six people to pick at together. They work as a side to a group order or as a snack on their own, with a light, crunchy coating.",
    prices: [{ label: "Regular", price: 12.09 }],
    nutrition: {
      calories: 350,
      proteinG: 5,
      carbsG: 48,
      fatG: 14,
      note: "shareable, 4–6 people",
    },
    allergens: ["Egg", "Fish", "Milk", "Sesame", "Shellfish", "Soy", "Wheat"],
    allergenSource: "official",
    serving: "Shareable, 4–6 people",
    image: img("mega-onion-rings"),
  },
  {
    slug: "garlic-broccoli-party-tray",
    name: "Garlic Broccoli Party Tray",
    category: "platters-trays",
    description:
      "A party tray of broccoli with garlic, a simple vegetable side scaled up for a group. It adds a fresh, lighter option to a table full of fried and grilled platters, and it pairs with almost any main.",
    prices: [{ label: "Regular", price: 12.09 }],
    allergens: ["Dairy"],
    allergenSource: "estimated",
    serving: "Group of 4–6",
    image: img("garlic-broccoli-party-tray"),
  },
  {
    slug: "mashed-potatoes-party-tray",
    name: "Mashed Potatoes Party Tray",
    category: "platters-trays",
    description:
      "A party tray of mashed potatoes in a small tray or a large tray for a crowd. Smooth and buttery, they are a classic comfort side that rounds out a group order of grilled meats and ribs.",
    prices: [
      { label: "Small", price: 3.09 },
      { label: "Large Tray", price: 12.49 },
    ],
    nutrition: {
      calories: 340,
      proteinG: 7,
      carbsG: 58,
      fatG: 10,
      note: "small",
    },
    allergens: ["Milk"],
    allergenSource: "official",
    serving: "Group of 4–6",
    image: img("mashed-potatoes-party-tray"),
  },
  {
    slug: "fries-party-tray",
    name: "Fries Party Tray",
    category: "platters-trays",
    description:
      "A party tray of fries, golden and salted, made for a group to share. It is the simplest crowd side on the menu, and it sits well beside wings, ribs and burgers at any gathering.",
    prices: [{ label: "Regular", price: 8.49 }],
    allergens: [],
    allergenSource: "none",
    serving: "Group of 4–6",
    image: img("fries-party-tray"),
  },

];

export function getDish(category: string, slug: string): Dish | undefined {
  return DISHES.find((d) => d.category === category && d.slug === slug);
}

export function dishesByCategory(slug: string): Dish[] {
  return DISHES.filter((d) => d.category === slug);
}

export function getCategory(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

/** Wing sauce additions per 8pc, from spec 04 §6.4 — for the nutrition calculator. */
export const WING_SAUCES: {
  slug: string;
  name: string;
  caloriesPer8pc: number;
  sodiumMg?: number;
  note?: string;
}[] = [
  { slug: "buffalo", name: "Frank's RedHot Buffalo", caloriesPer8pc: 0, sodiumMg: 1840 },
  { slug: "apple-butter-bbq", name: "Apple Butter BBQ", caloriesPer8pc: 120 },
  { slug: "al-pastor", name: "Al Pastor", caloriesPer8pc: 120 },
  { slug: "dragon-glaze", name: "Dragon-Glaze", caloriesPer8pc: 130 },
  { slug: "nashville-hot", name: "Nashville Hot", caloriesPer8pc: 200 },
  {
    slug: "whiskey-glaze",
    name: "Whiskey-Glaze",
    caloriesPer8pc: 230,
    note: "57g carbs / 54g sugar per 8pc",
  },
  { slug: "garlic-parmesan", name: "Garlic Parmesan", caloriesPer8pc: 410 },
];
