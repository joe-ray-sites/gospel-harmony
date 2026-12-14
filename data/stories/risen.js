/*
 * Story: After the Resurrection — from the empty tomb on Easter Sunday to the Ascension.
 * Split out of the Passion Week story; event ids are unchanged, so old links still resolve.
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "risen",
  title: "After the Resurrection",
  short: "Risen",
  era: "c. AD 30 · Jerusalem, Emmaus, Galilee & the Mount of Olives",
  act: "passion",
  order: 95,
  sub: "From the empty tomb to the Ascension.",
  blurb: "The stone rolled away, Mary Magdalene in the garden, the road to Emmaus, Thomas, breakfast by the Sea of Galilee, Peter restored, the Great Commission, and the Ascension.",
  lede: "At dawn on the first day of the week, the women find the stone rolled away and the tomb empty. Over the next forty days (Acts 1:3) the risen Jesus appears again and again: to Mary Magdalene in the garden, to two travelers on the road to Emmaus, to the disciples behind locked doors, to Thomas a week later, to seven disciples fishing on the Sea of Galilee, to the eleven on a mountain, and finally to those He leads out toward Bethany, where He is taken up into heaven. Each Gospel tells a different part of these days, so here they rarely overlap. John gives the most; Matthew and Mark end with the commission; Luke ends with the Ascension, and continues the story in Acts.",
  colophon: "Section divisions were checked against Kurt Aland's <i>Synopsis of the Four Gospels</i> and A. T. Robertson's <i>Harmony of the Gospels</i>. Mark 16:9–20, the “longer ending,” is missing from the two earliest complete manuscripts of Mark; it is included here, as in most Bibles, and the notes mark it.",
  start: "empty-tomb",
  range: { mt: [[[28, 1], [28, 20]]], mk: [[[16, 1], [16, 20]]], lk: [[[24, 1], [24, 53]]], jn: [[[20, 1], [21, 25]]] },

  days: [
    {
      id: "easter", kicker: "Part One", short: "Easter", label: "Easter Sunday", theme: "He Is Risen",
      desc: "At dawn the women find the stone rolled away. Through the day the risen Jesus appears to Mary Magdalene, to the women, to two travelers on the Emmaus road, and in the evening to the disciples.",
    },
    {
      id: "thomas-week", kicker: "Part Two", short: "Thomas", label: "Eight Days Later", theme: "Thomas",
      desc: "A week after the resurrection, Jesus appears again to the disciples — this time with Thomas present.",
    },
    {
      id: "in-galilee", kicker: "Part Three", short: "Galilee", label: "In Galilee", theme: "By the Sea and on the Mountain",
      desc: "As He promised, Jesus meets His disciples in Galilee: a breakfast by the sea, Peter's restoration, and the commission to make disciples of all nations.",
    },
    {
      id: "forty-days", kicker: "Part Four", short: "Ascension", label: "The Ascension", theme: "Forty Days Later",
      desc: "After appearing to His followers over forty days (Acts 1:3), Jesus leads them out near Bethany, blesses them, and is taken up into heaven.",
    },
  ],

  pericopes: [
    /* ───────────── EASTER SUNDAY ───────────── */
    {
      id: "empty-tomb", day: "easter", title: "The Empty Tomb",
      mt: "28:1-8", mk: "16:1-8", lk: "24:1-11", jn: "20:1",
      weave: [
        ["mk", "16:1-4"], ["mt", "28:2-4"], ["lk", "24:3-7"], ["mk", "16:7"],
        ["lk", "24:8"], ["mt", "28:8"], ["lk", "24:9-11"],
      ],
      notes: [
        "Matthew and Mark mention one angel (Mark: “a young man dressed in a white robe”); Luke and John mention two.",
        "The Gospels name different women; together they include Mary Magdalene, Mary the mother of James, Salome, and Joanna. John focuses on Mary Magdalene alone.",
      ],
    },
    {
      id: "peter-john-run", day: "easter", title: "Peter and John Run to the Tomb",
      lk: "24:12", jn: "20:2-10",
      weave: [["jn", "20:2-10"]],
    },
    {
      id: "mary-magdalene", day: "easter", title: "Jesus Appears to Mary Magdalene",
      mk: "16:9-11", jn: "20:11-18",
      weave: [["jn", "20:11-18"]],
      notes: ["Mark 16:9–20 does not appear in the earliest manuscripts; many scholars regard it as a later summary of the resurrection appearances."],
    },
    {
      id: "women-meet", day: "easter", title: "Jesus Meets the Women",
      mt: "28:9-10",
    },
    {
      id: "guards-report", day: "easter", title: "The Guards' Report",
      mt: "28:11-15",
    },
    {
      id: "emmaus", day: "easter", title: "On the Road to Emmaus",
      mk: "16:12-13", lk: "24:13-35",
      weave: [["lk", "24:13-35"]],
    },
    {
      id: "to-disciples", day: "easter", title: "Jesus Appears to the Disciples",
      mk: "16:14", lk: "24:36-43", jn: "20:19-23",
      weave: [["jn", "20:19"], ["lk", "24:37-43"], ["jn", "20:21-23"]],
      notes: ["Only Luke records Jesus eating broiled fish to show He was not a spirit; only John records Him breathing on the disciples: “Receive the Holy Spirit.”"],
    },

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
