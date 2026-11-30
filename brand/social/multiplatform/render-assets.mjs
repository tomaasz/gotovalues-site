import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "../../..");

const fontsDir = resolve(repoRoot, "src/assets/fonts");
const logoSvg = readFileSync(resolve(repoRoot, "public/brand/gotovalues-logo.svg"), "utf-8");
const symbolLightSvg = readFileSync(resolve(repoRoot, "public/brand/gotovalues-symbol.svg"), "utf-8");
const symbolDarkSvg = readFileSync(
  resolve(repoRoot, "brand/logo/masters/gotovalues-symbol-reversed.svg"),
  "utf-8",
);

function fontFaceCss() {
  const reg = pathToFileURL(resolve(fontsDir, "Archivo-Regular.ttf")).href;
  const bold = pathToFileURL(resolve(fontsDir, "ArchivoSemiCondensed-Bold.ttf")).href;
  const monoReg = pathToFileURL(resolve(fontsDir, "JetBrainsMono-Regular.ttf")).href;
  const monoSemi = pathToFileURL(resolve(fontsDir, "JetBrainsMono-SemiBold.ttf")).href;

  return `
    @font-face { font-family: "Archivo"; src: url("${reg}") format("truetype"); font-weight: 400; font-style: normal; }
    @font-face { font-family: "Archivo"; src: url("${bold}") format("truetype"); font-weight: 700; font-style: normal; }
    @font-face { font-family: "JetBrains Mono"; src: url("${monoReg}") format("truetype"); font-weight: 400; font-style: normal; }
    @font-face { font-family: "JetBrains Mono"; src: url("${monoSemi}") format("truetype"); font-weight: 600; font-style: normal; }
  `;
}

/**
 * LinkedIn Company Page Banner (2256 x 382 px — 2x retina of 1128 x 191 px).
 * Safe zone strategy:
 * - LinkedIn overlays the square Company Logo on the bottom-left (~0..340px at 2x).
 * - Keeping the main technical sheet shifted right (x: 380..2188 px) keeps all
 *   headline, wordmark, and 4-pillar items unobstructed on desktop and mobile.
 */
