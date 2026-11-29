import { existsSync, readFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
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
 * Facebook Cover Photo (1640 x 624 px — 2x retina of 820 x 312).
 * Safe zone strategy:
 * - Mobile center crop keeps ~1280px horizontal center (x: 180..1460).
 * - Desktop circular avatar overlaps bottom-left (~0..360px horizontally).
 * Keeping all text and logo cleanly inside x: 240..1400 and y: 64..530 guarantees
 * crisp legibility on both desktop and mobile with zero overlap or cropping.
 */
function coverHtml() {
  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <style>
    ${fontFaceCss()}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      width: 1640px;
      height: 624px;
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
      width: 1592px;
      height: 576px;
      margin: 24px;
      border: 1px solid #2A2623;
      padding: 10px;
      display: flex;
    }
    .inner-frame {
      position: relative;
      width: 100%;
      height: 100%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .zone {
      position: absolute;
      font-family: "JetBrains Mono", monospace;
      font-size: 13px;
      font-weight: 600;
      color: #5A524C;
      letter-spacing: 0.08em;
    }
    .zone-tl { top: 14px; left: 20px; }
    .zone-tr { top: 14px; right: 20px; }
    .zone-br { bottom: 14px; right: 20px; }

    /* Central safe-zone sheet (1140px wide, centered horizontally) */
    .safe-sheet {
      width: 1120px;
      background: #FAF8F5;
      border: 2px solid #2A2623;
      display: flex;
      flex-direction: column;
    }
    .sheet-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 22px 36px;
      border-bottom: 2px solid #2A2623;
    }
    .sheet-top svg {
      height: 50px;
      width: auto;
      display: block;
    }
    .sheet-code {
      font-family: "JetBrains Mono", monospace;
      font-size: 15px;
      color: #5A524C;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .sheet-code strong {
      color: #2F5E4E;
      font-weight: 600;
    }
    .sheet-body {
      padding: 28px 36px 26px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    h1 {
      margin: 0;
      font-size: 52px;
      font-weight: 700;
      line-height: 1.03;
      letter-spacing: -0.025em;
      color: #2A2623;
    }
    .sub {
      margin: 0;
      font-size: 21px;
      line-height: 1.4;
      color: #5A524C;
    }
    .pillars {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-top: 2px solid #2A2623;
    }
    .pillar {
      padding: 15px 18px;
      border-right: 1px solid #2A2623;
      display: flex;
      align-items: center;
      gap: 11px;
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
      font-size: 11.5px;
      color: #5A524C;
      margin-top: 2px;
    }
    .sheet-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid #2A2623;
      padding: 11px 36px;
      font-family: "JetBrains Mono", monospace;
      font-size: 14px;
      color: #5A524C;
      background: #FAF8F5;
    }
    .foot-accent {
      color: #2F5E4E;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="outer-frame">
    <div class="inner-frame">
      <div class="zone zone-tl">A1 · ARKUSZ GŁÓWNY</div>
      <div class="zone zone-tr">SKALA 1:1</div>
      <div class="zone zone-br">GOTOVALUES.COM</div>

      <div class="safe-sheet">
        <div class="sheet-top">
          ${logoSvg}
          <div class="sheet-code">
            <span>DLA FIRM I OSÓB PRYWATNYCH</span>
            <span>·</span>
            <strong>gotovalues.com</strong>
          </div>
        </div>

        <div class="sheet-body">
          <h1>Automatyzacja, aplikacje, dane i wsparcie IT.</h1>
          <p class="sub">
            Porządkuję powtarzalną pracę, arkusze i sprzęt — prosto, rzeczowo i bez zbędnego żargonu.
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

        <div class="sheet-foot">
          <span>Zdalnie w całej Polsce · lokalnie po umówieniu (powiat wyszkowski i wołomiński)</span>
          <span class="foot-accent">kontakt@gotovalues.com</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Facebook Profile Avatar (1080 x 1080 px).
 * Circular crop diameter = 1080px; symbol occupies 600px centered (~55.5%)
 * so clear space around the symbol and sage stop-dot exceeds 1.5x dot diameter.
 */
function avatarHtml(variant) {
  const isDark = variant === "dark";
  const bg = isDark ? "#2A2623" : "#FAF8F5";
  const grid = isDark ? "rgba(250, 248, 245, 0.06)" : "#E3EAE6";
  const svg = isDark ? symbolDarkSvg : symbolLightSvg;

  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      width: 1080px;
      height: 1080px;
      overflow: hidden;
      background-color: ${bg};
      background-image:
        linear-gradient(to right, ${grid} 1px, transparent 1px),
        linear-gradient(to bottom, ${grid} 1px, transparent 1px);
      background-size: 48px 48px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mark {
      width: 660px;
      height: 660px;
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
  const executablePath = ["/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"].find(
    (candidate) => existsSync(candidate),
  );
  const browser = await chromium.launch(executablePath ? { executablePath } : undefined);

  try {
    // 1. Main site OG image (1200x630)
    const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await ogPage.goto(pathToFileURL(resolve(repoRoot, "brand/logo/source/og.html")).href, {
      waitUntil: "networkidle",
    });
    await ogPage.evaluate(() => document.fonts.ready);
    await ogPage.screenshot({ path: resolve(repoRoot, "public/images/og.png") });
    await ogPage.close();

    // 2. Facebook Cover (1640x624)
    const coverPage = await browser.newPage({ viewport: { width: 1640, height: 624 } });
    await coverPage.setContent(coverHtml(), { waitUntil: "networkidle" });
    await coverPage.evaluate(() => document.fonts.ready);
    await coverPage.screenshot({ path: resolve(__dirname, "cover-1640x624.png") });
    await coverPage.close();

    // 3. Facebook Avatars (1080x1080, light & dark)
    for (const variant of ["light", "dark"]) {
      const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
      await page.setContent(avatarHtml(variant), { waitUntil: "networkidle" });
      await page.screenshot({ path: resolve(__dirname, `avatar-${variant}-1080x1080.png`) });
      await page.close();
    }

    console.log("Rendered OG image and Facebook assets successfully.");
  } finally {
    await browser.close();
  }
}

render().catch((error) => {
  console.error(error);
  process.exit(1);
});
