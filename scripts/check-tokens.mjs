/**
 * Best-effort check that component source files reference design tokens
 * instead of hardcoded color values.
 *
 * This script uses only Node.js built-ins. It scans .tsx and .ts files in
 * app/ and components/ and reports any line that looks like a hardcoded
 * color (hex, rgb, rgba, hsl, hsla) outside of comments.
 *
 * TODO: this is a lightweight guardrail; pair it with code review.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const TARGETS = ["app", "components"];
const EXTENSIONS = new Set([".tsx", ".ts"]);

const COLOR_REGEX = /#[0-9a-fA-F]{3,8}\b|rgb\(|rgba\(|hsl\(|hsla\(/;

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(path, files);
    } else if (entry.isFile() && EXTENSIONS.has(entry.name.slice(entry.name.lastIndexOf(".")))) {
      files.push(path);
    }
  }
  return files;
}

const violations = [];

for (const target of TARGETS) {
  const dir = join(ROOT, target);
  try {
    if (!statSync(dir).isDirectory()) continue;
  } catch {
    continue;
  }
  for (const file of walk(dir)) {
    const content = readFileSync(file, "utf-8");
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // Ignore comments and metadata values that cannot reference CSS variables.
      const code = line
        .replace(/\/\/.*/, "")
        .replace(/\/\*[\s\S]*\*\//, "")
        .replace(/themeColor:\s*"[^"]+"/, "");
      if (COLOR_REGEX.test(code)) {
        violations.push(`${relative(ROOT, file)}:${i + 1} ${line.trim()}`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error("Hardcoded color values found in component source:");
  for (const v of violations) {
    console.error(`  ${v}`);
  }
  process.exit(1);
}

console.log("No hardcoded color values found in app/ or components/.");
