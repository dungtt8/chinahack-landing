#!/usr/bin/env node
// Three-way comparison of content JSON files, per item (items are identified by "key").
//
//   node content-merge.mjs check <base> <mine> <live>
//   node content-merge.mjs merge <base> <mine> <live>
//
//   base  directory with the last committed files (git HEAD)
//   mine  directory with the files you are about to commit / have in your working tree
//   live  directory with the export of what is running on the server
//
// For every item:
//   same        mine == live
//   live-only   the site changed it, you did not   (check: pull needed;  merge: takes the site's version)
//   mine-only   you changed it, the site did not   (kept)
//   conflict    both changed it differently        (kept as yours, reported)
//
// Exit code: 0 nothing to pull, 1 the site has changes you do not have, 2 conflicts.
// `merge` rewrites the files in <mine> with the live-only changes, items sorted by "order".
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const [mode, baseDir, mineDir, liveDir] = process.argv.slice(2);
if (!["check", "merge"].includes(mode) || !baseDir || !mineDir || !liveDir) {
  console.error("Usage: content-merge.mjs check|merge <base-dir> <mine-dir> <live-dir>");
  process.exit(64);
}

const stable = (v) =>
  JSON.stringify(v, (_k, x) =>
    x && typeof x === "object" && !Array.isArray(x)
      ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]]))
      : x
  );
const same = (a, b) => (a === undefined || b === undefined ? a === b : stable(a) === stable(b));
const read = (dir, file) => {
  const path = join(dir, file);
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
};
const byKey = (spec) => new Map((spec?.items ?? []).map((i) => [i.key, i]));
const jsonFiles = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : []);

let liveOnlyCount = 0;
let conflictCount = 0;
const lines = [];

for (const file of jsonFiles(liveDir).sort()) {
  const live = read(liveDir, file);
  const mine = read(mineDir, file);
  if (!mine) {
    lines.push(`  ${file}: the site manages it but you have no such file (ignored)`);
    continue;
  }
  const base = read(baseDir, file);
  const [B, M, L] = [byKey(base), byKey(mine), byKey(live)];
  const keys = [...new Set([...B.keys(), ...M.keys(), ...L.keys()])];

  const result = new Map(M); // starts as yours
  let fileLiveOnly = 0;
  for (const key of keys) {
    const [b, m, l] = [B.get(key), M.get(key), L.get(key)];
    if (same(m, l)) continue;
    if (same(m, b)) {
      liveOnlyCount++;
      fileLiveOnly++;
      lines.push(`  ${file}: "${key}" ${l === undefined ? "was removed" : b === undefined ? "was added" : "was edited"} on the site`);
      if (mode === "merge") l === undefined ? result.delete(key) : result.set(key, l);
    } else if (same(l, b)) {
      // yours only: kept
    } else {
      conflictCount++;
      lines.push(`  ${file}: "${key}" CONFLICT, changed in your commit and on the site (yours is kept)`);
    }
  }

  if (mode === "merge" && fileLiveOnly > 0) {
    let items = [...result.values()];
    if (items.every((i) => Number.isInteger(i.order))) items = items.sort((x, y) => x.order - y.order);
    writeFileSync(join(mineDir, file), JSON.stringify({ ...mine, items }, null, 2) + "\n");
  }
}

if (lines.length) console.log(lines.join("\n"));
if (conflictCount) process.exit(2);
if (mode === "check" && liveOnlyCount) process.exit(1);
