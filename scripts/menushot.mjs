/** Opens the mobile menu and captures it, to check the logo on the dark sheet. */
import { chromium } from "playwright-core";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = process.argv[2] ?? "./menu.png";

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({
  viewport: { width: 390, height: 800 },
  reducedMotion: "reduce",
});
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.click("button[aria-label='Open menu']");
await page.waitForTimeout(600);
await page.screenshot({ path: OUT });
await browser.close();
console.log("captured menu");
