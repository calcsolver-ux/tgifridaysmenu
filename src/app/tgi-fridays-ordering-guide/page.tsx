import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { SectionTable } from "@/components/ContentBlocks";
import { fitDescription } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "TGI Fridays Ordering Guide: Online, App & Delivery",
  description: fitDescription(
    "How to order from TGI Fridays: online, app, pickup, curbside, delivery and phone. Cancellation rules, delivery fees, Fridays Rewards and fixing order problems.",
  ),
  alternates: { canonical: `${SITE.baseUrl}/tgi-fridays-ordering-guide/` },
};

const ORDER_FAQ = [
  {
    q: "Can I order TGI Fridays online?",
    a: "Yes — most locations take online orders through the official ordering site. Choose your restaurant, build your order, and pick delivery or pickup.",
  },
  {
    q: "Can I get pickup and delivery?",
    a: "Yes, at most locations. Pickup and curbside are available where offered; delivery runs through the restaurant or a delivery app, depending on the location.",
  },
  {
    q: "Can I change or cancel an order?",
    a: "Future orders can usually be changed or cancelled up to 60 minutes before the scheduled time. ASAP orders — pickup, curbside or delivery — are non-cancellable and non-refundable, and delivery orders cannot be modified after submission.",
  },
  {
    q: "Do I earn Fridays Rewards points on delivery orders?",
    a: "You earn 1 point per $1 on orders placed directly with the restaurant. Purchases through Uber Eats or DoorDash earn no points.",
  },
  {
    q: "What if my order is wrong or late?",
    a: "Contact the restaurant directly for orders placed with them, or the delivery platform for app orders. Keep your order number and a photo of the problem — it speeds up the fix.",
  },
];

