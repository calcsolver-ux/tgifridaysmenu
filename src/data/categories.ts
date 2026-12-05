import type { CategoryContent } from "./types";

// Category-page guide content. All wording is original, written from the
// facts in the content spec and the category-page crawl. Prices vary by
// franchise location; figures are as checked in November 2026.

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  "fridays-united": {
    slug: "fridays-united",
    intro:
      "The Fridays United menu is built for tables that would rather share than order separately. Instead of everyone picking a single entree, the group orders two or three large plates and passes them around, which usually works out cheaper per person and keeps the table far more sociable. The range covers mixed starter platters, wing and slider trays, and entree bundles that pair two or three mains with shared sides. It suits birthdays, game nights, work dinners and family gatherings where appetites differ and nobody wants to wait for separate plates. This guide explains how the sharing-first format works, what each platter type is for, and exactly how much to order so nobody goes hungry and little goes to waste.",
    sections: [
      {
        heading: "How Sharing-First Ordering Works",
        body: "Fridays United turns the usual restaurant order on its head. Rather than each person committing to one dish, the table builds a shared spread from large-format plates, and everyone takes what they like. That approach has two practical advantages. First, it handles mixed appetites gracefully: a light eater can pick at wings and a salad while a hungry guest loads up on sliders, without anyone over-ordering or under-ordering. Second, the per-person cost usually drops, because a shared platter costs less than the same food ordered as separate starters and entrees. The format works best for groups of three or more, and it is the natural choice when the meal is really a social occasion — a birthday, a match on television, or a catch-up where the food is secondary to the company. Solo diners and couples are usually better served by the regular appetizers and mains, where portions are sized for one or two.",
      },
      {
        heading: "Platter Types and Combo Bundles",
        body: "The range falls into three broad types, and picking the right one depends on the occasion. Appetizer platters are the opening move: mixed starters, wings, sliders and dips, sized for pre-dinner grazing or for watching a game, when nobody wants a full sit-down meal. Entree combo bundles step up to family dinner, typically pairing two or three mains with shared sides, so the table gets a proper meal without ordering a separate plate each. Full meal packages are the biggest option, covering starters, mains and sides for larger gatherings, and sometimes a dessert as well. Within each type there is usually room to adjust: many locations let you swap items within the same category, so a chicken item can often be exchanged for another chicken item, though swapping in a premium protein may add a charge. Ask before ordering if a swap matters to you.",
      },
      {
        heading: "Ordering Guide: How Much Per Person",
        body: "Getting the quantities right is the difference between a generous spread and a table full of leftovers. For wings, plan on five or six per person when they are the main event, and three per person when they are a starter before something else. Sliders are smaller, so two per adult and one per child is a sound rule. For shared sides, one side per two people keeps the table balanced without over-ordering fries and slaw that nobody finishes. Appetizers generally run at two or three pieces per person. Drinks follow the same logic: once the group passes four people, pitchers usually work out cheaper than individual glasses. As a rough guide, a group of three or four can be fed well with one large platter plus a side or two, while a table of six or more should think in terms of two platters and a couple of shared sides.",
      },
      {
        heading: "Seasonal Specials and Group Occasions",
        body: "Fridays United is also where seasonal and community offers tend to appear. Special bundles show up around sporting seasons, holidays and local events, and weekend deals are common, though some offers are excluded on major holidays, so it is worth checking before a festive booking. The format suits a wide range of occasions: family dinners, office lunches, birthday parties and casual celebrations all work, because the food arrives in the middle of the table and people help themselves. For a bulk order or a large party, call the restaurant directly rather than ordering online. Give them your headcount, your pickup time and any dietary notes, and allow a few hours of lead time so the kitchen can prepare the platters properly. That phone call is also the best moment to confirm prices, since franchise locations set their own.",
      },
    ],
    faqs: [
      {
        q: "What is the Fridays United menu?",
        a: "It is the sharing-first part of the menu: large platters, wing and slider trays, and combo bundles designed for groups to order together and pass around the table, instead of each person ordering a separate entree.",
      },
      {
        q: "How many people is a Fridays United platter meant for?",
        a: "Most platters suit three or more people. A single large platter with a side or two generally feeds three to four, while bigger groups should order two platters. The serving notes on individual dishes give the clearest guide.",
      },
      {
        q: "Can I customise a platter or swap items in it?",
        a: "Often, yes. Many locations allow swaps within the same category, such as exchanging one chicken item for another. Swapping in a premium protein may cost extra, and some fixed bundles do not allow changes, so confirm when you order.",
      },
      {
        q: "Are Fridays United specials available on weekends and holidays?",
        a: "Weekend specials are common, but some offers are excluded on major holidays. Availability varies by location, so check with your local restaurant before planning a holiday gathering around a specific deal.",
      },
      {
        q: "How do I place a large or bulk Fridays United order?",
        a: "Call your local restaurant directly. Tell them your headcount, your pickup time and any dietary requirements, and allow several hours of lead time. This also lets you confirm the price, which varies by franchise location.",
      },
    ],
    tip: {
      heading: "Plan the Table Before You Order",
      body: "Count heads first, then order by the portion math rather than by guesswork: five or six wings per person as a main, three as a starter, two sliders per adult, and one shared side per two people. One large platter plus a side feeds three or four; add a second platter once you pass five or six. Ordering this way keeps the bill lower than separate entrees and leaves far less food uneaten.",
    },
    relatedGuides: [
      "tgi-fridays-family-meals",
      "tgi-fridays-catering-menu",
      "tgi-fridays-boneless-wings",
    ],
  },
  apps: {
    slug: "apps",
    intro:
      "The TGI Fridays appetizers menu is where most meals at the restaurant begin, and it is built around sharing. Fried and crunchy starters lead the list, wings have a lane of their own, and dips, nachos and samplers sit in the middle for the whole table. Lighter starters and mixed samplers round out the range for groups that cannot agree on one thing. Prices run from around $9 to over $21 for the large signature sampler. This guide walks through the classic starters, explains which dipping sauce belongs with which dish, and gives portion rules for one person, a couple, or a crowd, plus advice on keeping takeout food crisp on the way home.",
    sections: [
      {
        heading: "Classic and Crunchy Starters",
        body: "The appetizer list follows a clear pattern. Fried and crunchy items come first: mozzarella sticks, breaded shrimp, onion rings, potato skins and crispy green bean fries all deliver the same satisfying crunch, and they are the safest bet when the table wants something to pick at while deciding on mains. Wings sit in their own category, available boneless or bone-in with a choice of sauces, and they work equally well as a starter or as the centre of a casual meal. In the middle are the shared plates — spinach and artichoke dip, queso, loaded nachos and quesadillas — which are made for the centre of the table. Samplers gather several of these into one plate, which is ideal for a group that wants a little of everything without ordering four separate dishes. Lighter options exist too, but the fried starters are the heart of the section.",
      },
      {
        heading: "Dipping Sauces and Pairing Guide",
        body: "Every starter comes with a standard dip, and the right pairing makes a real difference. Mozzarella sticks belong with marinara or garlic aioli; sweet barbecue sauce fights with the cheese and is best skipped. Hot wings pair with blue cheese or ranch, which cool the heat, while adding extra hot sauce on top is overkill. Sweet-glazed wings work with ranch or spicy mustard, but putting barbecue sauce on a barbecue-glazed wing doubles up the same flavour. Onion rings suit smoky mayo or honey mustard, not marinara. Fried shrimp goes with cocktail sauce or tartar sauce, and cheese dips do it no favours. Potato skins want sour cream or ranch, not a sweet glaze. Nachos need salsa and sour cream; heavy cream dips make them soggy. Extra sauces are usually available on request, though they may cost extra, so ask when you order.",
      },
      {
        heading: "Portion Guide: Solo, Couple or Crowd",
        body: "One standard appetizer is enough for one or two people as a starter before a main course. A group of three or four should order one sampler or two separate starters, which gives everyone a choice without flooding the table. Five to eight people need two samplers plus a dip or nacho plate to keep the sharing going. For nine or more, think in platter-sized portions and order ahead so the kitchen can prepare everything at once. Calories vary widely by sauce, which matters more than most people expect: boneless wings run from 610 calories plain for eight pieces up to 1,020 with garlic parmesan sauce, and mozzarella sticks range from 580 calories for a four-stick marinara combo to 1,180 for the whiskey-glaze version. If you are watching calories, plain or buffalo sauce and a light dip are the kindest choices.",
      },
      {
        heading: "Keeping Takeout and Delivery Starters Fresh",
        body: "Starters are cooked fresh to order, including for takeout, but fried food has a short window before it softens. Plan to eat within about twenty minutes of pickup for the best texture. Some starters travel better than others: wings, potato skins, onion rings, sliders and quesadillas hold up well in a box, while dips and nachos are best eaten quickly before the chips lose their crunch. Sauces are usually packed separately, which helps — pour them on at the table rather than letting them sit on the food during the journey. If you are ordering delivery, keep the bag closed as little as possible once it arrives and serve straight away. A short drive home is fine; a long one is the enemy of anything fried.",
      },
    ],
    faqs: [
      {
        q: "What vegetarian starters does TGI Fridays offer?",
        a: "Cheese-based starters, fried vegetables, spinach and artichoke dip, meatless nachos and mozzarella sticks are the usual meat-free choices. Check whether fried items share a fryer with meat, and confirm with staff if that matters to you.",
      },
      {
        q: "Can I get extra dipping sauce with my appetizer?",
        a: "Yes, extra sauces are usually available on request. One standard dip is included with most starters, and additional sauces may carry a small extra charge depending on the location.",
      },
      {
        q: "Which appetizer is best for sharing with a large group?",
        a: "Samplers, wings and loaded nachos are the best large-group choices. They are portioned for sharing, easy to pass around, and give everyone something to pick at without ordering a separate plate each.",
      },
      {
        q: "Are appetizers made fresh to order for takeout?",
        a: "Yes, starters are prepared fresh to order for takeout as well as dine-in. They are at their best within about twenty minutes, so plan to eat soon after pickup for the crispiest result.",
      },
      {
        q: "Can I mix and match my own appetizer sampler?",
        a: "Some locations allow a custom mix-and-match sampler, while others only offer preset combinations. Ask your server or check when ordering online, since the policy varies by restaurant.",
      },
    ],
    tip: {
      heading: "Order Smart at the Start",
      body: "For a table of three or four, one sampler beats two random starters: it costs less, arrives on one plate, and lets everyone taste several things. Pair it with the sauce guide above rather than doubling up on the same flavour, and if you are taking food home, eat the fried items within twenty minutes while they are still crisp.",
    },
    relatedGuides: [
      "tgi-fridays-mozzarella-sticks",
      "tgi-fridays-boneless-wings",
      "tgi-fridays-loaded-potato-skins",
    ],
  },
  "hot-off-the-grill": {
    slug: "hot-off-the-grill",
    intro:
      "The TGI Fridays grill menu is built on high-heat searing: a hot grill creates a crisp, browned crust on the outside while the inside stays juicy, and glazes go on late so their sugar does not burn. The section covers ribeye, strip, sirloin, filet, ribs and grilled chicken, plus grilled salmon for those who want something lighter. Prices run from about $14.79 for whiskey-glazed chicken to $28.59 for a 12oz New York strip, with the section median near $19.79. This guide explains how flame-grilling works, compares each cut on texture and fat, gives the exact doneness temperatures with food-safety minimums, and suggests drinks that pair well with grilled meat.",
    sections: [
      {
        heading: "Flame-Grilling and Signature Glazes",
        body: "High heat is the whole point of this section. A fierce grill sears the surface of the meat quickly, building a dark crust through browning while the centre cooks more gently, which is what keeps a steak juicy instead of dry. Resting the meat for a few minutes after it leaves the grill matters just as much: it lets the juices settle back through the cut instead of running out onto the plate the moment you cut in. Glazes are added late in cooking for a practical reason — most of them contain sugar, and sugar burns if it spends too long over direct heat. The signature glazes include smoky barbecue, a sweet-and-tangy option, garlic butter and peppercorn, and each one changes the character of the meat it coats. A sweet glaze on ribs is a different meal from the same ribs with garlic butter, so choose the glaze the way you would choose the cut.",
      },
      {
        heading: "Premium Cuts: Ribeye, Strip, Sirloin, Filet and Ribs",
        body: "Each cut has a different balance of tenderness, fat and flavour. Ribeye is tender and rich, with high marbling that bastes the meat as it cooks; it is best at medium-rare to medium. New York strip has a firmer bite and moderate fat, and also suits medium-rare. Sirloin is leaner and meatier, with less fat, which makes it the best-value cut, though it is firmer than the others and also best at medium-rare. Filet is the most tender cut of all, very low in fat, and the natural choice for anyone who values tenderness above richness. Ribs are a different proposition entirely: high in fat, cooked through until they are fall-apart tender, and glazed rather than served by doneness. Grilled chicken is firm and lean, always cooked through, and the lightest of the grilled mains. Knowing these differences makes ordering far easier than guessing from the price alone.",
      },
      {
        heading: "Steak Doneness and Safe Temperatures",
        body: "Doneness is measured by internal temperature, and the scale is worth knowing before you order. Rare is 120 to 125 degrees Fahrenheit, with a cool red centre. Medium-rare is 130 to 135 degrees, with a warm red centre, and it is the most commonly recommended level for ribeye, strip, sirloin and filet. Medium is 140 to 145 degrees, with a warm pink centre. Medium-well is 150 to 155 degrees, with only a slight hint of pink. Well-done is 160 degrees and above, with no pink at all. Food-safety guidance sets a minimum of 145 degrees Fahrenheit for beef, followed by a three-minute rest, and 165 degrees for poultry, which must always be cooked through. You can specify a cook temperature for beef, but chicken, pork and ribs are always served fully cooked, so there is no rare option for those.",
      },
      {
        heading: "Drink Pairings for Grilled Meats",
        body: "A good drink pairing works with the richness of the meat rather than against it. Ribeye and strip, the richest steaks, pair well with a malty amber ale or a full-bodied red wine, both of which have enough weight to stand up to the fat. Sirloin, being leaner, suits a lager, a pale ale or a medium-bodied red. Sweet-glazed ribs go with a brown ale or a cola, where the sweetness of the drink echoes the glaze instead of clashing with it. Grilled chicken, the lightest option, pairs with a light lager, iced tea or lemonade. Spicy glazes call for something slightly sweet to take the edge off the heat, and grilled seafood works with a crisp white wine or a light wheat beer. These are starting points rather than rules — if you prefer a lager with your ribeye, order the lager.",
      },
    ],
    faqs: [
      {
        q: "What glazes and sauces come with grilled items?",
        a: "The usual choices are smoky barbecue, a sweet-and-tangy glaze, garlic butter and peppercorn. The signature whiskey glaze is the best-known option, and glazes are added late in cooking so the sugar does not burn.",
      },
      {
        q: "Can I choose how my steak is cooked?",
        a: "Yes, you can specify a doneness level for beef, from rare through well-done. Chicken, pork and ribs are always cooked through, so there is no doneness choice for those items.",
      },
      {
        q: "Do grilled entrees come with sides?",
        a: "Most grilled entrees include one or two sides. Premium sides may cost extra, and the exact sides included vary by dish and location, so check the dish page or ask your server.",
      },
      {
        q: "Which cut of steak is the most tender?",
        a: "Filet is the most tender, followed by ribeye. Sirloin is leaner and firmer, which makes it good value, but it will never be as soft as a filet at the same doneness.",
      },
      {
        q: "Are there gluten-conscious options on the grill menu?",
        a: "Plain grilled steak, chicken or vegetables with sauces served on the side are the safest choices. Cross-contact is possible in a shared kitchen, so tell staff about your needs when you order.",
      },
    ],
    tip: {
      heading: "Order Medium-Rare and Rest It",
      body: "If you are unsure which doneness to pick, medium-rare at 130 to 135 degrees is the best default for ribeye, strip, sirloin and filet: it keeps the meat juicy without leaving it cold in the middle. Let the steak rest for a few minutes before cutting in, so the juices stay in the meat instead of running across the plate.",
    },
    relatedGuides: [
      "tgi-fridays-whiskey-glazed-ribs",
      "tgi-fridays-family-meals",
      "lowest-calorie-meals-at-tgi-fridays",
    ],
  },
  mains: {
    slug: "mains",
    intro:
      "The TGI Fridays mains menu covers the big plates: the comfort entrees and chef specials that anchor a sit-down meal. Comfort dishes lean on slow-cooked meats, pasta bakes, fried chicken and mashed potatoes, while chef entrees are built around a specific sauce, marinade or cut and are often pricier and slower to arrive. Prices in this section run from about $13.99 for bruschetta chicken pasta to around $20.61 for crispy chicken fingers at the top of the range, with a section median near $17.79. This guide separates comfort from chef dishes, compares the six main proteins, explains which sides are included and how to swap them, and covers lighter and gluten-conscious modifications.",
    sections: [
      {
        heading: "Comfort Dishes and Chef Entrees",
        body: "The mains split into two families, and the difference is worth understanding before you order. Comfort entrees are the familiar plates: slow-cooked meats, pasta bakes, fried chicken and meatloaf-style dishes served with mashed potatoes. They are hearty, filling and predictable, and they are usually the fastest to arrive. Chef or signature entrees are built around a specific sauce, marinade or cut — a Cajun shrimp and chicken pasta, a sizzling chicken and shrimp plate, or a fish and chips with its own batter. These tend to cost more and take longer, because the dish depends on a particular preparation rather than a standard formula. Neither family is better in general; the comfort plates suit a hungry table that wants something reliable, while the signature plates suit a diner who wants the dish the restaurant is known for.",
      },
      {
        heading: "Protein Choices: Chicken, Steak, Seafood and Pork",
        body: "Six proteins carry the mains, each with its own preparation and texture. Grilled chicken is marinated and flame-grilled, firm and lean, and the best choice for a lighter, high-protein meal. Fried chicken is breaded and deep-fried, crisp on the outside, and the comfort option. Steak is seared or grilled, and its texture depends on the cut, so it suits bigger appetites. Salmon is grilled or pan-seared, flaky and rich, lighter than steak but still filling. Shrimp comes grilled or fried and is firm in texture, often appearing in mixed platters. Pork ribs are slow-cooked and glazed, tender and fatty, and best for sharing or for a heavy meal. If you want protein without heaviness, grilled chicken and salmon lead; if you want the most filling plate, steak and ribs do the job.",
      },
      {
        heading: "Included Sides and Plate Customisation",
        body: "Most entrees arrive with one or two sides included, and the standard choices are fries, mashed potatoes, rice, seasonal vegetables or a house salad. Premium sides such as loaded potatoes or specialty vegetables may cost extra, so check before assuming a swap is free. Customisation is flexible on most plates: you can ask for sauce on the side, swap one side for another, remove a topping, or ask for extra or no seasoning. A common and useful swap is salad instead of fries, which lightens the plate considerably. Signature plates are less flexible than standard ones, because the dish is defined by a specific combination — swapping the protein in a signature dish is sometimes possible, but expect a price difference. If a change matters, ask before ordering rather than after the plate arrives.",
      },
      {
        heading: "Lighter Options and Dietary Modifications",
        body: "A heavy-looking main can usually be lightened without changing the dish entirely. Grilled protein with vegetable sides is the simplest lighter plate, and lunch portions, where available, cut the size down. Asking for sauce on the side puts you in control of how much goes on the food, and swapping fries for a salad is the single most effective change on most plates. For gluten-conscious diners, plain grilled protein with plain sides and sauces on the side is the safest route, though cross-contact is possible in a shared kitchen. Delivery packaging is designed to help too: vented containers keep fried food from going soggy, sauces travel separately, and the meal is best eaten within about twenty minutes. Happy hour usually covers drinks and appetizers rather than entrees, though some lunch and weekday specials do include mains.",
      },
    ],
    faqs: [
      {
        q: "Do main entrees come with sides or a salad?",
        a: "Most entrees include one or two sides. A salad is sometimes included and sometimes an add-on, depending on the dish, so check the dish page or ask your server before ordering.",
      },
      {
        q: "Can I substitute the protein in a signature dish?",
        a: "Sometimes, though signature plates are less flexible than standard ones because the dish is defined by its combination. When a swap is possible, expect a price difference for a more expensive protein.",
      },
      {
        q: "What are the lowest-calorie main courses?",
        a: "Grilled chicken or salmon with vegetable sides is the lightest route, and lunch portions help where available. Ask for sauce on the side and swap fries for a salad to cut the plate down further.",
      },
      {
        q: "How well do mains travel for delivery?",
        a: "They travel reasonably well in vented containers with sauces packed separately. Eat within about twenty minutes for the best result, especially with fried items that soften as they sit.",
      },
      {
        q: "Are entrees discounted during happy hour?",
        a: "Happy hour usually covers drinks and appetizers rather than entrees. Some lunch and weekday specials do include mains, so check the current offers at your local restaurant.",
      },
    ],
    tip: {
      heading: "Build a Lighter Plate Without Changing Dishes",
      body: "You rarely need to pick a different entree to eat lighter. Keep the main you want, ask for the sauce on the side, and swap the fries for a salad or seasonal vegetables. Those two changes alone can cut hundreds of calories from the plate while leaving the dish itself exactly as you ordered it.",
    },
    relatedGuides: [
      "lowest-calorie-meals-at-tgi-fridays",
      "tgi-fridays-family-meals",
      "tgi-fridays-vegetarian-menu",
    ],
  },
  "burgers-sandwiches": {
    slug: "burgers-sandwiches",
    intro:
      "The TGI Fridays burgers menu covers hand-held mains: beef burgers, chicken sandwiches and hot sandwiches, all served with a side. Most dish details in this section are now confirmed, including the Philly cheesesteak at $17.29, the crispy chicken sandwich at $10.39, the bacon cheeseburger at $14.69 and the Texas barbecue bacon cheeseburger at $16.09. The signature whiskey glaze burger is priced at $15.29 to $18.49 depending on location, with 1,210 calories before a side. Two sandwich pages are still awaiting verification, and the guide notes where that is the case. Confirmed so far are a cheeseburger at $13.09, a truffle mushroom burger at $15.49 with 1,280 calories, and the FRRIB sandwich at $17.09 with 1,240 calories, against a section median near $15.29. This guide explains how the burgers are built, what the sandwich range covers, what comes with each plate, and how to customise your order.",
    sections: [
      {
        heading: "How the Burgers Are Built",
        body: "A burger here is built in layers: a beef patty, a bun, cheese and toppings, with a sauce tying it together. The cheeseburger is the baseline at $13.09, a straightforward plate for anyone who wants the classic without extras. The truffle mushroom burger at $15.49 is the richer option, with 1,280 calories, 49 grams of protein and 100 grams of fat, which shows how much a mushroom and truffle topping can add to a plate. The signature whiskey glaze burger is the best-known name in the section: it costs $15.29 to $18.49 depending on location, with 1,210 calories without a side, 47 grams of protein and 2,840 mg of sodium, topped with hickory-smoked bacon, cheddar, lettuce, tomato, red onion and pickles. The bacon cheeseburger at $14.69 with 970 calories and the Texas barbecue bacon cheeseburger at $16.09 with 1,170 calories extend the range further, adding smoked bacon and barbecue flavours to the same basic build. The pattern is consistent: the patty stays the same, and the toppings decide the character.",
      },
      {
        heading: "The Sandwich Range",
        body: "Sandwiches cover the non-beef side of the section, and chicken leads the list. The FRRIB sandwich at $17.09, served with a whiskey glaze side and carrying 1,240 calories, 46 grams of protein and 170 grams of carbohydrates, is a large, filling plate. The Philly cheesesteak sandwich is now confirmed at $17.29 with 1,200 calories, 52 grams of protein and 79 grams of fat, and the crispy chicken sandwich at $10.39 with 1,020 calories as served with seasoned fries. Two sandwiches are still awaiting verification: the whiskey-glazed chicken sandwich and the bacon ranch chicken sandwich, whose dish pages are pending. The structure is the same across the range: a hot filling in a bun or roll, a sauce, and a side. Chicken sandwiches are the natural choice for diners who want something hand-held but lighter than a beef burger, while the cheesesteak is the richest sandwich option.",
      },
      {
        heading: "What Comes With Each Burger and Sandwich",
        body: "Burgers and sandwiches are served as a plate rather than a bare sandwich, with a side included. The usual side is fries, and the dish figures reflect that: the truffle mushroom burger's 1,280 calories and the FRRIB sandwich's 1,240 calories are whole-plate figures with their sides. That matters when comparing plates, because a burger with fries is a very different meal from the same burger on its own. Some dishes carry a specific side — the FRRIB sandwich, for example, comes with a whiskey glaze side — while others use the standard fries. Premium side swaps may cost extra, as they do elsewhere on the menu, so ask if you want to change the side. For a lighter plate, swapping fries for a salad or vegetables is the most effective single change, and it works on burgers just as it does on entrees.",
      },
      {
        heading: "Customising Your Burger or Sandwich",
        body: "Customisation is straightforward on hand-held items, because the build is modular. Cheese can be added or removed, bacon can be added to a plain burger, and sauces can be swapped or served on the side. Removing a topping is always free; adding a premium topping usually is not, so check the price before stacking extras. If you eat gluten-free, ask about a lettuce-wrap option, which some locations offer as a bun replacement, and note that the kitchen cannot guarantee a gluten-free preparation because of shared surfaces. The most useful question to ask is what is already included: a burger that looks cheap can become expensive once you add bacon, cheese and a premium side, while a more expensive burger may already include all three. Compare the finished plate, not the headline price.",
      },
    ],
    faqs: [
      {
        q: "How much is a cheeseburger at TGI Fridays?",
        a: "The cheeseburger is listed at $13.09. Prices vary by franchise location and the figure was checked in November 2026, so your local restaurant may charge slightly more or less.",
      },
      {
        q: "How many calories are in the truffle mushroom burger?",
        a: "The truffle mushroom burger has 1,280 calories, with 49 grams of protein, 49 grams of carbohydrates and 100 grams of fat. It is one of the richest burgers in the section.",
      },
      {
        q: "What is the FRRIB sandwich?",
        a: "The FRRIB sandwich is a hot sandwich served with a whiskey glaze side, priced at $17.09 with 1,240 calories. It is one of the largest hand-held plates on the menu.",
      },
      {
        q: "Can I customise my burger or sandwich?",
        a: "Yes. Cheese, bacon and sauces can usually be added, removed or swapped, and sauces can be served on the side. Premium additions may cost extra, so confirm the price when you order.",
      },
      {
        q: "Are some burger details still being verified?",
        a: "Two dish pages in this section are still awaiting verification: the whiskey-glazed chicken sandwich and the bacon ranch chicken sandwich. Their prices and nutrition will be added once confirmed. The whiskey glaze burger, Philly cheesesteak, bacon cheeseburger and Texas barbecue bacon cheeseburger are now confirmed.",
      },
    ],
    tip: {
      heading: "Compare the Finished Plate, Not the Headline Price",
      body: "A plain cheeseburger at $13.09 looks cheap until you add bacon, cheese and a premium side. Check what each burger already includes before adding extras, and remember that the calorie figures are whole-plate numbers with fries. Swapping fries for a salad is the cheapest way to lighten any burger on this menu.",
    },
    relatedGuides: [
      "tgi-fridays-vegetarian-menu",
      "tgi-fridays-family-meals",
      "lowest-calorie-meals-at-tgi-fridays",
    ],
  },
  "salad-bowls": {
    slug: "salad-bowls",
    intro:
      "The TGI Fridays salad menu is built on bowls, not side salads: a base of greens, a protein on top, and a dressing that often decides the calorie count. All five dish pages in this section are still awaiting verification, but this guide can be written in full from the general guidance, because the dressing calories, protein ranges and hidden-calorie warnings come from the category guidance itself. The three bases are romaine or iceberg, mixed greens or spring mix, and spinach or kale. This guide explains the bases, ranks the dressings by calories, gives protein calorie ranges, and shows how a salad can quietly become a heavier meal than the burger next to it.",
    sections: [
      {
        heading: "Bowl Bases and Fresh Produce",
        body: "Every bowl starts with one of three bases. Romaine or iceberg gives a crisp, sturdy crunch and holds up well under a heavy dressing. Mixed greens or spring mix are softer and more varied in flavour, and they suit lighter vinaigrettes. Spinach or kale is the most nutrient-dense base, with a stronger flavour that pairs well with bold toppings. On top of the base come the extras, and these are where calories hide: cheese adds 80 to 150 calories, croutons and crispy toppings add 100 to 200, candied nuts and crispy onions add a similar amount, and bacon adds flavour at a steep calorie cost. Avocado is the gentlest addition at 80 to 120 calories, and it adds richness without the crunch of fried toppings. The greens themselves are light — plain greens and vegetables run only 50 to 100 calories — so the base is rarely the problem.",
      },
      {
        heading: "Dressings and Their Calorie Cost",
        body: "Dressing is the single biggest variable in a salad bowl, and the range is wide. Balsamic vinaigrette is the lightest at 70 calories, followed by sweet heat mango at 100. Ranch is 130 calories and lemon vinaigrette is 140. Caesar and honey mustard are both 190 calories, and blue cheese is the heaviest at 200. A full serving of dressing can add 150 to 300 calories on its own, which is more than the greens underneath it. The practical fix is simple and free: ask for dressing on the side, which is standard practice and costs nothing extra. That way you control how much goes on, and the greens do not wilt in the fifteen to twenty minutes a dressed salad takes to soften. Pair light dressings with mixed greens and salmon, heavy dressings with crisp lettuce and chicken, and you will get the flavour without drowning the bowl.",
      },
      {
        heading: "Protein Additions and Calorie Ranges",
        body: "Protein turns a side salad into a meal, and the choice matters. Grilled shrimp is the lightest at 100 to 150 calories per serving, followed by grilled chicken at 150 to 200. Blackened chicken runs 180 to 230, and grilled salmon and grilled steak both sit at 250 to 350. Crispy chicken is the heaviest at 300 to 400 calories, roughly double the grilled version, because the breading absorbs oil. The protein list is grilled or crispy chicken, shrimp, salmon and steak, with blackened seasoning sometimes available at no extra cost. For the lightest full meal, grilled shrimp or grilled chicken over mixed greens with a vinaigrette is hard to beat. For a filling meal that still counts as a salad, grilled salmon or steak with a light dressing gives protein and richness without the fried coating.",
      },
      {
        heading: "Calorie and Macro Guide for Careful Diners",
        body: "A salad bowl can be one of the lightest meals on the menu or one of the heaviest, and the difference is almost entirely in the additions. The published low-calorie figures show the range: a house salad without dressing plus a breadstick is 300 calories, a Caesar salad with a breadstick is 540, and a Thai mango salad with pot stickers is also 540. A keto or low-carbohydrate bowl is possible by combining greens with grilled protein, cheese and avocado, and choosing an oil-based dressing or ranch, while skipping croutons, corn, beans, candied nuts and sweet dressings. A fully vegan bowl is possible at some locations by removing cheese and choosing a vinaigrette, though Caesar and ranch contain dairy, eggs or anchovies, so check the dressing first. The rule of thumb is simple: the greener and plainer the bowl, the lighter it is.",
      },
    ],
    faqs: [
      {
        q: "Can I get salad dressing on the side?",
        a: "Yes, dressing on the side is standard and costs nothing extra. It also keeps the greens from wilting, which happens within fifteen to twenty minutes once a salad is dressed.",
      },
      {
        q: "What proteins can I add to a salad bowl?",
        a: "Grilled or crispy chicken, shrimp, salmon and steak are the usual additions, with blackened seasoning sometimes available for free. Grilled shrimp is the lightest choice at 100 to 150 calories.",
      },
      {
        q: "Which salad dressing has the fewest calories?",
        a: "Balsamic vinaigrette is the lightest at 70 calories, followed by sweet heat mango at 100 and ranch at 130. Blue cheese is the heaviest at 200 calories, tied with Caesar and honey mustard near the top.",
      },
      {
        q: "Can I eat keto or low-carb at TGI Fridays with a salad?",
        a: "Yes. Choose greens with grilled protein, cheese and avocado, and an oil-based dressing or ranch. Skip croutons, corn, beans, candied nuts and sweet dressings, which add carbohydrates quickly.",
      },
      {
        q: "Are any salad bowls fully vegan?",
        a: "Some bowls can be made vegan by removing cheese and choosing a vinaigrette, but Caesar and ranch dressings contain dairy, eggs or anchovies. Confirm the dressing and toppings with staff before ordering.",
      },
    ],
    tip: {
      heading: "Dressing on the Side, Grilled Not Crispy",
      body: "Two choices decide whether your salad is light or heavy: ask for dressing on the side, which is free and stops the greens wilting, and pick grilled chicken at 150 to 200 calories over crispy chicken at 300 to 400. Together those two swaps can save around 300 calories without changing the bowl you actually wanted.",
    },
    relatedGuides: [
      "lowest-calorie-meals-at-tgi-fridays",
      "tgi-fridays-vegetarian-menu",
      "tgi-fridays-catering-menu",
    ],
  },
  "meal-deals": {
    slug: "meal-deals",
    intro:
      "The TGI Fridays meal deals bundle items that people commonly order together and sell them for less than the sum of the individual prices. The discount is biggest on high-markup items such as drinks and sides, which is why a bundle can look like a large saving even when the saving on the entree itself is small. Fixed bundles give the deepest discount, build-your-own bundles give more flexibility, and course-based bundles add a starter or dessert to an entree at a set price. This guide explains how the deals work, lists the bundle types, shows when a bundle is actually worth it, and sets out the availability rules, including the weekday-only lunch deals and dine-in-only happy hour.",
    sections: [
      {
        heading: "How Meal Deals Work",
        body: "A meal deal works by grouping items that are usually ordered together — an entree with a side and a drink, or an entree with a starter — and pricing the group below the total of its parts. The saving is real, but it is not evenly spread: drinks and sides carry the highest markup, so they contribute most of the discount, while the entree itself may be discounted only slightly. That is why the value of a deal depends entirely on whether you would have ordered every item in it anyway. If you wanted the starter, the entree and the drink, the bundle saves you money. If you only wanted the entree, the bundle costs you more than ordering it alone, because you are paying for items you did not want. Fixed bundles discount the deepest, because the restaurant controls exactly what goes in; build-your-own bundles are more flexible but usually save less.",
      },
      {
        heading: "Bundle Types: Lunch, Course and Family Deals",
        body: "The bundles fall into five types. A lunch combo pairs a half entree or sandwich with a side and a drink, and it runs at weekday midday. A two-course special adds a starter or a dessert to an entree, and suits dinner for one or two people. A three-course meal adds both a starter and a dessert to an entree, for a full sit-down dinner. A family bundle groups multiple entrees with shared sides for four or more people, and it overlaps with the platters range. An appetizer and drink deal pairs a starter with a beverage, and it is usually a happy-hour offer. One confirmed example shows the structure: a chicken Caesar salad costs $11.99 at lunch and $16.39 at dinner, with 730 calories, which illustrates how the same dish can sit inside a lunch deal at one price and outside it at another.",
      },
      {
        heading: "Is a Bundle Worth It? Comparing With A La Carte",
        body: "The decision comes down to a short checklist. If you wanted a starter and an entree anyway, a two-course bundle is almost always worth it. If you only wanted the entree, it usually is not, because the extra items are not free — they are discounted, but you are still paying for them. Feeding a group with mixed appetites is a good case for a family bundle, but only if swaps are allowed, since a fixed bundle that nobody can adjust will leave someone unhappy. If you already hold a coupon for the same items, compare the two offers, because deals rarely stack with coupons and the coupon may win. And if you want a specific customisation, check the restrictions first: fixed bundles often allow no substitutions, and premium upgrades cost extra. The bundle is worth it when it matches what you would have ordered anyway.",
      },
      {
        heading: "Availability, Seasonal Offers and the Fine Print",
        body: "Meal deals are not available at all times, and the rules are specific. Lunch deals are typically weekday-only, with a mid-afternoon cutoff, so they do not apply to a Saturday lunch. Happy hour runs on weekday afternoons, is dine-in only, and excludes holidays. Seasonal bundles rotate for a few weeks at a time and then disappear, so a deal you saw last month may not be there today. Many deals are valid for delivery and takeout, but some are dine-in only, especially those that include a drink. Substitutions inside a preset bundle are limited, and premium upgrades cost extra. Coupons and reward points usually cannot be combined with a meal deal, though points may still accrue on the purchase. When in doubt, ask the restaurant to confirm the deal, its hours and its restrictions before you order.",
      },
    ],
    faqs: [
      {
        q: "Can I use a meal deal for delivery or takeout?",
        a: "Many deals are valid for delivery and takeout, but some are dine-in only, especially those that include a drink. Check the terms of the specific deal at your local restaurant before ordering.",
      },
      {
        q: "Can I substitute items inside a meal deal bundle?",
        a: "Substitutions are limited. Fixed bundles often allow no changes at all, and premium upgrades cost extra. Build-your-own bundles are more flexible, so ask which type you are ordering.",
      },
      {
        q: "How much do I actually save with a meal deal?",
        a: "It depends on whether you would have ordered every item anyway. The saving is biggest on drinks and sides, which carry the highest markup, so a bundle only saves money if all of its items are ones you wanted.",
      },
      {
        q: "Are meal deals available every day?",
        a: "Not always. Lunch deals are typically weekday-only, happy hour runs set weekday hours, and family or course deals are more likely to be available daily. Holiday exclusions are common.",
      },
      {
        q: "Can I combine a coupon or reward points with a meal deal?",
        a: "Usually not. Deals rarely stack with coupons, so compare the two offers and take the better one. Reward points may still accrue on a meal-deal purchase even when a coupon cannot be used.",
      },
    ],
    tip: {
      heading: "Decide Before You Look at the Deal",
      body: "Work out what you actually want to eat before you look at the bundles, then check whether a deal contains exactly those items. If it does, take it. If it adds a starter or drink you did not want, skip it and order a la carte — a discount on something you would not have bought is not a saving.",
    },
    relatedGuides: [
      "tgi-fridays-family-meals",
      "tgi-fridays-happy-hour-times-deals",
      "tgi-fridays-catering-menu",
    ],
  },
  "kids-meals": {
    slug: "kids-meals",
    intro:
      "The TGI Fridays kids menu is deliberately narrow: chicken tenders, mini burgers and sliders, mac and cheese, butter or marinara pasta, grilled cheese and simple grilled chicken. The flavours are mild, the textures are simple, and the cooking time is fast, which is exactly what a family with young children needs. Portions run at roughly one third to one half of an adult plate, and they suit children aged about four to ten. Prices run from $3.29 for a dessert cup to $7.49 for the main dishes. This guide explains what is included, how big the portions are, what parents should know about nutrition, and how to handle allergies.",
    sections: [
      {
        heading: "Kid-Tested Flavours for Picky Eaters",
        body: "The kids menu stays narrow on purpose, because a short list of familiar foods is what actually gets eaten. Chicken tenders are the anchor, followed by mini burgers and sliders, mac and cheese, pasta with butter or marinara sauce, grilled cheese and plain grilled chicken. Every one of these is mild in flavour, simple in texture and quick to cook, which matters when a hungry child is waiting. There are no spicy sauces, no complicated combinations and nothing that needs explaining. That simplicity is the point: a picky eater can recognise everything on the plate, and a parent can order without negotiating. For children who want something slightly more grown-up, plain grilled chicken is the best bridge to the adult menu, because it is the same food in a smaller portion.",
      },
      {
        heading: "What Is Included: Main, Side, Drink and Dessert",
        body: "Most kids meals include one main, one side and one drink at a set price, with dessert varying by location. The mains are chicken tenders, sliders, mac and cheese, pasta or grilled chicken. The side choices are fries, fruit, applesauce, steamed vegetables or a side salad, which gives parents a real choice between the familiar option and a lighter one. Drinks are milk, juice, water or a soft drink, and the healthier drink alternatives are usually available at no extra cost. Dessert, where included, is a small ice cream or a cookie; the Cup of Dirt dessert cup is priced separately at $3.29 with 370 calories. The confirmed main prices are $7.49 for cheese sliders and crispy chicken fingers, $7.19 for cheddar mac and cheese and pasta, which makes the section easy to budget for a family.",
      },
      {
        heading: "Portion Sizes and Nutrition for Parents",
        body: "A kids meal generally carries 350 to 700 calories, with fried dishes and fries at the top of the range and grilled dishes with fruit at the bottom. The confirmed figures show the spread: kids pasta is 280 calories with marinara sauce or 380 with butter, crispy chicken fingers are 460 calories with honey mustard, cheese sliders are 580, and cheddar mac and cheese is 560, all before the side is added. For context, official guidance puts daily needs at roughly 1,200 to 1,600 calories for children aged four to eight, so one kids meal is a substantial share of a day's food. The practical levers are the side and the drink: fruit or steamed vegetables instead of fries, and milk or water instead of a soft drink, bring the meal down without changing the main dish a child actually wants.",
      },
      {
        heading: "Allergen and Dietary Safety",
        body: "Parents should know where the allergens sit before ordering. Wheat appears in breading, buns and pasta. Dairy appears in mac and cheese, cheese and butter sauces. Egg appears in breading and sauces. Soy appears in oils, marinades and sauces. Peanut and tree nuts are mostly a dessert concern. Fried items usually share a fryer, so a fried dish cannot be treated as free of cross-contact with other fried foods. The safest order for a child with allergies is plain grilled chicken with a simple side, and the most important step is telling staff directly about the allergy rather than relying on the menu alone. An allergen chart is available on request, and staff can confirm which dishes are prepared separately. Note also that dish-page prices can differ from blog-post prices at a specific location by thirty to forty cents, so confirm the price locally.",
      },
    ],
    faqs: [
      {
        q: "What age is the TGI Fridays kids menu for?",
        a: "The menu is generally for children aged twelve and under, with portions best suited to ages four to ten. Some locations set their own age limits, so check locally if your child is near the top of the range.",
      },
      {
        q: "Does a kids meal include a drink and a side?",
        a: "Most kids meals include one side and one drink at a set price. Dessert varies by location, and the Cup of Dirt dessert cup is priced separately at $3.29.",
      },
      {
        q: "Are there healthy drink choices for kids?",
        a: "Yes. Milk, juice and water are standard choices alongside soft drinks, and the healthier options are usually available at no extra cost. Ask your server when ordering.",
      },
      {
        q: "Can I order a kids meal for takeout?",
        a: "Yes, kids meals are available for takeout. Grilled chicken, pasta and mac and cheese travel best, while fried items are best eaten soon after pickup.",
      },
      {
        q: "How allergy-friendly is the kids menu?",
        a: "An allergen chart is available on request, and plain grilled chicken with a simple side is the safest choice. Tell staff directly about the allergy, since fried items usually share a fryer.",
      },
    ],
    tip: {
      heading: "Pick the Side, Not a Different Main",
      body: "Children rarely want a different main dish, and they do not need one. Keep the tenders or sliders they asked for, and change the side instead: fruit or steamed vegetables in place of fries, and milk or water in place of a soft drink. That keeps the meal one they will actually eat while bringing it from the top of the 350 to 700 calorie range toward the bottom.",
    },
    relatedGuides: [
      "does-tgi-fridays-have-a-kids-menu",
      "tgi-fridays-family-meals",
      "tgi-fridays-catering-menu",
    ],
  },
  desserts: {
    slug: "desserts",
    intro:
      "The TGI Fridays desserts menu is built around cakes and pies, with warm bakes and ice cream sundaes alongside. A layered chocolate cake is close to universal, cheesecake is the other constant, and fruit pies and cobblers rotate with the seasons. Restaurant slices are generous — often enough for two people — which makes sharing a practical strategy rather than an afterthought. Confirmed prices include gooey butter cake at $9.89 with 890 calories, and cinnamon sugar pretzel bites at $9.49 regular or $12.49 large, also 890 calories, against a section median near $9.49. This guide covers the signature cakes, compares warm bakes with sundaes, suggests coffee pairings, and gives sharing math for the table.",
    sections: [
      {
        heading: "Signature Cakes and Pies",
        body: "Cakes and pies anchor the dessert list. Layered chocolate cake is the most reliable presence, the kind of dessert that appears on almost every visit, and cheesecake is the other constant. Fruit pies and cobblers rotate seasonally, so the exact fruit offering changes through the year. The confirmed dishes show the scale of a restaurant dessert: gooey butter cake costs $9.89 and carries 890 calories, with 8 grams of protein, 142 grams of carbohydrates and 33 grams of fat. Cinnamon sugar pretzel bites are $9.49 for a regular portion or $12.49 for a large one, also at 890 calories. A third dessert in the section has not yet been identified, and its details are pending verification. Other dessert prices seen on the allergen menu, such as a brownie at $9.29 and a New York cheesecake at $8.89, are still awaiting confirmation as dish-page figures.",
      },
      {
        heading: "Warm Bakes Versus Ice Cream Sundaes",
        body: "Desserts split into two families with different strengths. Warm bakes — brownies, cookie skillets and cobblers — are baked to order, take longer to arrive, and are served hot, often with ice cream on top. They suit cold weather and sharing, and they travel well for takeout because they reheat easily in an oven or air fryer. Ice cream desserts — sundaes, shakes and ice cream pies — arrive fast, suit warm weather and children, and are served with sauce and toppings. They travel poorly, because they melt, and takeout orders sometimes pack the ice cream separately or leave it off. If you are ordering dessert to eat at home, a warm bake is the safer choice; if you are eating in the restaurant on a warm evening, a sundae is the better one. The two families are not interchangeable, so pick by the occasion.",
      },
      {
        heading: "Coffee and Dessert Pairings",
        body: "Coffee is the natural partner for dessert, and the pairing changes with the dish. Chocolate desserts go with black coffee or espresso, where the bitterness cuts through the richness. Cheesecake suits a lighter coffee or a plain tea, which does not overwhelm its mild flavour. Fruit pies and cobblers pair with coffee with cream or a spiced tea, both of which echo the warm fruit. Sundaes go with cold brew rather than hot coffee, since a hot drink fights with cold ice cream. Caramel and toffee desserts suit espresso, and warm cookie skillets go with a plain latte or cold milk. These pairings are a starting point, but the underlying rule is simple: rich desserts want a bitter or plain drink, and light desserts want a drink that does not overpower them.",
      },
      {
        heading: "Sharing Portions for the Table",
        body: "Sharing is the smartest way to order dessert, because restaurant portions are generous. Two people need only one dessert between them, with two spoons. Three or four people should order one large shareable dessert or two standard ones. Five to eight people need two or three desserts, and choosing different profiles — one chocolate, one fruit, one ice cream — lets everyone find something they like. The most popular sharing desserts are a warm brownie or skillet cookie with ice cream, followed by large chocolate cakes, because both are easy to divide and appeal to most tastes. For occasions, some locations can supply a full-sized cake or pie, but you should call at least a day ahead. If you are taking dessert home, ask about the ice cream: it is sometimes packed separately, and sometimes left out entirely.",
      },
    ],
    faqs: [
      {
        q: "Are any TGI Fridays desserts nut-free?",
        a: "Plain cheesecake, chocolate cake without nut toppings and vanilla ice cream are commonly nut-free, but preparation areas are shared. Ask for the allergen chart and tell staff about the allergy before ordering.",
      },
      {
        q: "Are desserts served warm, and can I reheat them at home?",
        a: "Warm bakes are served hot and reheat well in an oven or air fryer. Cheesecake and pies are served chilled. Ice cream desserts do not reheat and should be eaten at the restaurant.",
      },
      {
        q: "Can I order a full-sized cake or pie for an occasion?",
        a: "Some locations can supply a full-sized cake or pie with advance notice. Call at least a day ahead to check availability and confirm the price at your local restaurant.",
      },
      {
        q: "Does takeout dessert include the ice cream?",
        a: "It varies by location. Ice cream is often packed separately for takeout, and sometimes it is left out because it melts. Ask when you order if the ice cream matters to you.",
      },
      {
        q: "Which desserts are best for sharing?",
        a: "A warm brownie or skillet cookie with ice cream is the most popular sharing choice, followed by large chocolate cakes. Two people need one dessert, three or four need one large or two standard, and five to eight need two or three.",
      },
    ],
    tip: {
      heading: "Order One Dessert for Two",
      body: "Restaurant dessert portions are generous, so two people should order one dessert and two spoons rather than one each. For three or four, order one large shareable or two standard desserts in different profiles, such as one chocolate and one fruit. You will spend less, waste less, and still get to taste more than one thing.",
    },
    relatedGuides: [
      "does-tgi-fridays-have-a-kids-menu",
      "tgi-fridays-family-meals",
      "tgi-fridays-catering-menu",
    ],
  },
  drinks: {
    slug: "drinks",
    intro:
      "The TGI Fridays drinks menu runs on a few formats: margaritas and tequila drinks lead, whiskey drinks are heavier, and vodka and frozen drinks are sweeter. Beer covers domestic lagers, imports and rotating local craft, while house specials change with the seasons. Non-alcoholic options are a real part of the list, not an afterthought, with mocktails, soft drinks, teas and lemonades. Fountain drinks start at $3.29 with free refills, bottled water is $3.90, and a strawberry lemonade jug is $4.59, against a section median near $4.59. This guide covers cocktails, mocktails, soft drinks and refills, and sets out the happy-hour rules, including the fact that there is no fixed national happy-hour time.",
    sections: [
      {
        heading: "Handcrafted Cocktails and Bar Specials",
        body: "The cocktail list is built around a few clear formats. Margaritas and tequila drinks lead the menu, whiskey drinks are heavier and more spirit-forward, and vodka and frozen drinks are sweeter and lighter. Beer runs alongside: domestic lagers for the familiar choice, imports for something different, and rotating local craft for regulars who want to try something new. House specials change seasonally, so the cocktail you liked in summer may not be there in winter. Handcrafted cocktails are usually available during lunch as well as dinner, though alcohol hours are set by state and local law, and some locations start serving later on Sundays or limit the full cocktail menu at midday. For groups, pitchers are available and work out cheaper per serving than individual drinks, though bulk alcohol for off-premise events is restricted by state law.",
      },
      {
        heading: "Zero-Proof Mocktails and Non-Alcoholic Drinks",
        body: "The zero-proof list is broader than a single token option. Fruit-forward mocktails, virgin versions of house cocktails, non-alcoholic beer, sparkling lemonades and flavoured sodas are all on offer, along with cold brew and iced coffee. Mocktails are usually cheaper than the cocktail they are based on, which makes them a genuine choice rather than a compromise. They suit designated drivers, diners who do not drink, and anyone who wants the flavour of a cocktail without the alcohol. A fruit mocktail pairs well with spicy food, where its sweetness takes the edge off the heat, and a sparkling lemonade works with desserts and kids meals. If you are unsure what to order, ask for a virgin version of any house cocktail — most of them translate well without the spirit.",
      },
      {
        heading: "Soft Drinks, Teas, Lemonades and Refills",
        body: "The refill rules are where the drinks menu saves regular diners money, and they differ by drink. Cola and other soft drinks usually come with free refills, as do diet soft drinks, unsweetened iced tea and sweet tea. Lemonade is often free to refill, while flavoured lemonade sometimes carries an extra charge. Coffee is often free to refill as well. Milk and juice do not come with refills. The sugar level matters too: cola, sweet tea and lemonade are high in sugar, while diet drinks, unsweetened iced tea and coffee have none. Pairing follows the food: cola and soft drinks suit burgers and fried items, unsweetened iced tea suits grilled meats and salads, lemonade suits spicy food and chicken, and coffee belongs after the meal. Note that free refills apply to dine-in only — there are no refills on takeout or delivery.",
      },
      {
        heading: "Happy Hour Deals and Meal Pairings",
        body: "Happy hour at TGI Fridays is a $5 offer on selected premium cocktails, available dine-in only at participating US locations. There is no fixed national start or end time published, and the common belief that it runs from three to six in the afternoon is not necessarily true at any given location — the only reliable step is to call ahead and ask. Happy hour usually covers drinks and select appetizers, and it typically runs on weekday afternoons with holidays excluded. The 50-cent wings offer on Mondays from five in the evening until close is a separate promotion, not part of happy hour. For pairing, steak and ribs suit an amber ale, a full-bodied red or an old fashioned; burgers suit a lager, a cola or a light draft; fried chicken and wings suit a crisp lager, lemonade or sweet tea; seafood and salads suit a white wine, a wheat beer or unsweetened iced tea.",
      },
    ],
    faqs: [
      {
        q: "Do I need ID for alcohol delivery or pickup?",
        a: "Yes. A valid government photo ID is required, and you must be aged 21 or over. Drivers check ID on delivery, and alcohol delivery is not legal everywhere.",
      },
      {
        q: "Which drinks come with free refills?",
        a: "Fountain soft drinks, diet drinks, unsweetened iced tea and usually lemonade come with free refills when dining in. Flavoured lemonade may be excluded or charged, and there are no refills on takeout or delivery.",
      },
      {
        q: "Does TGI Fridays serve non-alcoholic mocktails?",
        a: "Yes. Fruit mocktails, virgin versions of house cocktails, non-alcoholic beer and flavoured lemonades are available, and they are usually cheaper than the original cocktail.",
      },
      {
        q: "Can I order pitchers or bulk drinks for a group?",
        a: "Yes, pitchers are available and cheaper per serving than individual drinks once the group passes a few people. Bulk alcohol for off-premise events is restricted by state law.",
      },
      {
        q: "Are handcrafted cocktails available during lunch?",
        a: "Usually, yes. Alcohol hours are set by state and local law, so service may start later on Sundays, and some locations limit the full cocktail menu at lunch.",
      },
    ],
    tip: {
      heading: "Call Ahead for Happy Hour Times",
      body: "There is no fixed national happy-hour time, and the widely repeated three-to-six window is not guaranteed at your location. Call the restaurant before you go and ask when its $5 happy-hour drinks run, whether it is dine-in only, and which cocktails are included. A two-minute call is the difference between catching the deal and missing it.",
    },
    relatedGuides: [
      "tgi-fridays-happy-hour-times-deals",
      "tgi-fridays-whiskey-glazed-ribs",
      "tgi-fridays-family-meals",
    ],
  },
  sides: {
    slug: "sides",
    intro:
      "The TGI Fridays sides menu covers the plates that sit next to the main course, and it matters more than its size suggests, because the side you choose can change a meal by hundreds of calories. Most dish details here are now confirmed, including a basket of breadsticks at $3.69 with 210 calories for six sticks, and a side of sauce, which has no published price because it varies by location. One dish is still awaiting verification: garlic butter broccoli cheese. Confirmed so far are plain broccoli at $4.09, a house side salad at $4.59, and a Caesar side salad at $4.79, against a section median near $4.09. This guide explains the side categories, what comes with entrees, how to make lighter swaps, and how sides work as standalone orders.",
    sections: [
      {
        heading: "Side Categories: From Fries to Salads",
        body: "The sides fall into four groups. Fried sides lead the list, with seasoned fries as the default choice on most plates. Starchy sides come next: mashed potatoes and four-cheese mac and cheese are the filling options, and both are substantial enough to anchor a light meal on their own. Vegetable sides include plain broccoli and garlic-butter broccoli, which are the lightest choices in the section. Salad sides round out the range, with a house side salad and a Caesar side salad, both served with a breadstick. The house side salad without dressing and with a breadstick is 300 calories, while the Caesar side salad with a breadstick is 540, which shows how much the dressing and cheese add. Breadsticks appear as a basket option too, and a side of sauce can be ordered separately for dipping.",
      },
      {
        heading: "What Comes With Your Entree",
        body: "Most entrees arrive with one or two sides included, and the standard choices are fries, mashed potatoes, rice, seasonal vegetables or a house salad. That inclusion is part of the price of the main, not an extra, so a diner who orders an entree is already getting a side whether they think about it or not. Premium sides may cost extra: loaded potatoes and specialty vegetables are the usual examples, and the exact surcharge varies by location. The side that arrives by default is usually fries, which is worth knowing, because it means the calorie figure for a dish often assumes fries unless the dish says otherwise. If you want a different side, ask when you order — the swap is normally made in the kitchen before the plate is built, and it is far easier than changing the side after it arrives.",
      },
      {
        heading: "Lighter Swaps and the Calorie Table",
        body: "Swapping the side is the simplest way to lighten any meal on this menu, and the calorie figures make the case clearly. Garlic-butter broccoli is 110 calories. Seasoned fries are 230. Mashed potatoes are 340. Four-cheese mac and cheese is 590 — more than double the fries and more than five times the broccoli. That means swapping fries for garlic-butter broccoli saves about 120 calories, and swapping mac and cheese for broccoli saves nearly 480, without changing the main dish at all. The same logic applies to salads: a house side salad without dressing is far lighter than a Caesar side salad with dressing, because the dressing and cheese add most of the calories. For the lightest plate, pair a grilled protein with broccoli or a house salad; for the most filling plate, keep the fries or the mac and cheese.",
      },
      {
        heading: "Ordering Sides on Their Own",
        body: "Sides also work as standalone orders, and they are priced accordingly, from $3.69 for a basket of breadsticks to $4.79 for a Caesar side salad. A side on its own suits a light lunch, a snack between meals, or a supplement to a dish that arrived without enough food. They also work as a way to balance a shared table: if one person orders a heavy main and another orders a light one, a shared side of broccoli or a salad can even things out. For groups, the party-tray versions of sides — mashed potatoes, fries, jasmine rice, slaw and garlic broccoli — scale the same dishes up to feed several people, and they are covered in the platters guide. One side dish is still awaiting verification — garlic butter broccoli cheese — and the side of sauce has no published price because it varies by location, so those two will be completed once their details are confirmed.",
      },
    ],
    faqs: [
      {
        q: "How much is a side at TGI Fridays?",
        a: "Confirmed side prices are $3.69 for a basket of breadsticks, $4.09 for plain broccoli, $4.59 for a house side salad and $4.79 for a Caesar side salad. Prices vary by franchise location and were checked in November 2026.",
      },
      {
        q: "Which side has the fewest calories?",
        a: "Garlic-butter broccoli is the lightest side at 110 calories. Seasoned fries are 230, mashed potatoes are 340, and four-cheese mac and cheese is the heaviest at 590 calories.",
      },
      {
        q: "Can I swap the fries for a salad or broccoli?",
        a: "Yes, swapping a side is normally free for standard sides such as a salad, broccoli or seasonal vegetables. Premium sides such as loaded potatoes may cost extra, so confirm when you order.",
      },
      {
        q: "Do entrees come with a side included?",
        a: "Most entrees include one or two sides, usually fries, mashed potatoes, rice, seasonal vegetables or a house salad. Premium sides may carry an extra charge.",
      },
      {
        q: "Are some side dishes still being verified?",
        a: "Yes. Garlic butter broccoli cheese is still awaiting verification, and the side of sauce has no published price because it varies by location. The basket of breadsticks is now confirmed at $3.69 with 210 calories for six sticks.",
      },
    ],
    tip: {
      heading: "Swap the Side, Keep the Main",
      body: "The side is the easiest calorie lever on the whole menu. Swapping seasoned fries at 230 calories for garlic-butter broccoli at 110 saves about 120 calories, and swapping four-cheese mac and cheese at 590 for broccoli saves nearly 480 — all without changing the main dish you actually wanted. Ask for the swap when you order, not after the plate arrives.",
    },
    relatedGuides: [
      "lowest-calorie-meals-at-tgi-fridays",
      "tgi-fridays-vegetarian-menu",
      "tgi-fridays-family-meals",
    ],
  },
  "platters-trays": {
    slug: "platters-trays",
    intro:
      "The TGI Fridays catering platters are built for hosts who would rather enjoy the party than cook for it. Party trays suit grazing events — game days, office lunches, birthdays and tailgates — better than seated dinners, because the food sits in the middle and people help themselves. The range covers wing trays, slider trays, appetizer mixes, dips, salad trays and dessert trays, with prices from about $3.09 for a small jasmine rice tray to $94.29 for the largest ribs bundle. This guide explains the platter types, gives the full serving-size guide from five guests to twenty or more, and sets out the lead times for ordering.",
    sections: [
      {
        heading: "Event-Ready Food for Parties and Game Days",
        body: "Party trays exist because cooking for a crowd is the part of hosting that most people want to skip. A tray arrives ready to serve, which means the host can focus on guests instead of the kitchen. The format suits grazing events best: game days, office lunches, birthdays and tailgates, where people eat standing up, come and go, and take what they like. It suits a seated dinner less well, because a tray is designed for picking at rather than for a plated course. The confirmed range is wide, with 26 priced items, and the prices show the scale: a small four-cheese mac and cheese tray is $6.29, a classic appetizer platter is $28.43, a barbecue ribs party tray is $58.99, and the largest bundles reach $83.99 and $94.29. Most platters are built for a group, with one tray feeding roughly four to six people as part of a spread.",
      },
      {
        heading: "Platter Types: Wings, Sliders, Mixes and More",
        body: "The trays fall into six types, and each suits a different kind of event. A wing tray comes with wings plus two or three sauces and dips, and it is the natural choice for a game day or a casual party. A slider tray holds mini burgers or chicken sliders, and it works for mixed-age groups where some guests want a small sandwich rather than a wing. An appetizer mix gathers mozzarella sticks, tenders and potato skins on one tray, and it suits general gatherings where nobody can agree on one thing. A dip and chips tray carries queso, spinach dip and salsa with chips, and it belongs on a grazing table. A salad tray, with dressings on the side, balances a heavy spread. A dessert tray of brownies, cookies and cake slices closes the event. Confirmed examples include a loaded potato skins platter at $12.19 small or $21.79 party size, and a wings combo platter at $18.09.",
      },
      {
        heading: "Serving-Size Guide: From Five Guests to Twenty or More",
        body: "Getting the quantities right is the heart of catering, and the guide is precise. Five to eight guests need two trays plus one dip. Nine to twelve need three trays, one dip and one salad. Thirteen to sixteen need four or five trays mixed. Seventeen to twenty need five or six trays plus a dessert. Above twenty guests, plan on roughly one tray per four people. The per-person math underneath it is simple: appetizers as a full meal run at six to eight pieces per person, and three to four pieces if they come before a meal. Wings as a main are six per person, sliders are two per adult and one per child, and dips run at one large container per eight to ten people. A standard platter feeds four to six people as part of a spread, or one tray per three to four people as a standalone meal. When in doubt, order slightly more of the popular item and slightly less of the niche one.",
      },
      {
        heading: "Lead Times, Packaging and Ordering",
        body: "Lead time depends on the size of the order, and ordering early is the single best way to avoid disappointment. Small trays can often be ordered the same day, with a few hours of notice. Standard party orders need about 24 hours. Orders for twenty or more people need 48 hours or longer, and orders around holidays or major game days should be placed several days ahead. Plates, napkins and utensils are sometimes included and sometimes not, so ask when you order rather than assuming. Preset mixed trays are common, and some locations allow custom mixes, so ask if you want a specific combination. Cancellation terms vary: large orders often need 24 hours or more of notice, and deposits may not be refundable once preparation has begun. Call the restaurant directly with your headcount, pickup time and dietary notes.",
      },
    ],
    faqs: [
      {
        q: "How far in advance should I order a party tray?",
        a: "Small trays can often be ordered the same day with a few hours of notice. Standard party orders need about 24 hours, orders for twenty or more people need 48 hours or longer, and holiday orders should be placed several days ahead.",
      },
      {
        q: "How many people does a standard platter feed?",
        a: "A standard platter feeds four to six people as part of a spread. As a standalone meal, plan on one tray per three to four people, or roughly one tray per four people for groups above twenty.",
      },
      {
        q: "Are plates, napkins and utensils included with a tray?",
        a: "It varies by location. Some restaurants include them and some do not, so ask when you place the order and bring your own if they are not provided.",
      },
      {
        q: "Can I mix different appetizers in one platter?",
        a: "Preset mixed trays are common, and some locations allow custom mixes. Ask your local restaurant which combinations are possible before you order.",
      },
      {
        q: "What is the cancellation policy for a large catering order?",
        a: "It varies by location. Large orders often need 24 hours or more of notice to cancel, and deposits may not be refundable once preparation has begun. Confirm the terms when you order.",
      },
    ],
    tip: {
      heading: "Order by the Guest Count, Not by Guesswork",
      body: "Use the serving guide before you call: two trays plus a dip for five to eight guests, three trays plus a dip and a salad for nine to twelve, and roughly one tray per four people above twenty. Order small trays a few hours ahead, standard orders 24 hours ahead, and orders for twenty or more at least 48 hours ahead — several days around holidays.",
    },
    relatedGuides: [
      "tgi-fridays-catering-menu",
      "tgi-fridays-family-meals",
      "tgi-fridays-boneless-wings",
    ],
  },
};
