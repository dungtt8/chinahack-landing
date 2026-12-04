#!/usr/bin/env node
// Validates wp/content/*.json without WordPress. Meant for CI: run it before deploying.
//   node deploy/wp-landing/wp/validate-content.mjs
// Exits with code 1 and prints every problem found.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "content");
const STATUSES = new Set(["publish", "draft", "pending", "private"]);
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

let files = [];
try {
  files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
} catch {
  console.log("No content directory, nothing to validate.");
}

let total = 0;
const seenByType = {}; // post_type -> Map(key -> file)
for (const file of files) {
  let spec;
  try {
    spec = JSON.parse(readFileSync(join(dir, file), "utf8"));
  } catch (e) {
    fail(file, `invalid JSON (${e.message})`);
    continue;
  }
  if (typeof spec.post_type !== "string" || !spec.post_type) fail(file, 'missing "post_type"');
  if (!Array.isArray(spec.items)) {
    fail(file, '"items" must be an array');
    continue;
  }
  for (const k of ["adopt", "prune"]) {
    if (k in spec && typeof spec[k] !== "boolean") fail(file, `"${k}" must be true or false`);
  }
  if ("legacy_post_types" in spec) {
    const l = spec.legacy_post_types;
    if (!Array.isArray(l) || l.some((t) => typeof t !== "string" || !t || t === spec.post_type)) {
      fail(file, '"legacy_post_types" must be a list of other post type slugs');
    }
  }

  const keys = new Set();
  const seen = (seenByType[spec.post_type] ??= new Map());
  spec.items.forEach((item, i) => {
    const where = `item #${i}${item?.key ? ` (${item.key})` : ""}`;
    total++;
    if (!item || typeof item !== "object") return fail(file, `${where} must be an object`);
    if (typeof item.key !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(item.key)) {
      fail(file, `${where}: "key" must be lowercase letters, digits and dashes`);
    } else if (keys.has(item.key)) {
      fail(file, `${where}: duplicate key`);
    } else {
      keys.add(item.key);
      // Two files managing the same key of the same post type would fight over one post.
      if (seen.has(item.key) && seen.get(item.key) !== file) {
        fail(file, `${where}: key also defined in ${seen.get(item.key)} (same post type "${spec.post_type}")`);
      }
      seen.set(item.key, file);
    }
    if (typeof item.title !== "string" || !item.title.trim()) fail(file, `${where}: missing "title"`);
    if ("status" in item && !STATUSES.has(item.status)) fail(file, `${where}: invalid "status"`);
    if ("order" in item && !Number.isInteger(item.order)) fail(file, `${where}: "order" must be an integer`);
    if ("fields" in item && (typeof item.fields !== "object" || Array.isArray(item.fields))) {
      fail(file, `${where}: "fields" must be an object`);
    }
  });
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${files.length} content file(s), ${total} item(s) valid`);
