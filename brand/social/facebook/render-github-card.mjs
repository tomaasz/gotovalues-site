import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "../../..");
const fontsDir = resolve(repoRoot, "src/assets/fonts");
const logoSvg = readFileSync(resolve(repoRoot, "public/brand/gotovalues-logo.svg"), "utf-8");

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

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatStarsPl(stars) {
  if (typeof stars !== "number" || !Number.isFinite(stars) || stars <= 0) {
    return "OPEN SOURCE";
  }
  if (stars >= 100000) {
    return `★ ${Math.round(stars / 1000)} tys. na GitHubie`;
  }
  if (stars >= 1000) {
    const val = (stars / 1000).toFixed(1).replace(".", ",").replace(/,0$/, "");
    return `★ ${val} tys. na GitHubie`;
  }
  return `★ ${stars} na GitHubie`;
}

export function buildGithubProjectCardHtml(project, liveStars) {
  const starsBadge = formatStarsPl(liveStars);

  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <style>
    ${fontFaceCss()}
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      width: 1080px;
      height: 1080px;
      overflow: hidden;
      background-color: #FAF8F5;
      background-image:
        linear-gradient(to right, #E3EAE6 1px, transparent 1px),
        linear-gradient(to bottom, #E3EAE6 1px, transparent 1px);
      background-size: 27px 27px;
      font-family: "Archivo", system-ui, sans-serif;
      color: #2A2623;
    }
    .outer {
      width: 1024px;
      height: 1024px;
      margin: 28px;
      border: 1px solid #2A2623;
      padding: 12px;
      display: flex;
    }
    .sheet {
      width: 100%;
      height: 100%;
      border: 2px solid #2A2623;
      background: #FAF8F5;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 24px 38px;
      border-bottom: 2px solid #2A2623;
    }
    .head svg {
      height: 42px;
      width: auto;
      display: block;
    }
    .head-right {
      display: flex;
      align-items: center;
      gap: 14px;
      font-family: "JetBrains Mono", monospace;
      font-size: 15px;
      font-weight: 600;
      color: #5A524C;
    }
    .star-pill {
      padding: 7px 14px;
      border: 1.5px solid #2F5E4E;
      color: #2F5E4E;
      background: rgba(78, 139, 118, 0.1);
      font-size: 15px;
      font-weight: 600;
    }
    .head-num {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2A2623;
      font-size: 14px;
    }
    .hero {
      padding: 32px 38px 28px;
      border-bottom: 2px solid #2A2623;
      background-image:
        linear-gradient(to right, #E3EAE6 1px, transparent 1px),
        linear-gradient(to bottom, #E3EAE6 1px, transparent 1px);
      background-size: 27px 27px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .meta-line {
      font-family: "JetBrains Mono", monospace;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: #2F5E4E;
      text-transform: uppercase;
    }
    h1 {
      margin: 0;
      font-size: 68px;
      font-weight: 700;
      line-height: 0.98;
      letter-spacing: -0.025em;
      color: #2A2623;
    }
    .replaces {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: "JetBrains Mono", monospace;
      font-size: 15px;
      color: #5A524C;
    }
    .replaces strong {
      color: #2A2623;
      font-weight: 600;
    }
    .tagline {
      margin: 4px 0 0;
      font-size: 24px;
      line-height: 1.38;
      color: #5A524C;
    }
    .rows {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .row {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 22px;
      padding: 20px 38px;
      border-bottom: 1px solid #2A2623;
    }
    .row:last-child {
      border-bottom: none;
    }
    .balloon {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "JetBrains Mono", monospace;
      font-size: 18px;
      font-weight: 600;
      color: #2A2623;
      background: #FAF8F5;
    }
    .row-copy {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .row-title {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.15;
      color: #2A2623;
    }
    .row-desc {
      font-size: 20px;
      line-height: 1.38;
      color: #5A524C;
    }
    .foot {
      display: flex;
      align-items: stretch;
      border-top: 2px solid #2A2623;
      height: 78px;
    }
    .foot-repo {
      flex: 1;
      display: flex;
      align-items: center;
      padding: 0 38px;
      font-family: "JetBrains Mono", monospace;
      font-size: 17px;
      font-weight: 600;
      color: #2F5E4E;
      border-right: 1px solid #2A2623;
    }
    .foot-cta {
      width: 380px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #2F5E4E;
      color: #FAF8F5;
      font-family: "JetBrains Mono", monospace;
      font-size: 17px;
      font-weight: 600;
      letter-spacing: 0.03em;
    }
  </style>
</head>
<body>
  <div class="outer">
    <div class="sheet">
      <div class="head">
        ${logoSvg}
        <div class="head-right">
          <div class="star-pill">${escapeHtml(starsBadge)}</div>
          <div class="head-num">${escapeHtml(project.id)}</div>
        </div>
      </div>

      <div class="hero">
        <div class="meta-line">DARMOWY PROJEKT OPEN-SOURCE · ${escapeHtml(project.pillarLabel)}</div>
        <h1>${escapeHtml(project.name)}</h1>
        <div class="replaces"><span>ZASTĘPUJE:</span> <strong>${escapeHtml(project.replaces)}</strong></div>
        <p class="tagline">${escapeHtml(project.tagline)}</p>
      </div>

      <div class="rows">
        <div class="row">
          <div class="balloon">01</div>
          <div class="row-copy">
            <div class="row-title">Co dokładnie robi?</div>
            <div class="row-desc">${escapeHtml(project.whatItIs)}</div>
          </div>
        </div>
        <div class="row">
          <div class="balloon">02</div>
          <div class="row-copy">
            <div class="row-title">Do czego przyda się w biznesie?</div>
            <div class="row-desc">${escapeHtml(project.businessUse)}</div>
          </div>
        </div>
        <div class="row">
          <div class="balloon">03</div>
          <div class="row-copy">
            <div class="row-title">Jak wdraża to gotovalues?</div>
            <div class="row-desc">${escapeHtml(project.howGotovaluesHelps)}</div>
          </div>
        </div>
      </div>

      <div class="foot">
        <div class="foot-repo">github.com/${escapeHtml(project.repo)}</div>
        <div class="foot-cta">LINKI W 1. KOMENTARZU ↓</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export async function renderGithubCard(project, liveStars, outFile) {
  mkdirSync(dirname(outFile), { recursive: true });
  const executablePath = [
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ].find((candidate) => existsSync(candidate));

  const browser = await chromium.launch(executablePath ? { executablePath } : undefined);
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
    await page.setContent(buildGithubProjectCardHtml(project, liveStars), {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outFile });
    await page.close();
  } finally {
    await browser.close();
  }
}
