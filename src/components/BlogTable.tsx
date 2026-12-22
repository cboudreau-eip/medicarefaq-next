import type { BlogSectionContent } from "@/lib/article-types";
import { renderInline } from "./ArticleInline";

type TableData = Pick<BlogSectionContent, "title" | "headers" | "rows" | "footnote">;

// Each printed worksheet blank belongs to the label immediately before it.
function worksheetFields(cell: string) {
  return (
    <div className="grid gap-2">
      {cell.split("______").map((item, i, items) => {
        const label = item.trim();
        if (!label) return null;
        if (i === items.length - 1) return <span key={i}>{renderInline(label)}</span>;
        const money = label.endsWith("$");
        return (
          <div key={i} className="flex flex-wrap items-baseline gap-x-1">
            <span>{renderInline(money ? label.slice(0, -1).trim() : label)}</span>
            <span className="flex min-w-16 flex-1 items-baseline gap-1">
              {money && "$"}
              <span aria-hidden="true" className="h-5 flex-1 border-b border-slate-400" />
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function BlogTable({ section, familyGuide = false }: {
  section: TableData;
  familyGuide?: boolean;
}) {
  const worksheet = familyGuide && section.title?.startsWith("Comparison card ");
  const paired = familyGuide && ["Ways to take the pressure off", "How the two options work"].includes(section.title ?? "");
  return (
    <div className="overflow-x-auto mb-6 rounded-lg border border-[#E5E7EB]">
      <table className={familyGuide ? "w-full text-sm leading-relaxed [&_td]:align-top [&_th]:align-top" : "w-full text-sm"}>
        {familyGuide && section.title && <caption className="sr-only">{section.title}</caption>}
        {familyGuide && section.headers?.length === 2 && (
          <colgroup>
            <col className={paired ? "w-1/2" : "w-1/3 sm:w-[28%]"} />
            <col />
          </colgroup>
        )}
        {section.headers && (
          <thead className="bg-[#1B2A4A] text-white">
            <tr>
              {section.headers.map((header, i) => (
                <th key={i} scope="col" className="px-4 py-3 text-left font-semibold text-white">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {section.rows?.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]"}>
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-3 text-[#374151] border-t border-[#E5E7EB]">
                  {worksheet && ci === 1 && cell.includes("______")
                    ? worksheetFields(cell)
                    : renderInline(cell, `cell-${ri}-${ci}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {section.footnote && (
        <p className="text-xs text-[#6B7280] px-4 py-2 bg-[#F9FAFB] border-t border-[#E5E7EB]">
          {renderInline(section.footnote)}
        </p>
      )}
    </div>
  );
}
