/**
 * Verifies every link on the page: internal anchors resolve to a real element,
 * external links respond, and no dead mailto survives.
 */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = process.argv[2] ?? "http://localhost:3000/";

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: "networkidle" });

const links = await page.evaluate(() =>
  [...document.querySelectorAll("a[href]")].map((a) => ({
    href: a.getAttribute("href"),
    text: a.textContent.trim().slice(0, 34),
    target: a.getAttribute("target") ?? "",
    rel: a.getAttribute("rel") ?? "",
    anchorResolves: a.getAttribute("href").startsWith("#")
      ? a.getAttribute("href") === "#" ||
        !!document.querySelector(a.getAttribute("href"))
      : null,
  }))
);

const seen = new Set();
let problems = 0;

for (const l of links) {
  const key = l.href + l.text;
  if (seen.has(key)) continue;
  seen.add(key);

  if (l.href.startsWith("mailto:")) {
    console.log(`MAILTO  ${l.href}  "${l.text}"  <-- review, may be dead`);
    problems++;
  } else if (l.href.startsWith("#")) {
    const ok = l.anchorResolves;
    if (!ok) problems++;
    console.log(`${ok ? "anchor  " : "BROKEN  "}${l.href}  "${l.text}"`);
  } else if (/^https?:/.test(l.href)) {
    let status = "ERR";
    try {
      const res = await fetch(l.href, { method: "GET", redirect: "follow" });
      status = res.status;
    } catch {
      status = "unreachable";
    }
    const ok = status === 200;
    if (!ok) problems++;
    const relOk = l.target === "_blank" ? /noopener/.test(l.rel) : true;
    if (!relOk) problems++;
    console.log(
      `${ok ? "ext ok  " : "EXT BAD "}${status}  ${l.href}  "${l.text}"  target=${l.target || "self"} rel=${l.rel || "none"}${relOk ? "" : "  <-- missing noopener"}`
    );
  }
}

console.log(problems ? `\n${problems} problem(s)` : "\nall links good");
await browser.close();
process.exit(problems ? 1 : 0);
