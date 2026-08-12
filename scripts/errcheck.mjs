/**
 * Console and hydration error check.
 *
 * Loads the page under both motion preferences, since reduced motion changes
 * what components render and is a common source of hydration mismatches.
 * Exits non zero if anything is logged, so it can gate a deploy.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = process.argv[2] ?? "http://localhost:3000/";

let total = 0;

for (const reducedMotion of ["no-preference", "reduce"]) {
  const browser = await chromium.launch({ executablePath: CHROME });
  const page = await browser.newPage({ reducedMotion });

  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 220));
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 220)));

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
  });
  await page.waitForTimeout(600);

  total += errors.length;
  console.log(
    `reducedMotion=${reducedMotion}: ` +
      (errors.length ? `${errors.length} error(s)\n  ` + errors.join("\n  ") : "clean")
  );

  await browser.close();
}

process.exit(total ? 1 : 0);
