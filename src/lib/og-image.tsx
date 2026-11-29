import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

const LOGO_INK_PATH =
  "M34,115 C34,84.62 58.62,60 89,60 C101.38,60 112.81,64.09 122,71 L122,60 L144,60 L144,177 L143.99,177 C143.47,198.3 126.3,215.47 105,215.99 L105,216 L46,216 L46,194 L104,194 C113.94,194 122,185.94 122,176 L122,159 C112.81,165.91 101.38,170 89,170 C58.62,170 34,145.38 34,115 Z M594,115 C594,84.62 618.62,60 649,60 C661.38,60 672.81,64.09 682,71 L682,60 L704,60 L704,170 L682,170 L682,159 C672.81,165.91 661.38,170 649,170 C618.62,170 594,145.38 594,115 Z M160,115 C160,84.62 184.62,60 215,60 C245.38,60 270,84.62 270,115 C270,145.38 245.38,170 215,170 C184.62,170 160,145.38 160,115 Z M354,115 C354,84.62 378.62,60 409,60 C439.38,60 464,84.62 464,115 C464,145.38 439.38,170 409,170 C378.62,170 354,145.38 354,115 Z M985.13,150.35 C967.29,171.6 936.43,176.24 913.13,161.17 C889.84,146.11 881.41,116.05 893.48,91.07 C905.54,66.09 934.32,54 960.6,62.88 C979.67,69.32 993.09,85.32 996.9,104 L997,104 L997,104.49 C998.32,111.24 998.38,118.34 997,125.45 L997,126 L911.88,126 C914.24,132.67 918.74,138.62 925.08,142.72 C939.06,151.75 957.58,148.96 968.28,136.21 Z M762,60 L784,60 L784,115 C784,133.23 798.77,148 817,148 C835.23,148 850,133.23 850,115 L850,60 L872,60 L872,170 L850,170 L850,159 C840.81,165.91 829.38,170 817,170 C786.96,170 762.54,145.91 762.01,116 L762,116 Z M1064.61,89.7 Q1060.51,81.5 1049,81.5 Q1042.78,81.5 1039.3,84.65 Q1036.5,87.19 1036.5,91 Q1036.5,95.07 1040.77,98.11 Q1044.52,100.78 1054.34,104.19 Q1054.97,104.42 1055.33,104.54 Q1067.09,108.31 1074.11,115.45 Q1083.5,124.99 1083.5,139 Q1083.5,152.9 1072.93,161.6 Q1063.34,169.5 1049,169.5 Q1035.87,169.5 1025.62,163.19 Q1015.85,157.18 1010.61,146.7 L1029.39,137.3 Q1034.99,148.5 1049,148.5 Q1055.8,148.5 1059.57,145.4 Q1062.5,142.99 1062.5,139 Q1062.5,128.86 1048.82,124.51 L1048.67,124.46 L1048.53,124.41 Q1048.19,124.29 1047.44,124.03 Q1034.79,119.63 1028.59,115.22 Q1015.5,105.91 1015.5,91 Q1015.5,77.88 1025.2,69.1 Q1034.68,60.5 1049,60.5 Q1073.49,60.5 1083.39,80.3 Z M474,60 L498.6,60 L529,120.81 L559.4,60 L584,60 L529,173 Z M298,26 L320,26 L320,60 L344,60 L344,82 L320,82 L320,170 L298,170 L298,82 L282,82 L282,60 L298,60 Z M182,115 C182,133.23 196.77,148 215,148 C233.23,148 248,133.23 248,115 C248,96.78 233.23,82 215,82 C196.77,82 182,96.78 182,115 Z M376,115 C376,133.23 390.77,148 409,148 C427.23,148 442,133.23 442,115 C442,96.78 427.23,82 409,82 C390.77,82 376,96.78 376,115 Z M56,115 C56,133.23 70.78,148 89,148 C107.22,148 122,133.23 122,115 C122,96.78 107.22,82 89,82 C70.78,82 56,96.78 56,115 Z M616,115 C616,133.23 630.78,148 649,148 C667.22,148 682,133.23 682,115 C682,96.78 667.22,82 649,82 C630.78,82 616,96.78 616,115 Z M722,22 L744,22 L744,170 L722,170 Z M974.11,104 C970.82,94.73 963.46,87.08 953.55,83.74 C937.77,78.41 920.51,85.67 913.28,100.66 C912.75,101.76 912.28,102.87 911.88,104 Z";

const LOGO_DOT_PATH =
  "M27,205 C27,194.51 35.51,186 46,186 C56.49,186 65,194.51 65,205 C65,215.49 56.49,224 46,224 C35.51,224 27,215.49 27,205 Z";

const COLORS = {
  paper: "#FAF8F5",
  ink: "#2A2623",
  inkSoft: "#5A524C",
  sage: "#4E8B76",
  sageDeep: "#2F5E4E",
  grid: "#E3EAE6",
} as const;

let fontsPromise: Promise<
  Array<{ name: string; data: Buffer; style: "normal"; weight: 400 | 600 | 700 }>
> | null = null;