export default function OrderingGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: "Ordering Guide", item: `${SITE.baseUrl}/tgi-fridays-ordering-guide/` },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Ordering Guide" }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">TGI Fridays Ordering Guide</h1>
      <p className="mt-3 text-base leading-relaxed text-body">
        Six ways to get TGI Fridays food — online, through the app, pickup, curbside, delivery or by phone — plus
        the rules that catch people out: cancellation deadlines, delivery fees and how Fridays Rewards actually
        works.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">6 Ways to Order</h2>
        <SectionTable
          table={{
            headers: ["Method", "Best for", "How it works"],
            rows: [
              ["Online", "Planned orders", "Order on the official site, choose a restaurant and a time slot."],
              ["App", "Regulars", "Same ordering as online, plus Rewards points and saved favourites."],
              ["Pickup", "Fastest", "Order ahead, collect at the counter when it is ready."],
              ["Curbside", "No getting out", "Park in a marked bay and the food is brought to your car."],
              ["Delivery", "Staying in", "Delivered by the restaurant or a delivery app, where offered."],
              ["Phone", "Questions", "Call the restaurant directly — best for large or unusual orders."],
            ],
          }}
        />
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">How to Order Online</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-body">
          <li>Open the official ordering site.</li>
          <li>Enter your address or pick a restaurant.</li>
          <li>Browse the menu and add dishes to your order.</li>
          <li>Choose pickup or delivery, and a time — now or later.</li>
          <li>Add special instructions and check the total with fees.</li>
          <li>Pay and keep the confirmation and order number.</li>
        </ol>
        <p className="mt-3 text-base">
          <a href="https://order.tgifridays.com" target="_blank" rel="noopener" className="font-semibold text-brand hover:underline">
            Open the official ordering site ↗
          </a>
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">How to Order Through the App</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-body">
          <li>Download the TGI Fridays app and sign in (or continue as guest where offered).</li>
          <li>Allow location or enter your address.</li>
          <li>Pick your restaurant from the list.</li>
          <li>Browse the menu and add dishes.</li>
          <li>Apply any available Rewards or offers.</li>
          <li>Choose pickup or delivery and a time.</li>
          <li>Review the total, pay, and save the order number.</li>
          <li>Track the order in the app until it is ready or arrives.</li>
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Pickup and Curbside Ordering</h2>
        <SectionTable
          table={{
            headers: ["", "Regular pickup", "Curbside pickup"],
            rows: [
              ["Where", "Counter inside the restaurant", "Marked bays outside"],
              ["Wait", "Go in when notified", "Stay in the car; food is brought out"],
              ["Best for", "Quick collection", "Bad weather, kids in the car, mobility needs"],
              ["Needed", "Order number", "Order number + car description"],
            ],
          }}
        />
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">How Delivery Works</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Delivery fees vary by location and are shown at checkout before you pay; the tip is separate. You can
          usually schedule a delivery for a later time (ASAP or a future slot). Delivery times are estimates —
          Friday and Saturday evenings run slower. Some dishes travel better than others: wings, potato skins and
          pasta hold up well; fried items are best eaten within about 20 minutes.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">What Should You Check Before Placing an Order?</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-body">
          <li>The right restaurant is selected (prices and menus vary by location).</li>
          <li>Pickup or delivery — and the right address for delivery.</li>
          <li>ASAP or a future time slot.</li>
          <li>Every dish, size and sauce is correct.</li>
          <li>Allergy notes and special instructions are added.</li>
          <li>The total, including fees, tax and tip, looks right.</li>
          <li>Your phone number is correct for updates.</li>
          <li>Payment method is ready and the order number is saved.</li>
        </ol>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Food Allergies, Nutrition, and Special Requests</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Add allergy notes to the order and tell the restaurant directly — an online note alone is not enough for
          a severe allergy. Use our{" "}
          <Link href="/tgi-fridays-allergen-menu" className="font-semibold text-brand hover:underline">
            allergen menu
          </Link>{" "}
          and the{" "}
          <Link href="/tgi-fridays-nutrition-calculator" className="font-semibold text-brand hover:underline">
            nutrition calculator
          </Link>{" "}
          to check a dish before you order it. Kitchens share fryers and prep surfaces, so cross-contact is
          possible.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Can You Change or Cancel an Order?</h2>
        <SectionTable
          table={{
            headers: ["Order type", "Change / cancel"],
            rows: [
              ["Future pickup / curbside", "Yes, up to 60 minutes before the scheduled time."],
              ["Within 60 minutes", "No — non-cancellable."],
              ["ASAP pickup / curbside", "No — non-cancellable and non-refundable."],
              ["ASAP delivery", "No — non-cancellable and non-refundable."],
              ["Future delivery", "Yes, up to 60 minutes before; cannot be modified after submission."],
            ],
          }}
        />
        <p className="mt-3 text-base leading-relaxed text-body">
          Refunds for cancelled future orders go back to the original payment method. If something is wrong with a
          delivered order, contact the restaurant or the delivery platform — not this site.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Fridays Rewards</h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          Fridays Rewards gives 1 point per $1 spent on orders placed directly with the restaurant. Taxes, tips and
          delivery fees do not earn points, and purchases through Uber Eats or DoorDash earn none. Points expire
          after 12 months with no qualifying activity. Points are not usually earned on top of meal-deal prices —
          check the offer terms before you order.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-extrabold text-ink">Common Ordering Problems and Solutions</h2>
        <SectionTable
          table={{
            headers: ["Problem", "What to do"],
            rows: [
              ["Restaurant not appearing", "Check your address and delivery range; try a different nearby location."],
              ["Item unavailable", "The dish may be out of stock or not offered at that restaurant — pick a substitute."],
              ["Payment issue", "Check the card details and billing address; try another payment method."],
              ["Order late", "Check tracking; call the restaurant with your order number."],
              ["Item missing", "Report it the same day with your order number; refunds go to the original payment method."],
              ["Wrong food", "Do not eat it if you have an allergy — contact the restaurant immediately."],
              ["Need to change the order", "Future orders: change up to 60 minutes before. ASAP orders cannot be changed."],
            ],
          }}
        />
      </section>

      <div className="mt-10">
        <Faq items={ORDER_FAQ} />
      </div>

      <p className="mt-8 text-sm text-muted">
        For restaurant matters — reservations, orders, gift cards, catering or complaints — contact TGI Fridays
        Guest Relations at {SITE.guestRelationsPhone}. This site cannot take, change or cancel orders.
      </p>
    </div>
  );
}
