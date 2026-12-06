import assert from "node:assert/strict";
import test from "node:test";
import { matchNight } from "../src/theme.ts";

const channel = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

const linear = (value: number) => {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const [r, g, b] = channel(hex);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
};

const contrast = (a: string, b: string) => {
  const lighter = Math.max(luminance(a), luminance(b));
  const darker = Math.min(luminance(a), luminance(b));
  return (lighter + 0.05) / (darker + 0.05);
};

test("small text on the grey ground uses primaryStrong", () => {
  const { primary, primaryStrong, background } = matchNight.colors;
  assert.ok(
    contrast(primary, background) < 4.5,
    "primary on background is under 4.5:1. Small text on the grey ground uses primaryStrong.",
  );
  assert.ok(
    contrast(primaryStrong, background) >= 4.5,
    "primaryStrong on background must stay at least 4.5:1. That is the blue for small text on the grey ground.",
  );
});

test("text on the night band stays at least 4.5:1", () => {
  const { ink, primaryForeground, onInkMuted, onInkDim } = matchNight.colors;
  for (const color of [primaryForeground, onInkMuted, onInkDim]) {
    assert.ok(contrast(color, ink) >= 4.5, `${color} on ink is under 4.5:1`);
  }
});

test("the email border is the hairline blended onto white", () => {
  const { border, card } = matchNight.colors;
  const parsed = border.match(/^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)$/);
  assert.ok(parsed, "colors.border stays rgba so the web hairline can be translucent");
  const [, red, green, blue, alphaText] = parsed;
  const alpha = Number(alphaText);
  const [baseRed, baseGreen, baseBlue] = channel(card);
  const blend = (ink: number, paper: number) => Math.round(ink * alpha + paper * (1 - alpha));
  const hex = [blend(Number(red), baseRed), blend(Number(green), baseGreen), blend(Number(blue), baseBlue)]
    .map((n) => n.toString(16).padStart(2, "0").toUpperCase())
    .join("");
  assert.equal(
    matchNight.formats.email.colors.border,
    `#${hex}`,
    "formats.email.colors.border must be colors.border blended onto colors.card. Classic Outlook drops the alpha.",
  );
});
