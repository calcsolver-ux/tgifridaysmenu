import type { LegalPage } from "@/data/types";
import { FAQ_ITEMS } from "@/data/legal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionTable } from "@/components/ContentBlocks";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbJsonLd } from "@/components/JsonLd";
import { SITE } from "@/data/site";

export default function LegalPageView({ page }: { page: LegalPage }) {
  const isFaq = page.slug === "faq";
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.baseUrl}/` },
          { name: page.title, item: `${SITE.baseUrl}/${page.slug}/` },
        ])}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />
      <h1 className="mt-6 text-4xl font-extrabold leading-tight text-ink">{page.title}</h1>
      {page.intro && <p className="mt-4 text-lg leading-relaxed text-body">{page.intro}</p>}

      {isFaq ? (
        <div className="mt-8">
          <Faq items={FAQ_ITEMS} />
        </div>
      ) : (
        page.sections.map((s, i) => (
          <section key={i} className="mt-8">
            <h2 className="text-2xl font-extrabold text-ink">{s.heading}</h2>
            {s.body && <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-body">{s.body}</p>}
            {s.list && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-relaxed text-body">
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {s.table && <SectionTable table={s.table} />}
          </section>
        ))
      )}

      {isFaq && page.sections.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold text-ink">
            {page.sections[page.sections.length - 1].heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-body">
            {page.sections[page.sections.length - 1].body}
          </p>
        </section>
      )}
    </div>
  );
}
