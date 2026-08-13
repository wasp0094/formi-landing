/** Measures the bounding box of each element in the supplied lockup. */
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const DIR = "C:/Users/Abcom/OneDrive/Documents/formi";
const body = readFileSync(`${DIR}/brand-center-stack.svg`, "utf8");

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage();
await page.setContent(`<body style="margin:0">${body}</body>`);

const out = await page.evaluate(() => {
  const svg = document.querySelector("svg");
  const kids = [...svg.children];
  return kids.map((el, i) => {
    const b = el.getBBox();
    return {
      i,
      tag: el.tagName,
      opacity: el.getAttribute("opacity") ?? "1",
      fill: el.getAttribute("fill") ?? el.getAttribute("stroke") ?? "",
      x: +b.x.toFixed(1),
      y: +b.y.toFixed(1),
      w: +b.width.toFixed(1),
      h: +b.height.toFixed(1),
      right: +(b.x + b.width).toFixed(1),
      bottom: +(b.y + b.height).toFixed(1),
    };
  });
});

console.table(out);
await browser.close();
