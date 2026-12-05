import { spawnSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "checks");
const files = (await readdir(dir)).filter((name) => name.endsWith(".mjs")).sort();
let failed = 0;
for (const name of files) {
  const result = spawnSync(process.execPath, [join(dir, name)], { stdio: "inherit" });
  if (result.status !== 0) failed += 1;
}
if (failed) process.exit(1);
