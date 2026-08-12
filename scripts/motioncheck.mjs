/**
 * Confirms motion is actually shown, not just claimed, and that the pinned
 * section pins at the top of the viewport rather than part way through.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

// Hero entrance: the headline line should start translated and settle at zero.
const heroStart = await page.evaluate(() => {
  const s = document.querySelector("h1 span span");
  return getComputedStyle(s).transform;
});
await page.waitForTimeout(1600);
const heroEnd = await page.evaluate(() => {
  const s = document.querySelector("h1 span span");
  return getComputedStyle(s).transform;
});
console.log(`hero headline transform: start=${heroStart} end=${heroEnd}`);
console.log(`  hero animated: ${heroStart !== heroEnd ? "yes" : "NO"}`);

// Scroll reveal: an element below the fold starts at opacity 0 and ends at 1.
const revealBefore = await page.evaluate(() => {
  const el = document.querySelector("#cohort div[style*='opacity']");
  return el ? getComputedStyle(el).opacity : "n/a";
});
await page.evaluate(() => document.querySelector("#cohort").scrollIntoView());
await page.waitForTimeout(1400);
const revealAfter = await page.evaluate(() => {
  const el = document.querySelector("#cohort div");
  return getComputedStyle(el).opacity;
});
console.log(`scroll reveal opacity: before=${revealBefore} after=${revealAfter}`);

// GSAP pin: while the section is being scrolled through, the pinned column
// should sit at the top of the viewport.
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
const how = await page.evaluate(() => {
  const sec = document.querySelector("#how");
  return sec.getBoundingClientRect().top + window.scrollY;
});
for (const offset of [300, 600, 900]) {
  await page.evaluate((y) => window.scrollTo(0, y), how + offset);
  await page.waitForTimeout(500);
  const pin = await page.evaluate(() => {
    const el = document.querySelector("[data-pinned]");
    const r = el.getBoundingClientRect();
    return {
      top: Math.round(r.top),
      position: getComputedStyle(el).position,
    };
  });
  const held = pin.top >= -10 && pin.top <= 120;
  console.log(
    `pin at +${offset}: top=${pin.top}px position=${pin.position} heldNearTop=${held ? "yes" : "NO"}`
  );
}

await browser.close();