function loadOgFonts() {
  if (!fontsPromise) {
    const fontsDir = join(process.cwd(), "src", "assets", "fonts");
    fontsPromise = Promise.all([
      readFile(join(fontsDir, "ArchivoSemiCondensed-Bold.ttf")),
      readFile(join(fontsDir, "Archivo-Regular.ttf")),
      readFile(join(fontsDir, "JetBrainsMono-Regular.ttf")),
      readFile(join(fontsDir, "JetBrainsMono-SemiBold.ttf")),
    ]).then(([archivoBold, archivoRegular, monoRegular, monoSemiBold]) => [
      { name: "Archivo", data: archivoBold, style: "normal" as const, weight: 700 as const },
      { name: "Archivo", data: archivoRegular, style: "normal" as const, weight: 400 as const },
      { name: "JetBrains Mono", data: monoRegular, style: "normal" as const, weight: 400 as const },
      { name: "JetBrains Mono", data: monoSemiBold, style: "normal" as const, weight: 600 as const },
    ]);
  }
  return fontsPromise;
}

function truncateText(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxChars) return normalized;
  const sliced = normalized.slice(0, maxChars - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const clean = lastSpace > maxChars * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.replace(/[,:;.\-–—\s]+$/, "")}…`;
}

function titleFontSize(title: string): number {
  if (title.length <= 46) return 56;
  if (title.length <= 70) return 48;
  if (title.length <= 92) return 42;
  return 38;
}

const GRID_VERTICAL = Array.from({ length: 49 }, (_, i) => (i + 1) * 24);
const GRID_HORIZONTAL = Array.from({ length: 25 }, (_, i) => (i + 1) * 24);

export type DrawingOgCardOptions = {
  sheetCode: string;
  positionNumber: string;
  metaRight: string;
  title: string;
  description: string;
  topicLabel: string;
  topicValue: string;
  urlLabel: string;
  ctaLabel: string;
};

export async function renderDrawingOgCard(options: DrawingOgCardOptions): Promise<ImageResponse> {
  const fonts = await loadOgFonts();
  const safeTitle = truncateText(options.title, 118);
  const safeDescription = truncateText(options.description, 165);
  const headingSize = titleFontSize(safeTitle);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: COLORS.paper,
          color: COLORS.ink,
          fontFamily: "Archivo",
          padding: 24,
        }}
      >
        {/* Subtle drafting grid (24px step) */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {GRID_VERTICAL.map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1={0}
              x2={x}
              y2={630}
              stroke={COLORS.grid}
              strokeWidth={1}
            />
          ))}
          {GRID_HORIZONTAL.map((y) => (
            <line
              key={`h-${y}`}
              x1={0}
              y1={y}
              x2={1200}
              y2={y}
              stroke={COLORS.grid}
              strokeWidth={1}
            />
          ))}
        </svg>

        {/* Outer 1px drawing sheet margin + inner 2px ink frame */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            border: `1px solid ${COLORS.ink}`,
            padding: 12,
            backgroundColor: "transparent",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              border: `2px solid ${COLORS.ink}`,
              backgroundColor: COLORS.paper,
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "22px 36px",
                borderBottom: `2px solid ${COLORS.ink}`,
              }}
            >
              <svg width="210" height="43" viewBox="19 14 1072.5 218">
                <path fill={COLORS.ink} d={LOGO_INK_PATH} />
                <path fill={COLORS.sage} d={LOGO_DOT_PATH} />
              </svg>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 16,
                    fontWeight: 600,
                    color: COLORS.inkSoft,
                    letterSpacing: "0.06em",
                  }}
                >
                  {options.sheetCode}
                </span>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    border: `2px solid ${COLORS.ink}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "JetBrains Mono",
                    fontSize: 15,
                    fontWeight: 600,
                    color: COLORS.ink,
                  }}
                >
                  {options.positionNumber}
                </div>
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 16,
                    fontWeight: 400,
                    color: COLORS.inkSoft,
                  }}
                >
                  {options.metaRight}
                </span>
              </div>
            </div>

            {/* Main content field */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                flexGrow: 1,
                padding: "28px 40px",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontSize: headingSize,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.02em",
                  color: COLORS.ink,
                  display: "flex",
                }}
              >
                {safeTitle}
              </div>

              <div
                style={{
                  fontSize: 23,
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: COLORS.inkSoft,
                  maxWidth: 980,
                  display: "flex",
                }}
              >
                {safeDescription}
              </div>
            </div>

            {/* Title block footer (tabliczka rysunkowa) */}
            <div
              style={{
                display: "flex",
                borderTop: `2px solid ${COLORS.ink}`,
                height: 92,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  flexGrow: 1,
                  padding: "0 36px",
                  borderRight: `1px solid ${COLORS.ink}`,
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.inkSoft,
                    letterSpacing: "0.08em",
                  }}
                >
                  {options.topicLabel}
                </span>
                <span
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLORS.ink,
                  }}
                >
                  {options.topicValue}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  width: 300,
                  padding: "0 28px",
                  borderRight: `1px solid ${COLORS.ink}`,
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.inkSoft,
                    letterSpacing: "0.08em",
                  }}
                >
                  ADRES
                </span>
                <span
                  style={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 18,
                    fontWeight: 600,
                    color: COLORS.sageDeep,
                  }}
                >
                  {options.urlLabel}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 230,
                  backgroundColor: COLORS.sageDeep,
                  color: COLORS.paper,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                }}
              >
                {options.ctaLabel}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts,
    },
  );
}
