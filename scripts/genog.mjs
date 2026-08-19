/**
 * Generates the Open Graph share image.
 *
 * Rendered through Chrome rather than Satori/ImageResponse, for two reasons:
 * the brand fonts are woff2, which Satori cannot read, and rendering in a real
 * browser means the image uses the same fonts, colours and photograph as the
 * page itself. The output is a static PNG, so there is no runtime cost when a
 * link is unfurled.
 *
 *   node scripts/genog.mjs
 */
import { chromium } from "playwright-core";
import { writeFileSync, unlinkSync, copyFileSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const TEMP = "og-source.html";
const OUT = "src/app/opengraph-image.png";

// Written into the project root so the relative font and image paths resolve.
const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face { font-family:'Satoshi'; src:url('./src/app/fonts/satoshi-900.woff2') format('woff2'); font-weight:900 }
  @font-face { font-family:'Satoshi'; src:url('./src/app/fonts/satoshi-700.woff2') format('woff2'); font-weight:700 }
  @font-face { font-family:'GeneralSans'; src:url('./src/app/fonts/general-sans-400.woff2') format('woff2'); font-weight:400 }
  @font-face { font-family:'GeneralSans'; src:url('./src/app/fonts/general-sans-500.woff2') format('woff2'); font-weight:500 }

  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1200px;height:630px;display:flex;background:#F7F5EF;overflow:hidden}

  .type{
    flex:0 0 62%;
    padding:72px 64px;
    display:flex;
    flex-direction:column;
    justify-content:space-between;
  }

  .brand{display:flex;align-items:center;gap:14px;color:#187382}
  .brand svg{height:38px;width:auto}
  .brand span{
    font-family:'Satoshi';font-weight:700;font-size:34px;
    letter-spacing:-0.02em;color:#187382;
  }

  h1{
    font-family:'Satoshi';font-weight:900;
    font-size:82px;line-height:0.95;letter-spacing:-0.035em;
    color:#141413;max-width:15ch;
  }

  p{
    font-family:'GeneralSans';font-weight:400;
    font-size:25px;line-height:1.45;color:#5F5E5A;max-width:34ch;
    margin-top:22px;
  }

  .foot{
    display:flex;align-items:center;gap:12px;
    font-family:'GeneralSans';font-weight:500;font-size:19px;color:#187382;
  }
  .foot .rule{width:38px;height:2px;background:#187382;border-radius:2px}

  .shot{flex:1;position:relative;overflow:hidden}
  .shot img{width:100%;height:100%;object-fit:cover;object-position:52% 38%}
</style>

<div class="type">
  <div class="brand">
    <svg viewBox="18.060 9.424 39.321 57.152" fill="none">
      <path d="M26.7649 12.0908C26.7649 12.0908 33.3773 22.4545 33.3773 37.798M33.3773 37.798C33.3773 53.1416 26.7649 63.909 26.7649 63.909M33.3773 37.798H20.7275" stroke="#187382" stroke-width="5.33422" stroke-linecap="round"/>
      <path d="M48.6765 12.0908C48.6765 12.0908 42.0641 22.4545 42.0641 37.798M42.0641 37.798C42.0641 53.1416 48.6765 63.909 48.6765 63.909M42.0641 37.798H54.7139" stroke="#187382" stroke-width="5.33422" stroke-linecap="round"/>
    </svg>
    <span>Formi</span>
  </div>

  <div>
    <h1>Your practice. Under control.</h1>
    <p>The follow-up you already do over WhatsApp, turned into a programme your patients pay for and finish.</p>
  </div>

  <div class="foot"><span class="rule"></span>Now onboarding a first cohort in India</div>
</div>

<div class="shot"><img src="./public/images/hero-session.jpg" alt=""></div>
`;

writeFileSync(TEMP, html, "utf8");

const browser = await chromium.launch({ executablePath: CHROME });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto(`file://${process.cwd().replace(/\\/g, "/")}/${TEMP}`, {
  waitUntil: "networkidle",
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: OUT });
await browser.close();

unlinkSync(TEMP);

// Twitter reads the same artwork; kept as its own file so Next wires both tags.
copyFileSync(OUT, "src/app/twitter-image.png");

writeFileSync(
  "src/app/opengraph-image.alt.txt",
  "Formi. Your practice, under control. Practice management for physiotherapists, alongside a photograph of a therapist guiding a patient through a stretch.",
  "utf8"
);
copyFileSync("src/app/opengraph-image.alt.txt", "src/app/twitter-image.alt.txt");

console.log(`wrote ${OUT} and twitter-image.png at 1200x630`);
