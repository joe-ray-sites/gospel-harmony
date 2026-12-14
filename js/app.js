/* Gospel Harmony — a harmony of the four Gospels, one story at a time.
 * Plain script (no build step, no modules) so it runs straight from file://.
 * Stories come from data/stories/*.js (window.STORIES); the landing page (#/) is the library of stories.
 */
(function () {
  "use strict";

  const T = window.GOSPEL_TEXT;
  const GOS = ["mt", "mk", "lk", "jn"];
  const GN = {
    mt: { name: "Matthew", abbr: "Mt" },
    mk: { name: "Mark", abbr: "Mk" },
    lk: { name: "Luke", abbr: "Lk" },
    jn: { name: "John", abbr: "Jn" },
  };
  const TRANSLATION = "Berean Standard Bible (public domain)";

  // Every story, in the order of Jesus' life; every event, across all stories
  const STORIES = (window.STORIES || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
  STORIES.forEach((st) => {
    st.pericopes.forEach((p, i) => { p.idx = i; p.story = st.id; p.present = GOS.filter((g) => p[g]); });
    st.days.forEach((d, i) => { d.n = i; });
  });
  const storyById = new Map(STORIES.map((st) => [st.id, st]));
  const pById = new Map(STORIES.flatMap((st) => st.pericopes.map((p) => [p.id, p])));

  // The story being read. These are swapped by useStory().
  let H = null, P = [], DAYS = [], byId = new Map(), dayById = new Map();

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mqPhone = window.matchMedia("(max-width: 760px)");
  let DD = null; // deep dives (set up at start)

  /* ───────────────────────── Settings ───────────────────────── */
  const SIZES = [0.94, 1.03, 1.125, 1.24, 1.38];
  const DEFAULTS = { size: 2, theme: "auto", verseNums: true, sources: true, highlight: false, terms: true, hidden: [], split: false, pair: ["mt", "mk"], last: {} };
  let S = Object.assign({}, DEFAULTS);
  try { Object.assign(S, JSON.parse(localStorage.getItem("fw-settings") || "{}")); } catch (e) { /* ignore */ }
  if (!S.last || typeof S.last !== "object") S.last = {};
  if (S.lastId) { if (!S.last.passion && pById.has(S.lastId)) S.last.passion = S.lastId; delete S.lastId; } // older single-story setting
  const save = () => { try { localStorage.setItem("fw-settings", JSON.stringify(S)); } catch (e) { /* ignore */ } };

  const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
  function applySettings() {
    const root = document.documentElement;
    const dark = S.theme === "dark" || (S.theme === "auto" && mqDark.matches);
    root.dataset.theme = dark ? "dark" : "light";
    $('meta[name="theme-color"]').setAttribute("content", dark ? "#16130f" : "#f6f2ea");
    root.style.setProperty("--scale", SIZES[S.size]);
    document.body.classList.toggle("no-vn", !S.verseNums);
    document.body.classList.toggle("no-src", !S.sources);
    document.body.classList.toggle("no-terms", !S.terms);
    $$("#settings [data-set=theme]").forEach((b) => b.classList.toggle("on", b.dataset.val === S.theme));
    $$("#settings input[data-set]").forEach((i) => { i.checked = !!S[i.dataset.set]; });
    $$("input[data-hl]").forEach((i) => { i.checked = S.highlight; });
  }
  mqDark.addEventListener("change", applySettings);

  /* ───────────────────────── Scripture helpers ───────────────────────── */
  // "26:57, 59-68" → [[26,57,57],[26,59,68]];  "15:18-27; 16:1-4" → two chapters
  function parseRef(ref) {
    const out = [];
    let ch = null;
    ref.split(";").forEach((chunk) => {
      chunk.split(",").forEach((part) => {
        part = part.trim();
        if (!part) return;
        let m = part.match(/^(\d+):(\d+)(?:-(\d+))?$/);
        if (m) { ch = +m[1]; out.push([ch, +m[2], +(m[3] || m[2])]); return; }
        m = part.match(/^(\d+)(?:-(\d+))?$/);
        if (m && ch) out.push([ch, +m[1], +(m[2] || m[1])]);
      });
    });
    return out;
  }
  function versesOf(g, ref) {
    const out = [];
    parseRef(ref).forEach(([c, a, b]) => {
      for (let v = a; v <= b; v++) {
        const raw = T[g][c] && T[g][c][v];
        if (raw !== undefined) out.push({ c, v, raw });
      }
    });
    return out;
  }
  const fmtRef = (ref) => ref.replace(/-/g, "–").replace(/\s*;\s*/g, "; ");
  const weaveOf = (p) => p.weave || [[p.present[0], p[p.present[0]]]];

  /* Words that appear in only one account (for "highlight unique wording") */
  const STOP = new Set(
    ("the and a an of to in he him his they them their that this is was were be been for with on at as by it its you your yours i me my mine we us our " +
      "not but so then said says from who whom what all will would shall have had has are there when into out up which one if or do did no also now " +
      "because those these she her hers is am about after before over under upon than very just let may might can could should must how why where " +
      "yet even any some each every himself themselves yourselves itself unto o oh").split(" ").map(norm)
  );
  function norm(w) {
    w = w.toLowerCase().replace(/[’']s$/, "").replace(/[’']/g, "");
    if (w.length > 5) w = w.replace(/(ing|ed)$/, "");
    if (w.length > 3) w = w.replace(/(es|s)$/, "");
    return w;
  }
  function uniqueWords(p, gospels) {
    const res = {};
    if (gospels.length < 2) return res;
    const sets = {};
    gospels.forEach((g) => {
      const set = new Set();
      versesOf(g, p[g]).forEach((x) => (x.raw.match(/[A-Za-z’']+/g) || []).forEach((w) => set.add(norm(w))));
      sets[g] = set;
    });
    gospels.forEach((g) => {
      const others = new Set();
      gospels.forEach((o) => { if (o !== g) sets[o].forEach((w) => others.add(w)); });
      res[g] = new Set(Array.from(sets[g]).filter((w) => w.length > 2 && !STOP.has(w) && !others.has(w)));
    });
    return res;
  }
  function words(s, uniq) {
    if (!uniq) return esc(s);
    return s.split(/([A-Za-z’']+)/).map((t, i) => (i % 2 && uniq.has(norm(t)) ? `<mark class="u">${esc(t)}</mark>` : esc(t))).join("");
  }

  // Text with unique-word marks and deep-dive links. o.link = { g, used } (used: Set, first mention only)
  function richText(s, o, x) {
    if (!o.link || !DD || !DD.ready) return words(s, o.uniq);
    return DD.segment(s, o.link.g, x.c, x.v, o.link.used).map((p) => p.id
      ? `<span class="term" data-term="${p.id}" role="button" tabindex="0">${words(p.t, o.uniq)}</span>`
      : words(p.t, o.uniq)).join("");
  }

  /* Render a run of verses as paragraphs, honoring paragraph (¶) and poetry (♪) marks */
  function renderPassage(verses, o) {
    o = o || {};
    let html = "";
    let open = false;
    let lastC = verses.length ? verses[0].c : null;
    verses.forEach((x, i) => {
      let s = x.raw;
      let para = false;
      let poem = false;
      if (s[0] === "¶") { para = true; s = s.slice(1); }
      if (s[0] === "♪") { poem = true; s = s.slice(1); }
      let label = String(x.v);
      if (i === 0 && o.start) { const k = s.indexOf(o.start); if (k >= 0) s = s.slice(k); label += "b"; }
      if (i === verses.length - 1 && o.end) { const k = s.indexOf(o.end); if (k >= 0) s = s.slice(0, k + o.end.length); label += "a"; }
      if (i === 0 && o.cap) s = s.replace(/^([“‘"(]*)([a-z])/, (m, q, ch) => q + ch.toUpperCase());
      const newCh = x.c !== lastC;
      lastC = x.c;
      const num = `<sup class="vn">${newCh ? x.c + ":" : ""}${label}</sup>`;
      if (poem) {
        if (open) { html += "</p>"; open = false; }
        const lines = s.split("\n").map((l, j) => `<span class="pl">${j === 0 ? num : ""}${richText(l, o, x)}</span>`).join("");
        html += `<p class="poem">${lines}</p>`;
        return;
      }
      if (!open || (para && i > 0)) {
        if (open) html += "</p>";
        html += "<p>";
        open = true;
      }
      html += `<span class="v">${num}${richText(s, o, x).replace(/\n/g, "<br>")}</span> `;
    });
    if (open) html += "</p>";
    return html;
  }

  function segLabel(g, ref, o) {
    let r = fmtRef(ref);
    if (o && (o.start || o.end) && /^\d+:\d+$/.test(ref)) r += (o.start ? "b" : "") + (o.end ? "a" : "");
    return `${GN[g].name} ${r}`;
  }

  /* ───────────────────────── Columns (shared by story + compare) ───────────────────────── */
  function columnsHTML(p, opt) {
    opt = opt || {};
    const full = !!opt.full;
    let shown = full ? GOS.filter((g) => !S.hidden.includes(g)) : p.present.slice();
    if (!shown.length) shown = GOS.slice();
    const present = shown.filter((g) => p[g]);
    const uniq = S.highlight ? uniqueWords(p, present) : {};
    const tabs = present.length > 1
      ? `<div class="tabs" role="tablist">${present.map((g, i) => `<button class="tab g-${g}${i === 0 ? " active" : ""}" data-g="${g}" role="tab">${GN[g].name}</button>`).join("")}</div>`
      : "";
    const cols = shown.map((g) => p[g]
      ? `<section class="col g-${g}" data-g="${g}">
           <header class="col-head"><span class="col-name">${GN[g].name}</span><span class="col-ref">${fmtRef(p[g])}</span></header>
           <div class="col-body">${renderPassage(versesOf(g, p[g]), { uniq: uniq[g], link: { g, used: new Set() } })}</div>
         </section>`
      : `<section class="col absent g-${g}" data-g="${g}" title="Not recorded in ${GN[g].name}"><div class="absent-label">Not in ${GN[g].name}</div></section>`
    ).join("");
    return `<div class="colset">${tabs}<div class="cols">${cols}</div></div>`;
  }

  // Carousel tab ↔ scroll sync (phones)
  function focusColumn(colset, g, smooth) {
    if (!colset) return;
    const cols = $(".cols", colset);
    const col = cols && $(`.col[data-g="${g}"]`, cols);
    if (!col) return;
    cols.scrollTo({ left: col.offsetLeft - cols.offsetLeft, behavior: smooth ? "smooth" : "auto" });
    setActiveTab(colset, g);
  }
  function setActiveTab(colset, g) {
    if (!colset) return;
    $$(".tab", colset).forEach((t) => t.classList.toggle("active", t.dataset.g === g));
    // Inline panels on phones: fit the height to the account being shown
    const cols = $(".cols", colset);
    if (cols && colset.closest(".inline-compare")) {
      const col = mqPhone.matches && $(`.col[data-g="${g}"]`, cols);
      cols.style.height = col ? col.scrollHeight + "px" : "";
    }
  }
  document.addEventListener("scroll", (e) => {
    const el = e.target;
    if (!(el instanceof Element) || !el.classList.contains("cols")) return;
    const cols = $$(".col:not(.absent)", el);
    const x = el.scrollLeft + el.clientWidth / 2;
    const hit = cols.find((c) => c.offsetLeft - el.offsetLeft <= x && c.offsetLeft - el.offsetLeft + c.offsetWidth > x);
    if (hit) setActiveTab(el.closest(".colset"), hit.dataset.g);
  }, true);

  /* ───────────────────────── Story view ───────────────────────── */
  const viewStory = $("#view-story");
  let storyBuilt = false;
  let currentScene = null;

  // The grid of events × Gospels. o.live: cells are buttons that jump to the event (story hero); otherwise a picture (library cards).
  function harmonyMapHTML(st, o) {
    o = o || {};
    const SP = st.pericopes;
    const cell = (p, g) => o.live
      ? `<button class="map-cell${p[g] ? " on" : ""}" data-goto="${p.id}" title="${esc(p.title)}${p[g] ? " — " + GN[g].name + " " + fmtRef(p[g]) : ""}" aria-label="${esc(p.title)}"></button>`
      : `<i class="map-cell${p[g] ? " on" : ""}"></i>`;
    const rows = GOS.map((g) => {
      const n = SP.filter((p) => p[g]).length;
      let cells = "";
      let prevDay = SP[0].day;
      SP.forEach((p) => {
        if (p.day !== prevDay) { cells += '<span class="gap"></span>'; prevDay = p.day; }
        cells += cell(p, g);
      });
      const note = !n && st.absent && st.absent[g] ? `<span class="map-absent">${esc(st.absent[g])}</span>` : "";
      return `<span class="map-label g-${g}${n ? "" : " none"}">${GN[g].abbr}</span><div class="map-row g-${g}${n ? "" : " empty"}">${cells}${note}</div>`;
    }).join("");
    const days = st.days.map((d) => ({ d, n: SP.filter((p) => p.day === d.id).length }))
      .map(({ d, n }, i) => `${i ? '<span class="gap"></span>' : ""}<span style="flex:${n} 1 0" title="${esc(d.label)}">${esc(d.short)}</span>`).join("");
    const head = o.live ? `<div class="map-head"><b>How the accounts fit together</b><span>Each column is one event; each row is a Gospel. Select any to read it.</span></div>` : "";
    return `<div class="map${o.live ? "" : " mini"}"${o.live ? "" : ' aria-hidden="true"'}>${head}
      <div class="map-scroll"><div class="map-grid">${rows}<span></span><div class="map-days">${days}</div></div></div>
    </div>`;
  }

  function sceneHTML(p) {
    const used = new Set();
    const segs = weaveOf(p).map(([g, ref, o]) => {
      o = o || {};
      return `<div class="seg g-${g}"><div class="seg-label">${segLabel(g, ref, o)}</div>
        <div class="seg-text">${renderPassage(versesOf(g, ref), { start: o.start, end: o.end, cap: true, link: { g, used } })}</div></div>`;
    }).join("");

    const multi = p.present.length > 1;
    const chips = p.present.map((g) =>
      multi
        ? `<button class="ref-chip g-${g}" data-compare="${p.id}" data-g="${g}" title="Compare all accounts"><b>${GN[g].name}</b> ${fmtRef(p[g])}</button>`
        : `<span class="ref-chip only g-${g}"><b>${GN[g].name}</b> ${fmtRef(p[g])}</span><span class="only-tag">Only in ${GN[g].name}</span>`
    ).join("");

    let notes = "";
    if ((p.notes && p.notes.length) || p.see) {
      const items = (p.notes || []).map((n) => `<li>${esc(n)}</li>`);
      if (p.see && byId.get(p.see)) items.push(`<li>See also: <button class="see-link" data-goto="${p.see}">${esc(byId.get(p.see).title)}</button></li>`);
      notes = `<aside class="notes"><div class="notes-title">On the accounts</div><ul>${items.join("")}</ul></aside>`;
    }

    const foot = multi
      ? `<div class="scene-foot">
          <button class="compare-btn" data-compare="${p.id}" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="7.5" height="16" rx="1.5"/></svg>
            Compare the ${p.present.length} accounts
            <span class="count">${p.present.map((g) => `<i class="g-${g}"></i>`).join("")}</span>
          </button>
        </div>
        <div class="compare-slot"></div>`
      : "";

    return `<article class="scene" id="s-${p.id}" data-id="${p.id}">
      <header class="scene-head">
        <div class="scene-num">${p.idx + 1} of ${P.length}</div>
        <h3>${esc(p.title)}</h3>
        <div class="witnesses">${chips}</div>
      </header>
      <div class="scene-body"><div class="weave">${segs}</div>${notes}</div>
      ${foot}
    </article>`;
  }

  function buildStory() {
    const legend = GOS.map((g) => {
      const n = P.filter((p) => p[g]).length;
      return `<span class="g-${g}${n ? "" : " none"}">${GN[g].name} <em>${n ? `${n} event${n > 1 ? "s" : ""}` : "not in this story"}</em></span>`;
    }).join("");
    let html = `<div class="story">
      <section class="hero">
        <a class="crumb" href="#/" data-nav="library"><span aria-hidden="true">←</span> All stories</a>
        <div class="eyebrow">${esc(H.era)}</div>
        <h1>${esc(H.title)}</h1>
        <p class="sub">${esc(H.sub)}</p>
        <p class="lede">${esc(H.lede)}</p>
        <div class="legend">${legend}</div>
        ${harmonyMapHTML(H, { live: true })}
        <div class="hero-actions">
          <button class="btn primary" data-goto="${P[0].id}">Begin reading
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>
          <a class="btn" href="${url("compare", H.start)}">Read side by side</a>
        </div>
      </section>
      <div class="story-body">`;
    DAYS.forEach((d) => {
      const ps = P.filter((p) => p.day === d.id);
      if (!ps.length) return;
      const kicker = d.kicker || "";
      html += `<section class="day" id="d-${d.id}" data-day="${d.id}">
        <header class="day-head">
          <div class="day-kicker">${kicker}</div>
          <h2>${esc(d.label)}</h2>
          <p class="day-theme">${esc(d.theme)}</p>
          <p class="day-desc">${esc(d.desc)}</p>
        </header>
        ${ps.map(sceneHTML).join("")}
      </section>`;
    });
    const k = STORIES.indexOf(H);
    const next = STORIES[k + 1] || STORIES[k - 1];
    html += `</div>
      ${next ? `<nav class="story-next">
        <a class="next-card" href="#/${next.id}"><small>${STORIES[k + 1] ? "Next story" : "Another story"}</small><b>${esc(next.title)}</b><span>${esc(next.era)}</span></a>
        <a class="btn" href="#/" data-nav="library">All stories</a>
      </nav>` : ""}
      <footer class="colophon">Scripture text: ${esc(TRANSLATION)}. ${H.colophon}</footer>
    </div>`;
    viewStory.innerHTML = html;
    storyBuilt = true;
    observeStory();
  }

  function toggleInlineCompare(id, focusG) {
    const scene = $(`#s-${id}`);
    if (!scene) return;
    const btn = $(".compare-btn", scene);
    const slot = $(".compare-slot", scene);
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    if (isOpen && !focusG) {
      slot.innerHTML = "";
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    if (!isOpen) {
      slot.innerHTML = inlineCompareHTML(byId.get(id));
      btn.setAttribute("aria-expanded", "true");
    }
    const panel = $(".inline-compare", slot);
    focusColumn($(".colset", panel), focusG || byId.get(id).present[0], isOpen);
    const r = panel.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.75 || r.top < 0) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  function inlineCompareHTML(p) {
    return `<div class="inline-compare">
      <div class="ic-head"><b>All accounts, side by side</b>
        <label class="mini-toggle"><input type="checkbox" data-hl ${S.highlight ? "checked" : ""}> Highlight unique wording</label>
        <a href="${url("compare", p.id)}">Open full view ↗</a></div>
      ${columnsHTML(p)}
    </div>`;
  }
  function refreshInlineCompares() {
    $$(".compare-slot .inline-compare").forEach((panel) => {
      const id = panel.closest(".scene").dataset.id;
      const active = $(".tab.active", panel);
      panel.outerHTML = inlineCompareHTML(byId.get(id));
      if (active) {
        const fresh = $(`#s-${id} .inline-compare .colset`);
        focusColumn(fresh, active.dataset.g, false);
      }
    });
  }

  // Day bar + scroll spy
  function buildDaybar() {
    const bar = $("#daybar");
    bar.innerHTML = DAYS.map((d) => `${d.sep ? '<span class="sep"></span>' : ""}<button data-day="${d.id}" title="${esc(d.label + " — " + d.theme)}">${esc(d.short)}</button>`).join("");
  }
  // Scroll spy: the current event is the last one whose top has crossed the "reading line"
  let scenes = [];
  let spyQueued = false;
  function observeStory() {
    scenes = $$(".scene", viewStory);
    spyCheck();
  }
  function spyCheck() {
    spyQueued = false;
    if (mode !== "story" || !scenes.length) return;
    const line = window.innerHeight * 0.3;
    let lo = 0, hi = scenes.length - 1, found = 0;
    while (lo <= hi) { // scenes are in document order, so binary search on their tops
      const mid = (lo + hi) >> 1;
      if (scenes[mid].getBoundingClientRect().top <= line) { found = mid; lo = mid + 1; } else hi = mid - 1;
    }
    setCurrentScene(scenes[found].dataset.id);
  }
  window.addEventListener("scroll", () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spyCheck); } }, { passive: true });
  let hashTimer;
  function setCurrentScene(id) {
    if (id === currentScene) return;
    currentScene = id;
    const p = byId.get(id);
    $$("#daybar button").forEach((b) => b.classList.toggle("active", b.dataset.day === p.day));
    const active = $("#daybar button.active");
    if (active && mqPhone.matches) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    clearTimeout(hashTimer);
    hashTimer = setTimeout(() => {
      if (mode === "story") history.replaceState(null, "", url("story", id));
      S.last[H.id] = id; save();
    }, 400);
  }
  function updateProgress() {
    if (mode !== "story") return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $(".progress i").style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });

  function scrollToScene(id, smooth) {
    const el = $(`#s-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    currentScene = null;
    setCurrentScene(id);
  }

  /* ───────────────────────── Compare view ───────────────────────── */
  const viewCompare = $("#view-compare");
  let compareBuilt = false;
  let cur = null;

  function indexHTML() {
    return DAYS.map((d) => {
      const ps = P.filter((p) => p.day === d.id);
      return `<div class="ix-day" data-day="${d.id}"><div class="ix-day-head">${esc(d.label)}<span>${esc(d.theme)}</span></div>
        ${ps.map((p) => `<button class="ix-item" data-goto="${p.id}">
          <span class="ix-dots">${GOS.map((g) => `<i class="g-${g}${p[g] ? " on" : ""}"></i>`).join("")}</span>
          <span class="ix-title">${esc(p.title)}</span></button>`).join("")}
      </div>`;
    }).join("");
  }
  function filterIndex(root, q) {
    q = q.trim().toLowerCase();
    $$(".ix-item", root).forEach((b) => { b.hidden = q && !b.textContent.toLowerCase().includes(q); });
    $$(".ix-day", root).forEach((d) => { d.hidden = !$$(".ix-item", d).some((b) => !b.hidden); });
  }

  function buildCompare() {
    viewCompare.innerHTML = `<div class="pv">
      <aside class="pv-index">
        <div class="index-search"><input type="search" placeholder="Search events…" aria-label="Search events"></div>
        <div class="index-list">${indexHTML()}</div>
      </aside>
      <section class="pv-main">
        <header class="pv-head">
          <button class="nav-btn" data-step="-1" aria-label="Previous event"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
          <div class="pv-titles"><div class="pv-kicker"></div><h2></h2></div>
          <button class="nav-btn" data-step="1" aria-label="Next event"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
          <div class="pv-tools">
            <div class="gtoggles">${GOS.map((g) => `<button class="gtoggle g-${g}" data-toggle-g="${g}" title="Show or hide ${GN[g].name}">${GN[g].name}</button>`).join("")}</div>
            <label class="mini-toggle"><input type="checkbox" data-hl> Highlight unique wording</label>
            <a class="link" data-story-link href="#/story">Read in the story →</a>
          </div>
        </header>
        <details class="pv-notes" hidden><summary><b>Notes</b><span></span></summary><ul></ul></details>
        <div class="pv-body"></div>
        <nav class="pv-bottom">
          <button class="icon-btn" data-open-contents aria-label="Contents"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button>
          <button class="nav-btn" data-step="-1" aria-label="Previous event"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
          <span class="count"></span>
          <button class="nav-btn" data-step="1" aria-label="Next event"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
          <button class="split-btn" data-split aria-pressed="false" title="Read two accounts at once, stacked">
            <svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="7.5" rx="1.5"/><rect x="4" y="13.5" width="16" height="7.5" rx="1.5"/></svg>Split</button>
        </nav>
      </section>
    </div>`;
    compareBuilt = true;
    applySettings();
  }

  function splitHTML(p) {
    const present = p.present;
    let [a, b] = S.pair;
    if (!p[a]) a = present.find((g) => g !== b) || present[0];
    if (!p[b] || b === a) b = present.find((g) => g !== a);
    const uniq = S.highlight ? uniqueWords(p, [a, b]) : {};
    const pane = (g, n) => `<section class="pane g-${g}">
      <div class="pane-tabs">${GOS.map((x) => `<button class="g-${x}${x === g ? " active" : ""}" data-pane="${n}" data-g="${x}" ${p[x] ? "" : "disabled"}>${GN[x].name}</button>`).join("")}</div>
      <div class="col-body">${renderPassage(versesOf(g, p[g]), { uniq: uniq[g], link: { g, used: new Set() } })}</div>
    </section>`;
    return `<div class="split">${pane(a, 0)}${pane(b, 1)}</div>`;
  }

  function renderCompare(id) {
    if (!compareBuilt) buildCompare();
    const p = byId.get(id) || byId.get(S.last[H.id]) || P[0];
    const changed = cur !== p.id;
    cur = p.id;
    S.last[H.id] = p.id; save();
    const d = dayById.get(p.day);
    $(".pv-kicker", viewCompare).textContent = `${d.label} · ${d.theme}`;
    $(".pv-titles h2", viewCompare).textContent = p.title;
    $(".pv-bottom .count", viewCompare).textContent = `${p.idx + 1} of ${P.length}`;
    $$("[data-step='-1']", viewCompare).forEach((b) => { b.disabled = p.idx === 0; });
    $$("[data-step='1']", viewCompare).forEach((b) => { b.disabled = p.idx === P.length - 1; });
    $$(".gtoggle", viewCompare).forEach((b) => {
      const g = b.dataset.toggleG;
      b.classList.toggle("off", S.hidden.includes(g));
      b.classList.toggle("missing", !p[g]);
    });
    $("[data-story-link]", viewCompare).setAttribute("href", url("story", p.id));

    const notes = $(".pv-notes", viewCompare);
    const items = (p.notes || []).map((n) => `<li>${esc(n)}</li>`);
    if (p.see && byId.get(p.see)) items.push(`<li>See also: <button class="see-link" data-goto="${p.see}">${esc(byId.get(p.see).title)}</button></li>`);
    if (p.present.length === 1) items.unshift(`<li>This event is recorded only in ${GN[p.present[0]].name}.</li>`);
    notes.hidden = !items.length;
    $("ul", notes).innerHTML = items.join("");
    $("summary span", notes).textContent = items.length ? (p.present.length === 1 ? `Only in ${GN[p.present[0]].name}` : (p.notes || [])[0] || "") : "";

    const useSplit = mqPhone.matches && S.split && p.present.length > 1;
    const splitBtn = $("[data-split]", viewCompare);
    splitBtn.setAttribute("aria-pressed", String(useSplit));
    splitBtn.disabled = p.present.length < 2;
    const body = $(".pv-body", viewCompare);
    const keepTab = $(".tab.active", body);
    body.innerHTML = useSplit ? splitHTML(p) : columnsHTML(p, { full: true });
    if (!changed && keepTab) focusColumn($(".colset", body), keepTab.dataset.g, false);

    $$(".ix-item", viewCompare).forEach((b) => b.classList.toggle("active", b.dataset.goto === p.id));
    $$("#drawer .ix-item").forEach((b) => b.classList.toggle("active", b.dataset.goto === p.id));
    if (changed) {
      const act = $(".pv-index .ix-item.active", viewCompare);
      if (act) act.scrollIntoView({ block: "nearest" });
    }
    history.replaceState(null, "", url("compare", p.id));
  }

  function step(n) {
    const p = byId.get(cur);
    const next = P[Math.max(0, Math.min(P.length - 1, p.idx + n))];
    renderCompare(next.id);
  }

  /* ───────────────────────── Library (landing page) ───────────────────────── */
  const viewLibrary = $("#view-library");
  // Parts of Jesus' life not yet added, shown in their place on the timeline
  // The three acts of the library's timeline; stories name theirs with `act`.
  const ACTS = [
    { id: "beginnings", kicker: "Act I", title: "Beginnings", era: "c. 7 BC – AD 8" },
    { id: "ministry", kicker: "Act II", title: "Ministry", era: "c. AD 27–30",
      note: "About three years. John's Gospel counts three Passovers (John 2:13, 6:4, 11:55); the first three Gospels follow Jesus from Galilee to Jerusalem." },
    { id: "passion", kicker: "Act III", title: "Final Days", era: "c. AD 30" },
  ];
  const LATER = [
    { act: "ministry", order: 30, title: "The Kingdom Comes to Galilee", blurb: "Fishermen called, a day in Capernaum, healings, Levi, the Sabbath, the Twelve chosen" },
    { act: "ministry", order: 40, title: "The Sermon on the Mount", blurb: "Matthew 5–7 beside Luke's Sermon on the Plain" },
    { act: "ministry", order: 50, title: "Parables and Power", blurb: "Parables by the sea, the storm stilled, Jairus' daughter, the Twelve sent out" },
    { act: "ministry", order: 60, title: "“Who Do You Say I Am?”", blurb: "The 5,000 fed, Peter's confession, the Transfiguration" },
    { act: "ministry", order: 70, title: "At the Feasts in Jerusalem", blurb: "Tabernacles, the man born blind, the Good Shepherd" },
    { act: "ministry", order: 80, title: "The Road to Jerusalem", blurb: "The Good Samaritan, the prodigal son, Zacchaeus, Lazarus raised" },
  ];
  function libraryHTML() {
    const pending = LATER.filter((l) => !STORIES.some((st) => st.order === l.order));
    const items = STORIES.map((st) => ({ st, order: st.order || 0, act: st.act }))
      .concat(pending.map((l) => ({ later: l, order: l.order, act: l.act })))
      .sort((a, b) => a.order - b.order);
    // Runs of stories not yet written become one "still to come" card
    const rows = [];
    items.forEach((it) => {
      const prev = rows[rows.length - 1];
      if (it.later && prev && prev.laters && prev.act === it.act) prev.laters.push(it.later);
      else rows.push(it.later ? { laters: [it.later], act: it.act } : it);
    });
    // "Story 2 of 7 · " within an act that has several stories
    const seq = (st) => {
      const inAct = items.filter((x) => x.act === st.act);
      return inAct.length > 1 ? `Story ${inAct.findIndex((x) => x.st === st) + 1} of ${inAct.length} · ` : "";
    };
    const card = (st) => {
      const n = st.pericopes.length;
      const counts = GOS.map((g) => {
        const k = st.pericopes.filter((p) => p[g]).length;
        return `<span class="g-${g}${k ? "" : " none"}" title="${GN[g].name}: ${k ? k + " event" + (k > 1 ? "s" : "") : "not in this story"}"><i></i>${GN[g].abbr} ${k || "—"}</span>`;
      }).join("");
      const last = S.last[st.id] && pById.get(S.last[st.id]);
      const resume = last && last.story === st.id && last.idx > 0
        ? `<a class="lib-resume" href="${url("story", last.id, st)}">Continue: ${esc(last.title)} <span aria-hidden="true">→</span></a>` : "";
      return `<li class="lib-item">
        <span class="lib-dot" aria-hidden="true"></span>
        <article class="lib-card">
          <div class="lib-era">${seq(st)}${esc(st.era)}</div>
          <h2><a class="lib-link" href="#/${st.id}">${esc(st.title)}</a></h2>
          <p class="lib-blurb">${esc(st.blurb)}</p>
          ${harmonyMapHTML(st)}
          <div class="lib-foot">
            <span class="lib-stats"><b>${n} events</b> in ${st.days.length} parts</span>
            <span class="lib-counts">${counts}</span>
          </div>
          <div class="lib-actions">
            <span class="btn primary lib-go">Read the story <span aria-hidden="true">→</span></span>
            <a class="btn lib-side" href="${url("compare", st.start, st)}">Side by side</a>
            ${resume}
          </div>
        </article>
      </li>`;
    };
    const later = (ls) => `<li class="lib-item later">
        <span class="lib-dot" aria-hidden="true"></span>
        <div class="lib-card soon">
          <h2>Still to come <span class="soon-tag">${ls.length} ${ls.length > 1 ? "stories" : "story"}</span></h2>
          <ol class="soon-list">${ls.map((l) => `<li><i>${items.filter((x) => x.act === l.act).findIndex((x) => x.later === l) + 1}</i><b>${esc(l.title)}</b><span>${esc(l.blurb)}</span></li>`).join("")}</ol>
        </div>
      </li>`;
    const actHead = (a) => `<li class="lib-act"><span class="lib-act-mark" aria-hidden="true"></span>
        <div><span class="lib-act-kicker">${esc(a.kicker)} · ${esc(a.era)}</span><h2 class="lib-act-title">${esc(a.title)}</h2>${a.note ? `<p class="lib-act-note">${esc(a.note)}</p>` : ""}</div></li>`;
    let lastAct = null;
    const list = rows.map((r) => {
      let h = "";
      if (r.act !== lastAct) { lastAct = r.act; const a = ACTS.find((x) => x.id === r.act); if (a) h += actHead(a); }
      return h + (r.st ? card(r.st) : later(r.laters));
    }).join("");
    const events = STORIES.reduce((n, st) => n + st.pericopes.length, 0);
    return `<div class="library">
      <section class="lib-hero">
        <img class="lib-logo" src="img/logo-256.png" width="112" height="112" alt="">
        <div class="eyebrow">A Harmony of the Four Gospels</div>
        <h1>Gospel Harmony</h1>
        <p class="sub">Four Gospels, one story.</p>
        <p class="lede">Matthew, Mark, Luke, and John each tell the story of Jesus in their own way. Here their accounts are woven into a single narrative,
          with every account side by side and deep dives on the people, places, and customs along the way. Choose a story to begin.</p>
        <div class="lib-key">${GOS.map((g) => `<span class="g-${g}"><i></i>${GN[g].name}</span>`).join("")}<span class="lib-key-note">${STORIES.length} stories · ${events} events</span></div>
        <a class="btn lib-tl" href="#/timeline">See the whole timeline <span aria-hidden="true">→</span></a>
      </section>
      <ol class="lib-list">${list}</ol>
      <footer class="colophon">Scripture text: ${esc(TRANSLATION)}. In the small maps, each column is one event and each row is a Gospel: a colored mark means that Gospel tells it.</footer>
    </div>`;
  }

  /* ───────────────────────── Timeline (all stories, one vertical track per Gospel) ───────────────────────── */
  const viewTimeline = $("#view-timeline");
  function timelineHTML() {
    const stories = STORIES.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const all = [].concat(...stories.map((st) => st.pericopes));
    const tip = (p) => `${p.title} — ${GOS.filter((g) => p[g]).map((g) => GN[g].abbr + " " + fmtRef(p[g])).join(" · ")}`;
    let html = "";
    stories.forEach((st) => {
      const counts = GOS.map((g) => st.pericopes.filter((p) => p[g]).length);
      const parts = st.days.map((d) => {
        const evs = st.pericopes.filter((p) => p.day === d.id);
        if (!evs.length) return "";
        const rows = evs.map((p) => `<a class="tl-ev" href="${url("story", p.id, st)}" title="${esc(tip(p))}" aria-label="${esc(p.title)}">${GOS.map((g) => `<i class="g-${g}${p[g] ? " on" : ""}"></i>`).join("")}</a>`).join("");
        return `<div class="tl-part"><div class="tl-cells">${rows}</div><span class="tl-plabel" title="${esc(d.label)}">${esc(d.short || d.label)}</span></div>`;
      }).join("");
      html += `<section class="tl-story" id="tl-${st.id}" data-story="${st.id}">
        <div class="tl-parts">${parts}</div>
        <div class="tl-info">
          <div class="tl-era">${esc(st.era)}</div>
          <h3><a href="#/${st.id}">${esc(st.title)}</a></h3>
          <p class="tl-sub">${esc(st.blurb || st.sub || "")}</p>
          <div class="tl-meta"><b>${st.pericopes.length} events</b>${GOS.map((g, k) => `<span class="g-${g}${counts[k] ? "" : " none"}"><i></i>${GN[g].abbr} ${counts[k] || "—"}</span>`).join("")}</div>
          <a class="tl-read" href="#/${st.id}">Read the story <span aria-hidden="true">→</span></a>
        </div>
      </section>`;
    });
    const totals = GOS.map((g) => all.filter((p) => p[g]).length);
    const nav = stories.map((st) => `<a href="#/timeline/${st.id}" data-tl="${st.id}">${esc(st.short || st.title)}</a>`).join("");
    return `<div class="timeline">
      <section class="tl-hero">
        <a class="crumb" href="#/" data-nav="library"><span aria-hidden="true">←</span> All stories</a>
        <h1>Timeline</h1>
        <p class="sub">All ${all.length} events in the four Gospels, from beginning to end.</p>
        <div class="lib-key">${GOS.map((g, k) => `<span class="g-${g}"><i></i>${GN[g].name} <small>${totals[k]}</small></span>`).join("")}</div>
        <p class="tl-how">Each row is one event and each column a Gospel: a colored block means that Gospel tells it. Select any row to read it.</p>
      </section>
      <div class="tl-layout">
        <nav class="tl-nav" aria-label="Stories">${nav}</nav>
        <div class="tl-main">
          <div class="tl-sticky"><span class="tl-head">${GOS.map((g) => `<b class="g-${g}">${GN[g].abbr}</b>`).join("")}</span><span class="tl-now"></span></div>
          ${html}
        </div>
      </div>
    </div>`;
  }
  let tlTick = 0;
  function timelineSpy() {
    if (mode !== "timeline" || tlTick) return;
    tlTick = requestAnimationFrame(() => {
      tlTick = 0;
      const secs = $$(".tl-story", viewTimeline);
      let cur = null;
      for (const s of secs) { if (s.getBoundingClientRect().top < 160) cur = s; else break; }
      const id = cur && cur.dataset.story;
      const st = id && storyById.get(id);
      const now = $(".tl-now", viewTimeline);
      if (now) now.textContent = st ? st.title : "";
      $$(".tl-nav a", viewTimeline).forEach((a) => a.classList.toggle("active", a.dataset.tl === id));
    });
  }
  window.addEventListener("scroll", timelineSpy, { passive: true });

  /* ───────────────────────── Router ───────────────────────── */
  // #/                         the library
  // #/<story>[/<event>]        the story, woven       e.g. #/birth/magi
  // #/<story>/compare[/<event>] side by side
  // #/<story>/guide[/<section>] people & places
  // Older links (#/story/<event>, #/compare/<event>, #/guide) still work: the story is found from the event.
  function url(view, id, st) {
    const sid = (st || H).id;
    if (view === "library") return "#/";
    if (view === "story") return `#/${sid}${id ? "/" + id : ""}`;
    return `#/${sid}/${view}${id ? "/" + id : ""}`;
  }
  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!parts.length) return { view: "library" };
    const [a, b, c] = parts;
    if (a === "timeline") return { view: "timeline", id: b || null };
    if (a === "story" || a === "compare" || a === "guide") {
      const p = pById.get(b);
      const story = p ? p.story : (H && H.id) || "passion";
      return { legacy: true, story, view: a, id: a === "guide" ? b : p ? p.id : null };
    }
    if (storyById.has(a)) {
      if (b === "guide") return { story: a, view: b, id: c || null };
      const id = (b === "compare" ? c : b) || null, view = b === "compare" ? "compare" : "story";
      const p = id && pById.get(id);
      if (p && p.story !== a) return { legacy: true, story: p.story, view, id }; // an event that moved to another story
      return { story: a, view, id };
    }
    if (pById.has(a)) return { legacy: true, story: pById.get(a).story, view: "story", id: a };
    return { view: "library" };
  }

  let mode = null;
  function useStory(id) {
    if (H && H.id === id) return false;
    H = storyById.get(id);
    P = H.pericopes;
    DAYS = H.days;
    byId = new Map(P.map((p) => [p.id, p]));
    dayById = new Map(DAYS.map((d) => [d.id, d]));
    storyBuilt = false; compareBuilt = false; cur = null; scenes = [];
    currentScene = P[0].id;
    viewStory.innerHTML = ""; viewCompare.innerHTML = ""; viewGuide.innerHTML = "";
    $(".index-list", drawer).innerHTML = "";
    $(".index-search input", drawer).value = "";
    buildDaybar();
    $(".brand-text small").textContent = H.short;
    $$(".viewswitch a").forEach((a) => a.setAttribute("href", url(a.dataset.nav)));
    return true;
  }
  function route() {
    const r = parseHash();
    if (r.view === "timeline") {
      setMode("timeline");
      if (!viewTimeline.firstChild) viewTimeline.innerHTML = timelineHTML();
      document.title = "Timeline — Gospel Harmony";
      $(".brand-text small").textContent = "The whole story";
      const sec = r.id && document.getElementById("tl-" + r.id);
      requestAnimationFrame(() => { window.scrollTo(0, sec ? sec.getBoundingClientRect().top + window.scrollY - 100 : 0); timelineSpy(); });
      return;
    }
    if (r.view === "library") {
      setMode("library");
      if (!viewLibrary.firstChild || viewLibrary.dataset.stale) { viewLibrary.innerHTML = libraryHTML(); delete viewLibrary.dataset.stale; }
      document.title = "Gospel Harmony — Four Gospels, one story";
      $(".brand-text small").textContent = "Four Gospels, one story";
      window.scrollTo(0, 0);
      return;
    }
    const switched = useStory(r.story);
    viewLibrary.dataset.stale = "1"; // "continue reading" links change as you read
    document.title = `${H.title} — Gospel Harmony`;
    const id = r.view !== "guide" && r.id && byId.has(r.id) ? r.id : null;
    if (r.legacy) history.replaceState(null, "", url(r.view, r.view === "guide" ? r.id : id));
    if (switched) mode = null; // rebuild the view for the new story
    setMode(r.view);
    if (r.view === "guide") {
      if (!viewGuide.firstChild) viewGuide.innerHTML = DD.guideHTML(H.id);
      const sec = r.id && document.getElementById("g-" + r.id);
      requestAnimationFrame(() => (sec ? sec.scrollIntoView({ block: "start" }) : window.scrollTo(0, 0)));
    } else if (r.view === "compare") {
      renderCompare(id || (currentScene !== P[0].id ? currentScene : null) || S.last[H.id] || H.start);
    } else {
      if (!storyBuilt) buildStory();
      if (id) requestAnimationFrame(() => scrollToScene(id, false));
      else if (switched || prevMode === "library") window.scrollTo(0, 0);
    }
  }
  let prevMode = null;
  function setMode(view) {
    if (mode === view) return;
    prevMode = mode;
    mode = view;
    document.body.classList.toggle("mode-compare", view === "compare");
    document.body.classList.toggle("mode-guide", view === "guide");
    document.body.classList.toggle("mode-library", view === "library" || view === "timeline");
    document.body.classList.toggle("mode-timeline", view === "timeline");
    viewLibrary.hidden = view !== "library";
    viewTimeline.hidden = view !== "timeline";
    viewStory.hidden = view !== "story";
    viewCompare.hidden = view !== "compare";
    viewGuide.hidden = view !== "guide";
    $$(".viewswitch a").forEach((a) => a.classList.toggle("active", a.dataset.nav === view));
    closeOverlays();
    if (DD) DD.close();
    if (view === "story") updateProgress();
  }
  window.addEventListener("hashchange", route);
  const viewGuide = $("#view-guide");

  /* ───────────────────────── Drawer & settings ───────────────────────── */
  const drawer = $("#drawer");
  const scrim = $("#scrim");
  const settings = $("#settings");
  function openDrawer() {
    if (!$(".ix-item", drawer)) $(".index-list", drawer).innerHTML = indexHTML();
    const activeId = mode === "compare" ? cur : currentScene;
    $$(".ix-item", drawer).forEach((b) => b.classList.toggle("active", b.dataset.goto === activeId));
    drawer.hidden = false; scrim.hidden = false;
    const act = $(".ix-item.active", drawer);
    if (act) act.scrollIntoView({ block: "center" });
  }
  function closeOverlays() { drawer.hidden = true; settings.hidden = true; scrim.hidden = true; }

  function goTo(id) {
    closeOverlays();
    if (mode === "guide" || mode === "library") { location.hash = url("story", id); return; }
    if (mode === "compare") renderCompare(id);
    else scrollToScene(id, true);
  }

  /* ───────────────────────── Events ───────────────────────── */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a, [data-goto]");
    if (!t) {
      if (!settings.hidden && !e.target.closest("#settings")) closeOverlays();
      return;
    }
    if (t.matches("[data-nav]")) {
      // Carry the current event across views
      e.preventDefault();
      const nav = t.dataset.nav;
      if (nav === "library") { location.hash = "#/"; if (mode === "library") window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const id = nav === "guide" ? null : nav === "compare" ? (mode === "story" ? currentScene : cur) : (mode === "compare" ? cur : null);
      location.hash = url(nav, id);
      return;
    }
    if (t.id === "btn-contents" || t.matches("[data-open-contents]")) return mode === "library" || mode === "timeline" ? null : openDrawer();
    if (t.id === "btn-settings") {
      const show = settings.hidden;
      closeOverlays();
      settings.hidden = !show;
      return;
    }
    if (t.matches("[data-close]")) return closeOverlays();
    if (t.matches("[data-goto]")) return goTo(t.dataset.goto);
    if (t.matches("[data-compare]")) return toggleInlineCompare(t.dataset.compare, t.classList.contains("ref-chip") ? t.dataset.g : null);
    if (t.matches(".tab")) return focusColumn(t.closest(".colset"), t.dataset.g, true);
    if (t.matches("[data-step]")) return step(+t.dataset.step);
    if (t.matches("[data-toggle-g]")) {
      const g = t.dataset.toggleG;
      S.hidden = S.hidden.includes(g) ? S.hidden.filter((x) => x !== g) : S.hidden.concat(g);
      if (S.hidden.length === GOS.length) S.hidden = [];
      save(); return renderCompare(cur);
    }
    if (t.matches("[data-split]")) { S.split = !S.split; save(); return renderCompare(cur); }
    if (t.matches("[data-pane]")) {
      const n = +t.dataset.pane;
      S.pair[n] = t.dataset.g;
      if (S.pair[0] === S.pair[1]) S.pair[1 - n] = byId.get(cur).present.find((g) => g !== t.dataset.g);
      save(); return renderCompare(cur);
    }
    if (t.matches("#settings [data-set]")) {
      const k = t.dataset.set;
      if (k === "size") S.size = Math.max(0, Math.min(SIZES.length - 1, S.size + +t.dataset.val));
      if (k === "theme") S.theme = t.dataset.val;
      save(); applySettings();
    }
  });
  scrim.addEventListener("click", closeOverlays);

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("input[data-hl]") || t.matches("#settings input[data-set=highlight]")) {
      S.highlight = t.checked; save(); applySettings();
      refreshInlineCompares();
      if (mode === "compare") renderCompare(cur);
      return;
    }
    if (t.matches("#settings input[data-set]")) {
      S[t.dataset.set] = t.checked; save(); applySettings();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.matches(".index-search input")) filterIndex(e.target.closest(".drawer, .pv-index"), e.target.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (DD && DD.close()) return; return closeOverlays(); }
    if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (mode === "compare" && (e.key === "ArrowRight" || e.key === "j")) { e.preventDefault(); step(1); }
    if (mode === "compare" && (e.key === "ArrowLeft" || e.key === "k")) { e.preventDefault(); step(-1); }
    if (e.key === "/" && mode !== "library") {
      const input = mode === "compare" && !mqPhone.matches ? $(".pv-index input", viewCompare) : null;
      e.preventDefault();
      if (input) input.focus(); else { openDrawer(); $("input", drawer).focus(); }
    }
  });

  $("#daybar").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-day]");
    if (!b) return;
    const el = $(`#d-${b.dataset.day}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  mqPhone.addEventListener("change", () => { if (mode === "compare") renderCompare(cur); });

  /* ───────────────────────── Deep dives ───────────────────────── */
  DD = window.makeDeepDive ? window.makeDeepDive({
    esc, P: STORIES.flatMap((st) => st.pericopes), byId: pById, GN, versesOf, stories: STORIES,
    current: () => (mode === "library" ? null : H && H.id),
    goScene: (id) => {
      const p = pById.get(id);
      if (!p) return;
      if (p.story !== H.id || mode === "library") { location.hash = url("story", id, storyById.get(p.story)); return; }
      return mode === "story" ? scrollToScene(id, true) : goTo(id);
    },
    goGuide: (story, sec) => { location.hash = url("guide", sec, storyById.get(story) || H); },
  }) : null;

  /* ───────────────────────── Start ───────────────────────── */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  applySettings();
  route();
})();
