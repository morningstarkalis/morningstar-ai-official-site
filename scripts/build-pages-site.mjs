import { copyFile, mkdir, readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const outputRoot = path.join(repositoryRoot, "dist");

// The Pages project hosts only the published v3.1.0 download page.
// It must never publish the repository root or the Worker's internal assets,
// migrations, candidate ZIP chunks, source records, or administrative files.
const allowlistedPages = [
  {
    source: path.join(repositoryRoot, "v3.1.0", "index.html"),
    destination: path.join(outputRoot, "v3.1.0", "index.html"),
  },
];

await rm(outputRoot, { recursive: true, force: true });

for (const page of allowlistedPages) {
  const html = await readFile(page.source, "utf8");

  if (!html.includes("MorningStar Skill v3.1.0")) {
    throw new Error("Expected published v3.1.0 page title/content was not found.");
  }
  if (!html.includes("skills/morningstar-skill-v3.1.0/SKILL.md")) {
    throw new Error("The historical v3.1.0 SKILL.md link is missing.");
  }
  if (!html.includes("/authors-and-cc.html")) {
    throw new Error("The v3.1.0 page must retain the authorship and CC attribution link.");
  }

  await mkdir(path.dirname(page.destination), { recursive: true });
  await copyFile(page.source, page.destination);
}

async function listFiles(directory, prefix = "") {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      found.push(...await listFiles(path.join(directory, entry.name), relative));
    } else {
      found.push(relative);
    }
  }
  return found;
}

const outputFiles = (await listFiles(outputRoot)).sort();
const expectedFiles = ["v3.1.0/index.html"];
if (JSON.stringify(outputFiles) !== JSON.stringify(expectedFiles)) {
  throw new Error("Pages output allow-list mismatch: " + outputFiles.join(", "));
}

console.log("MorningStar Pages allow-list build complete.");
console.log("Published files: " + outputFiles.join(", "));
console.log("Repository internals, migrations, and candidate release parts were excluded.");
