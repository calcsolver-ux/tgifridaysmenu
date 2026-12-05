// Guide / blog posts for the TGI Fridays menu guide site.
// All wording is original. Facts and figures come only from the official
// TGI Fridays Nutrition & Allergen Guide (Feb 17, 2026) and the official
// ordering menus (White Marsh MD, Erie PA and other sample locations),
// checked November 3-6, 2026. Prices vary by location and may have changed.

import type { Post } from "./types";

export const POSTS: Post[] = [
  {
    slug: "tgi-fridays-vegetarian-menu",
    title: "TGI Fridays Vegetarian Menu: Meat-Free Food Options",
    datePublished: "2026-11-06",
    dateModified: "2026-12-05",
    excerpt:
      "TGI Fridays has no dedicated vegetarian menu in the US, but a handful of meat-free dishes, sides and a plant-based burger are on the regular menu. Here is what is available, what it costs, and which popular items are not vegetarian at all.",
    sections: [
      {
        heading: "Is There a Vegetarian Menu at TGI Fridays?",
        body: "There is no dedicated vegetarian menu at TGI Fridays in the United States. Instead, the regular menu includes a small set of dishes that contain no meat, and it is up to the guest to pick them out. Nothing on the menu is certified vegetarian, so these items should be treated as potential meat-free choices that are worth confirming with the restaurant before ordering. That matters because a dish can look meat-free and still be made with a meat-based ingredient, such as a broth, or cooked in shared fryers. If you eat strictly vegetarian, ask the server about preparation before you order rather than relying on the dish name alone.",
      },
      {
        heading: "Meat-Free Dishes and Prices",
        body: "The plant-based headline item is the Beyond Meat Cheeseburger, priced at $17.39 at the White Marsh, Maryland location checked on November 6, 2026, with 1,020 calories and no side included. The official February 2026 nutrition guide also flags a fish allergen for this item, which is worth noting for anyone avoiding fish as well as meat. The starter range is more affordable: Spinach Artichoke Dip at $13.09, Pretzel Bites at $12.19 and Crispy Green Bean Fries at $9.79. Calorie counts vary widely, from 750 for the pretzel bites to 1,090 for the green bean fries as listed in the guide, so a meat-free order is not automatically a light one.",
        table: {
          headers: ["Item", "Price", "Calories"],
          rows: [
            ["Beyond Meat Cheeseburger", "$17.39", "1,020 (no side)"],
            ["Spinach Artichoke Dip", "$13.09", "1,030 (with chips)"],
            ["Pretzel Bites", "$12.19", "750"],
            ["Crispy Green Bean Fries", "$9.79", "1,090"],
            ["House Side Salad", "$4.49", "Not listed"],
            ["Jasmine Rice", "$2.89", "Not listed"],
            ["Garlic-Butter Broccoli & Cheese", "$4.29", "Not listed"],
            ["Four Cheese Mac & Cheese", "$5.79", "590"],
          ],
        },
      },
      {
        heading: "Sides That Work for a Meat-Free Meal",
        body: "The side dishes are often the most reliable vegetarian picks on the menu, and they are also the cheapest. A house side salad costs $4.49, jasmine rice $2.89, garlic-butter broccoli and cheese $4.29, and four cheese mac and cheese $5.79 with 590 calories. Two or three of these together can make a reasonable light meal for well under the price of a main course. The mac and cheese is the only side in this group with a published calorie count, so the others should be judged on ingredients rather than numbers. As with the starters, it is worth asking whether a side is cooked with any meat-based fat or stock, since that is not always clear from the menu description.",
      },
      {
        heading: "Items That Are Not Vegetarian",
        body: "Several dishes that look vegetarian at first glance are not. Loaded Potato Skins and Loaded Tots both come with bacon, Pan-Seared Pot Stickers are filled with pork, Tostada Nachos carry seasoned beef, and the French Onion Soup is made with beef broth. The Million Dollar Cobb and the Chicken Bacon Ranch Salad are also off the list, as are all chicken and seafood mains. One easy trap is the Truffle Mushroom Burger: the mushroom is a topping on a regular beef burger, not a plant-based patty, so it is not a vegetarian option at all. When in doubt, the safest question to ask is whether the dish contains meat, meat broth or bacon, since those are the three that catch people out most often.",
        list: [
          "Loaded Potato Skins and Loaded Tots — both contain bacon",
          "Pan-Seared Pot Stickers — pork filling",
          "Tostada Nachos — seasoned beef",
          "French Onion Soup — beef broth",
          "Million Dollar Cobb and Chicken Bacon Ranch Salad — meat",
          "Truffle Mushroom Burger — mushroom is a topping, not a plant-based patty",
        ],
      },
      {
        heading: "Vegetarian vs Vegan: What to Ask",
        body: "Vegetarian and vegan are not the same thing on this menu, and most of the meat-free dishes are not vegan. The cheese, dips and dressings are dairy-based, so a vegan guest will find far fewer options. There are also questions that the menu alone cannot answer, such as whether the cheese uses animal rennet and whether vegetarian items share fryers with meat dishes. Before ordering, it is worth asking the server about rennet, fryer sharing, and whether a dish can be made without dairy or egg. A short conversation at the table is the only way to get a reliable answer, because the published guide lists allergens and nutrition, not vegetarian or vegan certification.",
        list: [
          "Is the cheese made with animal rennet?",
          "Are vegetarian items cooked in fryers shared with meat?",
          "Can the dish be made without dairy or egg?",
          "Does the soup base contain beef or chicken broth?",
          "Is the sauce or dressing meat-free?",
          "Can a side be swapped for a meat-free one?",
        ],
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide were taken from the official TGI Fridays ordering menu for the White Marsh, Maryland location and checked on November 6, 2026. Calorie and allergen figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Prices vary by location and can change, and the guide lists no certified vegetarian items, so every dish here is presented as a potential meat-free choice to verify with the restaurant rather than a guaranteed vegetarian option.",
      },
    ],
    faqs: [
      {
        q: "Does TGI Fridays have a vegetarian menu?",
        a: "No. There is no dedicated vegetarian menu in the US. The regular menu includes a small number of meat-free dishes and sides, but none are certified vegetarian, so check with the restaurant before ordering.",
      },
      {
        q: "What is the vegetarian burger at TGI Fridays?",
        a: "The Beyond Meat Cheeseburger is the plant-based burger option. At White Marsh, Maryland it was priced at $17.39 with 1,020 calories and no side included. Note that the official nutrition guide flags a fish allergen for this item.",
      },
      {
        q: "Are the Loaded Potato Skins vegetarian?",
        a: "No. They are topped with hickory-smoked bacon, so they are not a vegetarian dish. The same applies to Loaded Tots, which also contain bacon.",
      },
      {
        q: "Is the Truffle Mushroom Burger plant-based?",
        a: "No. The mushroom is a topping on a regular beef burger. It is not a plant-based patty and not a vegetarian option.",
      },
      {
        q: "Is the French Onion Soup vegetarian?",
        a: "No. It is made with beef broth, so it is not suitable for vegetarians even though it contains no visible meat.",
      },
      {
        q: "What vegetarian sides can I order?",
        a: "The house side salad ($4.49), jasmine rice ($2.89), garlic-butter broccoli and cheese ($4.29) and four cheese mac and cheese ($5.79) are the main meat-free sides. Ask the server about preparation if you eat strictly vegetarian.",
      },
      {
        q: "Are any TGI Fridays vegetarian items vegan?",
        a: "Most are not, because the cheese, dips and dressings are dairy-based. Ask about rennet, fryer sharing and dairy-free preparation if you need a vegan meal.",
      },
    ],
    relatedLinks: [
      { label: "Beyond Meat Cheeseburger", href: "/burgers/beyond-meat-cheeseburger" },
      { label: "Spinach Artichoke Dip", href: "/apps/spinach-artichoke-dip" },
      { label: "Lowest Calorie Meals at TGI Fridays", href: "/blog/lowest-calorie-meals-at-tgi-fridays" },
    ],
  },
  {
    slug: "tgi-fridays-family-meals",
    title: "TGI Fridays Family Meals: Bundles, Prices & Serving Sizes",
    datePublished: "2026-11-06",
    dateModified: "2026-12-05",
    excerpt:
      "TGI Fridays family meals come as GameDay wing packs, larger dinner bundles and party trays by the piece. Here are the prices, what is in each bundle, and how many people each option is likely to feed.",
    sections: [
      {
        heading: "How Family Meals Work at TGI Fridays",
        body: "Family meals at TGI Fridays fall into four groups: family dinner deals, GameDay packs, platters and party trays, and catering. The GameDay packs are online-only bundles built around wings and fries, while the larger dinner bundles pair ribs or chicken with a salad and are meant for a full family meal. Platters and party trays are sold by the piece, which makes them better for a gathering where people graze rather than sit down to a set meal. Catering is a separate route handled through ezCater and is covered in its own guide. Prices here were checked on November 6, 2026 at White Marsh, Maryland and Erie, Pennsylvania, and the GameDay prices come from the official promotion page, so they are not necessarily available nationwide.",
      },
      {
        heading: "GameDay Packs: Wings, Sliders and Fries",
        body: "The GameDay packs are the cheapest way to feed a group, and the pricing is simple. The Kickoff pack costs $16.99 and includes 12 wings and fries. The Huddle pack costs $30.99 and adds four sliders to the same 12 wings and fries. The Touchdown pack costs $32.99 and doubles the wings to 24 with fries. The step from Huddle to Touchdown is only two dollars, so the larger pack is the better value if your group can finish 24 wings. These packs are tied to the official promotion, so availability and exact contents can vary by location and by game day.",
        table: {
          headers: ["Pack", "Price", "Includes"],
          rows: [
            ["Kickoff", "$16.99", "12 wings + fries"],
            ["Huddle", "$30.99", "12 wings + 4 sliders + fries"],
            ["Touchdown", "$32.99", "24 wings + fries"],
          ],
        },
      },
      {
        heading: "Larger Dinner Bundles",
        body: "For a full sit-down family dinner, two larger bundles are listed. The Grilled Chicken & Ribs bundle costs $83.99 and includes two racks of barbecue ribs, six chicken breasts and a house or Caesar salad. The Bones bundle costs $94.29 and pairs Whiskey-Glazed Big Ribs with barbecue traditional wings. These are substantially more expensive than the GameDay packs, but they are also a different kind of meal: a main course with a salad rather than a snack-style spread. Neither bundle comes with a published guest count, so the value depends on how much your group eats and whether the salad and sides stretch far enough.",
        table: {
          headers: ["Bundle", "Price", "Includes"],
          rows: [
            ["Grilled Chicken & Ribs", "$83.99", "2 racks BBQ ribs + 6 chicken breasts + House/Caesar salad"],
            ["Bones", "$94.29", "Whiskey-Glazed Big Ribs + BBQ traditional wings"],
          ],
        },
      },
      {
        heading: "Serving Sizes: How Many People Will It Feed?",
        body: "The official listings do not give guest counts for the bundles, which is the biggest gap in planning a family order. As a rough guide, the family platters are generally suited to around four to six people, and the same range is a sensible estimate for the larger bundles. The Kickoff pack is realistically a snack for two or three people rather than a family dinner, while the Touchdown pack with 24 wings can work as the main food for a small group watching a game. If you are feeding more than six people, the party trays or the catering menu are a better fit than a single bundle, since they scale by the piece.",
      },
      {
        heading: "Platters and Party Trays by the Piece",
        body: "Party trays are priced and portioned by piece count, which makes it easy to work out whether you have enough. Crispy Chicken Fingers come in a tray of 20, Fried Shrimp in a tray of 36, Pot Stickers in a tray of 24 and Mozzarella Sticks in a tray of 12. A 12-piece mozzarella tray is a starter for a group rather than a main, while 36 pieces of fried shrimp can anchor a spread. When comparing trays, look at the piece count rather than the price alone, because a cheaper tray with fewer pieces can work out more expensive per serving.",
        table: {
          headers: ["Tray", "Pieces"],
          rows: [
            ["Crispy Chicken Fingers", "20"],
            ["Fried Shrimp", "36"],
            ["Pot Stickers", "24"],
            ["Mozzarella Sticks", "12"],
          ],
        },
      },
      {
        heading: "How to Order a Family Meal",
        body: "Family meals are ordered through the official ordering site at order.tgifridays.com, following the same six-step online ordering flow as a regular order: pick a location, choose the bundle or tray, add any extras, review the order, pay and choose pickup or delivery. GameDay packs are online-only, so they cannot be ordered at the table. It is worth ordering early for a game day or weekend evening, since the popular packs can sell out, and double-checking the pickup time before confirming, because the bundles are made to order.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide were taken from the official TGI Fridays ordering menus for White Marsh, Maryland and Erie, Pennsylvania, with GameDay pack prices from the official promotion page, and checked on November 6, 2026. Nutrition figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Guest counts are not published for the bundles, so the serving estimates here are our own guidance based on the piece counts and contents, and prices vary by location.",
      },
    ],
    faqs: [
      {
        q: "How much is a TGI Fridays GameDay pack?",
        a: "Kickoff is $16.99 (12 wings + fries), Huddle is $30.99 (12 wings + 4 sliders + fries) and Touchdown is $32.99 (24 wings + fries). Prices were checked on November 6, 2026 and may vary by location.",
      },
      {
        q: "How many people does a TGI Fridays family bundle feed?",
        a: "No official guest count is published for the bundles. Family platters generally suit around 4 to 6 people, which is a reasonable estimate for the larger bundles too.",
      },
      {
        q: "What is in the Grilled Chicken & Ribs bundle?",
        a: "It costs $83.99 and includes 2 racks of barbecue ribs, 6 chicken breasts and a house or Caesar salad.",
      },
      {
        q: "What is in the Bones bundle?",
        a: "It costs $94.29 and includes Whiskey-Glazed Big Ribs with barbecue traditional wings.",
      },
      {
        q: "Are GameDay packs available in the restaurant?",
        a: "No, GameDay packs are online-only bundles, ordered through the official ordering site rather than at the table.",
      },
      {
        q: "How many pieces are in a party tray?",
        a: "Crispy Chicken Fingers come as 20 pieces, Fried Shrimp as 36, Pot Stickers as 24 and Mozzarella Sticks as 12.",
      },
      {
        q: "Is catering the same as a family meal?",
        a: "No. Catering is a separate service handled through ezCater, with its own larger tray menu and prices. Family bundles and party trays are ordered through the regular ordering site.",
      },
    ],
    relatedLinks: [
      { label: "Boneless Wings", href: "/wings/boneless-wings" },
      { label: "TGI Fridays Catering Menu", href: "/blog/tgi-fridays-catering-menu" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
    ],
  },
  {
    slug: "tgi-fridays-catering-menu",
    title: "TGI Fridays Catering Menu: Prices, Party Trays & Food Options",
    datePublished: "2026-11-06",
    dateModified: "2026-12-05",
    excerpt:
      "TGI Fridays catering runs through ezCater, with 19 tray items from $8.49 to $58.99. Here is the full price list, the piece counts for each tray, and what to check before you pay.",
    sections: [
      {
        heading: "How TGI Fridays Catering Works",
        body: "Catering at TGI Fridays is handled through ezCater rather than the regular restaurant ordering page. That means the menu, prices and delivery area are set through the catering platform, and the order is placed there rather than by phone or at the counter. Large-party reservations for eight or more people are a separate thing from catering and are arranged by phone within 24 hours. Some venues cannot be served at all: airport, hotel and seasonal locations are listed as ineligible. If you are planning an office lunch or a party, start with ezCater and confirm the delivery area early, because that is the most common reason an order cannot be placed.",
      },
      {
        heading: "Full Catering Price List",
        body: "The catering menu at White Marsh, Maryland lists 19 items ranging from $8.49 to $58.99. The cheapest items are the side trays, with fries and jasmine rice both at $8.49, while the most expensive is the barbecue ribs tray at $58.99. In between, the menu covers salads, dips, appetiser platters and main trays, so a full spread can be built from this list alone without ordering from the regular menu. Prices are for the White Marsh location and will vary elsewhere, but the relative order of prices is a useful guide to what costs more: mains and shrimp trays sit at the top, sides and salads at the bottom.",
        table: {
          headers: ["Item", "Price"],
          rows: [
            ["Fries", "$8.49"],
            ["Jasmine Rice", "$8.49"],
            ["Garlic Bread Sticks", "$9.69"],
            ["Slaw", "$12.09"],
            ["Garlic Broccoli", "$12.09"],
            ["Mashed Potatoes", "$12.49"],
            ["Loaded Mash Potatoes", "$14.49"],
            ["Million Dollar Cobb", "$16.89"],
            ["Loaded Potato Skins Platter", "$21.79"],
            ["4 Cheese Mac & Cheese", "$22.99"],
            ["Mozzarella Sticks Platter", "$23.99"],
            ["Spinach & Artichoke Dip", "$25.19"],
            ["House Salad with Chicken", "$25.19"],
            ["Pot Stickers", "$34.89"],
            ["Crispy Chicken Fingers", "$46.99"],
            ["Hickory Grilled Chicken", "$48.09"],
            ["Fried Shrimp", "$49.39"],
            ["Cajun Shrimp & Chicken Pasta", "$56.59"],
            ["BBQ Ribs", "$58.99"],
          ],
        },
      },
      {
        heading: "Appetiser Platters and Serving Counts",
        body: "The appetiser platters come in fixed quantities, which is what you need to plan around. A mozzarella sticks platter holds 12 sticks, pot stickers come as 24 pieces, garlic bread sticks as 12, and the mega onion rings tray serves roughly four to six people. The main trays are larger: crispy chicken fingers come as 20 pieces and fried shrimp as 36. Salads on the catering menu run from $16.89 to $25.19, garlic broccoli serves four to six, and jasmine rice serves two to three. The lesson is to compare trays by pieces and servings, not by price alone — a $23.99 mozzarella platter with 12 sticks feeds far fewer people than a $46.99 chicken fingers tray with 20 pieces.",
      },
      {
        heading: "Bundles for Larger Groups",
        body: "Two larger bundles sit alongside the tray menu and work well for a group that wants a main course rather than a spread of starters. The Grilled Chicken & Ribs bundle costs $83.99 and includes two racks of barbecue ribs, six chicken breasts and a house or Caesar salad. The Bones bundle costs $94.29 and pairs Whiskey-Glazed Big Ribs with barbecue traditional wings. These are the same bundles listed on the family meals page, and they make sense for catering when the group is small enough for one or two bundles but too large for individual orders.",
      },
      {
        heading: "How to Order Catering in 7 Steps",
        body: "Catering orders go through ezCater in seven steps: open the ezCater listing for your local TGI Fridays, choose the trays and quantities, add any bundles, set the delivery date and time, enter the delivery address, review the order and pay. Before paying, run through the pre-order checklist: confirm the serving quantities against your guest count, check that the delivery address is inside the service area, note the order deadline, ask about any extra charges, and flag any allergies. The allergy point matters in particular, because catering trays are prepared in shared kitchens and the menu carries no allergen-free guarantee.",
        list: [
          "Confirm serving quantities against your guest count",
          "Check the delivery address is inside the service area",
          "Note the order deadline before the event",
          "Ask about extra charges such as delivery or service fees",
          "Flag any allergies with the restaurant",
          "Compare trays by pieces, not by price alone",
        ],
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide come from the official TGI Fridays catering listing for White Marsh, Maryland, ordered through ezCater, and were checked on November 6, 2026. Nutrition figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Prices and availability vary by location, and catering is subject to the delivery area and venue rules set out above.",
      },
    ],
    faqs: [
      {
        q: "How do I order TGI Fridays catering?",
        a: "Through ezCater. Find your local TGI Fridays on the ezCater platform, choose trays and quantities, set the delivery date and address, then review and pay. It is not ordered through the regular restaurant ordering page.",
      },
      {
        q: "How much does TGI Fridays catering cost?",
        a: "At White Marsh, Maryland the 19-item tray menu ranges from $8.49 for fries or jasmine rice to $58.99 for barbecue ribs. Bundles cost $83.99 and $94.29.",
      },
      {
        q: "How many mozzarella sticks are in a catering platter?",
        a: "A mozzarella sticks platter holds 12 sticks and costs $23.99 at White Marsh, Maryland.",
      },
      {
        q: "How many people does a catering tray serve?",
        a: "It depends on the tray. Garlic broccoli and mega onion rings serve about 4 to 6 people, jasmine rice serves 2 to 3, chicken fingers come as 20 pieces and fried shrimp as 36 pieces.",
      },
      {
        q: "Can TGI Fridays cater at a hotel or airport venue?",
        a: "No. Airport, hotel and seasonal venues are listed as ineligible for catering.",
      },
      {
        q: "How do I book a large party at the restaurant instead?",
        a: "Large-party reservations for 8 or more people are separate from catering and are arranged by phone within 24 hours.",
      },
      {
        q: "What should I check before paying for a catering order?",
        a: "Confirm serving quantities, the delivery area, the order deadline, any extra charges and allergy information, and compare trays by pieces rather than price alone.",
      },
    ],
    relatedLinks: [
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
      { label: "Loaded Potato Skins", href: "/apps/loaded-potato-skins" },
    ],
  },
  {
    slug: "tgi-fridays-happy-hour-times-deals",
    title: "TGI Fridays Happy Hour: Times, Deals & What to Expect",
    datePublished: "2026-11-06",
    dateModified: "2026-12-05",
    excerpt:
      "The TGI Fridays $5 happy hour covers selected premium cocktails at participating locations, but there is no fixed national start or end time. Here is what the deal actually includes, the separate Monday wings offer, and how to confirm the times at your local restaurant.",
    sections: [
      {
        heading: "What Is the $5 Happy Hour?",
        body: "The TGI Fridays happy hour is a $5 deal on selected premium cocktails, beers, wines and food bites, available for dine-in only at participating locations in the United States. The key word is selected: not every drink or dish on the menu is included, and the list of included items is set by the location. It is also a dine-in offer, so it does not apply to takeout or delivery orders. Because participation varies, a location that does not take part will not honour the $5 price, and the only reliable way to know is to check with the restaurant itself before you go.",
      },
      {
        heading: "Happy Hour Times: There Is No National Schedule",
        body: "There is no fixed national start or end time published for the TGI Fridays happy hour. The widely repeated idea that it runs from 3 to 6 PM is not necessarily true for any given location, and treating it as a rule is the most common way to be disappointed. Times are set locally, so two restaurants in the same city can run different hours. The practical approach is to find your location on the restaurant locator, call ahead, and confirm the happy hour window for that day before planning a visit around it.",
      },
      {
        heading: "What You Save",
        body: "The saving is easy to work out because the price is flat. One cocktail costs $5, two cost $10, three cost $15 and four cost $20, all before tax and tip. That makes it simple to compare against the regular menu price, though the saving depends on which cocktails are included at your location. Tax and tip are added on top of the $5 price, so the final bill will be higher than the round numbers above. As a sample order, one qualifying cocktail, one beer and one food bite come to $15 before tax and tip. There is no published limit on how many $5 cocktails can be ordered, but the offer is dine-in only and subject to the location's own rules.",
        table: {
          headers: ["Cocktails", "Price (before tax + tip)"],
          rows: [
            ["1", "$5"],
            ["2", "$10"],
            ["3", "$15"],
            ["4", "$20"],
          ],
        },
      },
      {
        heading: "50-Cent Wings on Mondays",
        body: "The 50-cent wings offer is a separate promotion and is not part of happy hour. It runs every Monday from 5 PM until close, and the wings cost 50 cents each. The flavours available are Frank's RedHot Buffalo, Apple Butter BBQ, Nashville Hot, Dragon-Glaze and Garlic Parmesan. The same 50-cent pricing is behind the boneless wings deal, where 8 wings cost $4, 12 cost $6 and 16 cost $8 before tax. Like happy hour, the Monday wings offer runs at select locations, so it is worth confirming that your local restaurant takes part.",
        list: [
          "Frank's RedHot Buffalo",
          "Apple Butter BBQ",
          "Nashville Hot",
          "Dragon-Glaze",
          "Garlic Parmesan",
        ],
      },
      {
        heading: "Drinks and Food Seen on Earlier Happy Hour Menus",
        body: "The current national promotion does not publish a complete list of included cocktails or food bites, so the names below come from earlier TGI Fridays happy hour menus. They show the kind of drinks and dishes the promotion has featured, but they are not a confirmed list for the 2026 $5 offer, and availability must be checked with the restaurant. Earlier cocktail names include the Black Walnut Old Fashioned, Double Berry Mojito, Smoky Repo Ranch Water, Hawaiian Mai Tai, Classic Margarita, Fridays Original Long Island Tea and Electric Lemonade. Earlier beer, wine and seltzer choices included Coors Light, Miller Lite, Bud Light, Blue Moon Belgian White, Modelo Especial, White Claw Black Cherry, Josh Cellars Cabernet Sauvignon and Ecco Domani Pinot Grigio, plus a spirit with a single mixer in vodka, tequila, bourbon, whiskey or rum. Earlier food bites included Truffle Tot-Chos, Stuffed Mushrooms, Loaded Potato Skins, Steakhouse Meatballs and Mozzarella Sticks. None of these should be assumed to be $5 at your location today.",
        table: {
          headers: ["Earlier cocktail", "Type"],
          rows: [
            ["Black Walnut Old Fashioned", "Whiskey cocktail"],
            ["Double Berry Mojito", "Rum cocktail"],
            ["Smoky Repo Ranch Water", "Tequila cocktail"],
            ["Hawaiian Mai Tai", "Rum cocktail"],
            ["Classic Margarita", "Tequila cocktail"],
            ["Fridays Original Long Island Tea", "Mixed spirit cocktail"],
            ["Electric Lemonade", "Vodka-based cocktail"],
          ],
        },
      },
      {
        heading: "Happy Hour Outside the US",
        body: "Outside the United States the deals look different. In Australia, cocktails are listed at A$12.90, with schooners, house wine and spirits at A$6.90, plus a bites menu, and prices vary by state with no service on public holidays. In India there is no readable national price list, and the guidance is to contact the restaurant directly through tgifindia.com. The $5 US deal does not carry over to these markets, so travellers should not expect the same prices abroad.",
      },
      {
        heading: "How to Find the Happy Hour at Your Location",
        body: "Finding the happy hour takes five steps: open the restaurant locator, search by city or ZIP code, pick your location, note the phone number, and call to confirm the happy hour times and which drinks are included. Calling is the step that matters most, because the locator confirms the restaurant exists but not the current promotion. Asking about the Monday wings offer on the same call saves a second one, and it is worth confirming on the day you plan to visit, since local promotions can change.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "This guide is based on the official TGI Fridays ordering menus and promotion pages, checked on November 6, 2026, and the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026 for the food figures quoted. No national happy hour schedule is published, so the times and participating locations described here are local and must be confirmed with the individual restaurant.",
      },
    ],
    faqs: [
      {
        q: "What time is happy hour at TGI Fridays?",
        a: "There is no fixed national time. Hours are set by each participating location, so the common 3 to 6 PM idea is not necessarily true. Call your local restaurant to confirm its hours.",
      },
      {
        q: "What is included in the $5 happy hour?",
        a: "Selected premium cocktails, beers, wines and food bites at $5 each, dine-in only, at participating US locations. Not every item is included, and the list varies by location.",
      },
      {
        q: "Is happy hour available for takeout or delivery?",
        a: "No. The $5 happy hour is a dine-in-only offer at participating locations.",
      },
      {
        q: "Are the 50-cent wings part of happy hour?",
        a: "No. The 50-cent wings are a separate Monday promotion running from 5 PM until close, not part of the happy hour deal.",
      },
      {
        q: "How much are 4 cocktails at happy hour?",
        a: "$20 before tax and tip — $5 per cocktail. One costs $5, two $10, three $15 and four $20.",
      },
      {
        q: "Does happy hour run in Australia?",
        a: "Australia has its own pricing: cocktails A$12.90 and schooners, house wine and spirits A$6.90, varying by state with no service on public holidays. The US $5 deal does not apply there.",
      },
    ],
    relatedLinks: [
      { label: "Boneless Wings", href: "/wings/boneless-wings" },
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
    ],
  },
  {
    slug: "tgi-fridays-whiskey-glazed-ribs",
    title: "TGI Fridays Whiskey Glazed Ribs: Menu Price & Nutrition Facts",
    datePublished: "2026-11-06",
    dateModified: "2026-12-05",
    excerpt:
      "The Whiskey-Glazed Big Ribs are one of the most recognisable dishes at TGI Fridays, but there is no single standalone price for them. Here are the nutrition figures, how they compare with the Apple Butter BBQ ribs, and what the combo prices actually cover.",
    sections: [
      {
        heading: "What Are the Whiskey-Glazed Ribs?",
        body: "The dish is sold as FRIDAYS Big Ribs: pork ribs in a signature whiskey glaze, available as a half rack or a full rack and served with seasoned fries and coleslaw. The glaze is the defining feature, and a June 2022 menu described it as made with Jack Daniel's Tennessee Whiskey. There is also a hotter variant called Whiskey-Glaze Blaze. The current recipe and alcohol content are not stated in the February 2026 nutrition guide, so the glaze should be judged on flavour rather than on any published recipe. The ribs are not vegetarian and not gluten-free.",
      },
      {
        heading: "Nutrition: Half Rack, Full Rack and Sides",
        body: "The calorie count climbs sharply as the portion and sides grow. A half rack on its own is 570 calories, adding fries takes it to 800, and a full rack with fries and coleslaw reaches 1,290 calories. Sodium is the figure to watch: the half rack alone carries 2,420 mg, and the full rack with sides reaches 4,920 mg. Sugar is also high because of the glaze, at 54 grams for the half rack and 63 grams for the full rack with sides. Protein is generous at 28 grams for the half rack and 60 grams for the full rack, but the sodium and sugar figures make this a dish to share or to order occasionally rather than as a regular light meal.",
        table: {
          headers: ["Serving", "Calories", "Fat", "Sodium", "Carbs", "Sugar", "Protein"],
          rows: [
            ["Half rack alone", "570", "25g", "2,420 mg", "60g", "54g", "28g"],
            ["Half rack + fries", "800", "40g", "2,660 mg", "81g", "55g", "31g"],
            ["Full rack + fries + slaw", "1,290", "75g", "4,920 mg", "95g", "63g", "60g"],
          ],
        },
      },
      {
        heading: "Full Nutrition Breakdown",
        body: "The full figures for the half rack alone are 570 calories, 25 grams of fat including 9 grams saturated and no trans fat, 100 mg of cholesterol, 2,420 mg of sodium, 60 grams of carbohydrate with 1 gram of fibre, 54 grams of sugar and 28 grams of protein. The full rack with fries and coleslaw rises to 1,290 calories, 75 grams of fat including 22 grams saturated, 4,920 mg of sodium, 95 grams of carbohydrate, 63 grams of sugar and 60 grams of protein. These figures come from the official February 2026 guide and cover the ribs as served with the listed sides, so swapping a side will change the totals.",
      },
      {
        heading: "Whiskey-Glazed vs Apple Butter BBQ Ribs",
        body: "The Apple Butter BBQ half rack is the lighter of the two glazes on every measure that matters. It comes in at 460 calories against 570 for the whiskey-glazed half rack, with 1,890 mg of sodium against 2,420 mg, 31 grams of carbohydrate against 60 grams, and 24 grams of sugar against 54 grams. Protein is nearly identical at 29 grams against 28 grams. The difference is almost entirely the glaze: the whiskey glaze is sweeter and carries far more sugar and carbohydrate. If you want ribs with a smaller sugar load, the Apple Butter BBQ version is the better pick.",
        table: {
          headers: ["Half rack", "Calories", "Sodium", "Carbs", "Sugar", "Protein"],
          rows: [
            ["Whiskey-Glazed", "570", "2,420 mg", "60g", "54g", "28g"],
            ["Apple Butter BBQ", "460", "1,890 mg", "31g", "24g", "29g"],
          ],
        },
      },
      {
        heading: "Price: Why There Is No Single Number",
        body: "There is no consistent standalone price published for the whiskey-glazed ribs, which is why this guide does not give one. The closest published reference is The Classic combo, which combines a half rack of ribs with whiskey-glazed chicken fingers, crispy shrimp and two sides. That combo was priced at $24.79 in Conway, Arkansas, $25.79 in White Marsh, Maryland and Winchester, Virginia, and $26.09 in Erie, Pennsylvania. Those figures are the price of the whole combo, not the ribs alone, so they should not be quoted as the rib price. The ribs also appear in the Bones family bundle at $94.29 and in the Grilled Chicken & Ribs bundle at $83.99, but again those are bundle prices.",
        table: {
          headers: ["Location", "The Classic combo"],
          rows: [
            ["Conway, AR", "$24.79"],
            ["White Marsh, MD", "$25.79"],
            ["Winchester, VA", "$25.79"],
            ["Erie, PA", "$26.09"],
          ],
        },
      },
      {
        heading: "Allergens and Dietary Notes",
        body: "The half rack lists soy and wheat as allergens, and the dish is neither vegetarian nor gluten-free. The wheat comes from the glaze and coating, so ordering the ribs without the glaze is not a reliable way to make the dish gluten-free, and the kitchen cannot guarantee an allergen-free preparation because of shared equipment. Anyone with a soy or wheat allergy should check with the restaurant before ordering, and the full allergen guide should be consulted for the exact listing rather than relying on this summary.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Nutrition and allergen figures in this guide come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Prices are from the official TGI Fridays ordering menus for Conway, Arkansas, White Marsh, Maryland, Winchester, Virginia and Erie, Pennsylvania, checked on November 6, 2026. No standalone rib price is published, so the combo prices above are labelled as combo prices, and prices vary by location.",
      },
    ],
    faqs: [
      {
        q: "How many calories are in TGI Fridays whiskey-glazed ribs?",
        a: "A half rack alone is 570 calories, a half rack with fries is 800, and a full rack with fries and coleslaw is 1,290 calories, according to the official February 2026 nutrition guide.",
      },
      {
        q: "How much do the whiskey-glazed ribs cost?",
        a: "There is no consistent standalone price published. The closest reference is The Classic combo (half rack + chicken fingers + shrimp + 2 sides), priced from $24.79 to $26.09 across four sample locations.",
      },
      {
        q: "What is the whiskey glaze made with?",
        a: "A June 2022 menu described the glaze as made with Jack Daniel's Tennessee Whiskey. The current recipe and alcohol content are not stated in the February 2026 nutrition guide.",
      },
      {
        q: "Are the whiskey-glazed ribs gluten-free?",
        a: "No. The half rack lists soy and wheat as allergens, and the dish is not gluten-free.",
      },
      {
        q: "Are the ribs vegetarian?",
        a: "No. They are pork ribs, so they are not vegetarian.",
      },
      {
        q: "Which is lighter: whiskey-glazed or Apple Butter BBQ ribs?",
        a: "Apple Butter BBQ. A half rack is 460 calories with 24g of sugar, against 570 calories and 54g of sugar for the whiskey-glazed half rack.",
      },
      {
        q: "Is there a spicier version of the whiskey glaze?",
        a: "Yes, a hotter variant called Whiskey-Glaze Blaze is listed on the menu.",
      },
    ],
    relatedLinks: [
      { label: "Whiskey-Glazed Ribs", href: "/ribs/whiskey-glazed-ribs" },
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
      { label: "Lowest Calorie Meals at TGI Fridays", href: "/blog/lowest-calorie-meals-at-tgi-fridays" },
    ],
  },
  {
    slug: "tgi-fridays-mozzarella-sticks",
    title: "TGI Fridays Mozzarella Sticks: Price, Calories & Dipping Sauces",
    datePublished: "2026-11-05",
    dateModified: "2026-12-05",
    excerpt:
      "Mozzarella sticks are one of the most ordered starters at TGI Fridays, with four sauce flavours that change the calories dramatically. Here are the prices across five locations, the nutrition by flavour, and the 12-piece party platter.",
    sections: [
      {
        heading: "What You Get",
        body: "The standard order of mozzarella sticks is a shareable starter of breaded, fried mozzarella served with a dipping sauce. The sticks themselves are the same across the flavours; what changes is the sauce they are served with, and that choice has a big effect on the nutrition. Four sauces are offered: Original Marinara, Whiskey-Glaze, Garlic Parmesan and Frank's RedHot Buffalo. The party platter is a larger version of the same dish with 12 sticks, and it is the option to choose when the table wants to share rather than each person ordering a starter.",
      },
      {
        heading: "Prices Across Five Locations",
        body: "Prices for mozzarella sticks ranged from $10.79 to $12.89 across five locations checked on November 4, 2026, a spread of $2.10 for the same dish. Conway, Arkansas was the cheapest at $10.79, Erie, Pennsylvania and White Marsh, Maryland both charged $11.29, North Miami Beach, Florida was $12.59 and Orlando, near SeaWorld in Florida, was the most expensive at $12.89. The pattern is familiar from other dishes on this menu: tourist-area locations charge more. The price at your local restaurant will fall somewhere in this range, so treat the figures as a guide rather than a fixed price.",
        table: {
          headers: ["Location", "Price"],
          rows: [
            ["Conway, AR", "$10.79"],
            ["Erie, PA", "$11.29"],
            ["White Marsh, MD", "$11.29"],
            ["North Miami Beach, FL", "$12.59"],
            ["Orlando / SeaWorld, FL", "$12.89"],
          ],
        },
      },
      {
        heading: "Calories by Flavour",
        body: "The sauce makes a real difference. Original Marinara is the lightest at 840 calories, followed by Frank's RedHot Buffalo at 950, Garlic Parmesan at 1,160 and Whiskey-Glaze at 1,180. The whiskey glaze adds the most sugar by far, at 97 grams against just 4 grams for the other three flavours, which explains why it is the highest-calorie option despite having the lowest fat of the four at 43 grams. Buffalo sauce adds the most sodium at 3,910 mg, nearly double the 2,130 mg of the marinara and garlic parmesan versions. Protein stays almost the same across all four, at 40 to 41 grams.",
        table: {
          headers: ["Flavour", "Calories", "Fat", "Sodium", "Sugar", "Protein"],
          rows: [
            ["Original Marinara", "840", "47g", "2,130 mg", "4g", "41g"],
            ["Frank's RedHot Buffalo", "950", "60g", "3,910 mg", "4g", "41g"],
            ["Garlic Parmesan", "1,160", "79g", "2,130 mg", "4g", "41g"],
            ["Whiskey-Glaze", "1,180", "43g", "2,820 mg", "97g", "40g"],
          ],
        },
      },
      {
        heading: "The 4-Stick Combo and the Party Platter",
        body: "There are two smaller and larger ways to order the same sticks. The 4-stick combo is a lighter portion: 580 calories with marinara, 690 with buffalo, 900 with garlic parmesan and 910 with whiskey glaze. At the other end, the party platter holds 12 sticks and costs $23.99 at White Marsh and Erie. The platter uses mozzarella and Asiago cheese with a Parmesan-Romano coating and is served with marinara. For a table of three or four, the platter is usually better value than two standard orders, and the 4-stick combo suits a single diner who wants a starter without a full portion.",
        table: {
          headers: ["4-stick combo flavour", "Calories"],
          rows: [
            ["Marinara", "580"],
            ["Buffalo", "690"],
            ["Garlic Parmesan", "900"],
            ["Whiskey-Glaze", "910"],
          ],
        },
      },
      {
        heading: "Dipping Sauces",
        body: "The four sauces are Original Marinara, Whiskey-Glaze, Garlic Parmesan and Frank's RedHot Buffalo, and they are the same sauces used across the wings and other starters. Marinara is the safest choice on calories, sodium and sugar. Buffalo adds heat and a large amount of sodium. Garlic parmesan adds the most fat. Whiskey glaze adds the most sugar. If you are sharing, marinara is the best all-round pick for the table, and the other sauces are better as a second dip for those who want them rather than as the main sauce for the whole order.",
        list: [
          "Original Marinara — lightest on calories, sodium and sugar",
          "Frank's RedHot Buffalo — hottest, highest sodium at 3,910 mg",
          "Garlic Parmesan — highest fat at 79g",
          "Whiskey-Glaze — highest sugar at 97g",
        ],
      },
      {
        heading: "Allergens and Dietary Notes",
        body: "Mozzarella sticks list dairy and wheat among their allergens, with additional allergens depending on the flavour chosen, so the allergen profile is not the same for all four sauces. The dish is not gluten-free, and it is not suitable for anyone avoiding dairy. Because the sticks are fried, they may also share fryers with other items, which matters for guests with allergies. Check the official allergen guide for the exact listing for your chosen flavour before ordering.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide come from the official TGI Fridays ordering menus for five locations, checked on November 4, 2026. Calorie, fat, sodium, sugar and protein figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Prices vary by location and the party platter price is for White Marsh, Maryland and Erie, Pennsylvania.",
      },
    ],
    faqs: [
      {
        q: "How much are mozzarella sticks at TGI Fridays?",
        a: "From $10.79 to $12.89 across five locations checked on November 4, 2026. Conway, Arkansas was cheapest at $10.79 and Orlando near SeaWorld was most expensive at $12.89.",
      },
      {
        q: "How many calories are in TGI Fridays mozzarella sticks?",
        a: "It depends on the sauce: 840 with Original Marinara, 950 with Frank's RedHot Buffalo, 1,160 with Garlic Parmesan and 1,180 with Whiskey-Glaze.",
      },
      {
        q: "What sauces come with mozzarella sticks?",
        a: "Four: Original Marinara, Whiskey-Glaze, Garlic Parmesan and Frank's RedHot Buffalo.",
      },
      {
        q: "How many sticks are in the party platter?",
        a: "12 sticks. The platter costs $23.99 at White Marsh, Maryland and Erie, Pennsylvania, and is served with marinara.",
      },
      {
        q: "Which mozzarella sticks flavour is the lightest?",
        a: "Original Marinara, at 840 calories with the lowest sodium and sugar of the four flavours.",
      },
      {
        q: "Are mozzarella sticks gluten-free?",
        a: "No. They list wheat among their allergens and are not gluten-free.",
      },
      {
        q: "How many calories are in the 4-stick combo?",
        a: "580 with marinara, 690 with buffalo, 900 with garlic parmesan and 910 with whiskey glaze.",
      },
    ],
    relatedLinks: [
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
      { label: "Loaded Potato Skins", href: "/apps/loaded-potato-skins" },
      { label: "TGI Fridays Catering Menu", href: "/blog/tgi-fridays-catering-menu" },
    ],
  },
  {
    slug: "tgi-fridays-loaded-potato-skins",
    title: "TGI Fridays Loaded Potato Skins: Price, Calories & What's Included",
    datePublished: "2026-11-05",
    dateModified: "2026-12-05",
    excerpt:
      "Loaded Potato Skins are one of the heaviest starters on the TGI Fridays menu at 1,590 calories, with prices from $11.69 to $14.49. Here is what is on them, the smaller portion options, and how they compare with other starters.",
    sections: [
      {
        heading: "What's Included",
        body: "Loaded Potato Skins are potato skins topped with hickory-smoked bacon, melted cheese, ranch sour cream and green onions. The bacon is the ingredient that defines the dish and also the one that rules it out for vegetarians. The combination of potato, cheese, sour cream and bacon makes it one of the richest starters on the menu, and the nutrition figures reflect that: a standard order is a substantial amount of food on its own, closer to a small meal than a light starter to share before a main course.",
      },
      {
        heading: "Prices Across Five Locations",
        body: "Prices ranged from $11.69 to $14.49 across five locations checked on November 4, 2026, a spread of $2.80. Winchester, Virginia was the cheapest at $11.69, followed by White Marsh, Maryland at $11.89, Erie, Pennsylvania at $11.99 and Conway, Arkansas at $12.19. Orlando, near SeaWorld in Florida, was the most expensive at $14.49, nearly three dollars above the cheapest location. As with other starters, the tourist-area premium is the main reason for the gap, and the price at a given restaurant will sit somewhere within this range.",
        table: {
          headers: ["Location", "Price"],
          rows: [
            ["Winchester, VA", "$11.69"],
            ["White Marsh, MD", "$11.89"],
            ["Erie, PA", "$11.99"],
            ["Conway, AR", "$12.19"],
            ["Orlando / SeaWorld, FL", "$14.49"],
          ],
        },
      },
      {
        heading: "Nutrition: The Full Standard Order",
        body: "A standard order of Loaded Potato Skins contains 1,590 calories, 62 grams of fat including 25 grams saturated and 1 gram trans fat, 110 mg of cholesterol, 2,620 mg of sodium, 217 grams of carbohydrate including 36 grams of fibre, 6 grams of sugar and 46 grams of protein. The carbohydrate figure is unusually high for a starter because of the potato, and the fibre figure of 36 grams is also high for the same reason. Even so, at 1,590 calories this is one of the heaviest starters on the menu, and it is worth treating as a shared dish or a meal in itself rather than as a warm-up to a main course.",
      },
      {
        heading: "Smaller Portions: Combo and Table-Tizer",
        body: "There are two smaller ways to order potato skins. The combo gives three skins with ranch at 840 calories, and the Table-Tizer gives four skins at 1,120 calories, against 1,590 for the standard order. The combo is roughly half the standard order and is the sensible choice for a single diner or a table that wants a taste without filling up. The Table-Tizer sits in the middle and works well for two people sharing. The standard order is best for a larger table or as a meal on its own.",
        table: {
          headers: ["Portion", "Calories"],
          rows: [
            ["Combo — 3 skins + Ranch", "840"],
            ["Table-Tizer — 4 skins", "1,120"],
            ["Standard order", "1,590"],
          ],
        },
      },
      {
        heading: "How They Compare With Other Starters",
        body: "Against other starters, the standard potato skins are the heaviest option in the comparison. Pan-Seared Pot Stickers with Szechwan sauce come in at 650 calories, the 3-skin combo at 840, Spinach & Artichoke Dip at 1,030, the 4-skin Table-Tizer at 1,120 and the standard potato skins at 1,590. That puts the full order well above the dip and the pot stickers, and it is the only starter in this group that passes 1,500 calories. If the goal is a lighter start to the meal, the pot stickers or the 3-skin combo are the better choices.",
        table: {
          headers: ["Starter", "Calories"],
          rows: [
            ["Pan-Seared Pot Stickers w/ Szechwan", "650"],
            ["Potato Skins combo (3 skins)", "840"],
            ["Spinach & Artichoke Dip", "1,030"],
            ["Potato Skins Table-Tizer (4 skins)", "1,120"],
            ["Loaded Potato Skins (standard)", "1,590"],
          ],
        },
      },
      {
        heading: "Extras and Variations",
        body: "A February 2026 promotion called Fondue-FR! offered the option to add poblano queso for an extra $3, though availability in November was not confirmed, so it should not be assumed to be on the menu now. A variant called Bang! is also mentioned on the menu, but no separate price or nutrition figure was published for it. The safest approach is to ask at the restaurant whether either option is currently available and what it costs, rather than relying on the February promotion.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide come from the official TGI Fridays ordering menus for five locations, checked on November 4, 2026. Nutrition figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. The queso promotion dates from February 2026 and its November availability was not confirmed.",
      },
    ],
    faqs: [
      {
        q: "How much are Loaded Potato Skins at TGI Fridays?",
        a: "From $11.69 to $14.49 across five locations checked on November 4, 2026. Winchester, Virginia was cheapest at $11.69 and Orlando near SeaWorld was most expensive at $14.49.",
      },
      {
        q: "How many calories are in Loaded Potato Skins?",
        a: "A standard order is 1,590 calories. The 3-skin combo with ranch is 840 calories and the 4-skin Table-Tizer is 1,120 calories.",
      },
      {
        q: "What is on Loaded Potato Skins?",
        a: "Hickory-smoked bacon, melted cheese, ranch sour cream and green onions on potato skins.",
      },
      {
        q: "Are Loaded Potato Skins vegetarian?",
        a: "No. They are topped with hickory-smoked bacon.",
      },
      {
        q: "What is the smallest portion of potato skins?",
        a: "The combo: 3 skins with ranch at 840 calories, about half the standard order.",
      },
      {
        q: "Can I add queso to the potato skins?",
        a: "A February 2026 Fondue-FR! promotion offered poblano queso for an extra $3, but availability in November was not confirmed, so ask at the restaurant.",
      },
      {
        q: "Are potato skins the heaviest starter at TGI Fridays?",
        a: "They are among the heaviest. At 1,590 calories the standard order is well above spinach and artichoke dip (1,030) and pot stickers (650).",
      },
    ],
    relatedLinks: [
      { label: "Loaded Potato Skins", href: "/apps/loaded-potato-skins" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
      { label: "TGI Fridays Vegetarian Menu", href: "/blog/tgi-fridays-vegetarian-menu" },
    ],
  },
  {
    slug: "tgi-fridays-boneless-wings",
    title: "TGI Fridays Boneless Wings: Prices, Flavors & Calories",
    datePublished: "2026-11-05",
    dateModified: "2026-12-05",
    excerpt:
      "Boneless wings at TGI Fridays come in three sizes with seven sauces, and the sauce you pick can add up to 410 calories per 8 pieces. Here are the sizes, sauces, calories and the 50-cent Monday deal.",
    sections: [
      {
        heading: "Sizes and How to Order",
        body: "Boneless wings are sold in three sizes: Starter with 8 pieces, Regular with 12 and Large with 16. Each order comes with a choice of one of seven sauces and a dip of either ranch or blue cheese. The wings are boneless chicken pieces rather than whole wings, which is why they eat more like chicken bites than traditional wings. There is no regular nationwide price published for boneless wings, so the only published prices are the promotional ones, and the price at a given restaurant will depend on local pricing rather than a national menu price.",
      },
      {
        heading: "The Seven Sauces",
        body: "Seven sauces are offered, and they range from zero added calories to a substantial addition. Frank's RedHot Buffalo adds no calories per 8 pieces, Apple Butter BBQ and Al Pastor each add 120, Dragon-Glaze adds 130, Nashville Hot adds 200, Whiskey-Glaze adds 230 and Garlic Parmesan adds the most at 410. The same pattern holds for the totals: 8 plain wings are 610 calories, and with sauce the total runs from 610 with buffalo to 1,020 with garlic parmesan. Choosing buffalo over garlic parmesan saves 410 calories on the same 8 wings, which is the single biggest decision in the order.",
        table: {
          headers: ["Sauce", "Added calories (per 8pc)", "Total for 8pc"],
          rows: [
            ["Frank's RedHot Buffalo", "0", "610"],
            ["Apple Butter BBQ", "120", "730"],
            ["Al Pastor", "120", "730"],
            ["Dragon-Glaze", "130", "740"],
            ["Nashville Hot", "200", "810"],
            ["Whiskey-Glaze", "230", "840"],
            ["Garlic Parmesan", "410", "1,020"],
          ],
        },
      },
      {
        heading: "Calories by Size",
        body: "Before sauce or dressing, the plain wings are 610 calories for 8 pieces, 920 for 12 and 1,220 for 16. Those figures are for the wings alone, so the sauce and dip are added on top. A 16-piece order with garlic parmesan sauce would be far higher than the plain 1,220 figure, while an 8-piece order with buffalo sauce stays at 610. The practical rule is to pick the size first and then the sauce, because the sauce can matter as much as four extra wings: garlic parmesan on 8 pieces adds 410 calories, which is most of the difference between an 8-piece and a 12-piece plain order.",
        table: {
          headers: ["Size", "Pieces", "Plain calories"],
          rows: [
            ["Starter", "8", "610"],
            ["Regular", "12", "920"],
            ["Large", "16", "1,220"],
          ],
        },
      },
      {
        heading: "Dressings and Full Nutrition",
        body: "The dip adds calories too. Ranch dressing is 130 calories with 300 mg of sodium per 1.25 fluid ounce serving, and blue cheese is 200 calories with 310 mg of sodium for the same size. The full nutrition for 8 plain wings is 610 calories, 30 grams of fat including 6 grams saturated and no trans fat, 50 mg of cholesterol, 1,800 mg of sodium, 43 grams of carbohydrate including 5 grams of fibre, 7 grams of sugar and 31 grams of protein. Buffalo sauce adds 1,840 mg of sodium on top of that, and whiskey-glaze sauce adds 57 grams of carbohydrate and 54 grams of sugar, so the sauce changes the nutrition well beyond the calorie count.",
      },
      {
        heading: "Boneless vs Traditional Wings",
        body: "Boneless and traditional wings are quite different nutritionally, even before sauce. For 8 pieces with no sauce, boneless wings are 610 calories with 30 grams of fat, 31 grams of protein and 43 grams of carbohydrate, while traditional wings are 340 calories with 15 grams of fat, 48 grams of protein and no carbohydrate. Traditional wings are lighter and higher in protein because they are whole wings without breading, while boneless wings carry the breading that adds carbohydrate and calories. If protein per calorie is the goal, traditional wings win; if the preference is for boneless pieces with sauce, the trade-off is the extra carbohydrate.",
        table: {
          headers: ["8 pieces, no sauce", "Calories", "Fat", "Protein", "Carbs"],
          rows: [
            ["Boneless wings", "610", "30g", "31g", "43g"],
            ["Traditional wings", "340", "15g", "48g", "0g"],
          ],
        },
      },
      {
        heading: "The 50-Cent Monday Deal",
        body: "The best published price for boneless wings is the 50-cent promotion, run through Fridays United from 5 PM until close at select locations. Under the deal, 8 wings cost $4, 12 cost $6 and 16 cost $8 before tax. That is the Monday wings offer described in the happy hour guide, and it is a separate promotion from happy hour itself. Because it runs only at select locations, it is worth confirming that the local restaurant takes part before planning a visit around it.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Nutrition figures in this guide come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. Prices are promotional prices from the official TGI Fridays ordering menus and promotion pages, checked on November 5, 2026. No regular nationwide price is published for boneless wings, so only the promotional prices are given here.",
      },
    ],
    faqs: [
      {
        q: "How much are boneless wings at TGI Fridays?",
        a: "There is no regular nationwide price published. Under the 50-cent Monday promotion, 8 wings cost $4, 12 cost $6 and 16 cost $8 before tax, at select locations from 5 PM until close.",
      },
      {
        q: "How many calories are in 8 boneless wings?",
        a: "610 calories plain, before sauce or dressing. With sauce the total runs from 610 with buffalo to 1,020 with garlic parmesan.",
      },
      {
        q: "What sauces can I get on boneless wings?",
        a: "Seven: Frank's RedHot Buffalo, Nashville Hot, Garlic Parmesan, Whiskey-Glaze, Apple Butter BBQ, Dragon-Glaze and Al Pastor.",
      },
      {
        q: "Which boneless wing sauce is lowest in calories?",
        a: "Frank's RedHot Buffalo adds no calories per 8 pieces. Garlic Parmesan adds the most, at 410 calories per 8 pieces.",
      },
      {
        q: "What dips come with boneless wings?",
        a: "Ranch or blue cheese. Ranch is 130 calories and blue cheese is 200 calories per 1.25 fluid ounce serving.",
      },
      {
        q: "Are boneless or traditional wings lighter?",
        a: "Traditional wings are lighter: 340 calories for 8 pieces with no sauce, against 610 for boneless, and they have more protein (48g vs 31g) and no carbohydrate.",
      },
      {
        q: "When is the 50-cent wings deal?",
        a: "Every Monday from 5 PM until close at select locations, through the Fridays United promotion. It is separate from happy hour.",
      },
    ],
    relatedLinks: [
      { label: "Boneless Wings", href: "/wings/boneless-wings" },
      { label: "TGI Fridays Happy Hour", href: "/blog/tgi-fridays-happy-hour-times-deals" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
    ],
  },
  {
    slug: "lowest-calorie-meals-at-tgi-fridays",
    title: "Lowest Calorie Meals at TGI Fridays: 10 Options to Consider",
    datePublished: "2026-11-05",
    dateModified: "2026-12-05",
    excerpt:
      "The lightest meals at TGI Fridays start at 300 calories, and the top 10 runs to 800. Here are the ten lowest-calorie plates, the dressings and sides that change the total, and the simplest swaps to keep a meal light.",
    sections: [
      {
        heading: "The 10 Lowest-Calorie Meals",
        body: "The lightest meal on the list is a house salad without dressing plus a breadstick at 300 calories, and the heaviest of the ten is a half rack of Apple Butter BBQ ribs with fries and coleslaw at 800 calories. In between, the list is dominated by salads and bowls: Caesar salad with a breadstick and Thai mango salad with pot stickers both at 540, the Aloha chicken bowl at 630 and the chicken al pastor bowl at 700. Three salmon and sirloin plates with mashed potatoes and garlic-butter broccoli fill the 770 to 790 range. The full list gives a useful spread of options, from a light salad to a full steak or salmon plate, all under 800 calories.",
        table: {
          headers: ["Meal", "Calories", "Sodium", "Protein"],
          rows: [
            ["House Salad w/o Dressing + Breadstick", "300", "520 mg", "Not listed"],
            ["Caesar Salad + Breadstick", "540", "1,060 mg", "Not listed"],
            ["Thai Mango Salad w/ Pot Stickers", "540", "1,570 mg", "Not listed"],
            ["Aloha Chicken Bowl", "630", "990 mg", "26g"],
            ["Chicken Al Pastor Bowl", "700", "1,600 mg", "29g"],
            ["Salmon Fillet + Mashed Potatoes + Garlic-Butter Broccoli", "770", "2,630 mg", "47g"],
            ["8oz Sirloin + Mashed Potatoes + Garlic-Butter Broccoli", "780", "2,590 mg", "51g"],
            ["Salmon Fillet + Jasmine Rice + Garlic-Butter Broccoli", "780", "1,590 mg", "45g"],
            ["Dragon-Glazed Salmon + Mashed Potatoes + Garlic-Butter Broccoli", "790", "2,940 mg", "50g"],
            ["Big Ribs Half-Rack Apple Butter BBQ + Fries + Coleslaw", "800", "2,200 mg", "32g"],
          ],
        },
      },
      {
        heading: "Salads and Bowls: The Lightest Choices",
        body: "The five lightest options are all salads or bowls, and they are the best starting point for a low-calorie meal. The house salad without dressing plus a breadstick is the clear leader at 300 calories and just 520 mg of sodium. The Caesar salad with a breadstick and the Thai mango salad with pot stickers both sit at 540 calories, though the Thai mango salad carries far more sodium at 1,570 mg. The two bowls, Aloha chicken at 630 calories and chicken al pastor at 700, add real protein at 26 and 29 grams, which makes them more filling than the salads despite the higher calorie count.",
      },
      {
        heading: "Salmon and Steak Plates Under 800 Calories",
        body: "The heavier end of the top ten shows that a full protein plate can still stay under 800 calories when the sides are chosen well. Salmon fillet with mashed potatoes and garlic-butter broccoli is 770 calories with 47 grams of protein, and the same salmon with jasmine rice instead of mashed potatoes is 780 calories with 45 grams of protein but much less sodium at 1,590 mg. The 8oz sirloin with mashed potatoes and garlic-butter broccoli is 780 calories with the highest protein on the list at 51 grams, and the dragon-glazed salmon version is 790 calories with 50 grams of protein. These are complete meals, not snacks, and they show that the side dish matters as much as the main.",
      },
      {
        heading: "Dressings: A Small Choice With a Big Effect",
        body: "Dressing can add anywhere from 70 to 200 calories to a salad, which is a large share of a 300-calorie plate. Balsamic vinaigrette is the lightest at 70 calories, followed by sweet heat mango at 100, ranch at 130, lemon vinaigrette at 140, and Caesar and honey mustard both at 190, with blue cheese the heaviest at 200. Ordering dressing on the side and using only part of it is the simplest way to keep the benefit without the full calorie cost, and choosing balsamic vinaigrette over blue cheese saves 130 calories on the same salad.",
        table: {
          headers: ["Dressing", "Calories"],
          rows: [
            ["Balsamic Vinaigrette", "70"],
            ["Sweet Heat Mango", "100"],
            ["Ranch", "130"],
            ["Lemon Vinaigrette", "140"],
            ["Caesar", "190"],
            ["Honey Mustard", "190"],
            ["Blue Cheese", "200"],
          ],
        },
      },
      {
        heading: "Sides: The Easiest Swap",
        body: "The side dish is the easiest swap on the menu. Garlic-butter broccoli is 110 calories, seasoned fries are 230, mashed potatoes are 340 and four-cheese mac and cheese is 590. Swapping fries for broccoli saves 120 calories, and swapping mac and cheese for broccoli saves 480, which is more than the difference between several of the meals on the top-ten list. The salmon plates in the list already use this logic: the version with jasmine rice instead of mashed potatoes cuts sodium sharply, and the broccoli side keeps the total down. When ordering any main, asking for broccoli instead of fries or mac and cheese is the single most effective change.",
        table: {
          headers: ["Side", "Calories"],
          rows: [
            ["Garlic-butter broccoli", "110"],
            ["Seasoned fries", "230"],
            ["Mashed potatoes", "340"],
            ["Four-cheese mac & cheese", "590"],
          ],
        },
      },
      {
        heading: "Watch the Sodium, Not Just the Calories",
        body: "The top-ten list is ranked by calories, but sodium varies widely and is worth checking separately. The lightest meal, the house salad, is also the lowest in sodium at 520 mg. At the other end, the dragon-glazed salmon plate carries 2,940 mg of sodium, and the salmon with mashed potatoes carries 2,630 mg, even though both are under 800 calories. The salmon with jasmine rice is the better pick on sodium at 1,590 mg for the same 780 calories. A low-calorie meal is not automatically a low-sodium one, and the glaze or sauce is usually the reason for the gap.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Calorie, sodium and protein figures in this guide come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026. The meal combinations are plates assembled from the guide's figures, and the dressing and side figures are the guide's per-serving values. Prices are not listed here because this guide is about nutrition rather than cost, and the figures are for the combinations as stated, so changing a side or dressing will change the totals.",
      },
    ],
    faqs: [
      {
        q: "What is the lowest calorie meal at TGI Fridays?",
        a: "A house salad without dressing plus a breadstick, at 300 calories and 520 mg of sodium.",
      },
      {
        q: "What are the 10 lowest calorie meals?",
        a: "House salad with breadstick (300), Caesar salad with breadstick (540), Thai mango salad with pot stickers (540), Aloha chicken bowl (630), chicken al pastor bowl (700), salmon with mashed potatoes and broccoli (770), 8oz sirloin with mashed potatoes and broccoli (780), salmon with jasmine rice and broccoli (780), dragon-glazed salmon with mashed potatoes and broccoli (790), and Apple Butter BBQ half rack with fries and coleslaw (800).",
      },
      {
        q: "Which dressing is lowest in calories?",
        a: "Balsamic vinaigrette at 70 calories. Blue cheese is the highest at 200 calories.",
      },
      {
        q: "What is the lowest calorie side at TGI Fridays?",
        a: "Garlic-butter broccoli at 110 calories, against 230 for seasoned fries, 340 for mashed potatoes and 590 for four-cheese mac and cheese.",
      },
      {
        q: "Is the salmon plate low in calories?",
        a: "Yes. Salmon fillet with mashed potatoes and garlic-butter broccoli is 770 calories with 47g of protein, and with jasmine rice instead it is 780 calories with much less sodium.",
      },
      {
        q: "Which low-calorie meal has the most protein?",
        a: "The 8oz sirloin with mashed potatoes and garlic-butter broccoli, at 780 calories and 51g of protein.",
      },
      {
        q: "Are low-calorie meals also low in sodium?",
        a: "Not always. The dragon-glazed salmon plate is 790 calories but carries 2,940 mg of sodium, while the house salad is 300 calories with only 520 mg.",
      },
    ],
    relatedLinks: [
      { label: "TGI Fridays Vegetarian Menu", href: "/blog/tgi-fridays-vegetarian-menu" },
      { label: "TGI Fridays Whiskey Glazed Ribs", href: "/blog/tgi-fridays-whiskey-glazed-ribs" },
      { label: "Boneless Wings", href: "/wings/boneless-wings" },
    ],
  },
  {
    slug: "does-tgi-fridays-have-a-kids-menu",
    title: "Does TGI Fridays Have a Kids Menu",
    datePublished: "2026-11-04",
    dateModified: "2026-12-05",
    excerpt:
      "Yes, TGI Fridays has a kids menu in the US, with mains from $7.59 to $7.89 and a dessert for $3.39. Here is what is on it, what each item includes, and how the UK Kids Eat Free offer works.",
    sections: [
      {
        heading: "Yes, There Is a Kids Menu",
        body: "TGI Fridays does have a kids menu in the United States, with smaller portions of familiar dishes at lower prices than the adult menu. The items are aimed at younger children and come with a kids' side, which keeps the meal simple for families. The menu is short, with five mains and one dessert listed at the White Marsh, Maryland location, and it is available for dine-in and online ordering. Parents should note that the kids menu is separate from the adult menu, so the items and prices below are the kids' versions, not smaller adult portions.",
      },
      {
        heading: "Kids Mains and Prices",
        body: "The kids mains are priced between $7.59 and $7.89 at White Marsh, Maryland. Kid's Cheese Sliders cost $7.89, Kid's Crispy Chicken Fingers cost $7.89 and come as three fingers with honey mustard and a kids' side, Kid's Cheddar Mac & Cheese costs $7.59, Kid's Pasta costs $7.59 and is served with butter and Parmesan-Romano or tomato marinara, and Kid's Fried Shrimp costs $7.89 and comes as six shrimp with a side. The price range is narrow, so the choice is really about what the child likes rather than what costs less, and the chicken fingers and fried shrimp are the two that come with a side included.",
        table: {
          headers: ["Kids item", "Price", "Includes"],
          rows: [
            ["Kid's Cheese Sliders", "$7.89", "Not listed"],
            ["Kid's Crispy Chicken Fingers", "$7.89", "3 fingers + Honey Mustard + kids' side"],
            ["Kid's Cheddar Mac & Cheese", "$7.59", "Not listed"],
            ["Kid's Pasta", "$7.59", "Butter + Parmesan-Romano or tomato marinara"],
            ["Kid's Fried Shrimp", "$7.89", "6 shrimp + side"],
          ],
        },
      },
      {
        heading: "Kids Dessert",
        body: "The kids dessert is the Kid's Cup of Dirt, priced at $3.39. It is chocolate pudding topped with crumbled cookies, a simple dessert that fits the kids menu in both size and price. At under half the price of a kids main, it is an easy add-on, though it is worth remembering that it is a sweet finish to a meal that may already include a sugary drink. No other kids dessert was listed at the location checked, so the Cup of Dirt is the dessert option for children.",
      },
      {
        heading: "The UK Kids Menu and Kids Eat Free",
        body: "The UK kids menu is different from the US one. It includes burgers, hotdogs, pasta tubes, quesadillas and chicken tenders, along with vegetable sticks, a make-your-own sundae, fizzy fruit coolers and shakes. The UK also runs a Kids Eat Free offer for Stripes Rewards members: children aged 12 and under eat free with a full-price adult main, at participating restaurants. The offer is UK-only, so it does not apply at US locations, and it requires Stripes Rewards membership and a full-price adult main to qualify.",
      },
      {
        heading: "How to Order From the Kids Menu",
        body: "Kids menu items can be ordered in the restaurant or online through the official ordering site, following the same six-step online ordering flow as a regular order: pick a location, choose the kids items, add any extras, review the order, pay and choose pickup or delivery. When ordering online, the kids items appear in their own section, so they are easy to find without scrolling through the adult menu. For dine-in, the kids menu is available on request, and the server can confirm which sides are available with each item.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Prices in this guide come from the official TGI Fridays ordering menu for White Marsh, Maryland, checked on November 4, 2026. The UK kids menu and Kids Eat Free details come from the official UK TGI Fridays listings. Nutrition figures come from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026, where published for the items in question.",
      },
    ],
    faqs: [
      {
        q: "Does TGI Fridays have a kids menu?",
        a: "Yes. The US kids menu has five mains priced from $7.59 to $7.89 and a dessert at $3.39, at the White Marsh, Maryland location checked.",
      },
      {
        q: "How much are kids meals at TGI Fridays?",
        a: "Kids mains cost $7.59 to $7.89. Cheddar mac and cheese and pasta are $7.59; cheese sliders, crispy chicken fingers and fried shrimp are $7.89.",
      },
      {
        q: "What is in the Kid's Crispy Chicken Fingers meal?",
        a: "Three chicken fingers with honey mustard and a kids' side, priced at $7.89.",
      },
      {
        q: "What dessert is on the kids menu?",
        a: "The Kid's Cup of Dirt: chocolate pudding with crumbled cookies, priced at $3.39.",
      },
      {
        q: "Is there a Kids Eat Free offer at TGI Fridays?",
        a: "In the UK, yes: Stripes Rewards members get Kids Eat Free for children aged 12 and under with a full-price adult main, at participating restaurants. The offer is UK-only.",
      },
      {
        q: "What is on the UK kids menu?",
        a: "Burgers, hotdogs, pasta tubes, quesadillas and chicken tenders, plus vegetable sticks, a make-your-own sundae, fizzy fruit coolers and shakes.",
      },
      {
        q: "Can I order kids meals online?",
        a: "Yes. Kids menu items can be ordered through the official ordering site, in their own section, for pickup or delivery.",
      },
    ],
    relatedLinks: [
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
      { label: "TGI Fridays Catering Menu", href: "/blog/tgi-fridays-catering-menu" },
      { label: "Mozzarella Sticks", href: "/apps/mozzarella-sticks" },
    ],
  },
  {
    slug: "who-owns-tgi-fridays",
    title: "Who Owns TGI Fridays in USA",
    datePublished: "2026-11-03",
    dateModified: "2026-12-05",
    excerpt:
      "TGI Fridays has changed owners five times since it was founded in 1965, and since 2025 it has been owned by Sugarloaf Holdings. Here is the full ownership timeline, the bankruptcy filing, and who runs the brand today.",
    sections: [
      {
        heading: "Who Owns TGI Fridays Now?",
        body: "Since 2025, TGI Fridays has been owned by Sugarloaf Holdings, and the brand is managed by Sugarloaf TGIF Management LLC. Ray Blanchette, who was chief executive from 2018 to 2023, returned in January 2025 as part of the Sugarloaf ownership. The change came after the bankruptcy filing of the former US operating company in November 2024, and it is important to separate the brand itself from the company that used to run the corporate restaurants: the franchisor and the brand intellectual property sit in a separate company, TGI Fridays Franchisor LLC, which was not part of the bankruptcy.",
      },
      {
        heading: "Ownership Timeline",
        body: "The restaurant was founded in 1965 by Alan Stillman, who ran it for its first decade. From 1975 to 2014 it was owned by Carlson, which bought the business when it had just 12 locations and grew it into a national chain. From 2014 to 2019 it was owned by Sentinel Capital together with TriArtisan, and from 2019 to 2025 by TriArtisan with other investors, including MFP Partners. An attempt to take the company public in 2019 failed, and the planned merger with Allegro Merger Corp was cancelled in 2020. Since 2025 the owner has been Sugarloaf Holdings.",
        table: {
          headers: ["Period", "Owner"],
          rows: [
            ["1965–1975", "Alan Stillman (founder)"],
            ["1975–2014", "Carlson (bought with 12 locations)"],
            ["2014–2019", "Sentinel Capital + TriArtisan"],
            ["2019–2025", "TriArtisan + investors (incl. MFP Partners)"],
            ["Since 2025", "Sugarloaf Holdings (Ray Blanchette)"],
          ],
        },
      },
      {
        heading: "The 2024 Bankruptcy Filing",
        body: "On November 2, 2024, TGI Fridays Inc., the company that owned and operated 39 corporate restaurants in the US, filed for Chapter 11 bankruptcy. The filing did not cover the franchisor or the franchisees: the brand and its intellectual property sit in TGI Fridays Franchisor LLC, which was separate, and the 56 franchisees operating across 41 countries were not part of the case. A liquidation plan for the filing company was confirmed in July 2026. The distinction matters because the bankruptcy was about the corporate restaurant operator, not the brand as a whole, which is why franchised restaurants kept trading.",
      },
      {
        heading: "Is TGI Fridays a Public Company?",
        body: "No. TGI Fridays is not a public company. The 2019 attempt to list it through a merger with Allegro Merger Corp was cancelled in 2020, and the company has remained privately held since. That means there are no public shares to buy and no public filings of the kind a listed company would produce. Ownership has passed between private equity firms and private investors throughout its history, and the current owner, Sugarloaf Holdings, is also private.",
      },
      {
        heading: "Franchising Around the World",
        body: "Franchising is a large part of how the brand operates outside the US. The India master franchise is held by USR Hospitality, which had 51 restaurants as of October 2025. The franchise network as a whole covered 56 franchisees in 41 countries at the time of the bankruptcy filing. Because the franchisor is separate from the former corporate operator, the franchise business continued through the bankruptcy, and the brand's international presence is run through these franchise agreements rather than through company-owned restaurants.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "The ownership and bankruptcy facts in this guide are drawn from the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026 for context, the official TGI Fridays ordering menus and location listings, and public reporting of the bankruptcy filing and ownership changes, checked on November 3, 2026. Dates and figures are given as reported; the liquidation plan confirmation is dated July 2026.",
      },
    ],
    faqs: [
      {
        q: "Who owns TGI Fridays now?",
        a: "Sugarloaf Holdings, since 2025. The brand is managed by Sugarloaf TGIF Management LLC, and Ray Blanchette returned as chief executive in January 2025.",
      },
      {
        q: "Who founded TGI Fridays?",
        a: "Alan Stillman founded the first restaurant in 1965 and ran it until Carlson bought the business in 1975.",
      },
      {
        q: "Did TGI Fridays go bankrupt?",
        a: "The US company that owned and operated 39 corporate restaurants filed for Chapter 11 on November 2, 2024. The franchisor and the franchisees were not part of the filing, and a liquidation plan was confirmed in July 2026.",
      },
      {
        q: "Is TGI Fridays a public company?",
        a: "No. A 2019 attempt to list through a merger with Allegro Merger Corp was cancelled in 2020, and the company remains privately held.",
      },
      {
        q: "Who owned TGI Fridays before Sugarloaf?",
        a: "TriArtisan with other investors from 2019 to 2025, Sentinel Capital with TriArtisan from 2014 to 2019, and Carlson from 1975 to 2014.",
      },
      {
        q: "Who runs TGI Fridays in India?",
        a: "USR Hospitality holds the India master franchise, with 51 restaurants as of October 2025.",
      },
    ],
    relatedLinks: [
      { label: "What Happened to TGI Fridays", href: "/blog/what-happened-to-tgi-fridays" },
      { label: "What Does TGI Fridays Mean", href: "/blog/what-does-tgi-fridays-mean" },
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
    ],
  },
  {
    slug: "what-does-tgi-fridays-mean",
    title: "What Does TGI Fridays Mean",
    datePublished: "2026-11-03",
    dateModified: "2026-12-05",
    excerpt:
      "TGIF stands for Thank God It's Friday, a phrase that was already in use decades before the restaurant opened in 1965. Here is where the phrase came from, what the initials stand for, and how the restaurant took its name from it.",
    sections: [
      {
        heading: "What TGIF Stands For",
        body: "TGIF stands for Thank God It's Friday. It is an initialism, made from the first letters of each word in the phrase, and it is also written in its dotted form as T.G.I.F. The shorter form TGI stands for Thank God It's, and Fridays is the full word for the day. The official expansion used by the restaurant is Thank God It's Friday, and the softer version Thank Goodness It's Friday is also used as an alternative. The meaning is the same in both: relief and celebration that the working week is over and the weekend has arrived.",
      },
      {
        heading: "The Phrase Is Older Than the Restaurant",
        body: "The phrase Thank God It's Friday was in use long before the restaurant opened. It was already circulating among university students in the United States in the 1930s, and in December 1936 the University of Missouri had a Thank-God-It's-Friday Club. By 1941, schoolchildren were using TGIF as a shorthand. The phrase captured a feeling that was already part of American life: the end of the working week as a moment worth marking. The restaurant did not invent the expression; it borrowed a phrase that people already knew and used it as a name.",
      },
      {
        heading: "The First Restaurant, 1965",
        body: "The first TGI Fridays restaurant was founded on March 15, 1965, on First Avenue and 63rd Street in Manhattan, New York, by Alan Stillman. The name was a direct reference to the phrase, and the restaurant's slogan was It's Friday all the time here, a promise that the end-of-week feeling would be available every day. The first restaurant had a red-and-white-striped facade that became part of the brand's look. The idea was to create a place where the Friday mood was permanent, and the name was the shortest way to say that.",
      },
      {
        heading: "Thank Goodness vs Thank God",
        body: "Thank Goodness It's Friday is a softer alternative to the official expansion, and it is the version that appears in other well-known uses of the initials. The most famous is the ABC television block called TGIF, which stood for Thank Goodness It's Funny, a play on the same letters for a Friday night lineup of comedy shows. The restaurant's own official expansion remains Thank God It's Friday, but the goodness version is common in everyday use, and both are understood to mean the same thing.",
      },
      {
        heading: "Why the Name Stuck",
        body: "The name stuck because it named a feeling rather than a product. Thank God It's Friday is something people already said, so the restaurant did not have to explain what it meant. The slogan It's Friday all the time here turned the name into a promise about the atmosphere, and the striped facade made the building easy to recognise. Sixty years after the first restaurant opened, the initials are still the brand, and the phrase is still in everyday use far beyond the restaurant that made it famous.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "The history in this guide is drawn from the official TGI Fridays ordering menus and location listings and the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026 for context, together with public records of the phrase's early use and the founding of the first restaurant, checked on November 3, 2026. The founding date and location are given as March 15, 1965, First Avenue and 63rd Street, Manhattan.",
      },
    ],
    faqs: [
      {
        q: "What does TGIF stand for?",
        a: "Thank God It's Friday. It is an initialism made from the first letters of the phrase, and it is also written as T.G.I.F.",
      },
      {
        q: "What does TGI stand for?",
        a: "Thank God It's — the first three words of the phrase, with Fridays completing it.",
      },
      {
        q: "Did the restaurant invent the phrase TGIF?",
        a: "No. The phrase was already in use in the 1930s, including a Thank-God-It's-Friday Club at the University of Missouri in December 1936, decades before the restaurant opened in 1965.",
      },
      {
        q: "When was the first TGI Fridays founded?",
        a: "March 15, 1965, on First Avenue and 63rd Street in Manhattan, New York, by Alan Stillman.",
      },
      {
        q: "What was the original TGI Fridays slogan?",
        a: "It's Friday all the time here — a promise that the end-of-week feeling would be available every day.",
      },
      {
        q: "What does Thank Goodness It's Friday mean?",
        a: "It is a softer alternative to Thank God It's Friday, and the version used by ABC's TGIF television block, which stood for Thank Goodness It's Funny.",
      },
      {
        q: "What did the first TGI Fridays look like?",
        a: "It had a red-and-white-striped facade, which became part of the brand's look.",
      },
    ],
    relatedLinks: [
      { label: "Who Owns TGI Fridays in USA", href: "/blog/who-owns-tgi-fridays" },
      { label: "What Happened to TGI Fridays", href: "/blog/what-happened-to-tgi-fridays" },
      { label: "TGI Fridays Happy Hour", href: "/blog/tgi-fridays-happy-hour-times-deals" },
    ],
  },
  {
    slug: "what-happened-to-tgi-fridays",
    title: "What Happened to TGI Fridays",
    datePublished: "2026-11-03",
    dateModified: "2026-12-05",
    excerpt:
      "TGI Fridays is still in business, but it is a much smaller chain than it was: about 70 US restaurants in November 2026, down from 269 at the start of 2024. Here is what happened, from the bankruptcy filing to the new expansion deals.",
    sections: [
      {
        heading: "Is TGI Fridays Still in Business?",
        body: "Yes, TGI Fridays is still in business. As of November 2026 there were around 70 restaurants in the United States and around 400 worldwide, and the brand is owned by Sugarloaf Holdings. The chain is much smaller than it was, but it has not closed down. The confusion comes from the bankruptcy filing in November 2024, which covered the company that owned and operated 39 corporate restaurants, not the brand itself or the franchised restaurants. Franchised locations kept trading through the process, and new development deals were announced in September 2026.",
      },
      {
        heading: "The Decline: From 269 to Around 70 US Restaurants",
        body: "At the start of 2024, TGI Fridays had 269 outlets in the United States. By November 2026 that figure had fallen to around 70, according to Business Insider, while Fast Company reported 71 in September 2026 based on an amended franchise disclosure document. The gap between the two figures is small and reflects different reporting dates rather than a disagreement. The decline was steep and fast: the pandemic hit the casual dining sector hard, and the company carried about $37 million in debt at the time of the filing. The result was a chain roughly a quarter of its former US size within less than three years.",
        table: {
          headers: ["Date", "US restaurants"],
          rows: [
            ["Start of 2024", "269"],
            ["September 2026 (Fast Company)", "71"],
            ["November 2026 (Business Insider)", "Around 70"],
          ],
        },
      },
      {
        heading: "The Bankruptcy Filing",
        body: "On November 2, 2024, TGI Fridays Inc. filed for Chapter 11 bankruptcy in the US Bankruptcy Court for the Northern District of Texas. The filing covered the company that owned and operated 39 domestic restaurants, and it carried about $37 million in debt. It did not cover the franchisor, TGI Fridays Franchisor LLC, which holds the brand and its intellectual property, and it did not cover the franchisees. A liquidation plan for the filing company was confirmed on July 24, 2026. The structure of the filing is why the brand survived while the corporate restaurant operator did not.",
      },
      {
        heading: "What Happened in the UK",
        body: "The UK business went through its own restructuring. On January 13, 2026, administrators were appointed to Liberty Bar and Restaurant Group Ltd, the company behind the UK restaurants. The business was sold to Sugarloaf TGIF Operations Ltd, and the sale saved 33 restaurants and 1,384 jobs. Sixteen restaurants closed and 456 jobs were lost, according to ITV News. The UK outcome mirrors the US one: a smaller chain, under new ownership, with a significant number of closures but the brand continuing to trade.",
      },
      {
        heading: "New Expansion Deals",
        body: "After the restructuring, new growth was announced in September 2026. Bliss Bites LLC signed a deal for six locations in New York, including the existing restaurant in Central Islip and five new ones, and it was described as the first new US development agreement in more than ten years. The Devolli Group signed for ten restaurants across Kosovo, Albania and North Macedonia. The company also set out a 1-2-3 Strategic Vision, targeting more than 1,000 restaurants and $2 billion in annual revenue by 2030. Those are company targets, not confirmed results, and they describe an ambition rather than a current position.",
      },
      {
        heading: "What It Means for Customers",
        body: "For customers, the practical effect is that there are fewer restaurants and the locations that remain are mostly franchised. The menu, the happy hour and the promotions described in this site's guides are still offered at participating locations, but availability varies more than it used to, because each franchisee sets its own participation. Before visiting, it is worth checking the location finder to confirm that a restaurant is still open, and calling ahead to confirm the offer you want, since the reduced network means the nearest location may be further away than it once was.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "The facts in this guide are drawn from the official TGI Fridays ordering menus and location listings and the official TGI Fridays Nutrition & Allergen Guide dated February 17, 2026 for context, together with public reporting of the bankruptcy filing, the UK administration and the expansion deals, checked on November 3, 2026. The US restaurant counts are given as reported by Business Insider and Fast Company, and the 2030 targets are company targets, not confirmed results.",
      },
    ],
    faqs: [
      {
        q: "Is TGI Fridays still in business?",
        a: "Yes. As of November 2026 there were around 70 restaurants in the US and around 400 worldwide, owned by Sugarloaf Holdings.",
      },
      {
        q: "How many TGI Fridays restaurants are left in the US?",
        a: "Around 70 as of November 2026, down from 269 at the start of 2024. Fast Company reported 71 in September 2026.",
      },
      {
        q: "Did TGI Fridays file for bankruptcy?",
        a: "Yes. On November 2, 2024, TGI Fridays Inc., which owned and operated 39 corporate restaurants, filed for Chapter 11. The franchisor and franchisees were not part of the filing, and a liquidation plan was confirmed on July 24, 2026.",
      },
      {
        q: "How much debt did TGI Fridays have when it filed?",
        a: "About $37 million in debt at the time of the filing.",
      },
      {
        q: "What happened to TGI Fridays in the UK?",
        a: "Administrators were appointed on January 13, 2026. The business was sold to Sugarloaf TGIF Operations Ltd, saving 33 restaurants and 1,384 jobs, while 16 restaurants closed and 456 jobs were lost.",
      },
      {
        q: "Is TGI Fridays opening new restaurants?",
        a: "Yes. In September 2026 Bliss Bites LLC signed for 6 New York locations and Devolli Group for 10 restaurants in Kosovo, Albania and North Macedonia.",
      },
      {
        q: "What is the 1-2-3 Strategic Vision?",
        a: "A company target of more than 1,000 restaurants and $2 billion in annual revenue by 2030. These are targets, not confirmed results.",
      },
    ],
    relatedLinks: [
      { label: "Who Owns TGI Fridays in USA", href: "/blog/who-owns-tgi-fridays" },
      { label: "What Does TGI Fridays Mean", href: "/blog/what-does-tgi-fridays-mean" },
      { label: "TGI Fridays Happy Hour", href: "/blog/tgi-fridays-happy-hour-times-deals" },
    ],
  },
  {
    slug: "tgi-fridays-whiskey-glaze-burger",
    title: "TGI Fridays Whiskey Glaze Burger: Price, Calories & Ingredients",
    datePublished: "2026-11-05",
    dateModified: "2026-12-05",
    excerpt:
      "The signature Whiskey-Glaze Burger costs $15.29 to $18.49 depending on location, with 1,210 calories before a side. Here are the toppings, the full nutrition figures including 2,840 mg of sodium, and how it compares with the other burgers on the menu.",
    sections: [
      {
        heading: "Quick Facts",
        body: "The official menu name is the FRIDAYS Signature Whiskey-Glaze Burger, in the Burgers and Sandwiches section. Prices checked on November 4, 2026 ranged from $15.29 to $18.49 across four US locations. The burger carries 1,210 calories without a side, with 62 grams of total fat, 118 grams of carbohydrates, 78 grams of sugar and 47 grams of protein. Sodium is 2,840 mg. The toppings are hickory-smoked bacon, cheddar cheese, lettuce, tomato, red onions, pickles and the signature Whiskey-Glaze, served on a bun.",
        table: {
          headers: ["Detail", "Figure"],
          rows: [
            ["Official menu name", "FRIDAYS Signature Whiskey-Glaze Burger"],
            ["Sample US price", "$15.29–$18.49"],
            ["Calories", "1,210 (without side)"],
            ["Total fat", "62g (24g saturated, 0g trans)"],
            ["Carbohydrates", "118g"],
            ["Total sugar", "78g"],
            ["Protein", "47g"],
            ["Sodium", "2,840 mg"],
            ["Cholesterol", "145 mg"],
            ["Dietary fibre", "2g"],
          ],
        },
      },
      {
        heading: "How Much Does the Whiskey-Glaze Burger Cost?",
        body: "There is no single nationwide price for this burger. Official online ordering menus show different amounts at different restaurants, with a $3.20 spread between the cheapest and dearest locations in the sample. That is why quoting one national price would be misleading. The figures below are displayed menu prices, not final checkout totals, since tax, delivery charges and optional additions can change what is paid.",
        table: {
          headers: ["Location", "Listed price"],
          rows: [
            ["Conway, Arkansas", "$15.29"],
            ["Winchester, Virginia", "$15.39"],
            ["Erie, Pennsylvania", "$15.49"],
            ["Orlando / SeaWorld, Florida", "$18.49"],
          ],
        },
      },
      {
        heading: "What Is on the Burger?",
        body: "The burger is built from a beef patty and bun with hickory-smoked bacon, cheddar cheese, lettuce, tomato, red onions and pickles, finished with the signature Whiskey-Glaze. The bacon and cheddar supply the savoury side, the lettuce and tomato add freshness, the red onion and pickles bring sharpness and acidity, and the glaze adds the sweet-and-savoury finish that gives the burger its name.",
        list: [
          "Beef patty — the main protein",
          "Hickory-smoked bacon — smoky, savoury flavour",
          "Cheddar cheese — rich, sharp cheese flavour",
          "Lettuce and tomato — freshness and moisture",
          "Red onions and pickles — sharpness and tangy contrast",
          "Signature Whiskey-Glaze — sweet-and-savoury sauce finish",
          "Burger bun — holds the build together",
        ],
      },
      {
        heading: "What Makes the Whiskey-Glaze Special?",
        body: "The glaze is the burger's defining feature rather than just another burger sauce. TGI Fridays describes its Signature Whiskey-Glaze as made with Jack Daniel's Tennessee Whiskey, and the brand's Australian description also names brown sugar, molasses, herbs and spices in its flavour profile. That combination explains the sweet-and-savoury direction, which is different from a straightforward barbecue sauce built on tomato, vinegar and spice. The same glaze appears across burgers, chicken and ribs, making it one of the sauces most closely tied to the restaurant. The published material does not state how much alcohol remains in the finished sauce after preparation, so anyone avoiding alcohol completely should ask the restaurant directly rather than assume cooking removes all of it.",
      },
      {
        heading: "Calories and Nutrition in Full",
        body: "The February 17, 2026 US nutrition guide lists the Whiskey-Glazed Burger at 1,210 calories without a side. Two figures deserve attention: the 78 grams of total sugar and the 2,840 mg of sodium, which is above the US Food and Drug Administration's 2,300 mg Daily Value for adults. Saturated fat is 24 grams, above the 20 gram Daily Value used on US Nutrition Facts labels. The 47 grams of protein is substantial, but it does not cancel out the high sodium, saturated fat or sugar. This is a large meal nutritionally even before a side or drink is added.",
        table: {
          headers: ["Nutrient", "Amount"],
          rows: [
            ["Calories", "1,210 kcal"],
            ["Total fat", "62g"],
            ["Saturated fat", "24g"],
            ["Trans fat", "0g"],
            ["Cholesterol", "145 mg"],
            ["Sodium", "2,840 mg"],
            ["Total carbohydrates", "118g"],
            ["Dietary fibre", "2g"],
            ["Total sugars", "78g"],
            ["Protein", "47g"],
          ],
        },
      },
      {
        heading: "Does the 1,210 Calories Include Fries?",
        body: "No. The 2026 nutrition guide lists the burger under a heading for burgers and sandwiches without a side, and it lists seasoned fries separately at 230 calories. Ordering the burger with that serving of fries brings the simple combined total to 1,440 calories. That calculation assumes the two listed items are ordered together as separate components; it is not a claim that every restaurant automatically includes fries, since side choices and portions vary.",
      },
      {
        heading: "How It Compares With Other Burgers",
        body: "The Whiskey-Glazed Burger is near the top of the burger range on calories, but not the highest. The Truffle Mushroom Swiss Burger sits above it at 1,280 calories, while the Philly Cheesesteak is close behind at 1,200. At the other end, the Big Queso Energy Burger is listed at 940 calories. A useful direct comparison is the Bacon Cheeseburger: at the Conway, Arkansas location it costs $14.69 against $15.29 for the Whiskey-Glaze Burger, and its 970 calories are 240 fewer. The $0.60 difference buys the signature glaze and its topping combination rather than a different patty.",
        table: {
          headers: ["Burger", "Calories (without side)"],
          rows: [
            ["Big Queso Energy Burger", "940"],
            ["Bacon Cheeseburger", "970"],
            ["Beyond Meat Cheeseburger", "1,020"],
            ["Texas BBQ Bacon Cheeseburger", "1,170"],
            ["Philly Cheesesteak", "1,200"],
            ["Whiskey-Glazed Burger", "1,210"],
            ["Truffle Mushroom Swiss Burger", "1,280"],
          ],
        },
      },
      {
        heading: "Allergens and Dietary Notes",
        body: "The cheddar is a dairy ingredient and the bun is a wheat product, so the burger is not suitable for guests avoiding dairy or gluten in its standard form. TGI Fridays offers burger modifications including a lettuce-wrapped green-style option, but the sauce and other ingredients still need to be checked separately. Kitchens use shared cooking and preparation areas, so the company cannot guarantee that any item is completely free from allergens. Guests with food allergies should check the full allergen table and tell their server before ordering.",
      },
      {
        heading: "Is the Whiskey-Glaze Burger Worth Ordering?",
        body: "This burger makes the most sense for someone who specifically wants the signature glaze rather than a basic bacon cheeseburger. The topping combination is straightforward, but the nutrition figures are heavy, and adding fries takes the meal to 1,440 calories. If the priority is the glaze flavour, this is the obvious order. If a conventional bacon-and-cheese combination is enough, the Bacon Cheeseburger costs less at the Conway location and carries fewer calories. Either way, compare the price and calories before adding fries or extras, since the headline price alone does not tell the whole story.",
      },
      {
        heading: "Official Sources and Research Method",
        body: "Nutrition and allergen figures come from the official TGI Fridays US Nutrition and Allergen Guide dated February 17, 2026. Prices were checked against four official US online ordering menus (Conway, Arkansas; Winchester, Virginia; Erie, Pennsylvania; Orlando / SeaWorld, Florida) on November 4, 2026. Ingredient details were checked against the published restaurant menu and the brand's sauce description. No purchase or taste test was made, and no firsthand restaurant experience is claimed. Prices vary by location and can change.",
      },
    ],
    faqs: [
      {
        q: "How much does the TGI Fridays Whiskey-Glaze Burger cost?",
        a: "Official US online menus checked on November 4, 2026 listed it between $15.29 and $18.49 across the four locations researched. The exact price depends on the restaurant.",
      },
      {
        q: "How many calories are in the Whiskey-Glaze Burger?",
        a: "The official February 2026 nutrition guide lists 1,210 calories for the burger without a side. Adding the separately listed 230-calorie seasoned fries brings the calculated total to 1,440 calories.",
      },
      {
        q: "What comes on the TGI Fridays Whiskey-Glaze Burger?",
        a: "Hickory-smoked bacon, cheddar cheese, lettuce, tomato, red onions, pickles and Signature Whiskey-Glaze, served as a burger on a bun.",
      },
      {
        q: "Does the Whiskey-Glaze contain Jack Daniel's?",
        a: "TGI Fridays describes its Signature Whiskey-Glaze as made with Jack Daniel's Tennessee Whiskey. The publicly available information does not state the residual alcohol content of the finished sauce.",
      },
      {
        q: "How much protein is in the Whiskey-Glaze Burger?",
        a: "The official nutrition guide lists 47 grams of protein per burger, without a side.",
      },
      {
        q: "Is the Whiskey-Glaze Burger gluten-free?",
        a: "No. A standard burger has a wheat bun, and the nutrition guide highlights wheat as an ingredient. A lettuce-wrapped option exists, but sauces and preparation must still be checked, and the shared kitchen cannot guarantee a gluten-free result.",
      },
    ],
    relatedLinks: [
      { label: "FRIDAYS Signature Whiskey Glaze Burger", href: "/burgers-sandwiches/fridaystm-signature-whiskey-glaze-burger" },
      { label: "Bacon Cheeseburger", href: "/burgers-sandwiches/bacon-cheeseburger" },
      { label: "Texas BBQ Bacon Cheeseburger", href: "/burgers-sandwiches/texas-bbq-bacon-cheeseburger" },
      { label: "TGI Fridays Whiskey Glazed Ribs", href: "/blog/tgi-fridays-whiskey-glazed-ribs" },
    ],
  },
  {
    slug: "how-has-tgi-fridays-menu-changed-over-the-years",
    title: "How Has the TGI Fridays Menu Changed Over the Years?",
    datePublished: "2026-11-04",
    dateModified: "2026-12-05",
    excerpt:
      "From a small 1965 bar menu to Loaded Potato Skins, the Jack Daniel's Grill, plant-based dishes and the 2023 Grilled & Sauced range — how the TGI Fridays menu changed decade by decade, and which classics never left.",
    sections: [
      {
        heading: "The Original Menu (1965)",
        body: "TGI Fridays was founded by Alan Stillman, and the first restaurant opened on March 15, 1965, on the corner of First Avenue and 63rd Street in Manhattan, New York. At the start it was more of a friendly local bar than a full restaurant, popular with young professionals who wanted somewhere to socialise over drinks. The food menu was short, built around American-style bar food and handcrafted cocktails, and the focus was the social atmosphere rather than an extensive list of dishes. As the restaurant grew more popular, more food choices were added.",
      },
      {
        heading: "The 1970s: Iconic Appetisers",
        body: "The 1970s were the decade the menu found its identity. As the restaurant grew, more food options arrived, and the most important addition was the Loaded Potato Skins in 1974. Basic potato skins were turned into a shareable snack with melted cheese and bacon, and the dish became one of the most recognised items on the menu. Other additions in the same period pushed the same idea: more American-style appetisers, food made for sharing, and more attention to presentation. The sharing concept that still shapes the menu today started here.",
        list: [
          "Loaded Potato Skins added in 1974",
          "More American-style appetisers",
          "Shareable food for the table",
          "More focus on presentation",
        ],
      },
      {
        heading: "The 1980s: More Food and Drinks",
        body: "Through the 1980s the menu kept widening, and the drinks list grew beyond cocktails. The restaurant added Fridays Flings, smoothies and other non-alcoholic drinks, which brought in customers who wanted something different from a cocktail. Flair bartending also became a central part of the dining experience. By the end of the decade the restaurant was no longer just a bar: it had appetisers, desserts and family-friendly food, and was becoming a casual dining restaurant in the modern sense.",
      },
      {
        heading: "The 1990s: The Jack Daniel's Grill",
        body: "The most recognisable change of the 1990s came in 1997, when the Jack Daniel's Grill concept was introduced nationally. It gave the restaurant its signature whiskey glaze, a sweet-and-savoury sauce that could be used across chicken, ribs and other grilled dishes. The menu shifted towards bolder flavours and unusual combinations rather than traditional American restaurant cooking, and the glaze became the flavour most people associate with the brand.",
        list: [
          "Signature glazed dishes",
          "More flavourful chicken and meat",
          "More steak and entree options",
          "More focus on sauces and marinades",
          "More variety of desserts and special drinks",
        ],
      },
      {
        heading: "The 2000s: More Variety and Family Food",
        body: "By the 2000s TGI Fridays was a well-known international casual dining chain, and the menu was built to cover full meals rather than just appetisers. Burgers and sandwiches, chicken and grilled entrees, ribs and steaks, salads and soups, appetisers and sharing platters, and desserts and special drinks all had their place. Sharing platters became more popular, and the menu was increasingly about the whole experience rather than individual dishes.",
      },
      {
        heading: "The 2010s: Changing Customer Preferences",
        body: "In the 2010s, customers started asking for lighter options, clearer information about what was in their food, and meat-free alternatives. TGI Fridays responded by adding plant-based dishes, starting with a Beyond Meat cheeseburger in 2018 and more plant-based food in October 2020. The later additions included Beyond Chili, Beyond Chili Loaded Potato Skins, Beyond Chili Ballpark Nachos and a Beyond Chili Cheeseburger, adapting popular menu items into meat-free versions. The chain also kept experimenting with seasonal food and new flavours.",
      },
      {
        heading: "The 2020s: Bold Flavours and Grilled & Sauced",
        body: "In June 2023 the restaurant added the Grilled & Sauced menu, one of the biggest changes since the Whiskey Glaze arrived in the 1990s. Customers could build their own meal by choosing a grilled protein and a signature sauce or rub, with flavours including Al Pastor, Korean Red Chile and Spiked Orange Glaze. The idea balanced the traditional American favourites with global flavours, sauces and bespoke combinations that customers now expect.",
      },
      {
        heading: "The Menu in 2026",
        body: "Today the menu still carries its classic American casual dining food alongside newer combinations, and it varies by restaurant, country and the date it was last updated. Recent US additions include the burger and chicken sandwich range, grilled chicken and ribs, salads and bowls, and desserts. A February 2026 promotion, Fondue-FR!, poured cheese at the table and highlighted Loaded Potato Skins, Crispy Chicken Sandwiches, Bacon Cheeseburgers and the Truffle Mushroom Burger, showing the chain still promotes its popular dishes in new ways.",
        table: {
          headers: ["Menu category", "Popular dishes"],
          rows: [
            ["Appetisers", "Loaded Potato Skins, Mozzarella Sticks, Wings"],
            ["Burgers", "Bacon Cheeseburger, Whiskey Glazed Burger"],
            ["Sandwiches", "Crispy Chicken Sandwich, Chicken Sandwich"],
            ["Chicken", "Whiskey Glazed Chicken, Chicken Bites"],
            ["Main course", "Ribs, Steaks, Grilled Chicken"],
            ["Salads / Bowls", "Chicken Bowls, Fresh Salads"],
            ["Desserts", "Brownies and more"],
            ["Drinks", "Cocktails, Mocktails, Refreshing Drinks"],
          ],
        },
      },
      {
        heading: "Old Menu vs New Menu",
        body: "The biggest difference between the old menu and the new one is variety. The original menu was tied to a bar concept with simple American food; the current menu is a complete casual dining experience with shareable dishes, whiskey-glaze and spicy global flavours, a wide burger range, glazed and grilled chicken, and some plant-based options. Drinks have broadened from cocktails to mocktails and other drinks, and the menu now changes through bespoke dishes and limited-time offers rather than staying fixed.",
        table: {
          headers: ["Feature", "Old TGI Fridays", "New TGI Fridays"],
          rows: [
            ["Focus", "Bar and simple American food", "Complete casual dining experience"],
            ["Appetisers", "Limited options", "Wide selection of shareable dishes"],
            ["Flavours", "Traditional American flavours", "Whiskey glaze, spicy and global flavours"],
            ["Burgers", "Simple food", "Variety of burgers with toppings"],
            ["Chicken", "Basic American-style food", "Glazed, grilled, crispy and specialty chicken"],
            ["Dietary options", "Fewer options", "Some plant-based options"],
            ["Drinks", "Lots of focus on cocktails", "Cocktails, mocktails and other drinks"],
            ["Menu ideas", "Traditional restaurant foods", "Bespoke and limited-time offers"],
          ],
        },
      },
      {
        heading: "Why Does the Menu Keep Changing?",
        body: "Menus change because customers change. Adding new sauces, global flavours, plant-based options and creative combinations keeps the restaurant relevant, while new variations on popular dishes keep the classics interesting without removing them. New menus also give people a reason to visit, and a wider range means different people at the same table can all find something. The casual dining market is competitive, so the menu has to keep improving in flavour, presentation and choice.",
      },
      {
        heading: "Will the Menu Keep Changing?",
        body: "It is very likely the menu will keep changing as customer expectations change, with more creative sauces, new burger combinations, more grilled food, plant-based options and limited-time offers. The most recognised dishes are likely to stay, though: Loaded Potato Skins, burgers, wings, ribs and signature glazed dishes built the restaurant's reputation over the decades, and the challenge is keeping the menu fresh while keeping those flavours the same.",
      },
      {
        heading: "Sources",
        body: "This guide is based on the restaurant's published history and menu information, including the founding date of March 15, 1965, the 1974 introduction of Loaded Potato Skins, the 1997 national launch of the Jack Daniel's Grill, the 2018 Beyond Meat cheeseburger, the October 2020 plant-based additions, the June 2023 Grilled & Sauced menu and the February 2026 Fondue-FR! promotion. Dates and dish names are historical facts; availability and prices vary by location and over time.",
      },
    ],
    faqs: [
      {
        q: "When did TGI Fridays open?",
        a: "The first restaurant opened on March 15, 1965, in New York City. It was founded by Alan Stillman.",
      },
      {
        q: "What was the first popular dish on the menu?",
        a: "Loaded Potato Skins. They were introduced in 1974 and became one of the most recognised dishes on the menu.",
      },
      {
        q: "When did the Jack Daniel's Grill come out?",
        a: "The Jack Daniel's Grill was introduced nationally in 1997, bringing the signature whiskey flavours to the menu.",
      },
      {
        q: "Did they add any plant-based foods?",
        a: "Yes. A Beyond Meat cheeseburger arrived in 2018, and more plant-based options followed in October 2020.",
      },
      {
        q: "What was the Grilled & Sauced menu?",
        a: "Added in June 2023, it let customers pair grilled proteins with signature sauces and rubs, including Al Pastor, Korean Red Chile and Spiked Orange Glaze.",
      },
      {
        q: "Do they still have their classic dishes?",
        a: "Many locations still serve the classics, such as Loaded Potato Skins, burgers, wings, ribs and signature glazed dishes, though this can vary between locations.",
      },
      {
        q: "Does the menu vary between locations?",
        a: "Yes. The menu, prices, offers and availability can vary between countries and even individual restaurants. Always check the current menu at your local restaurant.",
      },
    ],
    relatedLinks: [
      { label: "TGI Fridays Loaded Potato Skins", href: "/blog/tgi-fridays-loaded-potato-skins" },
      { label: "TGI Fridays Boneless Wings", href: "/blog/tgi-fridays-boneless-wings" },
      { label: "TGI Fridays Vegetarian Menu", href: "/blog/tgi-fridays-vegetarian-menu" },
      { label: "TGI Fridays Whiskey Glazed Ribs", href: "/blog/tgi-fridays-whiskey-glazed-ribs" },
    ],
  },
  {
    slug: "tgi-fridays-menu-and-prices-in-philadelphia",
    title: "TGI Fridays Menu and Prices in Philadelphia [2026]",
    datePublished: "2026-11-03",
    dateModified: "2026-12-05",
    excerpt:
      "Philadelphia prices for the TGI Fridays menu, from $10.29 appetisers to the $18.79 Philly Cheesesteak, plus the 4000 City Ave location — and why its 'Coming Soon!' status means calling first.",
    sections: [
      {
        heading: "Quick Price Overview",
        body: "The Philadelphia menu is based on the restaurant's Philadelphia-specific online menu, with prices in US dollars. Appetisers run from $10.29 to $22.49, burgers and sandwiches from $12.59 to $18.79, main courses from $16.09 to $22.99, and steaks and grilled meals from $19.49 to $35.29. Kids' meals are $7.89 to $8.39, desserts $9.69 to $10.19, non-alcoholic drinks $3.59 to $6.99 and side dishes $3.19 to $6.39. These are representative listed prices, not a fixed bill estimate: combinations, customisations, taxes and delivery charges can change the final amount.",
        table: {
          headers: ["Menu category", "Price range"],
          rows: [
            ["Appetisers and starters", "$10.29–$22.49"],
            ["Burgers and sandwiches", "$12.59–$18.79"],
            ["Main courses", "$16.09–$22.99"],
            ["Steaks and grilled meals", "$19.49–$35.29"],
            ["Kids' meals", "$7.89–$8.39"],
            ["Desserts", "$9.69–$10.19"],
            ["Non-alcoholic drinks", "$3.59–$6.99"],
            ["Side dishes", "$3.19–$6.39"],
          ],
        },
      },
      {
        heading: "Appetisers and Starters in Philadelphia",
        body: "Appetisers are a big part of the Philadelphia menu, with fried snacks, cheese dishes, chicken dishes and potato appetisers, plus sharing platters. Many are heavy, with cheese, bacon and sauces, so guests who want a lighter start may prefer a few small appetisers over a combination platter. The All-Star Platter includes six boneless wings, two cheeseburger sliders and loaded fries, while the Classic Fridays Combo brings several appetiser choices together on one plate.",
        table: {
          headers: ["Appetiser", "Price"],
          rows: [
            ["Crispy Green Bean Fries", "$10.29"],
            ["Mozzarella Sticks", "$12.29"],
            ["Loaded Potato Skins", "$12.99"],
            ["Loaded Tots", "$13.19"],
            ["Pretzel Bites", "$13.49"],
            ["Pan-Seared Pot Stickers", "$13.79"],
            ["Spinach and Artichoke Dip", "$14.09"],
            ["Whiskey-Glazed Sesame Chicken Bites", "$16.39"],
            ["Tostada Nachos", "$16.99"],
            ["All-Star Platter", "$16.99"],
            ["Classic Fridays Combo", "$19.49"],
            ["Fridays Signature Whiskey-Glaze Sampler", "$22.49"],
          ],
        },
      },
      {
        heading: "Chicken Wings and Signature Sauces",
        body: "The Philadelphia menu offers traditional bone-in wings and boneless wings, with sauces including Buffalo, Garlic Parmesan, Whiskey-Glaze and Nashville Hot. The difference between the two is preparation and eating style: bone-in wings appeal to guests who want the classic, while boneless wings work as easy finger food. Sauce changes the character of the dish — Buffalo is tangy and spicy, Garlic Parmesan is savoury, and Whiskey-Glaze is sweeter — so guests who prefer mild flavours should check the spice level or ask the server before ordering. Wing prices depend on the portion size chosen.",
      },
      {
        heading: "Burgers and Sandwiches in Philadelphia",
        body: "Burgers and sandwiches are one of the main parts of the Philadelphia menu, covering cheeseburgers, bacon burgers, mushroom burgers, chicken sandwiches and a plant-based patty option. Prices run from $12.59 for the Crispy Chicken Sandwich to $18.89 for the Beyond Meat Cheeseburger. The Signature Whiskey-Glaze Burger is listed at $16.69, the Bacon Cheeseburger at $16.19 and the Truffle Mushroom Burger at $17.09, with the Texas BBQ Bacon Cheeseburger at $17.29.",
        table: {
          headers: ["Burger or sandwich", "Price"],
          rows: [
            ["Fridays Crispy Chicken Sandwich", "$12.59"],
            ["Cheeseburger", "$13.59"],
            ["Cheeseburger Sliders", "$13.59"],
            ["Bacon Cheeseburger", "$16.19"],
            ["Signature Whiskey-Glaze Burger", "$16.69"],
            ["Signature Whiskey-Glazed Chicken Sandwich", "$16.69"],
            ["Bacon Ranch Chicken Sandwich", "$16.69"],
            ["Truffle Mushroom Burger", "$17.09"],
            ["Texas BBQ Bacon Cheeseburger", "$17.29"],
            ["Beyond Meat Cheeseburger", "$18.89"],
            ["NEW Philly Cheesesteak", "$18.79"],
          ],
        },
      },
      {
        heading: "The Philly Cheesesteak: A Local-Style Choice",
        body: "The most interesting item on the Philadelphia menu is the NEW Philly Cheesesteak, listed at $18.79. Philadelphia is widely associated with the cheesesteak, a sandwich of thinly sliced beef and melted cheese in a long roll, so its presence on a chain menu matters to local diners and visitors. It is the restaurant's own interpretation of a regional food style, not a description of every traditional Philadelphia cheesesteak, since recipes, bread, meat preparation and cheese vary from place to place. Availability should be checked on the Philadelphia restaurant menu before ordering.",
      },
      {
        heading: "Main Courses in Philadelphia",
        body: "Main courses cover chicken, seafood and pasta, with prices from $16.09 for Bruschetta Chicken Pasta to $22.99 for Sizzling Chicken & Shrimp. The Cajun Shrimp & Chicken Pasta combines sauteed shrimp and chicken with pasta, peppers and a spicy Cajun Alfredo-style sauce, and is listed at $20.59. The NEW Shrimp Scampi Pasta, a seafood-focused pasta, is listed at $22.59, and Fish & Chips at $20.19.",
        table: {
          headers: ["Main course", "Price"],
          rows: [
            ["Bruschetta Chicken Pasta", "$16.09"],
            ["Cajun Shrimp & Chicken Pasta", "$20.59"],
            ["Fish & Chips", "$20.19"],
            ["Fried Shrimp", "$20.89"],
            ["Sizzling Chicken & Cheese", "$20.89"],
            ["NEW Shrimp Scampi Pasta", "$22.59"],
            ["Sizzling Chicken & Shrimp", "$22.99"],
          ],
        },
      },
      {
        heading: "Steaks, Ribs and Grilled Meals in Philadelphia",
        body: "The Hot Off the Grill section covers steaks, ribs, salmon and chicken, with prices by cut and portion. The Whiskey-Glazed Chicken is listed at $19.49, both salmon dishes at $24.09, the 8 oz Sirloin at $28.09 and the 12 oz New York Strip at $35.29. The Fridays Feast Pick 2 is $22.49 and Pick 3 is $25.69, while The Classic combination meal is $27.79. Rib portion prices depend on the size and preparation chosen, so the online selection should be checked rather than assuming every rib option costs the same.",
        table: {
          headers: ["Dish", "Price"],
          rows: [
            ["Whiskey-Glazed Chicken", "$19.49"],
            ["Fridays Feast Pick 2", "$22.49"],
            ["Dragon-Glazed Salmon", "$24.09"],
            ["Salmon Filet", "$24.09"],
            ["Fridays Feast Pick 3", "$25.69"],
            ["8 oz Sirloin", "$28.09"],
            ["The Classic", "$27.79"],
            ["12 oz New York Strip", "$35.29"],
          ],
        },
      },
      {
        heading: "Salad and Bowl Options",
        body: "The Salad and Bowls section offers a different kind of meal from the burgers and grill. One listed option is the Aloha Chicken Bowl at $15.79, with grilled chicken, jasmine rice, mango-tomato-cucumber relish, avocado and a sweet-heat style sauce. A dish with salad ingredients should not automatically be treated as low-calorie or suitable for every dietary requirement, since portion size, sauces and toppings also matter.",
      },
      {
        heading: "Kids Menu in Philadelphia",
        body: "The Philadelphia kids menu covers familiar dishes in smaller portions, priced from $7.89 to $8.39. Cheddar Mac & Cheese and Pasta are $7.89 each, while Cheese Sliders, Crispy Chicken Fingers and Fried Shrimp are $8.39 each, and the Kid's Cup of Dirt dessert is $3.49. Parents should check servings and ingredients, especially where a child has a food allergy or other dietary requirement.",
        table: {
          headers: ["Kids menu item", "Price"],
          rows: [
            ["Kid's Cheddar Mac & Cheese", "$7.89"],
            ["Kid's Pasta", "$7.89"],
            ["Kid's Cheese Sliders", "$8.39"],
            ["Kid's Crispy Chicken Fingers", "$8.39"],
            ["Kid's Fried Shrimp", "$8.39"],
            ["Kid's Cup of Dirt", "$3.49"],
          ],
        },
      },
      {
        heading: "Desserts in Philadelphia",
        body: "Desserts in Philadelphia include chocolate-based desserts, cake and a sweet pretzel option, priced from $9.69 to $10.19. Brownie Obsession is the recognisable chocolate choice, Warm Vanilla Butter Cake is the cake-based alternative, and Cinnamon Sugar Pretzel Bites offer a different texture with a sweet coating. Desserts are filling after a large meal, so sharing one between two people is often the practical choice.",
        table: {
          headers: ["Dessert", "Price"],
          rows: [
            ["Cinnamon Sugar Pretzel Bites", "$9.69"],
            ["Brownie Obsession", "$10.19"],
            ["Warm Vanilla Butter Cake", "$10.19"],
          ],
        },
      },
      {
        heading: "Drinks in Philadelphia",
        body: "The drinks menu covers soft drinks, iced tea, lemonade, bottled water and energy drinks, with flavoured and blended versions as well. Gold Peak Iced Tea is $3.59, fountain drinks $3.79 and Dasani bottled water $3.90, while Strawberry Passion Tea and Strawberry Lemonade are $4.99 each and Signature Slushes are $4.99. Red Bull is $6.49 and the Red Bull Passion Slush is $6.99. Alcoholic drinks and cocktails have separate prices and availability, which should be checked on the latest drinks menu.",
        table: {
          headers: ["Drink", "Price"],
          rows: [
            ["Freshly Brewed Gold Peak Iced Tea", "$3.59"],
            ["Fountain Drinks", "$3.79"],
            ["Dasani Bottled Water", "$3.90"],
            ["Strawberry Passion Tea", "$4.99"],
            ["Strawberry Lemonade", "$4.99"],
            ["Signature Slushes", "$4.99"],
            ["Red Bull", "$6.49"],
            ["Red Bull Passion Slush", "$6.99"],
          ],
        },
      },
      {
        heading: "Side Dishes in Philadelphia",
        body: "Side dishes cover potatoes, rice, vegetables, macaroni and cheese and extra seafood portions, priced from $3.19 to $6.39. Jasmine Rice is $3.19, Mashed Potatoes $3.29, Basket of Breadsticks $4.09, Loaded Mashed Potatoes and Garlic-Butter Broccoli & Cheese $4.29 each, and Four Cheese Mac & Cheese $6.39. Not every side needs to be ordered separately: some main courses already include one, and premium substitutions may increase the bill, so it is worth checking what comes with the entree first.",
        table: {
          headers: ["Side dish", "Price"],
          rows: [
            ["Jasmine Rice", "$3.19"],
            ["Mashed Potatoes", "$3.29"],
            ["Basket of Breadsticks", "$4.09"],
            ["Loaded Mashed Potatoes", "$4.29"],
            ["Garlic-Butter Broccoli & Cheese", "$4.29"],
            ["Side of Broccoli", "$4.79"],
            ["Fried Shrimp", "$6.29"],
            ["Four Cheese Mac & Cheese", "$6.39"],
          ],
        },
      },
      {
        heading: "Family Meals, Platters and Party Trays",
        body: "Larger platters and trays suit birthdays, office gatherings, sports viewing and family get-togethers. The Huddle Pack is $30.99 and the Touchdown Pack $32.99, both built around group wing combinations. Party trays include Fries at $8.49, Garlic Bread Sticks at $9.69, the Cajun Shrimp & Chicken Pasta tray at $56.59, the Crispy Chicken Fingers tray at $46.99, the Fried Shrimp tray at $49.39 and the BBQ Ribs tray at $58.99, with the Grilled Chicken & Ribs Bundle at $83.99. The quantity in a tray matters when comparing prices: a lower price is only better value if the serving size is also considered.",
        table: {
          headers: ["Party food option", "Price"],
          rows: [
            ["Huddle Pack", "$30.99"],
            ["Touchdown Pack", "$32.99"],
            ["Fries Party Tray", "$8.49"],
            ["Garlic Bread Sticks Party Tray", "$9.69"],
            ["Fridays BBQ Ribs Party Tray", "$58.99"],
            ["Fridays Cajun Shrimp & Chicken Pasta Party Tray", "$56.59"],
            ["Fridays Crispy Chicken Fingers Party Tray", "$46.99"],
            ["Fridays Fried Shrimp Party Tray", "$49.39"],
            ["Grilled Chicken & Ribs Bundle", "$83.99"],
          ],
        },
      },
      {
        heading: "Vegetarian-Friendly Choices and Allergies",
        body: "Some Philadelphia menu choices may suit vegetarian customers, but ingredients and preparation should always be checked before ordering. The Beyond Meat Cheeseburger is the plant-based patty alternative, but a plant-based patty does not automatically make the whole burger vegan: cheese, sauces, buns and shared cooking equipment may contain animal-derived ingredients or create cross-contact. For gluten-sensitive guests there is a gluten-sensitive menu guide, but an option being listed does not mean cross-contact can be completely avoided. The kitchens process eggs, milk, peanuts, tree nuts, fish, shellfish, soy, sesame and wheat, and cannot guarantee allergen-free meals, so allergies should be raised with staff before ordering.",
      },
      {
        heading: "Philadelphia Location and Contact",
        body: "The official TGI Fridays location directory lists a Philadelphia restaurant at 4000 City Ave, Philadelphia, PA 19131, United States, with telephone +1 215-878-7070. There is an important status issue: the same official page currently displays 'Coming Soon!' while also showing food items, prices and an Order Now option, which makes it difficult to confirm actual dine-in availability from the page alone. Customers should telephone the restaurant or check the live ordering system before travelling. The official page also lists online ordering, pickup, delivery, catering and facilities for families and larger groups, but actual service availability should be confirmed directly.",
      },
      {
        heading: "How to Order in Philadelphia",
        body: "Ordering uses the official online ordering website: open it, enter the Philadelphia location or delivery address, check which items are available, select the dishes and any customisation, choose pickup or delivery where offered, and check the final amount before completing the order. Menu prices and checkout prices may differ, since taxes, delivery charges, service fees and extras can increase the total, and third-party delivery platforms may show different prices from the restaurant's own ordering page.",
      },
      {
        heading: "Is TGI Fridays in Philadelphia Worth Considering?",
        body: "The Philadelphia menu is American casual dining with more than twenty types of dishes and desserts, from Loaded Potato Skins and signature burgers to pasta, steak, seafood and the NEW Philly Cheesesteak, which is the natural dish to try at this branch given the city's sandwich tradition. A main course costs around $16 to $23, while steaks and some combination dishes can reach about $35, and appetisers, drinks and desserts add to the bill. The best approach is to review the local menu, compare portion sizes and choose by budget — and to confirm the branch's operating status first, given the 'Coming Soon!' notice.",
      },
      {
        heading: "Sources and Research Method",
        body: "Prices in this guide are listed in US dollars and reflect the online prices displayed for the Philadelphia location when the guide was prepared (published November 3, 2026, updated November 4, 2026). Menu items, prices, promotions and availability can change without notice, and prices vary by location, ordering method and selected options. The Philadelphia figures are location-specific and are not a nationwide average.",
      },
    ],
    faqs: [
      {
        q: "What is the price of the Philly Cheesesteak in Philadelphia?",
        a: "The NEW Philly Cheesesteak is listed at $18.79 on the official Philadelphia menu. Availability should be checked before ordering.",
      },
      {
        q: "How much does a burger cost at TGI Fridays in Philadelphia?",
        a: "Burger and sandwich prices generally range from $12.59 to $18.79. For example, the Cheeseburger costs $13.59, the Bacon Cheeseburger $16.19 and the Signature Whiskey-Glaze Burger $16.69.",
      },
      {
        q: "How much are TGI Fridays appetisers in Philadelphia?",
        a: "Several appetisers are priced between about $10.29 and $22.49. Popular choices include Mozzarella Sticks at $12.29, Loaded Potato Skins at $12.99 and Loaded Tots at $13.19.",
      },
      {
        q: "Does TGI Fridays in Philadelphia have a kids menu?",
        a: "Yes. The official Philadelphia menu lists children's options such as Cheddar Mac & Cheese, Pasta, Cheese Sliders, Crispy Chicken Fingers and Fried Shrimp. Listed kids' meal prices range from $7.89 to $8.39.",
      },
      {
        q: "Does TGI Fridays offer vegetarian food?",
        a: "Yes. The menu includes options that may suit vegetarian customers, including a Beyond Meat Cheeseburger. Ingredients, sauces and preparation methods should be checked before ordering.",
      },
      {
        q: "Does TGI Fridays have a Philly Cheesesteak?",
        a: "Yes. The Philadelphia location menu lists a NEW Philly Cheesesteak for $18.79. It is one of the locally relevant choices on the menu.",
      },
      {
        q: "What desserts are available at TGI Fridays in Philadelphia?",
        a: "Listed dessert choices include Brownie Obsession, Warm Vanilla Butter Cake and Cinnamon Sugar Pretzel Bites. Prices range from $9.69 to $10.19.",
      },
      {
        q: "Can customers order TGI Fridays online?",
        a: "Yes. TGI Fridays provides an official online ordering website for pickup and delivery at participating locations. Customers should enter their address to check whether ordering is available.",
      },
      {
        q: "Where is TGI Fridays located in Philadelphia?",
        a: "The official website lists its Philadelphia address as 4000 City Ave, Philadelphia, PA 19131. Its listed telephone number is +1 215-878-7070. The current 'Coming Soon!' status should be confirmed by phone before visiting.",
      },
      {
        q: "Are TGI Fridays menu prices the same at every location?",
        a: "No. Restaurant prices can vary by location, ordering method and selected menu options. The prices in this guide are based on the Philadelphia-specific online menu, not a nationwide average.",
      },
    ],
    relatedLinks: [
      { label: "Philly Cheesesteak Sandwich", href: "/burgers-sandwiches/philly-cheesesteak-sandwich" },
      { label: "Burgers & Sandwiches", href: "/burgers-sandwiches" },
      { label: "TGI Fridays Family Meals", href: "/blog/tgi-fridays-family-meals" },
      { label: "TGI Fridays Vegetarian Menu", href: "/blog/tgi-fridays-vegetarian-menu" },
    ],
  },
];

export const POST_SLUGS: string[] = POSTS.map((post) => post.slug);

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}


