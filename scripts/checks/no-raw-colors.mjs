import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const allow = new Set(["src/theme.ts"]);
const roots = ["src", "designs"];
const color = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b|rgba?\(|hsla?\(/;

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
      if (color.test(lines[i])) hits.push(`${rel}:${i + 1}: ${lines[i].trim()}`);
    }
  }
}

if (hits.length) {
  console.error(
    'Raw color outside src/theme.ts. Add it to matchNight in src/theme.ts and use token("colors.…"), or matchNight.colors.… where a token override needs the value.',
  );
  for (const hit of hits) console.error(`  ${hit}`);
  process.exit(1);
}
