// Validates data/harmony.js against data/text.js.  Run: node tools/check-harmony.mjs [--seams]
import { readFileSync } from "node:fs";
import vm from "node:vm";
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("../data/text.js", import.meta.url), "utf8"), ctx);
vm.runInNewContext(readFileSync(new URL("../data/harmony.js", import.meta.url), "utf8"), ctx);
const T = ctx.window.GOSPEL_TEXT, H = ctx.window.HARMONY;
const showSeams = process.argv.includes("--seams");

function parse(ref) {
  const out = []; let ch = null;
  for (const chunk of ref.split(";")) {
    for (let part of chunk.split(",")) {
      part = part.trim(); if (!part) continue;
      let m = part.match(/^(\d+):(\d+)(?:-(\d+))?$/);
      if (m) { ch = +m[1]; out.push([ch, +m[2], +(m[3] || m[2])]); continue; }
      m = part.match(/^(\d+)(?:-(\d+))?$/);
      if (m && ch) { out.push([ch, +m[1], +(m[2] || m[1])]); continue; }
      throw new Error("bad ref " + ref);
    }
  }
  return out;
}
const verses = (g, ref) => parse(ref).flatMap(([c, a, b]) => { const r = []; for (let v = a; v <= b; v++) r.push(`${c}:${v}`); return r; });
const txt = (g, cv) => { const [c, v] = cv.split(":"); return T[g][c]?.[v]; };
const clean = (s) => s.replace(/^[¶♪]+/, "").replace(/\n/g, " ");

let errors = 0;
const seen = { mt: {}, mk: {}, lk: {}, jn: {} };
const days = new Set(H.days.map((d) => d.id));
const ids = new Set();
for (const p of H.pericopes) {
  if (ids.has(p.id)) { console.log("DUP id", p.id); errors++; } ids.add(p.id);
  if (!days.has(p.day)) { console.log("bad day", p.id); errors++; }
  for (const g of ["mt", "mk", "lk", "jn"]) {
    if (!p[g]) continue;
    for (const cv of verses(g, p[g])) {
      if (seen[g][cv]) { console.log(`OVERLAP ${g} ${cv}: ${seen[g][cv]} & ${p.id}`); errors++; }
      seen[g][cv] = p.id;
    }
  }
  const weave = p.weave || [[["mt", "mk", "lk", "jn"].find((g) => p[g]), p[["mt", "mk", "lk", "jn"].find((g) => p[g])]]];
  let prevEnd = null;
  for (const [g, ref, opts] of weave) {
    if (!p[g]) { console.log(`weave uses ${g} not in ${p.id}`); errors++; continue; }
    const own = new Set(verses(g, p[g]));
    const vs = verses(g, ref).filter((cv) => txt(g, cv) !== undefined);
    for (const cv of vs) if (!own.has(cv)) { console.log(`weave ${g} ${cv} outside ${p.id}`); errors++; }
    if (opts?.start && !clean(txt(g, vs[0])).includes(opts.start)) { console.log(`start not found ${p.id}`); errors++; }
    if (opts?.end && !clean(txt(g, vs.at(-1))).includes(opts.end)) { console.log(`end not found ${p.id}`); errors++; }
    if (showSeams && weave.length > 1) {
      let first = clean(txt(g, vs[0])); if (opts?.start) first = first.slice(first.indexOf(opts.start));
      if (prevEnd) console.log(`  …${prevEnd.slice(-110)}\n  ⇢ [${g} ${vs[0]}] ${first.slice(0, 130)}`);
      let last = clean(txt(g, vs.at(-1))); if (opts?.end) last = last.slice(0, last.indexOf(opts.end) + opts.end.length);
      prevEnd = `[${g} ${vs.at(-1)}] ` + last;
    }
  }
  if (showSeams && weave.length > 1) console.log("── " + p.id + "\n");
}
// coverage of the passion-week range
const RANGE = { mt: [[21, 1], [28, 20]], mk: [[11, 1], [16, 20]], lk: [[19, 28], [24, 53]], jn: [[11, 55], [21, 25]] };
for (const [g, [[c0, v0], [c1, v1]]] of Object.entries(RANGE)) {
  const missing = [];
  for (let c = c0; c <= c1; c++) for (const v of Object.keys(T[g][c]).map(Number)) {
    if ((c === c0 && v < v0) || (c === c1 && v > v1)) continue;
    if (!seen[g][`${c}:${v}`]) missing.push(`${c}:${v}`);
  }
  if (missing.length) { console.log(`UNCOVERED ${g}: ${missing.join(" ")}`); errors++; }
  const absent = Object.keys(seen[g]).filter((cv) => txt(g, cv) === undefined);
  if (absent.length) console.log(`(info) ${g} refs with no text (omitted verses): ${absent.join(" ")}`);
}
console.log(`${H.pericopes.length} events, ${errors} problems`);
