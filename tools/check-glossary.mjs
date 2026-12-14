// Checks the deep-dive glossary: ids, cross-links, aliases that never match, and aliases claimed twice.
// Usage: node tools/check-glossary.mjs [--terms]   (--terms prints how often each entry is linked)
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = {};
const ctx = vm.createContext({ window: win });
for (const f of ["data/text.js", "data/harmony.js", ...fs.readdirSync(path.join(root, "data/glossary")).filter((f) => f.endsWith(".js")).map((f) => "data/glossary/" + f), "js/atlas.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}
const T = win.GOSPEL_TEXT, H = win.HARMONY, parts = win.GLOSSARY_PARTS || [], IMG = win.GLOSSARY_IMAGES || {}, A = win.ATLAS;
const problems = [];
const warn = [];
const E = new Map();
for (const e of parts) {
  if (E.has(e.id)) problems.push(`duplicate id ${e.id}`);
  E.set(e.id, e);
  if (!["person", "group", "place", "thing"].includes(e.type)) problems.push(`${e.id}: bad type ${e.type}`);
  for (const k of ["name", "summary"]) if (!e[k]) problems.push(`${e.id}: missing ${k}`);
}
const xrefs = (s) => Array.from(String(s).matchAll(/\[\[([\w-]+)(?:\|[^\]]+)?\]\]/g), (m) => m[1]);
for (const e of E.values()) {
  const texts = [e.summary, e.debated || "", ...(e.facts || []), ...(e.sections || []).flatMap((s) => s.p || [])];
  for (const t of texts) for (const id of xrefs(t)) if (!E.has(id)) problems.push(`${e.id}: [[${id}]] is not an entry`);
  for (const c of e.connections || []) if (!E.has(c.id)) problems.push(`${e.id}: connection to unknown ${c.id}`);
  if (/<[a-z]/i.test(texts.join(" "))) problems.push(`${e.id}: contains HTML`);
}
for (const id of Object.keys(IMG)) if (!E.has(id)) warn.push(`image for unknown entry ${id}`);
for (const id of Object.keys(A.focus)) if (!E.has(id)) warn.push(`map focus for unknown entry ${id}`);
for (const p of Object.values(A.points)) if (p.term && !E.has(p.term)) warn.push(`map point links unknown entry ${p.term}`);

// Same matching as js/deepdive.js
function scopeTest(s) {
  const m = String(s).trim().match(/^(mt|mk|lk|jn)\s+(\d+)(?:-(\d+))?(?::(\d+)(?:[-–](\d+))?)?$/);
  if (!m) { problems.push(`bad scope "${s}"`); return () => false; }
  const g = m[1], c0 = +m[2], c1 = m[3] ? +m[3] : c0, v0 = m[4] ? +m[4] : null, v1 = m[5] ? +m[5] : v0;
  return (gg, c, v) => gg === g && c >= c0 && c <= c1 && (v0 === null || (v >= v0 && v <= v1));
}
const byText = new Map();
for (const e of E.values()) for (const a of e.aliases || []) {
  const o = typeof a === "string" ? { t: a } : a;
  const ins = [].concat(o.in || []).map(scopeTest), nots = [].concat(o.not || []).map(scopeTest);
  if (!byText.has(o.t)) byText.set(o.t, []);
  byText.get(o.t).push({ id: e.id, hits: 0, ok: (g, c, v) => (!ins.length || ins.some((f) => f(g, c, v))) && !nots.some((f) => f(g, c, v)) });
}
const alts = [...byText.keys()].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]"));
const RX = new RegExp(`(?<![\\p{L}\\p{N}])(${alts.join("|")})(?![\\p{L}\\p{N}])`, "gu");

// Every verse that belongs to some event
const verses = new Map();
const parse = (ref) => { const out = []; let ch = null; ref.split(";").forEach((chunk) => chunk.split(",").forEach((part) => { part = part.trim(); let m = part.match(/^(\d+):(\d+)(?:-(\d+))?$/); if (m) { ch = +m[1]; out.push([ch, +m[2], +(m[3] || m[2])]); return; } m = part.match(/^(\d+)(?:-(\d+))?$/); if (m && ch) out.push([ch, +m[1], +(m[2] || m[1])]); })); return out; };
for (const p of H.pericopes) for (const g of ["mt", "mk", "lk", "jn"].filter((x) => p[x])) for (const [c, a, b] of parse(p[g])) for (let v = a; v <= b; v++) if (T[g][c] && T[g][c][v]) verses.set(`${g} ${c}:${v}`, { g, c, v, s: T[g][c][v].replace(/^[¶♪]+/, ""), p: p.id });

const linked = new Map();
const samples = new Map();
for (const { g, c, v, s, p } of verses.values()) {
  RX.lastIndex = 0;
  let m;
  while ((m = RX.exec(s))) {
    const rules = byText.get(m[1]) || byText.get(m[1].replace(/’/g, "'")) || [];
    const ok = rules.filter((r) => r.ok(g, c, v));
    if (ok.length > 1 && new Set(ok.map((r) => r.id)).size > 1) problems.push(`"${m[1]}" at ${g} ${c}:${v} claimed by ${ok.map((r) => r.id).join(", ")}`);
    if (!ok.length) continue;
    ok[0].hits++;
    const id = ok[0].id;
    if (!linked.has(id)) linked.set(id, new Set());
    linked.get(id).add(p);
    if (!samples.has(id)) samples.set(id, new Map());
    samples.get(id).set(m[1], (samples.get(id).get(m[1]) || 0) + 1);
  }
}
for (const [t, rules] of byText) for (const r of rules) if (!r.hits) warn.push(`alias "${t}" (${r.id}) never matches`);
for (const e of E.values()) if (!linked.has(e.id)) warn.push(`${e.id} is never linked in the text`);

if (process.argv.includes("--terms")) {
  for (const e of [...E.values()].sort((a, b) => a.type.localeCompare(b.type) || a.id.localeCompare(b.id))) {
    const sm = samples.get(e.id);
    console.log(`${e.type.padEnd(6)} ${e.id.padEnd(20)} ${String((linked.get(e.id) || new Set()).size).padStart(3)} events  ${sm ? [...sm].map(([t, n]) => `${t}×${n}`).join(", ") : "—"}`);
  }
}
const byType = {};
for (const e of E.values()) byType[e.type] = (byType[e.type] || 0) + 1;
console.log(`${E.size} entries (${Object.entries(byType).map(([k, v]) => `${v} ${k}`).join(", ")}), ${Object.keys(IMG).length} images`);
warn.forEach((w) => console.log("  note: " + w));
problems.forEach((p) => console.log("  PROBLEM: " + p));
console.log(problems.length ? `${problems.length} problems` : "0 problems");
process.exit(problems.length ? 1 : 0);
