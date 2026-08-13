/**
 * WCAG AA contrast sweep over every text node on the page.
 *
 * Composites alpha colours onto their real background via canvas, because
 * Tailwind emits opacity modifiers as oklab() which cannot be parsed as rgb.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = process.argv[2] ?? "http://localhost:3000/";

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
await page.goto(URL, { waitUntil: "networkidle" });

const result = await page.evaluate(() => {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 4;
  const ctx = cv.getContext("2d", { willReadFrequently: true });

  const solve = (colour, backdrop) => {
    ctx.clearRect(0, 0, 4, 4);
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, 4, 4);
    ctx.fillStyle = colour;
    ctx.fillRect(0, 0, 4, 4);
    return [...ctx.getImageData(1, 1, 1, 1).data].slice(0, 3);
  };

  const lin = (v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const ratio = (a, b) => {
    const [x, y] = [L(a), L(b)];
    return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2);
  };

  const opaqueBg = (el) => {
    let n = el;
    while (n && n !== document.documentElement) {
      const bg = getComputedStyle(n).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) return bg;
      n = n.parentElement;
    }
    return "rgb(247,245,239)";
  };

  const fails = [];
  let checked = 0;

  document.querySelectorAll("p,h1,h2,h3,h4,li,dt,dd,a,span,button").forEach((el) => {
    const text = el.textContent.trim();
    if (!text || el.children.length) return;
    if (el.closest("[aria-hidden='true']") || el.classList.contains("sr-only")) return;

    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return;

    const bgCol = opaqueBg(el);
    const bg = solve(bgCol, "rgb(255,255,255)");
    const fg = solve(cs.color, bgCol);

    const size = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const need = large ? 3 : 4.5;
    const r = ratio(fg, bg);
    checked++;
    if (r < need) fails.push({ text: text.slice(0, 44), size: cs.fontSize, ratio: r, need });
  });

  return { checked, fails };
});

console.log(`checked ${result.checked} text nodes`);
console.log(
  result.fails.length
    ? `FAILURES (${result.fails.length}):\n` +
        result.fails.map((f) => `  ${f.ratio} (needs ${f.need}) ${f.size} "${f.text}"`).join("\n")
    : "all pass WCAG AA"
);

await browser.close();
process.exit(result.fails.length ? 1 : 0);
