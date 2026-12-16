import { useState } from "react";

import { evaluate } from "@/lib/calc";

// Same button layout as create_buttons() in Calculator.py.
export const calculatorRows = [
  ["C", "⌫", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];
const labels: Record<string, string> = { C: "Clear", "⌫": "Backspace", "=": "Equals", "/": "Divide", "*": "Multiply", "-": "Minus", "+": "Plus", "%": "Modulo", ".": "Decimal point" };

// A live, clickable copy of the Tkinter calculator.
export function CalculatorDemo() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");

  // Mirrors on_button_click() in the Python file.
  const press = (char: string) => {
    if (char === "C") {
      setExpression("");
      setDisplay("0");
    } else if (char === "⌫") {
      const next = expression.slice(0, -1);
      setExpression(next);
      setDisplay(next || "0");
    } else if (char === "=") {
      const result = evaluate(expression);
      setDisplay(result.text);
      setExpression(result.ok ? result.text : "");
    } else {
      const next = expression + char;
      setExpression(next);
      setDisplay(next);
    }
  };

  return (
    <div className="mx-auto w-full max-w-xs rounded-soft bg-term p-3 text-term-text shadow-lift">
      <output
        aria-live="polite"
        aria-label="Calculator display"
        data-testid="calc-display"
        className="mb-3 block overflow-x-auto rounded-xl bg-term-line px-4 py-5 text-right text-3xl font-bold tabular-nums"
      >
        {display}
      </output>
      <div className="grid grid-cols-4 gap-1">
        {calculatorRows.flat().map((char) => {
          const operator = "/*-+=".includes(char);
          const special = ["C", "⌫", "%"].includes(char);
          return (
            <button
              key={char}
              type="button"
              onClick={() => press(char)}
              aria-label={labels[char] ?? char}
              className={`h-14 rounded-lg text-lg font-bold transition-[filter] hover:brightness-125 active:brightness-90 ${
                char === "0" ? "col-span-2" : ""
              } ${char === "=" ? "col-start-4" : ""} ${
                operator ? "bg-brand text-surface" : special ? "bg-soft text-surface-2" : "bg-term-line"
              }`}
            >
              {char}
            </button>
          );
        })}
      </div>
    </div>
  );
}
