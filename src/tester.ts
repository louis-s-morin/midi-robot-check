import { readFileSync } from "node:fs";
const cfg = readFileSync(process.argv[2] ?? "rules.toml", "utf8");
const paths = cfg.split("\n").filter((l) => l.startsWith("path =")).map((l) => l.split('"')[1] ?? "");
let allowed = 0;
let blocked = 0;
for (const p of paths) {
  if (p.startsWith("/private")) blocked++;
  else allowed++;
}
console.log(`ts=${new Date().toISOString()} allowed=${allowed} blocked=${blocked}`);