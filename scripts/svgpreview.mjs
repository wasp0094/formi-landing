/**
 * Renders the supplied brand SVGs on both light and dark grounds so the
 * artwork can be inspected before it is rebuilt as components.
 */
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const DIR = "C:/Users/Abcom/OneDrive/Documents/formi";

const files = ["brand-center-stack.svg", "logo-container.svg", "logo-inner.svg"];
const svgs = files.map((f) => ({ name: f, body: readFileSync(`${DIR}/${f}`, "utf8") }));

const html = `<!doctype html><meta charset="utf-8">
<style>
 body{margin:0;font:13px system-ui;background:#fff}
 .row{display:flex;align-items:center;gap:28px;padding:24px 28px;border-bottom:1px solid #ddd}
 .row.dark{background:#141413;color:#fff}
 .label{width:190px;flex-shrink:0;font-weight:600}
 .cell{display:flex;align-items:center;gap:20px}
 .sm svg{height:32px;width:auto}
 .md svg{height:64px;width:auto}
</style>
${svgs
  .map(
    (s) => `
<div class="row"><div class="label">${s.name}<br><span style="font-weight:400;opacity:.6">on paper</span></div>
  <div class="cell md">${s.body}</div><div class="cell sm">${s.body}</div></div>
<div class="row dark"><div class="label">${s.name}<br><span style="font-weight:400;opacity:.6">on ink</span></div>
  <div class="cell md">${s.body}</div><div class="cell sm">${s.body}</div></div>`
  )
  .join("")}`;

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
await page.setContent(html);
await page.waitForTimeout(300);
await page.screenshot({ path: process.argv[2] ?? "./brand-preview.png", fullPage: true });
await browser.close();
console.log("rendered");
