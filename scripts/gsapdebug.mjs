import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const b = await chromium.launch({ executablePath: CHROME });
const p = await b.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});

const logs = [];
p.on("console", (m) => logs.push(m.type() + ": " + m.text().slice(0, 160)));
p.on("pageerror", (e) => logs.push("PAGEERROR: " + e.message.slice(0, 160)));

await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);

const info = await p.evaluate(() => {
  const sec = document.querySelector("#how");
  const shell = sec.querySelector(".shell");
  const col = sec.querySelector('[class*="col-span-5"]');
  const inner = col ? col.firstElementChild : null;
  return {
    shellDisplay: shell ? getComputedStyle(shell).display : null,
    colFound: !!col,
    innerClass: inner ? String(inner.className).slice(0, 50) : null,
    innerPosition: inner ? getComputedStyle(inner).position : null,
    hasPinSpacer: !!document.querySelector(".pin-spacer"),
    moveCount: sec.querySelectorAll("[data-move]").length,
    mobileGuard: window.matchMedia("(max-width: 1023px)").matches,
    reducedGuard: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
});

console.log(JSON.stringify(info, null, 1));
console.log("console:", logs.length ? "\n  " + logs.join("\n  ") : "(none)");
await b.close();
