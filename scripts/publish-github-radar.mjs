#!/usr/bin/env node
/**
 * Publishes trending, free open-source GitHub project spotlights to
 * https://www.facebook.com/gotovalues with:
 *   1. Live GitHub star count fetched directly from GitHub REST API
 *   2. Custom 1080x1080 "The Working Drawing" infographic card
 *   3. Engaging plain-Polish business post WITHOUT an external link in the caption
 *      (for higher organic reach on Facebook)
 *   4. Automatic 1st comment containing the GitHub link + matching gotovalues.com service link
 *
 * Usage:
 *   node scripts/publish-github-radar.mjs --preview            # Render first 2 sample cards only
 *   node scripts/publish-github-radar.mjs --dry-run            # Show next queued project without posting
 *   node scripts/publish-github-radar.mjs                      # Publish next unpublished project
 *   node scripts/publish-github-radar.mjs --repo=owner/name    # Publish a specific catalog repo
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  formatStarsPl,
  renderGithubCard,
} from "../brand/social/facebook/render-github-card.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

const GRAPH_API = "https://graph.facebook.com/v22.0";
const CATALOG_PATH = resolve(repoRoot, "brand/social/facebook/github-radar.json");
const CARDS_OUT_DIR =
  process.env.FB_RADAR_CARDS_DIR ||
  "/home/tomaasz/.local/state/gotovalues-github-radar-cards";
const ENV_PATH =
  process.env.FB_ENV_FILE ||
  (existsSync("/home/tomaasz/.config/gotovalues-fb.env")
    ? "/home/tomaasz/.config/gotovalues-fb.env"
    : join(process.env.HOME || "/home/tomaasz", ".config", "gotovalues-fb.env"));
const STATE_PATH =
  process.env.FB_RADAR_STATE_FILE ||
  "/home/tomaasz/.local/state/gotovalues-github-radar-state.json";

const args = new Set(process.argv.slice(2));
const isPreview = args.has("--preview");
const isDryRun = args.has("--dry-run");
const repoArg = process.argv.slice(2).find((a) => a.startsWith("--repo="));
const targetRepo = repoArg ? repoArg.slice("--repo=".length).trim() : null;

function loadEnv(filePath) {
  if (!existsSync(filePath)) {
    throw new Error(`Missing credentials file: ${filePath}`);
  }
  const env = {};
  for (const line of readFileSync(filePath, "utf-8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) {
      env[match[1]] = match[2].replace(/^["']|["']$/g, "").trim();
    }
  }
  return env;
}

function loadState() {
  if (!existsSync(STATE_PATH)) {
    return { publishedRepos: [], history: [] };
  }
  try {
    const parsed = JSON.parse(readFileSync(STATE_PATH, "utf-8"));
    return {
      publishedRepos: Array.isArray(parsed.publishedRepos) ? parsed.publishedRepos : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return { publishedRepos: [], history: [] };
  }
}

function saveState(state) {
  mkdirSync(dirname(STATE_PATH), { recursive: true });
  writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600 });
}

async function fetchLiveGithubInfo(repo) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        "user-agent": "gotovalues-github-radar/1.0",
        accept: "application/vnd.github+json",
      },
    });
    if (!res.ok) return { stars: null, htmlUrl: `https://github.com/${repo}` };
    const data = await res.json();
    return {
      stars: typeof data.stargazers_count === "number" ? data.stargazers_count : null,
      htmlUrl: data.html_url || `https://github.com/${repo}`,
    };
  } catch {
    return { stars: null, htmlUrl: `https://github.com/${repo}` };
  }
}

export function buildPostCaption(project, liveStars) {
  const starLine = liveStars ? ` (${formatStarsPl(liveStars)})` : "";
  return [
    `${project.postLead}`,
    "",
    `Dziś na radarze darmowych narzędzi: ${project.name}${starLine}.`,
    `• Co robi: ${project.whatItIs}`,
    `• Po co to w biznesie: ${project.businessUse}`,
    `• Jak wdraża to gotovalues: ${project.howGotovaluesHelps}`,
    "",
    `Link do darmowego projektu na GitHubie oraz szczegóły wdrożenia wrzucam w 1. komentarzu 👇`,
    "",
    `${project.question}`,
    "",
    project.hashtags,
  ].join("\n");
}

export function buildFirstComment(project, htmlUrl) {
  return [
    `Darmowy projekt na GitHubie (${project.name}):`,
    htmlUrl,
    "",
    `Jeśli chcesz bezpiecznie wdrożyć to narzędzie u siebie w firmie lub na własnym serwerze / NAS-ie z kopią zapasową:`,
    project.pillarUrl,
  ].join("\n");
}

async function publishPhotoWithFirstComment(pageId, token, imagePath, caption, firstComment) {
  const imgBuf = readFileSync(imagePath);
  const form = new FormData();
  form.append("source", new Blob([imgBuf], { type: "image/png" }), "card.png");
  form.append("message", caption);
  form.append("published", "true");
  form.append("access_token", token);

  const photoRes = await fetch(`${GRAPH_API}/${pageId}/photos`, {
    method: "POST",
    body: form,
  });
  const photoData = await photoRes.json();
  if (!photoRes.ok || !photoData.post_id) {
    throw new Error(
      `Meta photo upload failed (${photoRes.status}): ${photoData.error?.message || JSON.stringify(photoData)}`,
    );
  }

  // Wait 2s before adding the first comment so Meta finishes indexing the post
  await new Promise((r) => setTimeout(r, 2000));

  const commentRes = await fetch(`${GRAPH_API}/${photoData.post_id}/comments`, {
    method: "POST",
    body: new URLSearchParams({
      message: firstComment,
      access_token: token,
    }),
  });
  const commentData = await commentRes.json();
  if (!commentRes.ok) {
    throw new Error(
      `Post published (${photoData.post_id}), but 1st comment failed (${commentRes.status}): ${commentData.error?.message || "unknown"}`,
    );
  }

  return {
    photoId: photoData.id,
    postId: photoData.post_id,
    commentId: commentData.id,
  };
}

async function main() {
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, "utf-8"));

  if (isPreview) {
    const samples = catalog.slice(0, 2);
    for (const project of samples) {
      const live = await fetchLiveGithubInfo(project.repo);
      const outPath = resolve(CARDS_OUT_DIR, `preview-${project.id}-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`);
      await renderGithubCard(project, live.stars, outPath);
      console.log(`Rendered preview: ${outPath} (${formatStarsPl(live.stars)})`);
    }
    return;
  }

  const state = loadState();
  const publishedSet = new Set(state.publishedRepos);

  const project = targetRepo
    ? catalog.find((p) => p.repo.toLowerCase() === targetRepo.toLowerCase())
    : catalog.find((p) => !publishedSet.has(p.repo));

  if (!project) {
    console.log("[github-radar] All catalog projects have been published.");
    return;
  }

  const live = await fetchLiveGithubInfo(project.repo);
  const slug = `${project.id}-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const cardPath = resolve(CARDS_OUT_DIR, `${slug}.png`);
  const caption = buildPostCaption(project, live.stars);
  const firstComment = buildFirstComment(project, live.htmlUrl);

  await renderGithubCard(project, live.stars, cardPath);

  if (isDryRun) {
    console.log(`[dry-run] Next project: ${project.name} (${project.repo}, ${formatStarsPl(live.stars)})`);
    console.log(`Card: ${cardPath}`);
    console.log("\n--- POST ---\n" + caption);
    console.log("\n--- 1. KOMENTARZ ---\n" + firstComment);
    return;
  }

  const env = loadEnv(ENV_PATH);
  if (!env.FB_PAGE_ID || !env.FB_PAGE_ACCESS_TOKEN) {
    throw new Error("FB_PAGE_ID and FB_PAGE_ACCESS_TOKEN must be configured in env file");
  }

  const result = await publishPhotoWithFirstComment(
    env.FB_PAGE_ID,
    env.FB_PAGE_ACCESS_TOKEN,
    cardPath,
    caption,
    firstComment,
  );

  publishedSet.add(project.repo);
  state.publishedRepos = Array.from(publishedSet);
  state.history.push({
    repo: project.repo,
    name: project.name,
    stars: live.stars,
    postId: result.postId,
    commentId: result.commentId,
    publishedAt: new Date().toISOString(),
  });
  saveState(state);

  console.log(
    `[github-radar] Published ${project.name} (${formatStarsPl(live.stars)}) -> post ${result.postId}, comment ${result.commentId}`,
  );
}

main().catch((err) => {
  console.error(`[github-radar] Error: ${err.message}`);
  process.exit(1);
});
