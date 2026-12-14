/*
 * Story: After the Resurrection — the appearances after Easter Sunday, to the Ascension.
 * Split out of the Passion Week story; event ids are unchanged, so old links still resolve.
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "risen",
  title: "After the Resurrection",
  short: "Risen",
  era: "c. AD 30 · Jerusalem, Galilee & the Mount of Olives",
  act: "passion",
  order: 95,
  sub: "Forty days, from doubting Thomas to the Ascension.",
  blurb: "The risen Jesus appears to Thomas, cooks breakfast for His disciples by the Sea of Galilee, restores Peter, sends His followers to all nations, and is taken up into heaven.",
  lede: "The Gospels do not end at the empty tomb. Over forty days (Acts 1:3) the risen Jesus appears again and again: to Thomas a week later, to seven disciples fishing on the Sea of Galilee, to the eleven on a mountain, and finally to those He leads out toward Bethany, where He is taken up into heaven. Each Gospel tells a different part of these days, so here they rarely overlap. John gives the most; Matthew and Mark end with the commission; Luke ends with the Ascension, and continues the story in Acts.",
  colophon: "Section divisions were checked against Kurt Aland's <i>Synopsis of the Four Gospels</i> and A. T. Robertson's <i>Harmony of the Gospels</i>. Mark 16:9–20, the “longer ending,” is missing from the two earliest complete manuscripts of Mark; it is included here, as in most Bibles, and the notes mark it.",
  start: "thomas",
  range: { mt: [[[28, 16], [28, 20]]], mk: [[[16, 15], [16, 20]]], lk: [[[24, 44], [24, 53]]], jn: [[[20, 24], [21, 25]]] },

  days: [
    {
      id: "thomas-week", kicker: "Part One", short: "Thomas", label: "Eight Days Later", theme: "Thomas",
      desc: "A week after the resurrection, Jesus appears again to the disciples — this time with Thomas present.",
    },
    {
      id: "in-galilee", kicker: "Part Two", short: "Galilee", label: "In Galilee", theme: "By the Sea and on the Mountain",
      desc: "As He promised, Jesus meets His disciples in Galilee: a breakfast by the sea, Peter's restoration, and the commission to make disciples of all nations.",
    },
    {
      id: "forty-days", kicker: "Part Three", short: "Ascension", label: "The Ascension", theme: "Forty Days Later",
      desc: "After appearing to His followers over forty days (Acts 1:3), Jesus leads them out near Bethany, blesses them, and is taken up into heaven.",
    },
  ],

  pericopes: [
    /* ───────────── EIGHT DAYS LATER ───────────── */
    {
      id: "thomas", day: "thomas-week", title: "Jesus and Thomas",
      jn: "20:24-29",
    },
    {
      id: "johns-purpose", day: "thomas-week", title: "That You May Believe",
      jn: "20:30-31",
    },

    /* ───────────── GALILEE ───────────── */
    {
      id: "breakfast", day: "in-galilee", title: "Breakfast by the Sea",
      jn: "21:1-14",
    },
    {
      id: "peter-restored", day: "in-galilee", title: "“Do You Love Me?”",
      jn: "21:15-19",
    },
    {
      id: "beloved-disciple", day: "in-galilee", title: "The Beloved Disciple",
      jn: "21:20-25",
    },
    {
      id: "great-commission", day: "in-galilee", title: "The Great Commission",
      mt: "28:16-20", mk: "16:15-18",
      weave: [["mt", "28:16-20"]],
    },

    /* ───────────── ASCENSION ───────────── */
    {
      id: "you-are-witnesses", day: "forty-days", title: "“You Are Witnesses”",
      lk: "24:44-49",
      notes: ["Luke compresses the forty days into a single chapter; in Acts 1 he describes this final teaching and the ascension in more detail."],
    },
    {
      id: "ascension", day: "forty-days", title: "The Ascension",
      mk: "16:19-20", lk: "24:50-53",
      weave: [["lk", "24:50-53"], ["mk", "16:20"]],
    },
  ],
}]);
