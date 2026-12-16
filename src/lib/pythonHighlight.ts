// A small Python tokenizer for the code viewer. Returns coloured pieces per line.
export type TokenKind = "plain" | "comment" | "string" | "number" | "keyword" | "builtin" | "func";
export type Token = { kind: TokenKind; text: string };

const KEYWORDS = new Set(
  "False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return try while with yield self".split(
    " ",
  ),
);
const BUILTINS = new Set(
  "print input len range int float str list dict set tuple enumerate isinstance all any open sum min max sorted eval TypeError ValueError ZeroDivisionError IndexError".split(
    " ",
  ),
);

const PATTERN =
  /(#.*$)|((?:[fFrRbB]{1,2})?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/gm;

export function highlightPython(code: string): Token[][] {
  const tokens: Token[] = [];
  let last = 0;
  let prevWord = "";
  for (const match of code.matchAll(PATTERN)) {
    const index = match.index;
    if (index > last) tokens.push({ kind: "plain", text: code.slice(last, index) });
    const [text, comment, str, num, word] = match;
    let kind: TokenKind = "plain";
    if (comment !== undefined) kind = "comment";
    else if (str !== undefined) kind = "string";
    else if (num !== undefined) kind = "number";
    else if (word !== undefined) {
      if (prevWord === "def" || prevWord === "class") kind = "func";
      else if (KEYWORDS.has(word)) kind = "keyword";
      else if (BUILTINS.has(word)) kind = "builtin";
      else if (code[index + word.length] === "(") kind = "func";
      prevWord = word;
    }
    tokens.push({ kind, text });
    last = index + text.length;
  }
  if (last < code.length) tokens.push({ kind: "plain", text: code.slice(last) });

  // Split into lines so the viewer can number them.
  const lines: Token[][] = [[]];
  for (const token of tokens) {
    const parts = token.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1]?.push({ kind: token.kind, text: part });
    });
  }
  if (lines.length > 1 && lines[lines.length - 1]?.length === 0) lines.pop();
  return lines;
}
