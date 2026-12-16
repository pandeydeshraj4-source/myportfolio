// Browser-only: draws each project's preview onto a canvas that becomes a 3D panel's texture.
import { calculatorRows } from "@/components/CalculatorDemo";
import type { WorkItem } from "./items";

const W = 1024;
const H = 640;
const BAR = 64;

export function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Resolve any CSS colour (oklch included) to sRGB components in 0–1. */
export function toRgb(css: string): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  return [(data[0] ?? 0) / 255, (data[1] ?? 0) / 255, (data[2] ?? 0) / 255];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > max) cut = cut.slice(0, -1);
  return `${cut}…`;
}

export async function drawPanel(item: WorkItem): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is unavailable");

  const term = cssVar("--term");
  const line = cssVar("--term-line");
  const text = cssVar("--term-text");
  const dim = cssVar("--term-dim");
  const typed = cssVar("--code-keyword");
  const mono = '"JetBrains Mono", ui-monospace, monospace';

  ctx.fillStyle = term;
  ctx.fillRect(0, 0, W, H);

  if (item.type === "web") {
    const image = await loadImage(item.image);
    const scale = Math.max(W / image.width, (H - BAR) / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    ctx.drawImage(image, (W - w) / 2, BAR, w, h);
  } else if (item.lines) {
    ctx.font = `22px ${mono}`;
    ctx.textBaseline = "middle";
    let y = BAR + 52;
    ctx.fillStyle = dim;
    ctx.fillText(fit(ctx, `$ python "${item.label}"`, W - 96), 48, y);
    y += 44;
    for (const segments of item.lines) {
      let x = 48;
      for (const segment of segments) {
        ctx.fillStyle = segment.typed ? typed : text;
        const shown = fit(ctx, segment.text, Math.max(0, W - 48 - x));
        ctx.fillText(shown, x, y);
        x += ctx.measureText(shown).width;
      }
      y += 36;
      if (y > H - 24) break;
    }
    const fade = ctx.createLinearGradient(0, H - 120, 0, H);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(1, term);
    ctx.fillStyle = fade;
    ctx.fillRect(0, H - 120, W, 120);
  } else {
    // The desktop calculator has no console output: draw its window instead.
    const cols = 4;
    const key = 76;
    const gap = 12;
    const width = cols * key + (cols - 1) * gap;
    const left = (W - width) / 2;
    let y = BAR + 44;
    ctx.fillStyle = line;
    ctx.beginPath();
    ctx.roundRect(left, y, width, 72, 14);
    ctx.fill();
    ctx.fillStyle = text;
    ctx.font = `600 36px ${mono}`;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText("0", left + width - 20, y + 38);
    y += 72 + gap;
    ctx.textAlign = "center";
    ctx.font = `600 26px ${mono}`;
    for (const row of calculatorRows) {
      let x = left;
      row.forEach((label, i) => {
        // The last row's "0" spans two columns, as in the real window.
        const span = row.length < cols && i === 0 ? 2 : 1;
        const w = span * key + (span - 1) * gap;
        ctx.fillStyle = label === "=" ? typed : line;
        ctx.beginPath();
        ctx.roundRect(x, y, w, key, 14);
        ctx.fill();
        ctx.fillStyle = label === "=" ? term : text;
        ctx.fillText(label, x + w / 2, y + key / 2 + 2);
        x += w + gap;
      });
      y += key + gap;
    }
    ctx.textAlign = "left";
  }

  // Title bar
  ctx.fillStyle = term;
  ctx.fillRect(0, 0, W, BAR);
  ctx.fillStyle = line;
  ctx.fillRect(0, BAR - 2, W, 2);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(40 + i * 28, BAR / 2, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = dim;
  ctx.font = `20px ${mono}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(fit(ctx, item.label, W - 190), 136, BAR / 2 + 1);

  ctx.strokeStyle = line;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);
  return canvas;
}
