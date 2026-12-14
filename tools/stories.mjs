// Shared loader for the node tools: runs the data files in a sandbox and returns the globals.
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const list = (dir) => fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".js")).sort().map((f) => `${dir}/${f}`);

export function load({ glossary = false, atlas = false } = {}) {
  const win = {};
  const ctx = vm.createContext({ window: win });
  const files = ["data/text.js", ...list("data/stories")];
  if (glossary) files.push(...list("data/glossary"));
  if (atlas) files.push("js/atlas.js");
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
  return win;
}
