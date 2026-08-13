/**
 * Checks the completion statement wraps to a sensible number of lines.
 *
 * This section previously had its width limit on a parent that inherited the
 * 16px body font, so a ch based value resolved far narrower than intended and
 * the display type stacked into a column of single words.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = process.argv[2] ?? "http://localhost:3000/";

const browser = await chromium.launch({ executablePath: CHROME });
console.log(`checking ${URL}`);

for (const width of [375, 768, 1440]) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  const r = await page.evaluate(() => {
    const h = [...document.querySelectorAll("h2")].find((x) =>
      x.textContent.includes("We count patients")
    );
    if (!h) return null;
    const cs = getComputedStyle(h);
    return {
      tag: h.tagName,
      width: Math.round(h.getBoundingClientRect().width),
      fontSize: cs.fontSize,
      lines: Math.round(
        h.getBoundingClientRect().height / parseFloat(cs.lineHeight)
      ),
    };
  });
  console.log(
    r
      ? `${String(width).padStart(4)}px  tag=${r.tag}  w=${String(r.width).padStart(4)}  size=${r.fontSize.padStart(7)}  lines=${r.lines}`
      : `${width}px  statement not found`
  );
  await page.close();
}

await browser.close();
