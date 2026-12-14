/* Deep dives: links people, places and things in the text to a panel of background, maps and connections.
 * window.makeDeepDive(api) → { ready, segment, open, close, guideHTML, … }.  Data: window.GLOSSARY_PARTS, GLOSSARY_IMAGES, ATLAS.
 */
(function () {
  "use strict";

  window.makeDeepDive = function (api) {
    const { esc, P, byId, GN, versesOf, goScene, stories } = api;
    const storyOf = (pid) => (byId.get(pid) || {}).story;
    const storyTitle = (sid) => ((stories || []).find((st) => st.id === sid) || {}).title || "";
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const IMG = window.GLOSSARY_IMAGES || {};
    const A = window.ATLAS;

    /* ───────────── Entries ───────────── */
    const E = new Map();
    (window.GLOSSARY_PARTS || []).forEach((e) => { if (e && e.id && !E.has(e.id)) E.set(e.id, e); });
    const ready = E.size > 0;
    const TYPE = {
      person: { label: "Person", plural: "People" },
      group: { label: "Group", plural: "Groups" },
      place: { label: "Place", plural: "Places" },
      thing: { label: "Custom & object", plural: "Customs & objects" },
    };

    /* ───────────── Matching ───────────── */
    // scope "jn 12" | "jn 12-13" | "mk 15:43" | "mt 27:52-53" → test(g, c, v)
    function scopeTest(s) {
      const m = String(s).trim().match(/^(mt|mk|lk|jn)\s+(\d+)(?:-(\d+))?(?::(\d+)(?:[-–](\d+))?)?$/);
      if (!m) return () => false;
      const g = m[1], c0 = +m[2], c1 = m[3] ? +m[3] : c0, v0 = m[4] ? +m[4] : null, v1 = m[5] ? +m[5] : v0;
      return (gg, c, v) => gg === g && c >= c0 && c <= c1 && (v0 === null || (v >= v0 && v <= v1));
    }
    const byText = new Map();
    E.forEach((e) => (e.aliases || []).forEach((a) => {
      const o = typeof a === "string" ? { t: a } : a;
      if (!o || !o.t) return;
      const ins = [].concat(o.in || []).map(scopeTest);
      const nots = [].concat(o.not || []).map(scopeTest);
      const rule = { id: e.id, ok: (g, c, v) => (!ins.length || ins.some((f) => f(g, c, v))) && !nots.some((f) => f(g, c, v)) };
      if (!byText.has(o.t)) byText.set(o.t, []);
      byText.get(o.t).push(rule);
    }));
    const alts = Array.from(byText.keys()).sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]"));
    const RX = alts.length ? new RegExp(`(?<![\\p{L}\\p{N}])(${alts.join("|")})(?![\\p{L}\\p{N}])`, "gu") : null;
    const ruleFor = (t) => byText.get(t) || byText.get(t.replace(/’/g, "'")) || byText.get(t.replace(/'/g, "’"));

    // Split text into [{t}, {t, id}] pieces. `used` (a Set) limits each entry to its first mention.
    function segment(text, g, c, v, used) {
      if (!RX) return [{ t: text }];
      const out = [];
      let last = 0;
      RX.lastIndex = 0;
      let m;
      while ((m = RX.exec(text))) {
        const rules = ruleFor(m[1]) || [];
        const r = rules.find((x) => x.ok(g, c, v));
        if (!r || (used && used.has(r.id))) continue;
        if (used) used.add(r.id);
        if (m.index > last) out.push({ t: text.slice(last, m.index) });
        out.push({ t: m[1], id: r.id });
        last = m.index + m[1].length;
      }
      if (last < text.length) out.push({ t: text.slice(last) });
      return out;
    }

    /* ───────────── Indexes: where each entry appears; which event holds a verse ───────────── */
    let appears = null;
    const verseHome = new Map();
    P.forEach((p) => p.present.forEach((g) => versesOf(g, p[g]).forEach((x) => {
      const k = `${g} ${x.c}:${x.v}`;
      if (!verseHome.has(k)) verseHome.set(k, p.id);
    })));
    function appearsIn(id) {
      if (!appears) {
        appears = new Map();
        P.forEach((p) => {
          const seen = new Set();
          p.present.forEach((g) => versesOf(g, p[g]).forEach((x) => {
            segment(x.raw.replace(/^[¶♪]+/, ""), g, x.c, x.v, null).forEach((s) => { if (s.id) seen.add(s.id); });
          }));
          seen.forEach((k) => { if (!appears.has(k)) appears.set(k, []); appears.get(k).push(p.id); });
        });
      }
      return appears.get(id) || [];
    }
    const BOOK = { Matthew: "mt", Mark: "mk", Luke: "lk", John: "jn" };
    function refHome(ref) {
      const m = String(ref).match(/^(Matthew|Mark|Luke|John)\s+(\d+):(\d+)/);
      return m ? verseHome.get(`${BOOK[m[1]]} ${+m[2]}:${+m[3]}`) || null : null;
    }

    /* ───────────── Rich text: [[id]] and [[id|text]] cross-links ───────────── */
    function rich(s) {
      return esc(s).replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (m, id, label) => {
        const e = E.get(id);
        const text = label || (e ? e.name : id);
        return e ? `<button class="xref" data-term="${id}">${text}</button>` : text;
      });
    }
    const nameOf = (id) => (E.get(id) ? E.get(id).name : id);

    /* ───────────── Panel ───────────── */
    document.body.insertAdjacentHTML("beforeend", `
      <div class="dive-scrim" hidden></div>
      <aside class="dive" id="dive" role="dialog" aria-labelledby="dive-title" hidden>
        <div class="dive-bar">
          <span class="dive-grip" aria-hidden="true"></span>
          <button class="icon-btn dive-back" aria-label="Back" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <span class="dive-crumb"></span>
          <button class="icon-btn dive-close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
        <div class="dive-scroll"></div>
      </aside>
      <div class="dive-peek" hidden></div>`);
    const panel = $("#dive");
    const scroller = $(".dive-scroll", panel);
    const dscrim = $(".dive-scrim");
    const peek = $(".dive-peek");
    let stack = [];
    let current = null;
    const phone = () => window.matchMedia("(max-width: 760px)").matches;
    const panelWidth = () => (phone() ? window.innerWidth : Math.min(440, window.innerWidth));

    function open(id, opts) {
      const e = E.get(id);
      if (!e) return;
      opts = opts || {};
      if (opts.push && current && current !== id) stack.push({ id: current, y: scroller.scrollTop });
      if (!opts.push && !opts.back) stack = [];
      current = id;
      scroller.innerHTML = entryHTML(e);
      scroller.scrollTop = opts.y || 0;
      $(".dive-back", panel).hidden = !stack.length;
      $(".dive-crumb", panel).textContent = stack.length ? "Back to " + nameOf(stack[stack.length - 1].id) : "Deep dive";
      panel.dataset.type = e.type;
      const wasHidden = panel.hidden;
      panel.hidden = false;
      dscrim.hidden = !phone();
      document.body.classList.add("dive-open");
      hidePeek();
      $$(".term.on").forEach((t) => t.classList.remove("on"));
      if (opts.from) opts.from.classList.add("on");
      if (wasHidden) requestAnimationFrame(() => panel.classList.add("in"));
      if (!opts.keepFocus) $(".dive-close", panel).focus({ preventScroll: true });
    }
    function close() {
      if (panel.hidden) return false;
      panel.classList.remove("in");
      panel.hidden = true;
      dscrim.hidden = true;
      document.body.classList.remove("dive-open");
      $$(".term.on").forEach((t) => t.classList.remove("on"));
      stack = []; current = null;
      return true;
    }
    function back() {
      const prev = stack.pop();
      if (prev) open(prev.id, { back: true, y: prev.y });
    }
    $(".dive-close", panel).addEventListener("click", close);
    $(".dive-back", panel).addEventListener("click", back);
    dscrim.addEventListener("click", close);

    // Swipe the sheet down to close (phones)
    let drag = null;
    $(".dive-bar", panel).addEventListener("touchstart", (ev) => { drag = { y: ev.touches[0].clientY, dy: 0 }; panel.style.transition = "none"; }, { passive: true });
    $(".dive-bar", panel).addEventListener("touchmove", (ev) => {
      if (!drag) return;
      drag.dy = Math.max(0, ev.touches[0].clientY - drag.y);
      panel.style.transform = `translateY(${drag.dy}px)`;
    }, { passive: true });
    $(".dive-bar", panel).addEventListener("touchend", () => {
      if (!drag) return;
      panel.style.transition = ""; panel.style.transform = "";
      if (drag.dy > 90) close();
      drag = null;
    });

    /* ───────────── Entry content ───────────── */
    function figureHTML(id) {
      const im = IMG[id];
      if (!im) return "";
      return `<figure class="dive-fig">
        <a href="${esc(im.page)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.alt || "")}" loading="lazy" onerror="this.closest('figure').remove()"></a>
        <figcaption>${esc(im.caption || "")} <span class="credit">${esc(im.credit || "")}${im.license ? " · " + esc(im.license) : ""} · <a href="${esc(im.page)}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption>
      </figure>`;
    }
    function mapHTML(id, px) {
      const fo = A && A.focus[id];
      if (!fo) return "";
      const svg = A.svg(fo.map, { points: fo.points, journeys: fo.journeys, steps: fo.steps, highlight: [pointFor(id, fo.map)].concat(fo.highlight || []), px: px || panelWidth(), label: `Map: ${nameOf(id)}` });
      const steps = (fo.steps || []).map(([j, i]) => ({ j, i, s: A.journeys[j].steps[i] }));
      const legend = steps.length
        ? `<ol class="map-steps">${steps.map(({ j, i, s }) => `<li><span class="n">${i + 1}</span><span class="t">${s.time ? `<b>${esc(s.time)}</b> ` : ""}${esc(s.label)}</span>${byId.has(s.scene) ? `<button class="go" data-goto-scene="${s.scene}">Read</button>` : ""}</li>`).join("")}</ol>`
        : "";
      const alt = (fo.journeys || []).includes("dolorosa") ? `<p class="map-note"><i class="dash"></i> Dashed: the traditional Via Dolorosa, from the Antonia Fortress. Hollow dot: a site favored by tradition rather than by most historians.</p>`
        : (fo.journeys || []).includes("magi") ? `<p class="map-note"><i class="dash"></i> Dashed: the magi’s journey. Matthew says only that they came “from the east.”</p>` : "";
      return `<div class="dive-map">${svg}${legend}${alt}</div>`;
    }
    function pointFor(id, map) {
      const on = (k) => !map || A.points[k].map === map;
      if (A.points[id] && on(id)) return id;
      const k = Object.keys(A.points).find((p) => A.points[p].term === id && on(p));
      return k || null;
    }
    function connectionsHTML(e) {
      const cs = (e.connections || []).filter((c) => E.has(c.id));
      if (!cs.length) return "";
      const card = (c) => {
        const o = E.get(c.id);
        return `<li><button class="conn-card" data-term="${c.id}"><span class="av t-${o.type}">${esc(initials(o.name))}</span><span class="who"><b>${esc(o.name)}</b><small>${esc(c.label)}</small></span></button></li>`;
      };
      const N = 5;
      const more = cs.length > N + 1
        ? `<details class="conn-more"><summary>${cs.length - N} more connections</summary><ul class="conn">${cs.slice(N).map(card).join("")}</ul></details>`
        : "";
      return `<section class="dive-sec"><h3>Connections</h3><ul class="conn">${(more ? cs.slice(0, N) : cs).map(card).join("")}</ul>${more}</section>`;
    }
    const initials = (n) => n.replace(/^(the|The)\s+/, "").split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("") || n[0];
    function entryHTML(e) {
      const t = TYPE[e.type] || TYPE.thing;
      const sections = (e.sections || []).map((s) => `<section class="dive-sec"><h3>${esc(s.h)}</h3>${(s.p || []).map((p) => `<p>${rich(p)}</p>`).join("")}</section>`).join("");
      const facts = (e.facts || []).length ? `<section class="dive-sec facts"><h3>Worth knowing</h3><ul>${e.facts.map((f) => `<li>${rich(f)}</li>`).join("")}</ul></section>` : "";
      const debated = e.debated ? `<div class="dive-debate"><b>Scholars differ</b><p>${rich(e.debated)}</p></div>` : "";
      const refs = (e.refs || []).length ? `<section class="dive-sec"><h3>Key passages</h3><div class="refs">${e.refs.map((r) => {
        const home = refHome(r);
        return home ? `<button class="ref" data-goto-scene="${home}">${esc(r)}</button>` : `<span class="ref">${esc(r)}</span>`;
      }).join("")}</div></section>` : "";
      const ap = appearsIn(e.id);
      // Grouped by story, the one being read first
      const cur = api.current && api.current();
      const groups = (stories || []).map((st) => ({ st, ids: ap.filter((pid) => storyOf(pid) === st.id) })).filter((g) => g.ids.length)
        .sort((a, b) => (b.st.id === cur) - (a.st.id === cur));
      const evs = (ids) => `<div class="refs">${ids.map((pid) => `<button class="ref ev" data-goto-scene="${pid}">${esc(byId.get(pid).title)}</button>`).join("")}</div>`;
      const appearsH = !ap.length ? ""
        : groups.length === 1
          ? `<section class="dive-sec"><h3>In ${esc(groups[0].st.title)} <small>${ap.length} event${ap.length > 1 ? "s" : ""}</small></h3>${evs(ap)}</section>`
          : `<section class="dive-sec"><h3>In the stories <small>${ap.length} events</small></h3>${groups.map((g) => `<h4 class="ap-story">${esc(g.st.title)} <small>${g.ids.length}</small></h4>${evs(g.ids)}`).join("")}</section>`;
      const head = `<header class="dive-head t-${e.type}">
          <div class="dive-kind">${esc(t.label)}</div>
          <h2 id="dive-title">${esc(e.name)}</h2>
          ${e.role ? `<div class="dive-role">${esc(e.role)}</div>` : ""}
        </header>
        <p class="dive-lead">${rich(e.summary || "")}</p>`;
      const fig = figureHTML(e.id);
      const map = mapHTML(e.id);
      const mapBlock = map ? `<section class="dive-sec"><h3>${e.type === "place" ? "On the map" : "Where it happened"}</h3>${map}</section>` : "";
      const ps = powerStoryFor(e.id);
      const powerLink = ps ? `<button class="power-link" data-guide="${ps}/power">See how ${esc(e.name)} fits among those who held power${ps !== (api.current && api.current()) ? ` in ${esc(storyTitle(ps))}` : ""} <span aria-hidden="true">→</span></button>` : "";
      if (e.type === "place") return head + mapBlock + fig + debated + sections + connectionsHTML(e) + facts + refs + appearsH;
      if (e.type === "thing") return head + fig + debated + sections + facts + mapBlock + refs + appearsH;
      return head + fig + connectionsHTML(e) + powerLink + debated + sections + mapBlock + facts + refs + appearsH;
    }

    /* ───────────── Hover preview (mouse only) ───────────── */
    let peekTimer = null;
    function showPeek(el) {
      const e = E.get(el.dataset.term);
      if (!e || !panel.hidden && current === e.id) return;
      peek.innerHTML = `<div class="pk-kind">${esc((TYPE[e.type] || TYPE.thing).label)}</div><b>${esc(e.name)}</b>${e.role ? `<small>${esc(e.role)}</small>` : ""}<p>${esc(String(e.summary || "").replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (m, id, l) => l || nameOf(id)))}</p><span class="pk-more">Select to read more</span>`;
      peek.hidden = false;
      const r = el.getBoundingClientRect();
      const w = Math.min(320, window.innerWidth - 24);
      peek.style.width = w + "px";
      let x = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2));
      let y = r.bottom + 8;
      const h = peek.offsetHeight;
      if (y + h > window.innerHeight - 12) y = r.top - h - 8;
      peek.style.left = x + "px"; peek.style.top = y + "px";
    }
    function hidePeek() { clearTimeout(peekTimer); peek.hidden = true; }
    document.addEventListener("mouseover", (ev) => {
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const t = ev.target.closest && ev.target.closest(".term");
      if (!t) return;
      clearTimeout(peekTimer);
      peekTimer = setTimeout(() => showPeek(t), 380);
    });
    document.addEventListener("mouseout", (ev) => {
      const t = ev.target.closest && ev.target.closest(".term");
      if (t && !(ev.relatedTarget && t.contains(ev.relatedTarget))) hidePeek();
    });
    window.addEventListener("scroll", hidePeek, { passive: true });

    /* ───────────── Who held power (diagram) ───────────── */
    const POWER_PASSION = [
      { key: "rome", title: "Rome", sub: "The occupying power", nodes: [
        { id: "caesar", note: "Emperor Tiberius, AD 14–37" },
        { arrow: "appointed" },
        { id: "pilate", note: "Prefect of Judea, AD 26–36", key: true },
        { arrow: "commanded" },
        { id: "roman-soldiers", note: "Auxiliary troops", also: ["centurion"] },
      ] },
      { key: "herod", title: "Herod’s house", sub: "Client rulers under Rome", nodes: [
        { id: "herod-antipas", note: "Tetrarch of Galilee & Perea, 4 BC–AD 39", key: true },
        { arrow: "backed by" },
        { id: "herodians", note: "His supporters" },
      ] },
      { key: "temple", title: "Temple & council", sub: "Jewish self-rule, by Rome’s leave", nodes: [
        { id: "annas", note: "High priest AD 6–15; patriarch of the ruling family", key: true },
        { arrow: "father-in-law of" },
        { id: "caiaphas", note: "High priest AD 18–36", key: true },
        { arrow: "presided over" },
        { id: "sanhedrin", note: "The ruling council", also: ["chief-priests", "elders", "scribes"] },
        { arrow: "included" },
        { id: "sadducees", also: ["pharisees", "joseph-arimathea", "nicodemus"] },
      ] },
    ];
    const LINKS_PASSION = [
      { a: "caiaphas", b: "pilate", text: "Worked side by side for ten years; Caiaphas needed Rome to carry out an execution (John 18:31), and Pilate needed the priests to keep the peace." },
      { a: "pilate", b: "herod-antipas", text: "Rivals — until Pilate sent Jesus to Herod. “That day Herod and Pilate became friends” (Luke 23:12)." },
      { a: "annas", b: "caiaphas", text: "Annas, five of his sons and his son-in-law Caiaphas all held the high priesthood; Jesus was taken to Annas first (John 18:13)." },
      { a: "judas", b: "chief-priests", text: "Judas went to the chief priests and agreed to hand Jesus over for thirty pieces of silver." },
      { a: "joseph-arimathea", b: "sanhedrin", text: "A council member who “had not consented to their decision” (Luke 23:51) — he buried Jesus, with Nicodemus." },
    ];
    const POWER_BIRTH = [
      { key: "rome", title: "Rome", sub: "The empire", nodes: [
        { id: "augustus", note: "First emperor, 27 BC–AD 14", key: true },
        { arrow: "appointed" },
        { id: "quirinius", note: "Governor of Syria; ran the census of AD 6" },
      ] },
      { key: "herod", title: "Herod’s house", sub: "Client kings under Rome", nodes: [
        { id: "herod-great", note: "King of Judea, 37–4 BC", key: true },
        { arrow: "succeeded by his sons" },
        { id: "archelaus", note: "Ethnarch of Judea, 4 BC–AD 6", also: ["herod-antipas"] },
      ] },
      { key: "temple", title: "Temple & Law", sub: "Priests and teachers", nodes: [
        { id: "chief-priests", note: "Consulted by Herod about the Messiah", also: ["scribes"], key: true },
        { arrow: "served alongside" },
        { id: "zechariah", note: "A village priest of the division of Abijah", also: ["simeon", "anna"] },
      ] },
    ];
    const LINKS_BIRTH = [
      { a: "augustus", b: "herod-great", text: "Augustus confirmed Herod as king of Judea, and after Herod’s death divided his kingdom among three of his sons." },
      { a: "augustus", b: "quirinius", text: "Luke dates the census by a decree of Augustus, taken “while Quirinius was governor of Syria” (Luke 2:1–2)." },
      { a: "herod-great", b: "chief-priests", text: "Herod asked the chief priests and scribes where the Messiah would be born; they answered from Micah: Bethlehem (Matthew 2:4–6)." },
      { a: "herod-great", b: "magi", text: "Herod met the magi secretly and sent them to Bethlehem to find the child. When they did not return, he ordered the killing of its boys (Matthew 2:7–16)." },
      { a: "archelaus", b: "joseph", text: "Hearing that Archelaus ruled Judea, Joseph was afraid to go there and settled in Nazareth in Galilee instead (Matthew 2:22–23)." },
    ];
    // Luke 3:1–2 names the rulers when John began to preach
    const POWER_FORERUNNER = [
      { key: "rome", title: "Rome", sub: "The empire", nodes: [
        { id: "caesar", note: "Emperor Tiberius, AD 14–37", key: true },
        { arrow: "appointed" },
        { id: "pilate", note: "Prefect of Judea, AD 26–36" },
      ] },
      { key: "herod", title: "Herod’s sons & neighbors", sub: "Client rulers under Rome", nodes: [
        { id: "herod-antipas", note: "Tetrarch of Galilee & Perea, 4 BC–AD 39", key: true, also: ["herodias"] },
        { arrow: "brother of" },
        { id: "philip-tetrarch", note: "Tetrarch of Iturea & Trachonitis, 4 BC–AD 34", also: ["lysanias"] },
      ] },
      { key: "temple", title: "Temple & council", sub: "Jewish self-rule, by Rome’s leave", nodes: [
        { id: "annas", note: "High priest AD 6–15; head of the priestly family", key: true },
        { arrow: "father-in-law of" },
        { id: "caiaphas", note: "High priest AD 18–36", key: true },
        { arrow: "sent to question John" },
        { id: "levites", note: "Priests and Levites from Jerusalem", also: ["pharisees", "sadducees"] },
      ] },
    ];
    const LINKS_FORERUNNER = [
      { a: "caesar", b: "pilate", text: "Luke dates the word of God coming to John by Tiberius’ fifteenth year and Pilate’s governorship (Luke 3:1)." },
      { a: "herod-antipas", b: "john-baptist", text: "John rebuked Herod over Herodias, his brother’s wife, and Herod locked him in prison (Luke 3:19–20)." },
      { a: "levites", b: "john-baptist", text: "The Jerusalem authorities sent priests and Levites to ask John who he was: the Christ, Elijah, or the Prophet? (John 1:19–28)." },
      { a: "pharisees", b: "john-baptist", text: "When Pharisees and Sadducees came for his baptism, John called them a “brood of vipers” (Matthew 3:7)." },
      { a: "nicodemus", b: "pharisees", text: "Nicodemus, a Pharisee and “a ruler of the Jews,” came to Jesus by night (John 3:1–2)." },
    ];
    const POWER_GALILEE = [
      { key: "herod", title: "Herod’s Galilee", sub: "Ruled for Rome by a son of Herod", nodes: [
        { id: "herod-antipas", note: "Tetrarch of Galilee & Perea, 4 BC–AD 39", key: true },
        { arrow: "taxed through" },
        { id: "tax-collectors", note: "Toll collectors such as Levi at Capernaum", also: ["levi"] },
      ] },
      { key: "temple", title: "Teachers of the Law", sub: "Popular religious leaders", nodes: [
        { id: "pharisees", note: "A lay movement devoted to keeping the Law in daily life", key: true, also: ["scribes"] },
        { arrow: "plotted with" },
        { id: "herodians", note: "Supporters of Herod’s family (Mark 3:6)" },
      ] },
      { key: "rome", title: "Jerusalem", sub: "The temple and its leaders", nodes: [
        { id: "sanhedrin", note: "Sent observers to Galilee (Luke 5:17); in John 5 they seek to kill Jesus", key: true, also: ["chief-priests"] },
      ] },
    ];
    const LINKS_GALILEE = [
      { a: "pharisees", b: "herodians", text: "After the healing of the withered hand, the Pharisees went out and plotted with the Herodians how to destroy Jesus (Mark 3:6) — rivals made allies." },
      { a: "pharisees", b: "tax-collectors", text: "“Why does He eat with tax collectors and sinners?” Jesus’ table at Levi’s house scandalized those who kept themselves apart (Mark 2:16)." },
      { a: "scribes", b: "sanhedrin", text: "Pharisees and teachers of the law came from every village of Galilee and Judea, and from Jerusalem, to hear Jesus (Luke 5:17)." },
    ];
    const POWER_PARABLES = [
      { key: "herod", title: "Herod’s court", sub: "Tiberias and the fortress of Machaerus", nodes: [
        { id: "herod-antipas", note: "Tetrarch of Galilee & Perea; Mark calls him “King Herod”", key: true },
        { arrow: "married" },
        { id: "herodias", note: "Held a grudge against John", also: ["herodias-daughter"] },
        { arrow: "had beheaded" },
        { id: "john-baptist", note: "Imprisoned and executed at Machaerus" },
      ] },
      { key: "temple", title: "Religious leaders", sub: "From Galilee and Jerusalem", nodes: [
        { id: "scribes", note: "Came down from Jerusalem: “He is possessed by Beelzebul”", key: true },
        { arrow: "alongside" },
        { id: "pharisees", note: "Demanded a sign; a Pharisee named Simon hosted Jesus", also: ["simon-pharisee"] },
        { arrow: "yet among them" },
        { id: "jairus", note: "A synagogue leader who fell at Jesus’ feet" },
      ] },
      { key: "rome", title: "Soldiers & officials", sub: "Gentiles and Herod’s servants", nodes: [
        { id: "centurion-capernaum", note: "A Gentile officer, probably in Herod’s service", key: true },
        { arrow: "and in Herod’s household" },
        { id: "joanna", note: "Wife of Chuza, Herod’s household manager; supported Jesus" },
      ] },
    ];
    const LINKS_PARABLES = [
      { a: "herodias", b: "john-baptist", text: "John had told Herod, “It is not lawful for you to have your brother’s wife.” Herodias nursed a grudge and waited for her chance (Mark 6:18–19)." },
      { a: "herod-antipas", b: "john-baptist", text: "Herod feared John as a righteous and holy man, and liked to listen to him, though he was greatly puzzled (Mark 6:20)." },
      { a: "herod-antipas", b: "joanna", text: "Jesus’ support reached into Herod’s own household: Joanna’s husband managed it (Luke 8:3)." },
      { a: "centurion-capernaum", b: "jairus", text: "Two men of standing who came to Jesus for help: a Gentile officer who loved the nation and built its synagogue (Luke 7:5), and the leader of a synagogue." },
    ];
    const POWER_CONFESSION = [
      { key: "herod", title: "Herod Antipas’ Galilee", sub: "Where Jesus now spends less time", nodes: [
        { id: "herod-antipas", note: "Had beheaded John; “Beware the leaven of Herod” (Mark 8:15)", key: true },
      ] },
      { key: "rome", title: "Philip’s tetrarchy", sub: "Northeast of the lake", nodes: [
        { id: "philip-tetrarch", note: "Rebuilt Bethsaida as Julias and Paneas as Caesarea Philippi", key: true },
        { arrow: "named his city for" },
        { id: "caesar", note: "Caesarea Philippi honored the emperor" },
      ] },
      { key: "temple", title: "Jerusalem’s teachers", sub: "Coming north to test Him", nodes: [
        { id: "pharisees", note: "Objected to unwashed hands; demanded a sign", key: true, also: ["scribes"] },
        { arrow: "joined by" },
        { id: "sadducees", note: "The priestly party, now appearing against Jesus" },
      ] },
    ];
    const LINKS_CONFESSION = [
      { a: "pharisees", b: "sadducees", text: "Rivals on almost everything — the resurrection, angels, the oral tradition — they came together to demand a sign from heaven (Matthew 16:1)." },
      { a: "herod-antipas", b: "pharisees", text: "“Watch out! Beware of the leaven of the Pharisees and the leaven of Herod” (Mark 8:15)." },
      { a: "philip-tetrarch", b: "caesar", text: "Philip enlarged Paneas at the source of the Jordan and named it Caesarea in Caesar’s honor; it was called Caesarea Philippi to tell it from the Caesarea on the coast." },
    ];
    const POWER_ROAD = [
      { key: "herod", title: "The Herods", sub: "Rulers for Rome", nodes: [
        { id: "herod-antipas", note: "Tetrarch of Galilee & Perea; Jesus calls him “that fox” (Luke 13:32)", key: true },
        { arrow: "brother of" },
        { id: "archelaus", note: "Went to Rome to be made king (4 BC); the parable of the minas echoes his story" },
      ] },
      { key: "temple", title: "The temple and the council", sub: "Jerusalem", nodes: [
        { id: "caiaphas", note: "High priest c. AD 18–36: “one man should die for the people”", key: true },
        { arrow: "convened" },
        { id: "sanhedrin", note: "After Lazarus is raised, resolves to put Jesus to death", also: ["chief-priests", "pharisees"] },
      ] },
      { key: "rome", title: "Rome’s revenue", sub: "Jericho", nodes: [
        { id: "zacchaeus", note: "Chief tax collector, rich from contracting tolls", key: true },
        { arrow: "collected for" },
        { id: "caesar", note: "Tiberius; the tolls served the Roman order" },
      ] },
    ];
    const LINKS_ROAD = [
      { a: "caiaphas", b: "sanhedrin", text: "Caiaphas turns the council’s fear of Rome into a decision: it is better that one man die for the people than that the whole nation perish (John 11:49–50)." },
      { a: "herod-antipas", b: "pharisees", text: "Some Pharisees warn Jesus that Herod wants to kill Him; He sends word to “that fox” that a prophet cannot die outside Jerusalem (Luke 13:31–33)." },
      { a: "zacchaeus", b: "caesar", text: "As chief tax collector, Zacchaeus grew rich collecting for the ruling power, which is why the crowd called him a sinner (Luke 19:7)." },
    ];
    const POWER_FEASTS = [
      { key: "rome", title: "Rome", sub: "The occupying power", nodes: [
        { id: "caesar", note: "Emperor Tiberius, AD 14–37" },
        { arrow: "appointed" },
        { id: "pilate", note: "Prefect of Judea, AD 26–36; killed Galileans as they sacrificed (Luke 13:1)", key: true },
      ] },
      { key: "temple", title: "Temple & council", sub: "Jewish self-rule, by Rome’s leave", nodes: [
        { id: "chief-priests", note: "Controlled the temple and its police", key: true },
        { arrow: "commanded" },
        { id: "temple-police", note: "Sent to arrest Jesus; came back saying “Never has anyone spoken like this man”" },
        { id: "sanhedrin", note: "The ruling council", also: ["nicodemus"] },
      ] },
      { key: "herod", title: "Teachers of the Law", sub: "Respected voices in synagogue and street", nodes: [
        { id: "pharisees", note: "Divided over Jesus: “How can a sinner perform such signs?” (John 9:16)", key: true, also: ["the-jews"] },
        { arrow: "alongside" },
        { id: "scribes", note: "The “experts in the law” who test Jesus (Luke 10:25; 11:45–54)" },
      ] },
    ];
    const LINKS_FEASTS = [
      { a: "chief-priests", b: "pharisees", text: "Usually rivals, they act together here: they send officers to arrest Jesus at the feast (John 7:32) and turn on them when they come back without Him." },
      { a: "nicodemus", b: "sanhedrin", text: "A member of the council, Nicodemus insists the Law gives a man a hearing before he is condemned, and is mocked as a Galilean for it (John 7:50–52)." },
      { a: "pharisees", b: "the-jews", text: "The authorities had agreed that anyone who confessed Jesus as the Christ would be put out of the synagogue, so the blind man’s parents were afraid to speak (John 9:22)." },
    ];
    const POWERS = {
      feasts: { cols: POWER_FEASTS, links: LINKS_FEASTS },
      road: { cols: POWER_ROAD, links: LINKS_ROAD },
      confession: { cols: POWER_CONFESSION, links: LINKS_CONFESSION },
      parables: { cols: POWER_PARABLES, links: LINKS_PARABLES },
      galilee: { cols: POWER_GALILEE, links: LINKS_GALILEE },
      passion: { cols: POWER_PASSION, links: LINKS_PASSION },
      birth: { cols: POWER_BIRTH, links: LINKS_BIRTH },
      forerunner: { cols: POWER_FORERUNNER, links: LINKS_FORERUNNER },
    };
    const powerIds = (pw) => {
      const ids = new Set();
      pw.cols.forEach((c) => c.nodes.forEach((n) => { if (n.id) ids.add(n.id); (n.also || []).forEach((x) => ids.add(x)); }));
      pw.links.forEach((l) => { ids.add(l.a); ids.add(l.b); });
      return ids;
    };
    Object.values(POWERS).forEach((pw) => { pw.ids = powerIds(pw); });
    // The story whose power diagram shows this entry (the one being read, if it does)
    function powerStoryFor(id) {
      const cur = api.current && api.current();
      if (cur && POWERS[cur] && POWERS[cur].ids.has(id)) return cur;
      return Object.keys(POWERS).find((k) => POWERS[k].ids.has(id) && E.has(id)) || null;
    }

    function nodeBtn(id, cls) {
      const e = E.get(id);
      const plain = id.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()); // an entry not written yet
      return e ? `<button class="${cls || "pnode"}" data-term="${id}">${esc(e.name)}</button>` : `<span class="${cls || "pnode"}">${esc(plain)}</span>`;
    }
    function powerHTML(sid) {
      const pw = POWERS[sid];
      if (!pw) return "";
      const cols = pw.cols.map((c) => `<div class="pcol pc-${c.key}">
          <div class="pcol-head"><b>${esc(c.title)}</b><small>${esc(c.sub)}</small></div>
          ${c.nodes.map((n) => n.arrow
            ? `<div class="parrow"><span>${esc(n.arrow)}</span></div>`
            : `<div class="pcard${n.key ? " key" : ""}">${nodeBtn(n.id)}${n.note ? `<small>${esc(n.note)}</small>` : ""}${(n.also || []).length ? `<div class="also">${n.also.map((x) => nodeBtn(x, "pchip")).join("")}</div>` : ""}</div>`).join("")}
        </div>`).join("");
      const links = pw.links.map((l) => `<li><span class="pair">${nodeBtn(l.a, "pchip")}<i aria-hidden="true">⇄</i>${nodeBtn(l.b, "pchip")}</span><span>${esc(l.text)}</span></li>`).join("");
      return `<div class="power">${cols}</div><ul class="plinks">${links}</ul>`;
    }

    /* ───────────── Guide view ───────────── */
    function stepsListHTML(jk) {
      const j = A.journeys[jk];
      return `<ol class="g-steps">${j.steps.map((s, i) => {
        const from = A.points[s.from], to = A.points[s.to];
        const place = (p) => p.term && E.has(p.term) ? `<button class="xref" data-term="${p.term}">${esc(E.get(p.term).name)}</button>` : esc(p.name);
        return `<li><span class="n">${i + 1}</span><div>
          ${s.time ? `<div class="when">${esc(s.time)}</div>` : ""}
          <div class="what">${esc(s.label)}</div>
          <div class="where">${place(from)} <span aria-hidden="true">→</span> ${place(to)}${byId.has(s.scene) ? ` <button class="go" data-goto-scene="${s.scene}">Read</button>` : ""}</div>
        </div></li>`;
      }).join("")}</ol>`;
    }
    function indexHTML(sid) {
      // Entries that appear in this story; the rest are listed under "From other stories"
      const inStory = (e) => appearsIn(e.id).some((pid) => storyOf(pid) === sid);
      const card = (e) => `
          <button class="gx-card t-${e.type}${e.major ? " major" : ""}" data-term="${e.id}" data-search="${esc((e.name + " " + (e.role || "") + " " + (e.aliases || []).map((a) => (typeof a === "string" ? a : a.t)).join(" ")).toLowerCase())}">
            ${IMG[e.id] && e.major ? `<span class="thumb" style="background-image:url('${esc(IMG[e.id].src)}')"></span>` : ""}
            <b>${esc(e.name)}</b>${e.role ? `<small>${esc(e.role)}</small>` : ""}
          </button>`;
      const others = Array.from(E.values()).filter((e) => !inStory(e)).sort((a, b) => a.name.localeCompare(b.name));
      const otherH = others.length ? `<details class="gx-others"><summary>${others.length} more from other stories</summary><div class="gx-grid">${others.map(card).join("")}</div></details>` : "";
      const groups = ["person", "group", "place", "thing"].map((type) => {
        const list = Array.from(E.values()).filter((e) => e.type === type && inStory(e)).sort((a, b) => (b.major ? 1 : 0) - (a.major ? 1 : 0) || a.name.localeCompare(b.name));
        if (!list.length) return "";
        return `<div class="gx-group" data-type="${type}"><h3>${TYPE[type].plural} <small>${list.length}</small></h3><div class="gx-grid">${list.map(card).join("")}</div></div>`;
      }).join("");
      return `<div class="gx-tools">
          <div class="gx-filter" role="tablist">${["all", "person", "group", "place", "thing"].map((k, i) => `<button class="${i ? "" : "on"}" data-gx="${k}">${k === "all" ? "All" : TYPE[k].plural}</button>`).join("")}</div>
          <input type="search" class="gx-search" placeholder="Search names, places, customs…" aria-label="Search the guide">
        </div>${groups}${otherH}`;
    }
    function guidePassion() {
      const fit = (n) => Math.min(n, window.innerWidth - 34);
      const cityAll = ["upper-room", "gethsemane", "golgotha", "tomb", "antonia", "hasmonean", "high-priest-house", "praetorium", "temple"];
      return `<div class="guide">
        <section class="g-hero">
          <div class="eyebrow">Deep dives</div>
          <h1>People, Places &amp; Things</h1>
          <p class="lede">Who were these people, what were these places, and why did these details matter in AD 30?
          Throughout the story, <span class="term demo">underlined words</span> open a deep dive. Here is all of it in one place.</p>
          <nav class="g-jump">
            ${jump("passion", [["night", "The longest night"], ["power", "Who held power"], ["city", "Jerusalem"], ["region", "The land"], ["index", "Index"]])}
          </nav>
        </section>

        <section class="g-block" id="g-night">
          <h2>The longest night</h2>
          <p class="g-intro">From the supper on Thursday evening to the tomb on Friday before sunset, Jesus was led back and forth across Jerusalem.
          Most of these sites cannot be pinned down exactly; this map follows the most widely held reconstructions. Select a place to read more.</p>
          <div class="g-route">
            <div class="g-map">${A.svg("city", { points: cityAll, journeys: ["passion", "dolorosa"], px: fit(640), pad: window.innerWidth < 600 ? 1.3 : 1.18, aspect: window.innerWidth < 600 ? 1.2 : 0.9, label: "Map of Jesus’ route on Thursday night and Friday" })}
              <p class="map-note"><i class="dash"></i> Dashed: the traditional Via Dolorosa from the Antonia Fortress, a route fixed by later tradition. Most historians now place Pilate’s judgment seat at Herod’s palace.</p></div>
            ${stepsListHTML("passion")}
          </div>
        </section>

        <section class="g-block" id="g-power">
          <h2>Who held power</h2>
          <p class="g-intro">Judea in AD 30 had layers of authority: a Roman governor with the power of life and death; a Jewish high priest and council who ran the temple and daily life; and Herod Antipas, a Jewish client-king ruling Galilee for Rome. Jesus passed through the hands of all three in a single morning.</p>
          ${powerHTML("passion")}
        </section>

        <section class="g-block" id="g-city">
          <h2>Jerusalem in the time of Jesus</h2>
          <p class="g-intro">A walled city of perhaps 40,000 people, swelling several times over at Passover. The temple platform dominated the east; Herod’s palace guarded the west; the Mount of Olives rose across the Kidron Valley, with Bethany beyond.</p>
          <div class="g-map wide">${A.svg("city", { journeys: ["entry", "passion"], full: true, px: fit(900), label: "Map of first-century Jerusalem and the Mount of Olives" })}</div>
          ${stepsListHTML("entry")}
        </section>

        <section class="g-block" id="g-region">
          <h2>The land</h2>
          <p class="g-intro">After the resurrection the story widens: two disciples walk to Emmaus, and the disciples return north to Galilee, where it all began.</p>
          <div class="g-route region">
            <div class="g-map">${A.svg("region", { journeys: ["after"], points: ["jerusalem", "sea-of-tiberias", "caesarea", "emmaus", "nazareth"], px: fit(560), label: "Map of Judea, Samaria and Galilee" })}</div>
            ${stepsListHTML("after")}
          </div>
        </section>

        <section class="g-block" id="g-index">
          <h2>Index</h2>
          ${indexHTML("passion")}
        </section>
      </div>`;
    }
    // A story's Guide: journeys on a map, who held power, and the index. Passion Week has its own (guidePassion).
    const GUIDES = {
      birth: {
        lede: "Who were Zechariah and Elizabeth, the magi and King Herod? Where were Bethlehem and Nazareth, and what did a census or a manger mean in the last years BC?",
        journeys: {
          intro: "The story covers more ground than it seems: from Galilee to the Judean hills and Bethlehem, down to Egypt and back, and up to Jerusalem for the feasts. The roads are approximate; the Gospels name the towns but not the routes. Select a place to read more.",
          map: "levant", journeys: ["birth", "magi"], points: ["nazareth-l", "bethlehem", "jerusalem-l", "egypt", "east"], pad: 1.12, steps: "birth",
          label: "Map of the journeys in the birth and childhood of Jesus",
          note: "Dashed: the magi’s journey. Matthew says only that they came “from the east.”",
        },
        power: "Jesus was born in the last years of Herod the Great, a client king who held his throne by Rome’s favor. Above him stood the emperor Augustus; beside him, the priests who ran the temple. By the time the family came back from Egypt, Herod was dead and his kingdom divided among his sons.",
      },
      forerunner: {
        lede: "Who was John the Baptist, and why did crowds walk into the wilderness to hear him? Where were Cana, Capernaum and Jacob’s well, and what did baptism, a wedding or a Samaritan mean around AD 28?",
        journeys: {
          intro: "In this first year Jesus crosses the land several times: down the Jordan Valley to John, into the wilderness, home to Galilee, up to Jerusalem for Passover, and back north through Samaria. The routes are approximate. Select a place to read more.",
          map: "region", journeys: ["forerunner"], points: ["nazareth", "capernaum", "bethany-beyond", "jerusalem", "jacobs-well", "temptation"], pad: 1.25, steps: "forerunner",
          label: "Map of Jesus’ journeys in the first year of His ministry",
        },
        power: "Luke dates the moment John began to preach by naming seven rulers, from the emperor in Rome to the high priests in Jerusalem. Between them they show how the land was divided: a Roman governor in Judea, Herod’s sons in Galilee and the north, and a priestly family running the temple.",
      },
    };
    GUIDES.galilee = {
      lede: "Who were the fishermen Jesus called, and why did eating with tax collectors cause such offense? What was a synagogue, what counted as work on the Sabbath, and what was Capernaum like around AD 28?",
      journeys: {
        intro: "Galilee is small — Capernaum, Cana and Nazareth lie within a day's walk of one another — but in these months Jesus crosses it again and again, and makes one more journey to Jerusalem. The routes are approximate. Select a place to read more.",
        map: "region", journeys: ["galilee"], points: ["capernaum", "cana", "nazareth", "jerusalem", "sea-of-tiberias"], pad: 1.25, steps: "galilee",
        label: "Map of the start of the Galilean ministry",
      },
      power: "Galilee was not ruled by Rome directly but by Herod Antipas, one of Herod the Great’s sons. Daily religious life centered on the synagogue, where the Pharisees and scribes were respected teachers. As Jesus’ fame spreads, observers come from Jerusalem — and by the end of this story, the Pharisees and Herod’s supporters are plotting together.",
    };
    GUIDES.risen = {
      lede: "Who was Thomas, and who was the disciple Jesus loved? Why did the disciples go back to fishing, and why does Jesus ask Peter three times, “Do you love Me?” Where did the Ascension take place?",
      journeys: {
        intro: "The appearances move between Jerusalem and Galilee. Jesus told the disciples to meet Him in Galilee (Matthew 28:7, 10), and John and Matthew describe appearances there; Luke stays in and around Jerusalem, ending at Bethany on the Mount of Olives. The routes are approximate. Select a place to read more.",
        map: "region", journeys: ["risen"], points: ["jerusalem", "sea-of-tiberias", "bethany-r", "capernaum", "tiberias"], pad: 1.25, steps: "risen",
        label: "Map of the appearances after the resurrection",
      },
    };
    GUIDES.feasts = {
      lede: "What did the Feasts of Tabernacles and Dedication celebrate, and why did water and light matter so much at the first? Who were the Samaritans, where was the Pool of Siloam, and what did Pilate do to the Galileans whose blood he mixed with their sacrifices?",
      journeys: {
        intro: "John places Jesus in Jerusalem at two feasts, two months apart. Luke’s teaching from the months between names almost no places, so the steps below follow the few clues there are: the Pool of Siloam and, by tradition, the Mount of Olives. The routes are approximate. Select a place to read more.",
        map: "city", journeys: ["feasts"], points: ["temple", "siloam", "solomons-colonnade", "pater-noster", "mount-of-olives"], pad: 1.3, steps: "feasts", labs: { "pater-noster": "b", "solomons-colonnade": "b" },
        label: "Map of Jerusalem at the feasts",
      },
      power: "In Jerusalem, power lay with the chief priests, who ran the temple and its police by Rome’s leave, and above them with the Roman governor Pontius Pilate, who could turn soldiers on worshipers in the temple courts. The Pharisees held no office but carried great weight with the people. At the feasts they and the chief priests join forces against Jesus, while one of their own, Nicodemus, asks for fair play.",
    };
    GUIDES.road = {
      lede: "Who was Zacchaeus, and why did the crowd call him a sinner? Where was Ephraim, what was Perea, and why did the raising of Lazarus lead the council to plot Jesus’ death?",
      journeys: {
        intro: "In the last months before the Passover, Jesus moves between Perea, Bethany and the border country, teaching in villages and at Pharisees’ tables while the authorities in Jerusalem close in. Luke gives few place names, so the route can only be partly traced, but every road in this story ends at Jericho, a day’s climb from Jerusalem. Select a place to read more.",
        map: "region", journeys: ["road"], points: ["jerusalem", "bethany-r", "bethany-beyond", "ephraim", "samaria-border", "jericho-r", "perea", "sea-of-tiberias"], pad: 1.2, steps: "road", labs: { "jericho-r": "t", "bethany-beyond": "b", jerusalem: "l", "bethany-r": "b" },
        label: "Map of the road to Jerusalem",
      },
      power: "East of the Jordan Jesus is in the territory of Herod Antipas, the ruler who had already killed John the Baptist. In Jerusalem the high priest Caiaphas and the council, anxious to keep the peace with Rome, decide after the raising of Lazarus that Jesus must die. At Jericho He meets a different kind of power: a rich tax collector who works for the system and walks away from it.",
    };
    GUIDES.confession = {
      lede: "Why did Jesus leave Galilee for the region of Tyre and the Decapolis? What was Caesarea Philippi, why did ritual hand-washing matter, and on which mountain was Jesus transfigured?",
      journeys: {
        intro: "In these months Jesus often withdraws with the Twelve beyond Herod Antipas’ Galilee: north to the Phoenician coast, around to the Decapolis, and up to Caesarea Philippi at the foot of Mount Hermon. Then He turns south toward Jerusalem. The routes are approximate. Select a place to read more.",
        map: "region", journeys: ["confession"], points: ["capernaum", "bethsaida", "tyre", "sidon", "kursi", "caesarea-philippi", "hermon", "tabor", "jerusalem", "sea-of-tiberias"], pad: 1.1, steps: "confession",
        label: "Map of Jesus’ journeys beyond Galilee",
      },
      power: "By now Jesus moves between territories. Galilee belongs to Herod Antipas, who has executed John; Bethsaida and Caesarea Philippi lie in the realm of his half-brother Philip, a quieter ruler; Tyre, Sidon and most of the Decapolis are Gentile cities under the Roman province of Syria. Meanwhile teachers come up from Jerusalem, and for the first time Pharisees and Sadducees confront Him together.",
    };
    GUIDES.parables = {
      lede: "Who was the centurion, and why did Jewish elders plead for him? What did it mean to be unclean, and why did pigs graze on the far shore? Where was John imprisoned, and who were the women who traveled with Jesus?",
      journeys: {
        intro: "Jesus works from Capernaum, crossing the lake by boat and walking into the hill country. Herod’s fortress at Machaerus, where John was executed, lies far to the south across the Jordan. The routes are approximate. Select a place to read more.",
        map: "region", journeys: ["parables"], points: ["capernaum", "nain", "kursi", "nazareth", "magdala", "chorazin", "sea-of-tiberias"], pad: 1.4, steps: "parables",
        label: "Map of Jesus’ journeys around the Sea of Galilee",
      },
      power: "Galilee belonged to Herod Antipas, whose court reached from his new capital at Tiberias to the desert fortress of Machaerus. In this story opposition comes from Jerusalem’s scribes and from Herod’s family, but faith comes from unexpected people of standing: a Gentile centurion, a synagogue leader, and a woman from Herod’s own household.",
    };
    GUIDES.sermon = {
      lede: "What did the Beatitudes mean to Galilean farmers and fishermen? Who were the scribes and Pharisees whose righteousness Jesus said His followers must surpass, and what lies behind salt that loses its taste, a lamp under a basket, moth and rust, and a house on the rock?",
      journeys: {
        title: "The setting",
        intro: "Neither Gospel names the mountain. Since at least the late 4th century, Christian tradition has placed the sermon on the hills above the northwest shore of the Sea of Galilee, near Tabgha and Capernaum. The modern Church of the Beatitudes (1938) stands on the hilltop. Select a place to read more.",
        map: "region", journeys: [], points: ["mount-beatitudes", "capernaum", "bethsaida", "tiberias", "cana", "nazareth", "sea-of-tiberias"], pad: 2.4, labs: { capernaum: "t" },
        label: "Map of the traditional site of the Sermon on the Mount",
      },
    };
    function guideStandard(sid) {
      const g = GUIDES[sid];
      const fit = (n) => Math.min(n, window.innerWidth - 34);
      const j = g.journeys;
      return `<div class="guide">
        <section class="g-hero">
          <div class="eyebrow">Deep dives</div>
          <h1>People, Places &amp; Things</h1>
          <p class="lede">${esc(g.lede)}
          Throughout the story, <span class="term demo">underlined words</span> open a deep dive. Here is all of it in one place.</p>
          <nav class="g-jump">${jump(sid, [j && ["journeys", j.title || "The journeys"], g.power && ["power", "Who held power"], ["index", "Index"]].filter(Boolean))}</nav>
        </section>

        ${j ? `<section class="g-block" id="g-journeys">
          <h2>${esc(j.title || "The journeys")}</h2>
          <p class="g-intro">${esc(j.intro)}</p>
          <div class="g-route region">
            <div class="g-map">${A.svg(j.map, { journeys: j.journeys, points: j.points, px: fit(560), pad: j.pad, label: j.label, labs: j.labs })}
              ${j.note ? `<p class="map-note"><i class="dash"></i> ${esc(j.note)}</p>` : ""}</div>
            ${j.steps ? stepsListHTML(j.steps) : ""}
          </div>
        </section>` : ""}

        ${g.power ? `<section class="g-block" id="g-power">
          <h2>Who held power</h2>
          <p class="g-intro">${esc(g.power)}</p>
          ${powerHTML(sid)}
        </section>` : ""}

        <section class="g-block" id="g-index">
          <h2>Index</h2>
          ${indexHTML(sid)}
        </section>
      </div>`;
    }
    const jump = (sid, items) => items.map(([k, t]) => `<a href="#/${sid}/guide/${k}">${t}</a>`).join("");
    function guideHTML(sid) {
      return GUIDES[sid] ? guideStandard(sid) : guidePassion();
    }
    function filterGuide(root) {
      const q = ($(".gx-search", root).value || "").trim().toLowerCase();
      const k = ($(".gx-filter .on", root) || {}).dataset ? $(".gx-filter .on", root).dataset.gx : "all";
      $$(".gx-group", root).forEach((g) => {
        let n = 0;
        $$(".gx-card", g).forEach((c) => { const ok = !q || c.dataset.search.includes(q); c.hidden = !ok; if (ok) n++; });
        g.hidden = (k !== "all" && g.dataset.type !== k) || !n;
      });
    }

    /* ───────────── Events ───────────── */
    document.addEventListener("click", (ev) => {
      const gx = ev.target.closest(".gx-filter button");
      if (gx) {
        $$("button", gx.parentNode).forEach((b) => b.classList.toggle("on", b === gx));
        return filterGuide(gx.closest(".g-block"));
      }
      const sc = ev.target.closest("[data-goto-scene], .step-num[data-scene]");
      if (sc) {
        ev.preventDefault(); ev.stopPropagation();
        close();
        return goScene(sc.dataset.gotoScene || sc.dataset.scene);
      }
      const pl = ev.target.closest("[data-guide]");
      if (pl) { close(); const [sid, sec] = pl.dataset.guide.split("/"); return api.goGuide(sid, sec); }
      const t = ev.target.closest("[data-term]");
      if (t && !t.classList.contains("demo")) {
        ev.preventDefault(); ev.stopPropagation();
        const inPanel = !!t.closest("#dive");
        if (!inPanel && current === t.dataset.term) return close();
        open(t.dataset.term, { push: inPanel, from: t.classList.contains("term") ? t : null });
      }
    }, true);
    document.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches && ev.target.matches(".term, .atlas [data-term]")) {
        ev.preventDefault();
        open(ev.target.dataset.term, { from: ev.target.classList.contains("term") ? ev.target : null });
      }
    });
    document.addEventListener("input", (ev) => { if (ev.target.matches(".gx-search")) filterGuide(ev.target.closest(".g-block")); });

    return { ready, entries: E, segment, open, close, isOpen: () => !panel.hidden, guideHTML, back };
  };
})();
