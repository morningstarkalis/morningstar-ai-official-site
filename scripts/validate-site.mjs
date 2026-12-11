import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const failures = [];
const checks = [];
const fail = (message) => failures.push(message);
const pass = (message) => checks.push(message);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}
const files = await walk(publicDir);
const publicFiles = new Set(files.map(f => "/" + path.relative(publicDir, f).split(path.sep).join("/")));
const htmlFiles = files.filter(f => f.endsWith(".html"));
const htmlByPath = new Map();
for (const file of htmlFiles) {
  htmlByPath.set("/" + path.relative(publicDir, file).split(path.sep).join("/"), await readFile(file, "utf8"));
}
const resolveLocal = (urlPath) => {
  let decoded;
  try { decoded = decodeURIComponent(urlPath); } catch { decoded = urlPath; }
  if (!decoded || decoded === "/") return "/index.html";
  if (decoded.endsWith("/")) return decoded + "index.html";
  return decoded;
};

for (const required of [
  "/index.html", "/creator.html", "/book.html", "/contact.html",
  "/privacy.html", "/terms.html", "/rights.css", "/robots.txt", "/sitemap.xml",
  "/language-20261207-r2.js", "/og-image.svg"
]) {
  if (!publicFiles.has(required)) fail("Missing required public asset: " + required);
}
pass("Required homepage, founder, book, contact, policy, style, language, SEO and robots assets exist.");

const canonicalRequired = new Set([
  "/index.html", "/creator.html", "/book.html", "/contact.html", "/privacy.html", "/terms.html"
]);
for (const [route, html] of htmlByPath) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1]
    ?? html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1];
  if (route !== "/google9cc60a3ad9ff4072.html" && !title) fail(route + " has no title.");
  if (canonicalRequired.has(route) && !canonical) fail(route + " has no canonical URL.");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length) fail(route + " has duplicate IDs: " + [...new Set(duplicates)].join(", "));
  const hrefs = [...html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const href of hrefs) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(href)) continue;
    if (href.startsWith("//")) continue;
    const parsed = new URL(href, "https://site-validation.invalid/");
    const pathname = resolveLocal(parsed.pathname);
    if (pathname.startsWith("/api/")) continue;
    if (!publicFiles.has(pathname)) fail(route + " references missing local asset: " + href + " -> " + pathname);
    if (parsed.hash) {
      const targetHtml = htmlByPath.get(pathname);
      if (targetHtml) {
        const targetId = decodeURIComponent(parsed.hash.slice(1));
        const targetIds = [...targetHtml.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
        if (!targetIds.includes(targetId)) fail(route + " references missing anchor: " + href);
      }
    }
  }
  if (title && canonical) pass(route + " has title and canonical metadata.");
}

if (htmlByPath.has("/creator.html")) {
  const creator = htmlByPath.get("/creator.html");
  if (!creator.includes("陳晨星") || !creator.includes("MorningStar First-Principles Framework")) fail("Founder page is missing creator/framework attribution.");
  if (!creator.includes("VORLYNTA AI 是預備發布工作名稱")) fail("Founder page does not disclose VORLYNTA's prelaunch/trademark status.");
  pass("Founder page preserves attribution and working-name disclosure.");
}
if (htmlByPath.has("/index.html")) {
  const home = htmlByPath.get("/index.html");
  if (!home.includes('href="/creator.html"')) fail("Homepage primary navigation does not link to /creator.html.");
  if (!home.includes("全球商標及近似標識清查尚未完成")) fail("Homepage is missing the trademark working-name notice.");
  if (!home.includes('id="ms-open-auth"') || !home.includes('id="ms-auth" class="ms-hidden"')) fail("Membership portal is not opt-in/hidden initially.");
  if (/refresh\(\);\s*\n\s*\}\)\(\);/.test(home)) fail("Homepage still triggers the membership refresh on initial load.");
  if (home.includes("伺服器端 POST /api/quick-analyze") || home.includes("server-side POST /api/quick-analyze")) fail("Homepage advertises the historical quick-analyze endpoint as active.");
  if (!home.includes("未找到 POST /api/quick-analyze 路由或 GEMINI_API_KEY")) fail("Homepage omits the current-source API correction.");
  pass("Homepage prelaunch notice, founder link, member opt-in and API status assertions passed.");
}
if (htmlByPath.has("/book.html")) {
  const book = htmlByPath.get("/book.html");
  if (!book.includes("https://play.google.com/store/books/details?id=auYxEgAAQBAJ")) fail("Published Google Play Books listing is missing.");
  pass("Published ebook listing remains linked.");
}
for (const policy of ["/privacy.html", "/terms.html"]) {
  const html = htmlByPath.get(policy);
  if (!html || !/DRAFT|草案/.test(html)) fail(policy + " must remain visibly marked as draft.");
}
pass("Privacy and terms pages retain draft status; they are not misrepresented as approved legal notices.");

const sitemap = await readFile(path.join(publicDir, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!locs.length) fail("Sitemap contains no loc entries.");
for (const loc of locs) {
  const u = new URL(loc);
  if (u.hostname !== "morningstar-ai-official-site.morningstarkalis.workers.dev") fail("Unexpected sitemap host: " + loc);
  const pathname = resolveLocal(u.pathname);
  if (!publicFiles.has(pathname)) fail("Sitemap location has no static file: " + loc);
}
const robots = await readFile(path.join(publicDir, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://morningstar-ai-official-site.morningstarkalis.workers.dev/sitemap.xml")) fail("robots.txt has no canonical sitemap directive.");
pass("Sitemap URLs all resolve to tracked public files and robots.txt points to the sitemap.");

assert.equal(failures.length, 0, failures.join("\n"));
console.log("Website validation passed: " + checks.length + " check groups.");
for (const check of checks) console.log("PASS " + check);
