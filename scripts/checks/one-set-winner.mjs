import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const allow = new Set(["src/match.ts"]);
const roots = ["src", "designs"];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(path);
  }
  return out;
}

const hits = [];
for (const root of roots) {
  for (const file of await walk(root)) {
    const rel = relative(process.cwd(), file);
    if (allow.has(rel)) continue;
    const lines = (await readFile(file, "utf8")).split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes("1 - side")) hits.push(`${rel}:${i + 1}`);
    }
  }
}

if (hits.length) {
  console.error(
    "Who won a set lives in src/match.ts as sideWon(). Use sideWon(set, side) here instead of comparing the two games with `1 - side`.",
  );
  for (const hit of hits) console.error(`  ${hit}`);
  process.exit(1);
}
