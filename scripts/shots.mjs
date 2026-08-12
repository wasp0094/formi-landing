/**
 * Screenshot harness for design review.
 *
 * Drives the locally installed Chrome via playwright-core, so no browser
 * download is needed. Captures each breakpoint full page, plus per section
 * crops at desktop for close reading.
 *
 *   node scripts/shots.mjs [outDir]
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const OUT = process.argv[2] ?? "./shots";
const URL = "http://localhost:3000/";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const viewports = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-375", width: 375, height: 812 },
];

const sections = [
  ["hero", "#top"],
  ["stat", "main > section:nth-of-type(2)"],
  ["product", "#product"],
  ["capabilities", "main > section:nth-of-type(4)"],
  ["how", "#how"],
  ["completion", "main > section:nth-of-type(6)"],
  ["pricing", "#pricing"],
  ["cohort", "#cohort"],
  ["cta", "#demo"],
  ["footer", "footer"],
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME });

for (const vp of viewports) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    // Layout review wants the settled state, not a frame caught mid reveal.
    // Every animation on the page collapses to its end state under this.
    reducedMotion: "reduce",
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  // Walk the page so lazy images decode before the full page capture.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);

  await page.screenshot({
    path: `${OUT}/${vp.name}-full.png`,
    fullPage: true,
  });

  if (vp.name === "desktop-1440" || vp.name === "mobile-375") {
    const prefix = vp.name === "mobile-375" ? "m-section" : "section";
    for (const [label, selector] of sections) {
      const el = await page.$(selector);
      if (!el) {
        console.log(`  missing: ${label} (${selector})`);
        continue;
      }
      await el.screenshot({ path: `${OUT}/${prefix}-${label}.png` });
    }
  }

  console.log(`captured ${vp.name}`);
  await page.close();
}

await browser.close();
console.log(`done, written to ${OUT}`);
