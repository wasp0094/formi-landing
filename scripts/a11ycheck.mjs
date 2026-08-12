/**
 * Structural accessibility check: heading outline, sections without headings,
 * images missing alt text, and duplicate element ids.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
await page.goto(process.argv[2] ?? "http://localhost:3000/", {
  waitUntil: "networkidle",
});

const r = await page.evaluate(() => {
  const outline = [...document.querySelectorAll("h1,h2,h3,h4")].map(
    (h) => `${h.tagName} ${h.textContent.trim().slice(0, 48)}`
  );

  const sectionsNoHeading = [...document.querySelectorAll("main > section")]
    .filter((s) => !s.querySelector("h1,h2,h3"))
    .map((s) => s.id || "(no id)");

  const imgsNoAlt = [...document.querySelectorAll("img")]
    .filter((i) => !i.getAttribute("alt"))
    .map((i) => i.currentSrc.slice(-40));

  const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
  const dupes = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];

  const emptyLinks = [...document.querySelectorAll("a")]
    .filter((a) => !a.textContent.trim() && !a.getAttribute("aria-label"))
    .map((a) => a.getAttribute("href"));

  return { outline, sectionsNoHeading, imgsNoAlt, dupes, emptyLinks };
});

console.log("heading outline:");
r.outline.forEach((l) => console.log("  " + l));
console.log("\nsections with no heading:", r.sectionsNoHeading.length ? r.sectionsNoHeading : "none");
console.log("images missing alt:", r.imgsNoAlt.length ? r.imgsNoAlt : "none");
console.log("duplicate ids:", r.dupes.length ? r.dupes : "none");
console.log("links with no accessible name:", r.emptyLinks.length ? r.emptyLinks : "none");

await browser.close();
