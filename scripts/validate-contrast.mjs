/**
 * Validate WCAG AA contrast ratios for the dark editorial palette defined in
 * styles/globals.css.
 *
 * This script uses only Node.js built-ins. It parses the CSS variables from
 * the :root block, computes relative luminance in sRGB, and checks the
 * contrast ratios used in the design system.
 */

import { readFileSync } from "node:fs";

const CSS_PATH = new URL("../styles/globals.css", import.meta.url);

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  if (normalized.length === 3) {
    const [r, g, b] = normalized.split("").map((c) => parseInt(c + c, 16));
    return { r, g, b };
  }
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return { r, g, b };
}

function relativeLuminance({ r, g, b }) {
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a, b) {
  const l1 = relativeLuminance(hexToRgb(a)) + 0.05;
  const l2 = relativeLuminance(hexToRgb(b)) + 0.05;
  return l1 > l2 ? l1 / l2 : l2 / l1;
}

const css = readFileSync(CSS_PATH, "utf-8");
const rootMatch = css.match(/:root\s*\{([^}]+)\}/);
if (!rootMatch) {
  console.error("Could not find :root block in styles/globals.css");
  process.exit(1);
}

const vars = {};
const varRegex = /--([\w-]+):\s*([^;]+);/g;
let match;
while ((match = varRegex.exec(rootMatch[1])) !== null) {
  vars[match[1]] = match[2].trim();
}

const pairs = [
  { name: "foreground on background", fg: "foreground", bg: "background", min: 4.5 },
  { name: "muted-foreground on muted", fg: "muted-foreground", bg: "muted", min: 4.5 },
  { name: "accent-foreground on accent", fg: "accent-foreground", bg: "accent", min: 4.5 },
  { name: "primary-foreground on primary", fg: "primary-foreground", bg: "primary", min: 4.5 },
  { name: "accent on background (large text/UI)", fg: "accent", bg: "background", min: 3 },
];

let failed = false;
for (const { name, fg, bg, min } of pairs) {
  const ratio = contrast(vars[fg], vars[bg]);
  const pass = ratio >= min;
  const status = pass ? "PASS" : "FAIL";
  console.log(`${status}: ${name} = ${ratio.toFixed(2)}:1 (min ${min}:1)`);
  if (!pass) failed = true;
}

if (failed) {
  process.exit(1);
}

console.log("\nAll checked palette combinations meet WCAG AA.");
