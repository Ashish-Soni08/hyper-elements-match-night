import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const text = await readFile("src/match.ts", "utf8");
const declared = new Map();
for (const match of text.matchAll(/([\w.-]+\.jpg)[`"']?\s*,\s*width:\s*(\d+)\s*,\s*height:\s*(\d+)/g)) {
  declared.set(match[1], { width: Number(match[2]), height: Number(match[3]) });
}

function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("not a jpeg");
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("jpeg has no start-of-frame marker");
}

const problems = [];
const print = text.match(/imagePrint:\s*\{\s*src:\s*"([^"]+)"/);
if (!print || !print[1].startsWith("../assets/")) {
  problems.push(
    'mvp.imagePrint.src must be a "../assets/…" path so the PDF reads the portrait from disk. Point it at the file in assets/.',
  );
}

for (const file of (await readdir("assets")).filter((name) => name.endsWith(".jpg")).sort()) {
  const got = declared.get(file);
  if (!got) {
    problems.push(`assets/${file} has no width and height in src/match.ts. Declare them next to the src that uses this file.`);
    continue;
  }
  const actual = jpegSize(await readFile(join("assets", file)));
  if (actual.width !== got.width || actual.height !== got.height) {
    problems.push(
      `assets/${file} is ${actual.width}×${actual.height} but src/match.ts says ${got.width}×${got.height}. Set width and height to the file.`,
    );
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
