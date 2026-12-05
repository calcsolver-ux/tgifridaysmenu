# Dish photo prompts

House style (all photos): "Overhead 45-degree food photography of [DISH], on a plain warm-white ceramic plate, dark charcoal slate table, soft warm natural window light from the left, light steam, fresh garnish, shallow depth of field, appetising, photorealistic, no text, no logos, no people, no hands, no branded packaging." Per-type adjustments in spec 05-IMAGE-PLAN.md §4. All photos are AI-generated originals — never competitor photos.

## Generated
- burger-hero.webp (hero, portrait 1280x1920): glossy whiskey-glazed burger, melted cheese drip, dark slate/wood table, warm side light, steam.
- wing-bites.webp: crispy chicken wing bites, sweet smoky glaze, sharing platter, dipping sauce bowls.
- mozzarella-sticks.webp: golden fried mozzarella sticks, cheese pull, marinara bowl.
- boneless-wings.webp: crispy boneless wings in glossy buffalo sauce, ranch bowls beside.
- og-default.jpg (1200x630): center crop of burger-hero.webp (y 700-1330), JPEG q82.
- Batch 2 (2026-12-05, 3 parallel workers, 4 images each): Apps — classic-fridaystm-combo, fridaystm-signature-whiskey-glaze-sampler, pretzel-bites, traditional-wings; United — chicken-finger-bites, slider-bites, korean-rib-bites, all-star-platter; Grill — fridaystm-big-ribs, dragon-glazed-salmon, 12oz-new-york-strip, 8oz-sirloin. All 1056x704, q80, ≤104 KB, visually verified (correct dish, no text/logos/people).
- Note: media tool truncates name stems over ~30 chars (fridaystm-signature-whiskey-glaze-sampler needed a manual rename after normalize). Normalize script now tolerates concurrent runs.
- Batch 3 (2026-12-05, 3 parallel workers): Burgers — cheeseburger, truffle-mushroom-burger, fridaystm-signature-whiskey-glaze-burger, bacon-cheeseburger; Mains — cajun-shrimp-chicken-pasta, fried-shrimp, sizzling-chicken-shrimp, crispy-chicken-fingers; Categories — fridays-united, apps, hot-off-the-grill, mains (1200x800, ≤173 KB). All visually verified.
- Batch 4 (2026-12-05, 3 parallel workers, 12 images): Salads — million-dollar-cobb, thai-mango-salad, white-cheddar-broccoli-soup, french-onion-soup, chicken-bacon-ranch-salad; Meal Deals — 6oz-center-cut-sirloin, grilled-salmon, cheeseburger-meal, bacon-ranch-chicken-sandwich-meal, boneless-wing-basket, blackened-chicken-alfredo, chicken-caesar-salad. All 1056x704, q80, ≤106 KB, visually verified. Notes: boneless-wing-basket first generation showed bone-in drumettes — regenerated with explicit "breaded boneless bites, no bones, no drumettes" prompt; bacon-ranch-chicken-sandwich-meal filename was truncated to "bacon-ranch-chicken-sandwich-m" by the media tool and renamed manually after normalize. og-default.jpg was already present and wired (MISSING.md line was stale — checked off).
