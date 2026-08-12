import { chromium } from "playwright-core";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const b = await chromium.launch({ executablePath: CHROME });
for (const width of [320, 375, 640, 1024, 1440]) {
  const p = await b.newPage({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
  await p.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const cta = document.querySelector("nav a[href='#demo']");
    const burger = document.querySelector("nav button[aria-label='Open menu']");
    const links = document.querySelector("nav ul");
    const nav = document.querySelector("nav");
    return {
      ctaVisible: cta ? cta.getBoundingClientRect().width > 0 : false,
      burgerVisible: burger ? burger.getBoundingClientRect().width > 0 : false,
      linksVisible: links ? links.getBoundingClientRect().width > 0 : false,
      navH: Math.round(nav.getBoundingClientRect().height),
    };
  });
  console.log(`${String(width).padStart(4)}  cta=${r.ctaVisible?"shown":"hidden"}  burger=${r.burgerVisible?"shown":"hidden"}  links=${r.linksVisible?"shown":"hidden"}  navH=${r.navH}`);
  await p.close();
}
await b.close();
