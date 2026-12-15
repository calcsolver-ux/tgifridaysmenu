export function SectionTable({ table }: { table: { headers: string[]; rows: React.ReactNode[][] } }) {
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

