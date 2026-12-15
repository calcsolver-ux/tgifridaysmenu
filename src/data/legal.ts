// Help & legal page content for the TGI Fridays menu guide.
// All copy is original. Prices, nutrition and allergen figures on this site
// are estimates drawn from public sources; see the disclaimer page.
import type { LegalPage } from "./types";

// ---------------------------------------------------------------------------
// FAQ — 21 Q&As (also exported as FAQ_ITEMS for reuse)
// ---------------------------------------------------------------------------

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What does TGIF stand for?",
    a: "TGIF stands for “Thank God It's Friday!” The phrase was a popular expression long before the restaurant opened in 1965, and the chain adopted it as its name and slogan. You may also see it written with periods as T.G.I.F., and some people soften it to “Thank Goodness It's Friday.”",
  },
  {
    q: "What is TGI Fridays best known for?",
    a: "TGI Fridays is best known as a casual American bar-and-grill chain: big burgers, ribs with its signature whiskey glaze, loaded potato skins, mozzarella sticks, boneless and traditional wings, and a long cocktail list. It built its reputation on a lively, Friday-night atmosphere, generous portions, and food that is easy to share.",
  },
  {
    q: "How do I order food online from TGI Fridays?",
    a: "Go to the restaurant's official online ordering site, pick a location, browse the menu, add dishes to your order, and check out. You can choose pickup or delivery where available, and you can pay online or at the restaurant depending on the location. Ordering ahead is the easiest way to skip the line at busy times.",
  },
  {
    q: "Can I get takeout or use curbside pickup?",
    a: "Yes. Most US locations offer takeout, and many offer curbside pickup as well. With takeout you collect your order inside the restaurant; with curbside you park in a marked spot, let the restaurant know you have arrived, and a team member brings the food out to your car. Availability varies by location, so check the location's ordering page first.",
  },
  {
    q: "Does TGI Fridays deliver?",
    a: "Yes, delivery is available at many locations, either through the restaurant's own ordering service or through third-party delivery apps such as DoorDash and Uber Eats. Whether delivery is offered, how far it reaches, and which dishes are available all depend on the individual restaurant, so check the location you want to order from.",
  },
  {
    q: "How much does delivery cost, and is the tip included?",
    a: "Delivery fees are shown at checkout before you confirm your order, and they vary by location, distance, and the delivery service used. The tip is not included in the delivery fee, so it is added separately — you can usually set it when you place the order. Taxes and any service charges are also shown before you pay.",
  },
  {
    q: "Can I schedule an order for later?",
    a: "Yes. When you order online you can usually choose “as soon as possible” or pick a later time for pickup or delivery, within the restaurant's opening hours. Scheduled orders are useful for lunch breaks, parties, and game nights — just make sure you place them early enough, as popular time slots can fill up.",
  },
  {
    q: "Can I add special instructions to my order?",
    a: "Yes. Most online ordering forms include a box for special instructions, where you can note things like “no onions,” “sauce on the side,” or “extra napkins.” Keep requests short and clear. For allergy-related needs, contact the restaurant directly by phone as well — a note on an online order is not a substitute for speaking to the kitchen.",
  },
  {
    q: "Can I cancel my order?",
    a: "It depends on the type of order. Pickup and curbside orders can usually be cancelled if you act quickly, before the kitchen starts preparing them. Delivery orders generally cannot be cancelled once they are submitted, and they are usually non-refundable. Orders scheduled for a future time can often be cancelled up to 60 minutes before the scheduled time; inside that window they usually cannot be changed or cancelled.",
  },
  {
    q: "Can I change a delivery order after I place it?",
    a: "In most cases, no. Once a delivery order is submitted it goes straight to the kitchen and to the driver, so it cannot be modified. If you need to change something, contact the restaurant as soon as possible — they may be able to help if preparation has not started, but there is no guarantee. Double-check your order before confirming it.",
  },
  {
    q: "What should I do if my order is wrong or arrives late?",
    a: "Contact the restaurant you ordered from right away, or use the help option in the delivery app if you ordered through one. Explain what was wrong or missing and have your order details ready. The restaurant or delivery service can usually offer a replacement, a refund, or a credit. Keep your receipt or order confirmation until the issue is resolved.",
  },
  {
    q: "What is Fridays Rewards?",
    a: "Fridays Rewards is the restaurant's loyalty programme for US guests. Members earn points on qualifying purchases at participating locations and can redeem them for rewards, such as discounts or free items. Signing up is free, and you can join through the restaurant's website or app. Terms and participating locations can change, so check the current programme details before you join.",
  },
  {
    q: "How many points do I earn per dollar with Fridays Rewards?",
    a: "Members earn one point for every dollar spent on qualifying purchases at participating US locations. Taxes, tips, and delivery fees do not earn points. Points are only earned on orders placed directly with the restaurant — not on orders made through third-party delivery services.",
  },
  {
    q: "Do Fridays Rewards points expire?",
    a: "Yes. Points expire after 12 months without account activity. Any qualifying purchase or other earning activity resets the clock, so using your rewards account at least once a year keeps your points alive. Check your account to see your balance and when your points are due to expire.",
  },
  {
    q: "Do I earn Rewards points on DoorDash or Uber Eats orders?",
    a: "No. Orders placed through third-party delivery services such as DoorDash and Uber Eats do not earn Fridays Rewards points, even if you order from a participating restaurant. Points are only earned on orders placed directly with the restaurant, whether you dine in, pick up, or use its own delivery service.",
  },
  {
    q: "Does TGI Fridays have an allergen menu?",
    a: "Yes. The restaurant publishes a nutrition and allergen guide that lists nine allergen categories — egg, milk, wheat, soy, peanut, tree nuts, fish, shellfish, and sesame — for its dishes. You can use it to check which dishes contain common allergens before you order. Because dishes are prepared in shared kitchens, the guide cannot guarantee that any dish is completely free of an allergen.",
  },
  {
    q: "Are there gluten-sensitive options, and what does “green-style” mean?",
    a: "Some dishes are marked gluten-sensitive (GS) in the restaurant's allergen guide, meaning they are made without gluten-containing ingredients — though they are not certified gluten-free and are prepared in a shared kitchen. “Green-style” means a burger served wrapped in lettuce instead of a bun, which is a popular way to reduce gluten and carbs. Always tell your server about a gluten sensitivity so the kitchen can take extra care.",
  },
  {
    q: "Where can I use a TGI Fridays gift card, and do they expire?",
    a: "Gift cards are valid at participating TGI Fridays restaurants in the United States. They do not expire and there are no fees for using them or for letting them sit unused. Gift cards bought in the US generally cannot be used at restaurants in other countries, so check the terms printed on the card if you plan to travel.",
  },
  {
    q: "What is the minimum and maximum value of a TGI Fridays gift card?",
    a: "Gift cards can be loaded with as little as $5 and as much as $500. That range applies to cards bought through the restaurant's official gift-card channels; limits at individual restaurants or retailers may differ. If you receive a card, you can usually check its remaining balance online or by asking at any participating restaurant.",
  },
  {
    q: "How do I find the nearest TGI Fridays restaurant?",
    a: "Use the restaurant locator on the official TGI Fridays website. Enter your city, state, or ZIP code to see nearby locations, their addresses, phone numbers, opening hours, and whether they offer dine-in, pickup, curbside, or delivery. Calling ahead is the best way to confirm hours and availability, as they can change.",
  },
  {
    q: "Do menu prices vary by location?",
    a: "Yes. Prices are set by individual restaurants and franchise owners, so the same dish can cost a different amount in different cities or states. Delivery prices are often higher than dine-in prices, and prices can change over time. The figures on this site are a guide based on sample locations — always check the price at the restaurant you plan to visit.",
  },
];

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: "faq",
    title: "TGI Fridays FAQ: Frequently Asked Questions & Answers",
    intro:
      "TGI Fridays is a casual American bar-and-grill chain known for burgers, ribs, wings, loaded starters, and cocktails. You can dine in, order online for pickup or curbside collection, or get delivery where available. Members of the free Fridays Rewards programme earn one point per dollar on qualifying dine-in and direct orders, and gift cards work at participating US locations with no expiry date. The 21 questions below cover ordering, delivery, rewards, allergens, and gift cards — if your question is not answered here, the contact page tells you how to reach us.",
    sections: [
      ...FAQ_ITEMS.map((item) => ({ heading: item.q, body: item.a })),
      {
        heading: "Still need help?",
        body: "If your question is about this website — a price that looks out of date, a missing dish, or a page that is not working — visit our contact page and tell us what you found. For anything about a real restaurant visit, an order, a reservation, a gift card, or a complaint, please contact the restaurant directly or call Guest Relations on 1-800-374-3297, as we cannot help with restaurant matters.",
      },
    ],
  },
  {
    slug: "how-we-source-prices",
    title: "How We Source TGI Fridays Prices & Nutrition Data",
    sections: [
      {
        heading: "Where the prices come from",
        body: "Prices on this site come from three sources, used in this order. First, menus seen inside restaurants — printed menus, menu boards, and official menu PDFs. Second, the restaurant's own online ordering pages and delivery listings, where we prefer the dine-in figure because delivery prices are usually higher. Third, corrections sent in by readers, backed by a receipt or a photo of a menu. When sources disagree by more than a dollar or two, we publish the figure that appears most often, not the cheapest one.",
      },
      {
        heading: "Where nutrition and allergen data comes from",
        body: "All nutrition and allergen figures come from the restaurant's official nutrition and allergen guide, currently the edition dated February 17, 2026. We do not calculate nutrition ourselves and we do not copy figures from other websites. If a dish is not listed in the official guide, its nutrition panel is left blank rather than filled in with a guess.",
      },
      {
        heading: "What we will not publish",
        list: [
          "Prices we cannot trace back to a menu, an ordering page, or a reader's receipt or menu photo.",
          "Nutrition figures we have guessed or estimated — a missing dish stays blank.",
          "Allergens we have inferred presented as if they were official; a dish is only marked “contains” when the official guide says so.",
          "Dishes the restaurant has confirmed as discontinued — older pages for those dishes are redirected rather than left to mislead.",
        ],
      },
      {
        heading: "How often pages are re-checked",
        body: "Pages are re-checked on a rolling basis, not all at once. Each page shows the month it was last verified, so you can see how fresh its figures are. Prices are the fastest-moving part of the site, so a page whose check date is several months old should be treated as a guide rather than a promise — and a quick look at the restaurant's own ordering page will give you the current figure.",
      },
      {
        heading: "Who writes and checks this site",
        body: "This site is maintained by a small independent editorial team. One person researches and writes each page, and a second person reviews it before it is published. Nobody on the team works for TGI Fridays or for any restaurant franchise, and no outside party pays for coverage or for changes to the facts on a page.",
      },
      {
        heading: "Corrections",
        body: "If you spot a price, a nutrition figure, or a dish detail that does not match what you saw at a restaurant, please tell us through the contact page. Include the dish name, the category it belongs to, the restaurant location, and what is wrong — a photo of the menu or receipt helps us verify it quickly. Verified corrections are usually applied within a few days.",
      },
      {
        heading: "Independence",
        body: "This is an independent guide. We are not affiliated with, endorsed by, or sponsored by TGI Fridays or any of its franchisees. We do not take orders, make reservations, or sell gift cards, and nothing on this site should be read as an official statement from the restaurant. Where we link to official pages, we do so so you can check the facts for yourself.",
      },
    ],
  },
  {
    slug: "about-us",
    title: "About Us",
    sections: [
      {
        heading: "Who Maintains This Site",
        body: "This site is run by a small independent editorial team with no corporate backing. We started it because finding clear, up-to-date information about a restaurant menu — prices, nutrition, allergens, ordering options — was harder than it should be, and we wanted one place where it was all gathered together and kept honest.",
      },
      {
        heading: "Where the Data Comes From",
        body: "Our figures come from public sources: the restaurant's official nutrition and allergen guide, its published menus and online ordering pages, and corrections sent in by readers with a receipt or menu photo. Every description on this site is written by us in our own words; we never copy menu copy or another website's text.",
      },
      {
        heading: "How Often It's Updated",
        body: "The site is not a live feed — menus change, prices move, and dishes come and go, so pages are reviewed on a rolling schedule and each one shows the month it was last verified. When we learn that a dish has been discontinued or a price has changed at our sample locations, the page is updated or redirected rather than left to go stale.",
      },
      {
        heading: "How We Verify What's Here",
        body: "A figure only appears on this site if we can trace it to a source. A nutrition value must appear in the official guide for that exact dish; a price must appear on a menu, an ordering page, or a reader's receipt. Where sources disagree, we publish the most common figure and say so. Where we cannot verify something, we leave it blank instead of guessing.",
      },
      {
        heading: "Our Editorial Standards",
        body: "We write in plain language, we label estimates as estimates, and we separate facts from opinions. Prices are shown as a guide, not a guarantee. Nutrition and allergen information is reproduced from the official guide and never presented as medical advice. We do not accept payment to change a fact, to favour a dish, or to remove an honest note about a price or an allergen.",
      },
      {
        heading: "What We Do",
        list: [
          "Research public pricing across several sample locations so you can see the typical range.",
          "Review the official nutrition and allergen guide and present it in a readable form.",
          "Write original guides, comparisons, and answers to common questions.",
          "Organise dishes by category so you can find what you are looking for quickly.",
          "Update pages as menus change and explain why prices differ between locations.",
        ],
      },
      {
        heading: "What We Don't Do",
        list: [
          "Claim to be the official TGI Fridays website or to speak for the restaurant.",
          "Guarantee that a dish is available, or that a price is the same at your nearest restaurant.",
          "Present guessed nutrition or allergen figures as if they were verified.",
          "Take orders, make reservations, sell gift cards, or handle complaints about a restaurant visit.",
          "Accept payment for factual changes to any page.",
        ],
      },
      {
        heading: "Our Commitment to Accuracy",
        body: "Accuracy is the whole point of this site. A menu guide that gets prices or allergens wrong is worse than no guide at all, so we would rather leave a gap than fill it with a guess. When we are wrong — and occasionally we are — we correct it promptly and openly, and the correction is what keeps readers coming back.",
      },
      {
        heading: "Corrections & Feedback",
        body: "If you find an error, or if you have a suggestion for a guide we should write, please use the contact page. Tell us the dish and category, the location, and what is wrong, and include a photo of the menu or receipt if you can. Every message is read, and verified corrections are usually applied within a few days.",
      },
      {
        heading: "Last Editorial Review",
        body: "This site was last reviewed as a whole in November 2026. Individual pages may have been checked more recently — each page shows its own last-verified month.",
      },
    ],
  },
  {
    slug: "our-team",
    title: "Our Team",
    sections: [
      {
        heading: "A Small Editorial Team",
        body: "This site is maintained by a small independent editorial team. We are researchers and writers who care about getting menu details right — prices, nutrition, allergens, and the practical answers people actually ask before they order. We are not part of TGI Fridays, and we do not work for any restaurant group.",
      },
      {
        heading: "How the Work Is Shared",
        list: [
          "Research: checking menus, ordering pages, and the official nutrition and allergen guide, and recording what each source says.",
          "Writing: turning that research into original guides, comparisons, and answers in plain language.",
          "Review: a second pair of eyes checks every page for errors, unclear wording, and figures that need a source before anything is published.",
          "Corrections: reading reader messages, verifying reported errors against a menu or receipt, and updating the page.",
        ],
      },
      {
        heading: "No Personal Profiles Yet",
        body: "We have chosen not to publish personal names or biographies for the team in this first version of the site. What matters most is the work: every page shows when it was last checked, where its figures came from, and how to report an error. If individual team profiles are added later, they will appear here with each person's role and area of focus.",
      },
      {
        heading: "Want to Contribute?",
        body: "The best way to help is to tell us when something on the site does not match what you saw at a restaurant. Use the contact page and include the dish, the category, the location, and a photo of the menu or receipt if you have one. Reader corrections are one of our three pricing sources, and they keep the site honest.",
      },
    ],
  },
  {
    slug: "contact-us",
    title: "Contact Us",
    sections: [
      {
        heading: "Reach This Site",
        body: "You can reach the team behind this site by email at contact@tgifridaysmenu.co. Every message is read. Corrections are answered fastest, because they go straight to the person who maintains the page in question. We cannot guarantee a reply time, but we do read everything that comes in.",
      },
      {
        heading: "What to Include",
        list: [
          "For a correction: the dish name, the category it belongs to, the restaurant location, and what is wrong. A photo of the menu or receipt helps us verify it quickly.",
          "For a site issue: the exact page link, what you expected to see, and what you saw instead — for example, a broken page, a missing image, or a price that will not load.",
          "For a general question or suggestion: tell us what you were looking for and where you looked, so we can improve the page.",
        ],
      },
      {
        heading: "For Brand & Trademark Owners",
        body: "If you represent a brand or own a trademark and have a concern about content on this site, please email trademark@tgifridaysmenu.co. Include the page concerned, the material you believe infringes your rights, and how we can reach you. We review trademark enquiries promptly and will remove or correct material where appropriate.",
      },
      {
        heading: "For Restaurant Matters",
        body: "This site cannot help with anything to do with a real restaurant visit. For reservations, orders, gift cards, catering, or complaints, please contact the restaurant directly or call TGI Fridays Guest Relations on 1-800-374-3297. We do not take orders, we cannot change a booking, and we cannot issue refunds or gift-card replacements.",
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    sections: [
      {
        heading: "What We Collect",
        body: "We collect nothing personal. This is a static informational website: there are no accounts, no sign-ups, no comment forms, and no newsletter. We do not ask for your name, email address, or any other personal information simply for browsing the site. If you choose to email us, we receive only what you write in that message, and we use it only to reply to you or to fix the issue you raised.",
      },
      {
        heading: "Cookies",
        body: "This site does not set tracking cookies in its first version. Any cookies used are limited to what is technically necessary for the site to load and work correctly. If analytics or advertising are added later, this policy will be updated first to explain what is collected, why, and how to opt out.",
      },
      {
        heading: "External Links",
        body: "This site links to outside websites, including the official TGI Fridays website, its online ordering service, and its restaurant locator. We do not control those sites, and their privacy practices are their own. Please read the privacy policy of any external site you visit, especially before entering personal or payment details there.",
      },
      {
        heading: "Children's Privacy",
        body: "This site is a general menu guide and is not aimed at children. We do not knowingly collect personal information from anyone, including children under 13. If you believe a child has sent us personal information by email, please contact us and we will delete it.",
      },
      {
        heading: "Changes",
        body: "We may update this policy when the site changes — for example, if analytics, advertising, or a contact form are added. The updated policy will be published on this page with a new revision date, and the change will apply from that date. We recommend checking back here occasionally if you want to stay informed.",
      },
      {
        heading: "Contact",
        body: "If you have any questions about this privacy policy, or about information you have sent us by email, you can reach us at contact@tgifridaysmenu.co.",
      },
    ],
  },
  {
    slug: "terms-condition",
    title: "Terms of Use",
    sections: [
      {
        heading: "What This Site Is",
        body: "This website is an independent, informational guide to the TGI Fridays menu. It provides prices, nutrition information, allergen notes, ordering guides, and answers to common questions for readers in the United States. It is not the official TGI Fridays website, it is not affiliated with the restaurant, and it does not sell food, take orders, or make reservations.",
      },
      {
        heading: "Trademarks & Brand References",
        body: "TGI Fridays, Fridays, and related names, logos, and dish names are trademarks of their respective owners and are used here only to identify the restaurant and its menu — a nominative use that does not imply endorsement or affiliation. If you own a trademark and believe its use on this site is inappropriate, please contact us using the details in the Contact section and we will review the matter promptly.",
      },
      {
        heading: "Our Content",
        body: "All text, guides, comparisons, and tables on this site are our original work and are protected by copyright. You may share links to our pages, quote a short passage with credit and a link back, and print a page for your own personal use. You may not copy, translate, republish, or redistribute substantial parts of the site, use our content in a republishing service or feed, or present it as your own work.",
      },
      {
        heading: "Accuracy, Prices & Nutrition",
        body: "We work hard to keep prices, nutrition figures, and allergen notes accurate, but all information is a best-effort snapshot. Prices vary by location and change over time; nutrition values come from the restaurant's official guide and may not reflect how a dish is prepared at a particular restaurant. Always confirm prices and allergen information with the restaurant before ordering, especially if you have a dietary restriction.",
      },
      {
        heading: "Acceptable Use",
        body: "You agree to use this site lawfully and fairly. You must not scrape or copy the site in bulk, mirror it, attempt to access it without authorisation, introduce malware, disrupt its availability, use it for any unlawful purpose, frame our pages inside another site, or remove copyright or other notices from our content. We may block access from addresses that abuse the site.",
      },
      {
        heading: "Advertising",
        body: "This site may display advertising from third-party networks in future. Any advertisements shown will be clearly labelled as advertising and are not endorsements by us of the products or services advertised. Advertisers do not influence our editorial content, our prices, or our coverage of any dish or restaurant.",
      },
      {
        heading: "External Links",
        body: "This site links to external websites, including the official TGI Fridays website, its ordering service, and its restaurant locator. Those sites are operated by others and are not under our control. We are not responsible for their content, their prices, their availability, or their privacy practices, and a link does not mean we endorse the linked site.",
      },
      {
        heading: "Availability",
        body: "We aim to keep the site available at all times, but we do not guarantee uninterrupted access. The site may be unavailable during maintenance, updates, or because of technical problems beyond our control. We may change, suspend, or remove any page or feature at any time without notice.",
      },
      {
        heading: "Disclaimer of Warranties",
        body: "This site and all of its content are provided “as is” and “as available,” without warranties of any kind, whether express or implied. We do not warrant that the information is complete, current, or free from errors, that the site will be uninterrupted or error-free, or that it is fit for any particular purpose. You use the site at your own risk.",
      },
      {
        heading: "Limitation of Liability",
        body: "To the fullest extent permitted by law, we will not be liable for any loss or damage arising from your use of, or inability to use, this site or its content — including any decision you make based on a price, nutrition figure, or allergen note published here. This includes direct, indirect, incidental, and consequential losses. Nothing in these terms limits liability that cannot be limited by law.",
      },
      {
        heading: "Indemnity",
        body: "You agree to indemnify and hold us harmless from any claims, losses, damages, costs, and expenses (including reasonable legal fees) arising from your use of this site, your breach of these terms, or your violation of any law or the rights of another person in connection with your use of the site.",
      },
      {
        heading: "Changes to These Terms",
        body: "We may update these terms from time to time, for example when the site adds new features or changes how it operates. The updated terms will be published on this page, and your continued use of the site after a change means you accept the revised terms. We recommend checking this page occasionally for updates.",
      },
      {
        heading: "Governing Law",
        body: "The governing law for these terms is to be confirmed. We will update this section once the applicable jurisdiction has been decided. Until then, if you have a question about these terms, please contact us using the details in the Contact section below.",
      },
      {
        heading: "Severability",
        body: "If any part of these terms is found to be unenforceable or invalid by a court, that part will be treated as removed or read down to the minimum extent necessary, and the remaining terms will continue to apply in full. The invalidity of one provision does not affect the validity of the others.",
      },
      {
        heading: "Contact",
        body: "If you have any questions about these terms, please email us at contact@tgifridaysmenu.co. For trademark matters, please use trademark@tgifridaysmenu.co. For anything to do with a restaurant visit, an order, or a gift card, please contact the restaurant directly or call Guest Relations on 1-800-374-3297.",
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    sections: [
      {
        heading: "No Affiliation with TGI Fridays",
        body: "This is an independent guide and is not affiliated with, endorsed by, sponsored by, or connected to TGI Fridays, its franchisor, or any of its franchisees. TGI Fridays and related names and logos are trademarks of their owners. Nothing on this site is an official statement from the restaurant, and official information should always be checked on the restaurant's own website.",
      },
      {
        heading: "Prices Are Estimates",
        body: "Every price on this site is an estimate based on menus, ordering pages, and reader reports from a small number of sample locations. The price you pay at your nearest restaurant may be different, and prices change over time. Always check the current price at the restaurant or on its ordering page before you order.",
        table: {
          headers: ["Why prices differ", "What it means for you"],
          rows: [
            ["Location", "Rents, wages, and local costs vary, so the same dish can cost more in one city than another."],
            ["Franchise ownership", "Most restaurants are independently owned franchises that set their own prices."],
            ["Channel", "Delivery prices are often higher than dine-in prices, and third-party apps may add their own fees."],
            ["Timing", "Menus and prices are updated over time, so an older page may show an out-of-date figure."],
            ["Add-ons", "Extra toppings, larger sizes, premium sauces, and side swaps usually cost more."],
            ["Taxes and fees", "Sales tax, delivery fees, and service charges are added at checkout and vary by location."],
          ],
        },
      },
      {
        heading: "Nutrition Information Is a Guide, Not a Guarantee",
        body: "Nutrition figures on this site are taken from the restaurant's official nutrition and allergen guide. They describe a standard preparation of each dish; the way a dish is actually made, the size of a portion, or a substitution you request can change the numbers. Treat the figures as a helpful guide for comparing dishes, not as a precise measurement of what is on your plate.",
      },
      {
        heading: "Allergen Warning",
        body: "This is the most important section on this page. Do not use this site to make allergy decisions. Dishes at TGI Fridays are prepared in shared kitchens with shared equipment and fryers, so any dish may come into contact with allergens even if it does not contain them as an ingredient. Allergen information can also change without notice. If you have a food allergy, always tell the restaurant directly, ask to speak to a manager or the kitchen, and follow the advice of the restaurant staff and your own doctor — not this website.",
      },
      {
        heading: "Not Professional Advice",
        body: "Nothing on this site is medical, nutritional, dietary, legal, or financial advice. Nutrition and allergen information is general information only, and it is not a substitute for advice from a qualified professional. If you have a medical condition, a food allergy, or a dietary requirement, consult a doctor or a registered dietitian before relying on anything you read here.",
      },
      {
        heading: "Advertising Disclosure",
        body: "This site may show advertising from third-party networks in future. Advertising revenue does not influence which dishes we cover, what prices we publish, or what we write about any restaurant. At the time of writing, this site does not use affiliate links — if that changes, this page will be updated to say so.",
      },
      {
        heading: "Editorial Approach",
        body: "We research prices from public menus and ordering pages, take nutrition and allergen figures only from the restaurant's official guide, and write all descriptions in our own words. Where we cannot verify a figure, we leave it blank rather than guessing. Each page shows the month it was last checked, so you can judge how fresh its information is.",
      },
      {
        heading: "Reporting an Error",
        body: "If you find an error on this site, please tell us through the contact page. Include the dish name, the category, the restaurant location, and what is wrong — a photo of the menu or receipt helps us verify it. Verified corrections are usually applied within a few days.",
      },
      {
        heading: "Limitation of Liability",
        body: "To the fullest extent permitted by law, we are not liable for any loss, damage, or harm arising from your reliance on information published on this site — including prices, nutrition figures, and allergen notes. You use the information here at your own risk, and you should always confirm important details with the restaurant before ordering.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Happy Hour — standalone page
// ---------------------------------------------------------------------------

export const HAPPY_HOUR_PAGE: LegalPage = {
  slug: "tgi-fridays-happy-hour-menu-price",
  title: "TGI Fridays Happy Hour Menu & Prices",
  intro:
    "TGI Fridays runs a $5 Happy Hour on selected premium cocktails at participating US locations, for dine-in guests only. There is no single national start or end time — each restaurant sets its own hours — so the times and the drinks included can differ from one location to the next. The separate Monday wings deal below is not part of Happy Hour. Always call the restaurant before you go to confirm what is on offer that day.",
  sections: [
    {
      heading: "What Is the $5 Happy Hour?",
      body: "During Happy Hour, selected premium cocktails cost $5 each at participating US restaurants. The offer applies to dine-in guests only — it is not available on takeout or delivery orders. Which cocktails are included is decided by each location, so the list can vary, and the offer may not run every day. Because there is no fixed national schedule published by the chain, the only reliable way to know the current deal is to ask the restaurant itself.",
    },
    {
      heading: "When Is Happy Hour?",
      body: "There is no published national start or end time for the $5 Happy Hour. Many people assume it runs from 3 to 6 PM, but that is not necessarily true at any given location — hours are set restaurant by restaurant and can change. Some locations may run it on weekdays only, others on selected days, and some may not run it at all. Check with the specific restaurant you plan to visit rather than relying on a time you saw online.",
    },
    {
      heading: "How Much Can You Save?",
      body: "At $5 per cocktail, the savings add up quickly if you would otherwise pay full price for the same drinks. The table below shows the total before tax and tip for one to four Happy Hour cocktails. Remember that the exact saving depends on the regular price of each drink at that restaurant, which varies by location.",
      table: {
        headers: ["Cocktails", "Happy Hour total (before tax and tip)"],
        rows: [
          ["1", "$5"],
          ["2", "$10"],
          ["3", "$15"],
          ["4", "$20"],
        ],
      },
    },
    {
      heading: "50-Cent Wings on Mondays — a Separate Deal",
      body: "Every Monday from 5 PM until close, participating locations offer wings for 50 cents each. This is a separate promotion from the $5 Happy Hour, not part of it — the two deals run at different times and on different terms. Flavours available on the wings deal vary by location and may include Frank's RedHot Buffalo, Apple Butter BBQ, Nashville Hot, Dragon-Glaze, and Garlic Parmesan. As with Happy Hour, participation varies, so confirm with the restaurant before you go.",
    },
    {
      heading: "How to Find a Happy Hour Near You",
      list: [
        "Open the restaurant locator on the official TGI Fridays website.",
        "Search by your city, state, or ZIP code to find nearby locations.",
        "Note the phone number of the location you plan to visit.",
        "Call the restaurant and ask whether it runs the $5 Happy Hour, on which days, and at what times.",
        "Confirm which cocktails are included and whether the Monday wings deal is running that week.",
      ],
    },
    {
      heading: "Happy Hour FAQs",
      list: [
        "Is the $5 Happy Hour available at every TGI Fridays? No — it runs at participating US locations only, and each restaurant decides whether to offer it.",
        "Can I get Happy Hour prices on takeout or delivery? No — the $5 Happy Hour is dine-in only.",
        "What time does Happy Hour start? There is no fixed national time. Hours are set by each restaurant, so call ahead to confirm.",
        "Are the 50-cent Monday wings part of Happy Hour? No — the Monday wings deal is a separate promotion that runs from 5 PM until close.",
        "Do Happy Hour deals change? Yes — the drinks included, the days, and the times can all vary by location and change over time, so confirm before you visit.",
      ],
    },
  ],
};

export function getLegalPage(slug: string): LegalPage | undefined {
  if (slug === HAPPY_HOUR_PAGE.slug) return HAPPY_HOUR_PAGE;
  return LEGAL_PAGES.find((page) => page.slug === slug);
}
