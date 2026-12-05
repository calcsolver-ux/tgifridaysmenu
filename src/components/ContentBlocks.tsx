import type { PostSection } from "@/data/types";

export function SectionTable({ table }: { table: { headers: string[]; rows: string[][] } }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-[15px]">
        <thead>
          <tr className="bg-surface">
            {table.headers.map((h) => (
              <th key={h} className="px-3 py-2 text-sm font-bold text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className={i % 2 === 1 ? "bg-surface/60" : "bg-white"}>
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2 align-top text-body">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RenderSections({ sections }: { sections: PostSection[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={i} className="mt-8">
          {s.heading && <h2 className="text-2xl font-extrabold text-ink">{s.heading}</h2>}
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
      ))}
    </>
  );
}
