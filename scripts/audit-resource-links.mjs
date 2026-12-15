import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.cwd(), "lessons");
const reportPath = process.env.RESOURCE_LINK_REPORT || "/tmp/nova-resource-link-report.json";
const concurrency = 8;
const timeoutMs = 12000;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) files.push(full);
  }
  return files;
}

function cleanUrl(value) {
  let cleaned = value.replace(/[.,;:!?]+$/g, "");
  const count = (source, character) => [...source].filter(item => item === character).length;
  // Markdown link syntax adds one closing parenthesis after a URL. Preserve
  // balanced parentheses that are genuinely part of publisher URLs.
  while (cleaned.endsWith(")") && count(cleaned, ")") > count(cleaned, "(")) cleaned = cleaned.slice(0, -1);
  while (cleaned.endsWith("]") && count(cleaned, "]") > count(cleaned, "[")) cleaned = cleaned.slice(0, -1);
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

async function inspect(url) {
  let response;
  let method = "HEAD";
  try {
    response = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "User-Agent": "Nova-Resource-Link-Audit/1.0" }
    });
    if ([403, 404, 405, 410, 501].includes(response.status)) {
      method = "GET";
      response = await fetch(url, {
        method,
        redirect: "follow",
        signal: AbortSignal.timeout(timeoutMs),
        headers: { "User-Agent": "Nova-Resource-Link-Audit/1.0", Range: "bytes=0-0" }
      });
      if (response.body) await response.body.cancel().catch(() => {});
    }
    const result = {
      url,
      status: response.status,
      finalUrl: response.url,
      method,
      category: response.status === 404 || response.status === 410
        ? "broken"
        : response.ok
          ? "live"
          : "restricted_or_unavailable"
    };
    return result;
  } catch (error) {
    return { url, status: null, finalUrl: null, method, category: "restricted_or_unavailable", error: String(error).slice(0, 240) };
  }
}

const files = await walk(root);
const locations = new Map();
for (const file of files) {
  const source = await readFile(file, "utf8");
  const matches = source.match(/https:\/\/[^\s<>"']+/g) || [];
  for (const match of matches) {
    const url = cleanUrl(match);
    if (!url) continue;
    const relative = path.relative(process.cwd(), file);
    if (!locations.has(url)) locations.set(url, []);
    locations.get(url).push(relative);
  }
}

const urls = [...locations.keys()];
const results = new Array(urls.length);
let cursor = 0;
async function worker() {
  while (true) {
    const index = cursor++;
    if (index >= urls.length) return;
    results[index] = { ...(await inspect(urls[index])), sourceFiles: [...new Set(locations.get(urls[index]))] };
  }
}
await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, worker));

const report = {
  generatedAt: new Date().toISOString(),
  scope: "HTTPS references found in Markdown files under lessons/",
  filesScanned: files.length,
  uniqueUrls: urls.length,
  summary: {
    live: results.filter(item => item.category === "live").length,
    broken: results.filter(item => item.category === "broken").length,
    restrictedOrUnavailable: results.filter(item => item.category === "restricted_or_unavailable").length
  },
  results
};

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, JSON.stringify(report, null, 2) + "\n", "utf8");
console.log("Nova resource-link integrity audit");
console.log("Markdown files scanned: " + report.filesScanned);
console.log("Unique HTTPS URLs checked: " + report.uniqueUrls);
console.log("Live: " + report.summary.live);
console.log("Confirmed 404/410: " + report.summary.broken);
console.log("Restricted, rate-limited or network-unverified: " + report.summary.restrictedOrUnavailable);
for (const item of results.filter(value => value.category === "broken")) {
  console.log("BROKEN " + item.status + " " + item.url + " — " + item.sourceFiles.join(", "));
}
console.log("Full machine-readable report: " + reportPath);
