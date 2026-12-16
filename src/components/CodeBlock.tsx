import { useMemo, useState } from "react";

import { projects } from "@/lib/content";
import { highlightPython, type TokenKind } from "@/lib/pythonHighlight";

const PREVIEW_LINES = 26;

const tone: Record<TokenKind, string> = {
  plain: "",
  comment: "text-term-dim italic",
  string: "text-code-string",
  number: "text-code-keyword",
  keyword: "text-code-keyword",
  builtin: "text-code-func",
  func: "text-code-func",
};

export function CodeBlock({ code, file }: { code: string; file: string }) {
  const lines = useMemo(() => highlightPython(code), [code]);
  const [expanded, setExpanded] = useState(false);
  const long = lines.length > PREVIEW_LINES + 4;
  const shown = long && !expanded ? lines.slice(0, PREVIEW_LINES) : lines;

  return (
    <div className="overflow-hidden rounded-soft bg-term text-term-text">
      <div className="flex items-center justify-between gap-3 border-b border-term-line px-4 py-2.5">
        <span className="min-w-0 truncate font-mono text-xs text-term-dim">{file}</span>
        <span className="shrink-0 font-mono text-xs text-term-dim">{lines.length} lines</span>
      </div>
      <pre
        tabIndex={0}
        aria-label={`Source code of ${file}`}
        className="max-h-[26rem] overflow-auto py-3 font-mono text-[0.8125rem] leading-6"
      >
        <code className="block min-w-max">
          {shown.map((line, i) => (
            <span key={i} className="flex px-4">
              <span aria-hidden="true" className="w-8 shrink-0 select-none pr-4 text-right text-term-dim/70">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.length === 0
                  ? " "
                  : line.map((token, t) => (
                      <span key={t} className={tone[token.kind]}>
                        {token.text}
                      </span>
                    ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
      {long ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex min-h-11 w-full items-center justify-center border-t border-term-line text-xs font-semibold text-term-text hover:bg-term-line"
        >
          {expanded ? projects.collapseCode : `${projects.expandCode} (${lines.length} lines)`}
        </button>
      ) : null}
    </div>
  );
}
