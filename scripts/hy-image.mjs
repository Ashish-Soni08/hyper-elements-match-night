#!/usr/bin/env node
// Generate one image with Hy-Image-3.5-preview on GMI Cloud.
//
//   Key: GMI_API_KEY=<your key> in the project's .env (git ignores it),
//        or $env:GMI_API_KEY = "<your key>" in PowerShell. Never commit it.
//   node scripts/hy-image.mjs --prompt prompts/katharina-portrait.txt \
//     --ref https://…/crew-sheet.jpg --size 1920x1080 --out assets/katharina-portrait.png
//
// Flags:
//   --prompt <file>   the prompt, as a text file (required)
//   --ref <url>       a reference image URL; repeat up to 5 times. Must be public (no sign-in).
//   --size <WxH>      output size, e.g. 1920x1080 or 2560x1440 (default: the model picks)
//   --seed <n>        reuse a seed to reproduce a result (default: random)
//   --out <file>      where to save the image (required)
//   --dry-run         print the request without sending it or spending anything
//
// API: https://console.gmicloud.ai — POST /api/v1/ie/requestqueue/apikey/requests.
// The call waits until the image is ready (usually 10–60s); if it comes back still
// queued or processing, the script checks again every 5s for up to 3 minutes.
// Price: $0.024 per image at 2K and below, $0.032 above (sizes over 4,194,304 pixels).

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const API = "https://console.gmicloud.ai/api/v1/ie/requestqueue/apikey/requests";
const MODEL = "hy-image-v3.5-preview";
const SIZES = new Set([
  "1024x1024", "1536x1536", "2048x2048", "1920x1080", "1080x1920", "1536x1152",
  "1152x1536", "2560x1440", "1440x2560", "3840x2160", "2160x3840", "4096x4096",
]);

/** An expected failure: printed as one line, exit code 1, no stack trace. */
class Failure extends Error {}
const fail = (message) => {
  throw new Failure(message);
};

// Reads KEY=value lines from the project's .env (ignored by git). A variable already set
// in the shell wins. Values are never printed.
async function loadDotEnv(path) {
  let text;
  try {
    text = await readFile(path, "utf8");
  } catch {
    return;
  }
  for (const raw of text.replace(/^﻿/, "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq < 1) continue;
    const name = line.slice(0, eq).trim();
    const value = line.slice(eq + 1).trim().replace(/^(["'])(.*)\1$/, "$2");
    if (process.env[name] === undefined || process.env[name] === "") process.env[name] = value;
  }
}

async function main() {
  const { values: args } = parseArgs({
    options: {
      prompt: { type: "string" },
      ref: { type: "string", multiple: true, default: [] },
      size: { type: "string" },
      seed: { type: "string" },
      out: { type: "string" },
      "dry-run": { type: "boolean", default: false },
    },
  });

  if (!args.prompt) fail("--prompt <file> is required");
  if (!args.out) fail("--out <file> is required");
  if (args.ref.length > 5) fail(`at most 5 --ref images (got ${args.ref.length})`);
  for (const url of args.ref) if (!/^https:\/\//.test(url)) fail(`--ref must be a public https URL: ${url}`);
  if (args.size && !SIZES.has(args.size)) fail(`--size must be one of ${[...SIZES].join(", ")}`);
  if (args.seed && !/^\d+$/.test(args.seed)) fail("--seed must be a whole number");

  const prompt = (await readFile(args.prompt, "utf8")).trim();
  if (!prompt) fail(`${args.prompt} is empty`);

  const payload = { prompt };
  if (args.ref.length) payload.image = args.ref;
  if (args.size) payload.size = args.size;
  if (args.seed) payload.seed = Number(args.seed);

  const [w, h] = (args.size ?? "0x0").split("x").map(Number);
  const price = w * h > 4_194_304 ? 0.032 : 0.024;
  console.log(`hy-image: ${MODEL}, ${args.size ?? "auto size"}, ${args.ref.length} reference image(s), about $${price}`);

  if (args["dry-run"]) {
    console.log(JSON.stringify({ model: MODEL, payload }, null, 2));
    return;
  }

  await loadDotEnv(resolve(dirname(fileURLToPath(import.meta.url)), "..", ".env"));
  const key = process.env.GMI_API_KEY;
  if (!key) fail("no GMI_API_KEY: put GMI_API_KEY=<your key> in .env (git ignores it), or set $env:GMI_API_KEY");
  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

  const call = async (url, init) => {
    const res = await fetch(url, { ...init, headers, signal: AbortSignal.timeout(180_000) });
    const text = await res.text();
    if (!res.ok) fail(`HTTP ${res.status} from GMI: ${text.slice(0, 500)}`);
    try {
      return JSON.parse(text);
    } catch {
      return fail(`GMI returned something that isn't JSON: ${text.slice(0, 200)}`);
    }
  };

  const started = Date.now();
  let job = await call(API, { method: "POST", body: JSON.stringify({ model: MODEL, payload }) });
  console.log(`hy-image: request ${job.request_id}, ${job.status}`);

  while (job.status === "queued" || job.status === "processing") {
    if (Date.now() - started > 180_000) fail(`still ${job.status} after 3 minutes; request ${job.request_id}`);
    await new Promise((r) => setTimeout(r, 5_000));
    job = await call(`${API}/${job.request_id}`, { method: "GET" });
  }

  if (job.status !== "success") {
    const reason = job.outcome?.error ?? JSON.stringify(job.outcome ?? {}).slice(0, 500);
    fail(`${job.status}: ${typeof reason === "string" ? reason : JSON.stringify(reason)} (request ${job.request_id})`);
  }

  const media = job.outcome?.media_urls?.[0];
  if (!media?.url) fail(`no image in the response (request ${job.request_id})`);

  const img = await fetch(media.url, { signal: AbortSignal.timeout(120_000) });
  if (!img.ok) fail(`couldn't download the image: HTTP ${img.status}`);
  const out = resolve(args.out);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await img.arrayBuffer()));

  const secs = Math.round((Date.now() - started) / 1000);
  console.log(`hy-image: saved ${args.out} (${media.width}×${media.height}) in ${secs}s`);
  console.log(`hy-image: request ${job.request_id}, provider trace ${job.outcome?.request_id ?? "n/a"}`);
}

// No process.exit(): on Windows, exiting while a web request's connection is still
// closing crashes Node ("Assertion failed … async.c"). Setting exitCode lets it end cleanly.
main().catch((err) => {
  console.error(err instanceof Failure ? `hy-image: ${err.message}` : err);
  process.exitCode = 1;
});
