import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

import { projects } from "@/lib/content";

type Unit = { kind: "out" | "in"; text: string };

// Recorded output → small playback steps: one per printed line, one per typed character.
// Typed input is wrapped in ⟦ ⟧ by the recorder.
export function toUnits(output: string): Unit[] {
  const units: Unit[] = [];
  for (const part of output.split(/(\u27e6[^\u27e7]*\u27e7)/)) {
    if (!part) continue;
    if (part.startsWith("\u27e6")) {
      for (const char of part.slice(1, -1)) units.push({ kind: "in", text: char });
    } else {
      for (const line of part.split(/(?<=\n)/)) units.push({ kind: "out", text: line });
    }
  }
  return units;
}

export function TerminalOutput({ units }: { units: Unit[] }) {
  return (
    <>
      {units.map((unit, i) =>
        unit.kind === "in" ? (
          <span key={i} className="font-semibold text-code-keyword">
            {unit.text}
          </span>
        ) : (
          <span key={i} className={unit.text.startsWith(">>> ") ? "text-code-func" : ""}>
            {unit.text}
          </span>
        ),
      )}
    </>
  );
}

// Replays the recorded run of a script, like watching it in a real terminal.
export function Terminal({ output, file }: { output: string; file: string }) {
  const units = useMemo(() => toUnits(output), [output]);
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);
  const done = shown >= units.length;
  const screen = useRef<HTMLPreElement>(null);

  // Keep the newest line in view, like a real terminal.
  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(units.length);
      return;
    }
    setShown(0);
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      step += 1;
      setShown(step);
      if (step >= units.length) return;
      const next = units[step];
      const prev = units[step - 1];
      // Typing is quick; pause a beat before typing starts and after Enter.
      const delay =
        next?.kind === "in" ? (prev?.kind === "in" ? 70 : 500) : prev?.kind === "in" ? 350 : 110;
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [units, run]);

  return (
    <div className="overflow-hidden rounded-soft bg-term text-term-text">
      <div className="flex items-center justify-between gap-3 border-b border-term-line px-4 py-1">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-brand" />
          <span className="size-2.5 rounded-full bg-code-keyword" />
          <span className="size-2.5 rounded-full bg-code-string" />
        </span>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex min-h-11 items-center gap-2 px-2 text-xs font-semibold text-term-text hover:text-code-keyword"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          {projects.runAgain}
        </button>
      </div>
      <pre
        ref={screen}
        tabIndex={0}
        aria-label={`Recorded output of ${file}`}
        data-testid="terminal-output"
        data-done={done}
        className="max-h-[26rem] min-h-48 overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-[0.8125rem] leading-6"
      >
        <span className="text-term-dim">$ python3 &quot;{file}&quot;{"\n"}</span>
        <TerminalOutput units={units.slice(0, shown)} />
        <span
          aria-hidden="true"
          className={`ml-px inline-block h-4 w-2 translate-y-0.5 bg-term-text ${done ? "animate-caret" : ""}`}
        />
      </pre>
    </div>
  );
}
