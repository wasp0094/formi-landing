/**
 * Narrow viewport sweep. The hero headline uses whitespace-nowrap so each
 * sentence holds one line, which makes very small screens the risk case.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const browser = await chromium.launch({ executablePath: CHROME });

for (const width of [320, 360, 375, 414, 640, 768, 1024, 1280, 1440, 1920]) {
  const page = await browser.newPage({
    viewport: { width, height: 800 },
    reducedMotion: "reduce",
  });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  const r = await page.evaluate(() => {
    const de = document.documentElement;
    const h1 = document.querySelector("h1");
    const navCta = document.querySelector("nav a[href='#demo']");
    const burger = document.querySelector("nav button[aria-label='Open menu']");
    const offenders = [...document.querySelectorAll("body *")]
      .filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1)
      .slice(0, 4)
      .map((e) => e.tagName + "." + String(e.className).slice(0, 40));
    return {
      overflow: de.scrollWidth > window.innerWidth,
      scrollW: de.scrollWidth,
      h1W: Math.round(h1.getBoundingClientRect().width),
      h1Size: getComputedStyle(h1).fontSize,
      navCta: navCta ? getComputedStyle(navCta).display : "absent",
      burger: burger ? getComputedStyle(burger).display : "absent",
      offenders,
    };
  });

  console.log(
    `${String(width).padStart(4)}  overflow=${r.overflow ? "YES " : "no  "}` +
      `scrollW=${String(r.scrollW).padStart(4)}  h1=${r.h1Size.padStart(7)} w=${String(r.h1W).padStart(4)}  ` +
      `navCta=${r.navCta.padEnd(11)} burger=${r.burger}` +
      (r.offenders.length ? `\n      offenders: ${r.offenders.join(", ")}` : "")
  );
  await page.close();
}

await browser.close();
