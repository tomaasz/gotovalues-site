#!/usr/bin/env node
/**
 * Synchronizes new blog posts from https://gotovalues.com/feed.xml
 * to the official Facebook Page (https://www.facebook.com/gotovalues)
 * via Meta Graph API v22.0.
 *
 * Credentials are read strictly from a private local env file (default:
 * ~/.config/gotovalues-fb.env, mode 0600) — never stored in the repository.
 *
 * Flags:
 *   --seed      Record all currently published RSS items without posting them.
 *   --dry-run   Print what would be published without calling Meta write APIs.
 *   --slug=<s>  Publish a single specific blog post slug even if already seeded.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const GRAPH_API = "https://graph.facebook.com/v22.0";
const FEED_URL = process.env.GOTOVALUES_FEED_URL || "https://gotovalues.com/feed.xml";
const HOME_DIR = process.env.HOME || "/home/tomaasz";
const ENV_PATH =
  process.env.FB_ENV_FILE ||
  (existsSync("/home/tomaasz/.config/gotovalues-fb.env")
    ? "/home/tomaasz/.config/gotovalues-fb.env"
    : join(HOME_DIR, ".config", "gotovalues-fb.env"));
const STATE_PATH =
  process.env.FB_SYNC_STATE_FILE ||
  join("/home/tomaasz/.local/state", "gotovalues-fb-sync.json");

const args = new Set(process.argv.slice(2));
const isSeed = args.has("--seed");
const isDryRun = args.has("--dry-run");
const singleSlugArg = process.argv.slice(2).find((a) => a.startsWith("--slug="));
const singleSlug = singleSlugArg ? singleSlugArg.slice("--slug=".length).trim() : null;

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

function unescapeXml(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .trim();
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g);
  for (const match of itemMatches) {
    const block = match[1];
    const title = unescapeXml(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "");
    const link = unescapeXml(block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || "");
    const description = unescapeXml(
      block.match(/<description>([\s\S]*?)<\/description>/)?.[1] || "",
    );
    const pubDate = unescapeXml(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || "");
    const categories = Array.from(block.matchAll(/<category>([\s\S]*?)<\/category>/g)).map((m) =>
      unescapeXml(m[1]),
    );
    if (title && link) {
      items.push({ title, link, description, pubDate, categories });
    }
  }
  return items;
}

function formatMessage(item) {
  const hashtags = item.categories
    .slice(0, 3)
    .map((tag) => `#${tag.toLowerCase().replace(/[^a-ząćęłńóśźż0-9]+/gi, "")}`)
    .filter((tag) => tag.length > 1)
    .join(" ");

  const lines = [
    `Nowy wpis na blogu gotovalues: ${item.title}`,
    "",
    item.description,
    "",
    `Czytaj całość: ${item.link}`,
  ];
  if (hashtags) {
    lines.push("", hashtags);
  }
  return lines.join("\n");
}

function loadState() {
  if (!existsSync(STATE_PATH)) {
    return { seenLinks: [], published: [] };
  }
  try {
    const parsed = JSON.parse(readFileSync(STATE_PATH, "utf-8"));
    return {
      seenLinks: Array.isArray(parsed.seenLinks) ? parsed.seenLinks : [],
      published: Array.isArray(parsed.published) ? parsed.published : [],
    };
  } catch {
    return { seenLinks: [], published: [] };
  }
}

function saveState(state) {
  mkdirSync(dirname(STATE_PATH), { recursive: true });
  writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600 });
}

async function scrapeUrl(url, token) {
  const res = await fetch(`${GRAPH_API}/`, {
    method: "POST",
    body: new URLSearchParams({ id: url, scrape: "true", access_token: token }),
  });
  return res.ok;
}

async function publishPost(pageId, token, item) {
  await scrapeUrl(item.link, token);
  const res = await fetch(`${GRAPH_API}/${pageId}/feed`, {
    method: "POST",
    body: new URLSearchParams({
      message: formatMessage(item),
      link: item.link,
      access_token: token,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Meta Graph API error (${res.status}): ${data.error?.message || "unknown"}`);
  }
  return data.id;
}

async function main() {
  const env = loadEnv(ENV_PATH);
  const pageId = env.FB_PAGE_ID;
  const token = env.FB_PAGE_ACCESS_TOKEN;

  if (!pageId || !token) {
    throw new Error("FB_PAGE_ID and FB_PAGE_ACCESS_TOKEN must be configured in env file");
  }

  const rssRes = await fetch(FEED_URL, {
    headers: { "user-agent": "gotovalues-fb-sync/1.0" },
  });
  if (!rssRes.ok) {
    throw new Error(`Failed to fetch RSS feed (${rssRes.status})`);
  }
  const items = parseRssItems(await rssRes.text());
  const state = loadState();
  const seen = new Set(state.seenLinks);

  if (isSeed || (!existsSync(STATE_PATH) && !singleSlug)) {
    for (const item of items) seen.add(item.link);
    state.seenLinks = Array.from(seen);
    state.lastCheckedAt = new Date().toISOString();
    if (!isDryRun) saveState(state);
    console.log(`[gotovalues-fb-sync] Seeded ${state.seenLinks.length} existing RSS items.`);
    return;
  }

  const maxPerRun = Number(process.env.FB_SYNC_MAX_PER_RUN || "1");
  const fullQueue = singleSlug
    ? items.filter((item) => item.link.endsWith(`/blog/${singleSlug}`))
    : items.filter((item) => !seen.has(item.link)).reverse();
  const queue = singleSlug ? fullQueue : fullQueue.slice(0, Math.max(1, maxPerRun));

  if (queue.length === 0) {
    state.lastCheckedAt = new Date().toISOString();
    if (!isDryRun) saveState(state);
    console.log("[gotovalues-fb-sync] No new blog posts to publish.");
    return;
  }

  for (const item of queue) {
    if (isDryRun) {
      console.log(`[dry-run] Would publish: ${item.title} (${item.link})`);
      continue;
    }
    const postId = await publishPost(pageId, token, item);
    seen.add(item.link);
    state.published.push({
      link: item.link,
      postId,
      publishedAt: new Date().toISOString(),
    });
    console.log(`[gotovalues-fb-sync] Published "${item.title}" -> ${postId}`);
  }

  if (!isDryRun) {
    state.seenLinks = Array.from(seen);
    state.lastCheckedAt = new Date().toISOString();
    saveState(state);
  }
}

main().catch((error) => {
  console.error(`[gotovalues-fb-sync] Error: ${error.message}`);
  process.exit(1);
});
