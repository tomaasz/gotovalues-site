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

/**
 * Renders a 1080x1080 square tip/checklist card in "The Working Drawing" style (DESIGN.md).
 */
export function buildTipCardHtml(card) {
  const rowsHtml = card.points
    .map(
      (point) => `
      <div class="row">
        <div class="balloon">${escapeHtml(point.number)}</div>
        <div class="row-copy">
          <div class="row-title">${escapeHtml(point.title)}</div>
          <div class="row-desc">${escapeHtml(point.description)}</div>
        </div>
      </div>`,
    )
    .join("");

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
      padding: 26px 40px;
      border-bottom: 2px solid #2A2623;
    }
    .head svg {
      height: 44px;
      width: auto;
      display: block;
    }
    .head-meta {
      display: flex;
      align-items: center;
      gap: 14px;
      font-family: "JetBrains Mono", monospace;
      font-size: 16px;
      font-weight: 600;
      color: #5A524C;
      letter-spacing: 0.05em;
    }
    .head-num {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2A2623;
      font-size: 15px;
    }
    .intro {
      padding: 36px 40px 28px;
      border-bottom: 2px solid #2A2623;
      background-image:
        linear-gradient(to right, #E3EAE6 1px, transparent 1px),
        linear-gradient(to bottom, #E3EAE6 1px, transparent 1px);
      background-size: 27px 27px;
    }
    h1 {
      margin: 0 0 14px;
      font-size: 56px;
      font-weight: 700;
      line-height: 1.03;
      letter-spacing: -0.025em;
      color: #2A2623;
    }
    .sub {
      margin: 0;
      font-size: 24px;
      line-height: 1.4;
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
      gap: 24px;
      padding: 22px 40px;
      border-bottom: 1px solid #2A2623;
    }
    .row:last-child {
      border-bottom: none;
    }
    .balloon {
      flex-shrink: 0;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 2px solid #2A2623;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "JetBrains Mono", monospace;
      font-size: 20px;
      font-weight: 600;
      color: #2A2623;
      background: #FAF8F5;
    }
    .row-copy {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .row-title {
      font-size: 28px;
      font-weight: 700;
      line-height: 1.15;
      letter-spacing: -0.015em;
      color: #2A2623;
    }
    .row-desc {
      font-size: 21px;
      line-height: 1.38;
      color: #5A524C;
    }
    .foot {
      display: flex;
      align-items: stretch;
      border-top: 2px solid #2A2623;
      height: 82px;
    }
    .foot-url {
      flex: 1;
      display: flex;
      align-items: center;
      padding: 0 40px;
      font-family: "JetBrains Mono", monospace;
      font-size: 20px;
      font-weight: 600;
      color: #2F5E4E;
      border-right: 1px solid #2A2623;
    }
    .foot-cta {
      width: 420px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #2F5E4E;
      color: #FAF8F5;
      font-family: "JetBrains Mono", monospace;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: 0.04em;
    }
  </style>
</head>
<body>
  <div class="outer">
    <div class="sheet">
      <div class="head">
        ${logoSvg}
        <div class="head-meta">
          <span>${escapeHtml(card.categoryLabel)}</span>
          <div class="head-num">${escapeHtml(card.cardNumber)}</div>
        </div>
      </div>

      <div class="intro">
        <h1>${escapeHtml(card.title)}</h1>
        <p class="sub">${escapeHtml(card.subtitle)}</p>
      </div>

      <div class="rows">
        ${rowsHtml}
      </div>

      <div class="foot">
        <div class="foot-url">${escapeHtml(card.urlLabel)}</div>
        <div class="foot-cta">${escapeHtml(card.ctaLabel)}</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export const previewCards = [
  {
    filename: "preview-01-workflow.png",
    categoryLabel: "PORADNIK / AUTOMATYZACJA",
    cardNumber: "01",
    title: "Make, Zapier, n8n czy własny skrypt?",
    subtitle: "3 proste pytania, zanim wybierzesz narzędzie do automatyzacji w firmie:",
    points: [
      {
        number: "01",
        title: "Ile razy dziennie to działa?",
        description: "Przy kilkuset zadaniach miesięcznie gotowiec jest tani — przy tysiącach koszty szybko rosną.",
      },
      {
        number: "02",
        title: "Co się stanie, gdy coś się zatnie?",
        description: "Dobra automatyzacja daje znać o błędzie, zamiast po cichu gubić zamówienia lub maile.",
      },
      {
        number: "03",
        title: "Ile kosztuje po roku, nie w 1. miesiącu?",
        description: "Licz nie tylko abonament, ale też łatwość zmian, gdy w firmie pojawi się nowy proces.",
      },
    ],
    urlLabel: "gotovalues.com/blog",
    ctaLabel: "PEŁNY WPIS W 1. KOMENTARZU ↓",
  },
  {
    filename: "preview-02-backup-321.png",
    categoryLabel: "CHECKLISTA / WSPARCIE IT",
    cardNumber: "02",
    title: "Jak nie stracić zdjęć i plików, gdy padnie dysk?",
    subtitle: "Prosta zasada 3–2–1 dla domu i małej firmy (do sprawdzenia w 5 minut):",
    points: [
      {
        number: "03",
        title: "Trzy kopie ważnych danych",
        description: "Oryginał na komputerze lub telefonie plus dwie niezależne kopie zapasowe.",
      },
      {
        number: "02",
        title: "Dwa różne nośniki",
        description: "Np. komputer + dysk zewnętrzny albo domowy/firmowy serwer plików (NAS).",
      },
      {
        number: "01",
        title: "Jedna kopia poza domem",
        description: "Automatyczna, zaszyfrowana kopia w chmurze — na wypadek awarii, zalania lub kradzieży.",
      },
    ],
    urlLabel: "gotovalues.com/wsparcie-it",
    ctaLabel: "ZAPISZ TĘ CHECKLISTĘ ↓",
  },
];

export async function renderCards(cards, outDir) {
  mkdirSync(outDir, { recursive: true });
  const executablePath = [
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ].find((candidate) => existsSync(candidate));

  const browser = await chromium.launch(executablePath ? { executablePath } : undefined);
  try {
    for (const card of cards) {
      const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
      await page.setContent(buildTipCardHtml(card), { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: resolve(outDir, card.filename) });
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const outDir = resolve(__dirname, "cards");
  renderCards(previewCards, outDir)
    .then(() => console.log(`Rendered ${previewCards.length} preview cards to ${outDir}`))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
