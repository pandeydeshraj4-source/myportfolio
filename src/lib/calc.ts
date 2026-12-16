// Evaluates the calculator's expression the way the Python original does with eval():
// + - * / % with the usual precedence, "/" always gives a decimal, and bad input is an error.
export type CalcResult = { ok: true; text: string } | { ok: false; text: "Error" | "Error: Div by 0" };

class DivZero extends Error {}
type Num = { v: number; float: boolean };

export function evaluate(expression: string): CalcResult {
  const src = expression.replace(/\s+/g, "");
  let pos = 0;

  const peek = () => src[pos];
  const number = (): Num => {
    const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(pos));
    if (!m?.[0]) throw new Error("syntax");
    pos += m[0].length;
    return { v: Number(m[0]), float: m[0].includes(".") };
  };
  const unary = (): Num => {
    if (peek() === "-") {
      pos++;
      const n = unary();
      return { v: -n.v, float: n.float };
    }
    if (peek() === "+") {
      pos++;
      return unary();
    }
    return number();
  };
  const term = (): Num => {
    let left = unary();
    while (peek() === "*" || peek() === "/" || peek() === "%") {
      const op = src[pos++];
      const right = unary();
      if (op === "*") left = { v: left.v * right.v, float: left.float || right.float };
      else {
        if (right.v === 0) throw new DivZero();
        if (op === "/") left = { v: left.v / right.v, float: true };
        else {
          // Python's % takes the sign of the divisor.
          left = { v: ((left.v % right.v) + right.v) % right.v, float: left.float || right.float };
        }
      }
    }
    return left;
  };
  const sum = (): Num => {
    let left = term();
    while (peek() === "+" || peek() === "-") {
      const op = src[pos++];
      const right = term();
      left = { v: op === "+" ? left.v + right.v : left.v - right.v, float: left.float || right.float };
    }
    return left;
  };

  try {
    if (!src) throw new Error("syntax");
    const result = sum();
    if (pos !== src.length) throw new Error("syntax");
    const rounded = Number(result.v.toPrecision(15));
    const text = result.float && Number.isInteger(rounded) ? `${rounded}.0` : String(rounded);
    return { ok: true, text };
  } catch (error) {
    return { ok: false, text: error instanceof DivZero ? "Error: Div by 0" : "Error" };
  }
}