function linkedinBannerHtml() {
  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <style>
    ${fontFaceCss()}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      width: 2256px;
      height: 382px;
      overflow: hidden;
      background-color: #FAF8F5;
      background-image:
        linear-gradient(to right, #E3EAE6 1px, transparent 1px),
        linear-gradient(to bottom, #E3EAE6 1px, transparent 1px);
      background-size: 28px 28px;
      font-family: "Archivo", system-ui, sans-serif;
      color: #2A2623;
    }
    .outer-frame {
      position: relative;
      width: 2228px;
      height: 354px;
      margin: 14px;
      border: 1px solid #2A2623;
      padding: 6px;
      display: flex;
    }
    .inner-frame {
      position: relative;
      width: 100%;
      height: 100%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 18px 42px 18px 370px;
    }
    .zone {
      position: absolute;
      font-family: "JetBrains Mono", monospace;
      font-size: 13px;
      font-weight: 600;
      color: #5A524C;
      letter-spacing: 0.08em;
    }
    .zone-tl { top: 14px; left: 22px; }
    .zone-tr { top: 14px; right: 22px; }

    /* Decorative vertical guide line marking the safe-zone boundary */
    .safe-guide {
      position: absolute;
      top: 44px;
      bottom: 24px;
      left: 332px;
      width: 1px;
      background: repeating-linear-gradient(
        to bottom,
        #4E8B76 0,
        #4E8B76 6px,
        transparent 6px,
        transparent 12px
      );
      opacity: 0.55;
    }

    .sheet {
      width: 100%;
      background: #FAF8F5;
      border: 2px solid #2A2623;
      display: flex;
      flex-direction: column;
    }
    .sheet-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 28px;
      border-bottom: 2px solid #2A2623;
    }
    .sheet-top svg {
      height: 36px;
      width: auto;
      display: block;
    }
    .sheet-meta {
      font-family: "JetBrains Mono", monospace;
      font-size: 15px;
      color: #5A524C;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .sheet-meta strong {
      color: #2F5E4E;
      font-weight: 600;
    }
    .sheet-body {
      padding: 16px 28px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    h1 {
      margin: 0;
      font-size: 42px;
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: -0.025em;
      color: #2A2623;
    }
    .sub {
      margin: 0;
      font-size: 19px;
      line-height: 1.35;
      color: #5A524C;
    }
    .pillars {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-top: 2px solid #2A2623;
    }
    .pillar {
      padding: 11px 18px;
      border-right: 1px solid #2A2623;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .pillar:last-child {
      border-right: none;
    }
    .balloon {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1.5px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "JetBrains Mono", monospace;
      font-size: 12px;
      font-weight: 600;
      color: #2A2623;
    }
    .p-name {
      font-size: 17px;
      font-weight: 700;
      line-height: 1.15;
      color: #2A2623;
    }
    .p-detail {
      font-family: "JetBrains Mono", monospace;
      font-size: 12px;
      color: #5A524C;
      margin-top: 2px;
    }
  </style>
</head>
<body>
  <div class="outer-frame">
    <div class="inner-frame">
      <div class="zone zone-tl">A1 · ARKUSZ FIRMOWY</div>
      <div class="zone zone-tr">SKALA 1:1</div>
      <div class="safe-guide"></div>

      <div class="sheet">
        <div class="sheet-top">
          ${logoSvg}
          <div class="sheet-meta">
            <span>DLA FIRM (JDG, MŚP) I OSÓB PRYWATNYCH</span>
            <span>·</span>
            <strong>gotovalues.com</strong>
          </div>
        </div>

        <div class="sheet-body">
          <h1>Automatyzacja, Excel i Power BI, aplikacje oraz wsparcie IT.</h1>
          <p class="sub">
            Porządkuję powtarzalną pracę, dane i sprzęt — zdalnie w całej Polsce oraz lokalnie po umówieniu (powiat wyszkowski i wołomiński).
          </p>
        </div>

        <div class="pillars">
          <div class="pillar">
            <div class="balloon">01</div>
            <div>
              <div class="p-name">Automatyzacja</div>
              <div class="p-detail">integracje · obieg · AI</div>
            </div>
          </div>
          <div class="pillar">
            <div class="balloon">02</div>
            <div>
              <div class="p-name">Dane i analityka</div>
              <div class="p-detail">Excel · Power BI · SQL</div>
            </div>
          </div>
          <div class="pillar">
            <div class="balloon">03</div>
            <div>
              <div class="p-name">Aplikacje</div>
              <div class="p-detail">narzędzia w przeglądarce</div>
            </div>
          </div>
          <div class="pillar">
            <div class="balloon">04</div>
            <div>
              <div class="p-name">Wsparcie IT</div>
              <div class="p-detail">komputery · NAS · sieci</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Square / circular-safe profile avatar for LinkedIn (800x800), Instagram (1080x1080),
 * and TikTok (1080x1080). Centered official symbol (~61% of frame) with zero
 * square border so circular masks never clip lines.
 */
function avatarHtml({ size, variant }) {
  const isDark = variant === "dark";
  const bg = isDark ? "#2A2623" : "#FAF8F5";
  const grid = isDark ? "rgba(250, 248, 245, 0.06)" : "#E3EAE6";
  const svg = isDark ? symbolDarkSvg : symbolLightSvg;
  const gridSize = Math.round(size / 22);
  const markSize = Math.round(size * 0.61);

  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      width: ${size}px;
      height: ${size}px;
      overflow: hidden;
      background-color: ${bg};
      background-image:
        linear-gradient(to right, ${grid} 1px, transparent 1px),
        linear-gradient(to bottom, ${grid} 1px, transparent 1px);
      background-size: ${gridSize}px ${gridSize}px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mark {
      width: ${markSize}px;
      height: ${markSize}px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mark svg {
      width: 100%;
      height: 100%;
      display: block;
    }
  </style>
</head>
<body>
  <div class="mark">
    ${svg}
  </div>
</body>
</html>`;
}

async function render() {
  mkdirSync(__dirname, { recursive: true });
  const executablePath = [
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ].find((candidate) => existsSync(candidate));
  const browser = await chromium.launch(executablePath ? { executablePath } : undefined);

  try {
    // 1. LinkedIn Company Page Banner (2256 x 382 px — 2x retina of 1128 x 191)
    const bannerPage = await browser.newPage({ viewport: { width: 2256, height: 382 } });
    await bannerPage.setContent(linkedinBannerHtml(), { waitUntil: "networkidle" });
    await bannerPage.evaluate(() => document.fonts.ready);
    await bannerPage.screenshot({ path: resolve(__dirname, "linkedin-banner-2256x382.png") });
    await bannerPage.close();

    // 2. LinkedIn Company Logo (800 x 800 px, dark & light)
    for (const variant of ["dark", "light"]) {
      const page = await browser.newPage({ viewport: { width: 800, height: 800 } });
      await page.setContent(avatarHtml({ size: 800, variant }), { waitUntil: "networkidle" });
      await page.screenshot({ path: resolve(__dirname, `linkedin-logo-${variant}-800x800.png`) });
      await page.close();
    }

    // 3. Instagram & TikTok Profile Avatars (1080 x 1080 px, dark recommended)
    for (const filename of [
      "instagram-avatar-dark-1080x1080.png",
      "tiktok-avatar-dark-1080x1080.png",
    ]) {
      const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
      await page.setContent(avatarHtml({ size: 1080, variant: "dark" }), {
        waitUntil: "networkidle",
      });
      await page.screenshot({ path: resolve(__dirname, filename) });
      await page.close();
    }

    console.log("Rendered LinkedIn, Instagram, and TikTok assets successfully.");
  } finally {
    await browser.close();
  }
}

render().catch((error) => {
  console.error(error);
  process.exit(1);
});
