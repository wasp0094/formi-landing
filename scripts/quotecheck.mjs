import { chromium } from "playwright-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const b = await chromium.launch({ executablePath: CHROME });
for (const width of [375, 768, 1440]) {
  const p = await b.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  const r = await p.evaluate(() => {
    const hs = [...document.querySelectorAll("h2")];
    const h = hs.find(x => x.textContent.includes("We count patients"));
    const cs = getComputedStyle(h);
    return {
      tag: h.tagName,
      width: Math.round(h.getBoundingClientRect().width),
      fontSize: cs.fontSize,
      lines: Math.round(h.getBoundingClientRect().height / parseFloat(cs.lineHeight)),
    };
  });
  console.log(`${String(width).padStart(4)}px  tag=${r.tag}  w=${String(r.width).padStart(4)}  size=${r.fontSize.padStart(7)}  lines=${r.lines}`);
  await p.close();
}
await b.close();
