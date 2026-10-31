import fs from "fs";
import path from "path";

export type Entry = { version: string; date: string; lines: string[] };

const RAW = fs.readFileSync(
  path.join(process.cwd(), "data/CHANGELOG.md"),
  "utf8"
);

export function parseChangelog(): Entry[] {
  const entries: Entry[] = [];
  let cur: Entry | null = null;
  for (const line of RAW.split("\n")) {
    const m = line.match(/^#\s+(v[\d.]+\s*\(([^)]+)\))/);
    if (m) {
      cur = { version: m[1], date: m[2], lines: [] };
      entries.push(cur);
      continue;
    }
    if (cur) cur.lines.push(line);
  }
  return entries;
}
