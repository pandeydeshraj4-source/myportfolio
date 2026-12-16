import { calculatorRows } from "@/components/CalculatorDemo";
import type { WorkItem } from "./items";

// The flat (HTML) version of a gallery panel: a browser window for websites, a console for programs.
export function PanelPreview({ item, eager = false }: { item: WorkItem; eager?: boolean }) {
  return (
    <span className="flex aspect-[16/10] w-full flex-col overflow-hidden border-2 border-term-line bg-term text-left">
      <span className="flex h-9 shrink-0 items-center gap-3 border-b border-term-line px-4">
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2.5 rounded-full bg-term-line" />
          ))}
        </span>
        <span className="truncate font-mono text-xs text-term-dim">{item.label}</span>
      </span>
      {item.type === "web" ? (
        <img
          src={item.image}
          alt={item.imageAlt}
          width={1440}
          height={900}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="min-h-0 w-full flex-1 object-cover object-top"
        />
      ) : item.lines ? (
        <span
          aria-hidden="true"
          className="block min-h-0 flex-1 overflow-hidden px-5 py-4 font-mono text-[0.6875rem] leading-relaxed text-term-text sm:text-sm"
        >
          {item.lines.map((segments, row) => (
            <span key={row} className="block min-h-[1lh] truncate">
              {segments.map((segment, i) => (
                <span key={i} className={segment.typed ? "text-code-keyword" : undefined}>
                  {segment.text}
                </span>
              ))}
            </span>
          ))}
        </span>
      ) : (
        <span aria-hidden="true" className="grid min-h-0 flex-1 place-items-center p-4">
          <span className="grid w-40 grid-cols-4 gap-1.5 font-mono text-xs text-term-text sm:w-52">
            {calculatorRows.flat().map((label) => (
              <span
                key={label}
                className={`grid h-7 place-items-center rounded-md sm:h-9 ${label === "0" ? "col-span-2" : ""} ${
                  label === "=" ? "bg-code-keyword text-term" : "bg-term-line"
                }`}
              >
                {label}
              </span>
            ))}
          </span>
        </span>
      )}
    </span>
  );
}
