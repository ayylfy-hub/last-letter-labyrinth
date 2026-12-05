// Last Letter Labyrinth — make.fun entry program (Node 22+, TypeScript as-is)
// Validates the static word game in app/ and writes a build report to out/.
// Makes no network requests; reads only files shipped in this repository.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL(".", import.meta.url).pathname;
const appDir = join(root, "app");
const indexPath = join(appDir, "index.html");

if (!existsSync(indexPath)) {
  console.error("Missing app/index.html");
  process.exit(1);
}
const html = readFileSync(indexPath, "utf8");
const external = [...html.matchAll(/https?:\/\/[^\s"'<>]+/g)].map((m) => m[0]);
const externalAssets = [...html.matchAll(/(?:src|href)\s*=\s*["'](?!#|data:)[^"']+["']/g)].map((m) => m[0]);
const screenshots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpg|jpeg)$/i.test(f))
  : [];
const appFiles = readdirSync(appDir);
const totalBytes = appFiles.reduce((sum, f) => sum + statSync(join(appDir, f)).size, 0);
const wordMatch = html.match(/const WORD_TEXT = `([\s\S]*?)`;/);
const dictionaryWords = wordMatch ? new Set(wordMatch[1].split(/\s+/).filter(Boolean)).size : 0;

const report = {
  title: "Last Letter Labyrinth",
  competition: "Build a Word Game People Want to Play",
  generated_at: new Date().toISOString(),
  site: {
    entry: "app/index.html",
    files: appFiles,
    total_bytes: totalBytes,
    external_urls_in_html: external,
    external_assets: externalAssets,
    offline: external.length === 0 && externalAssets.length === 0,
  },
  game: {
    dictionary_words: dictionaryWords,
    has_title_screen: html.includes("titleScreen"),
    has_game_screen: html.includes("gameScreen"),
    has_game_over_screen: html.includes("overScreen"),
    has_how_to_play: html.includes("howOverlay"),
  },
  screenshots,
  checks: {
    has_index: true,
    no_network_requests: external.length === 0 && externalAssets.length === 0,
    has_screenshots: screenshots.length >= 3,
    has_phone_screenshot: screenshots.some((f) => f.includes("phone")),
    dictionary_at_least_1000_words: dictionaryWords >= 1000,
  },
};

mkdirSync(join(root, "out"), { recursive: true });
writeFileSync(join(root, "out", "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (!report.checks.no_network_requests || !report.checks.has_screenshots || !report.checks.dictionary_at_least_1000_words) process.exit(1);
