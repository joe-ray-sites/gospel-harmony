/*
 * Story: the Forerunner — John the Baptist and the first year of Jesus' ministry, before the great Galilean ministry.
 * Follows A. T. Robertson's Harmony, sections 20–36 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "forerunner",
  title: "The Forerunner",
  short: "The Forerunner",
  era: "c. AD 27–28 · The Jordan, Judea & Samaria",
  act: "ministry",
  order: 20,
  sub: "From the voice in the wilderness to the well in Samaria.",
  blurb: "John the Baptist prepares the way. Jesus is baptized and tempted, gathers His first disciples, turns water into wine, and meets Nicodemus by night and a Samaritan woman at noon. Much of this year is told only by John.",
  lede: "All four Gospels begin the public story with John the Baptist at the Jordan. Then they part ways: Matthew, Mark, and Luke move quickly to Galilee, while John lingers over a year the others pass by — the first disciples, the wedding at Cana, a Passover in Jerusalem, a conversation by night and another at a well. Woven together, they run from the wilderness to Jesus' return to Galilee, where His great ministry there begins.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 20–36), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. The first three Gospels pass straight from the temptation to Galilee; John's account of the months between is placed, as in most harmonies, before Jesus' return north. Dates are approximate: Luke dates John's preaching to “the fifteenth year of Tiberius,” about AD 28, and John says the temple had then been under construction for 46 years.",
  start: "baptism",
  range: {
    mt: [[[3, 1], [4, 12]]],
    mk: [[[1, 1], [1, 14]]],
    lk: [[[3, 1], [3, 22]], [[4, 1], [4, 14]]],
    jn: [[[1, 19], [4, 45]]],
  },

  days: [
    {
      id: "wilderness", kicker: "Part One", short: "Wilderness", label: "A Voice in the Wilderness", theme: "John the Baptist",
      desc: "After centuries without a prophet, a man dressed like Elijah appears by the Jordan, calling Israel to repent and be baptized, and announcing that someone greater is coming.",
    },
    {
      id: "beloved", kicker: "Part Two", short: "Baptism", label: "The Beloved Son", theme: "Baptism and Temptation",
      desc: "Jesus comes from Nazareth to be baptized. The Spirit descends and a voice speaks from heaven; then the Spirit drives Him into the wilderness for forty days.",
    },
    {
      id: "come-and-see", kicker: "Part Three", short: "Disciples", label: "Come and See", theme: "The First Disciples",
      desc: "At Bethany beyond the Jordan, John points to Jesus as the Lamb of God. Two of John's disciples follow Him, and soon there are five.",
    },
    {
      id: "cana", kicker: "Part Four", short: "Cana", label: "The First Sign", theme: "Water into Wine",
      desc: "Back in Galilee, Jesus and His disciples are guests at a wedding in Cana, where the wine runs out.",
    },
    {
      id: "passover", kicker: "Part Five", short: "Jerusalem", label: "Passover in Jerusalem", theme: "The Temple and Nicodemus",
      desc: "At the first Passover of His ministry, Jesus drives the traders from the temple. A leading Pharisee comes to Him by night, and John the Baptist bears his last witness.",
    },
    {
      id: "samaria", kicker: "Part Six", short: "Samaria", label: "Through Samaria", theme: "The Woman at the Well",
      desc: "With John in prison, Jesus leaves Judea for Galilee. On the way, at Jacob's well, He talks with a Samaritan woman, and her whole town comes out to meet Him.",
    },
  ],

  pericopes: [
    /* ───────────── WILDERNESS ───────────── */
    {
      id: "word-to-john", day: "wilderness", title: "The Word of God Comes to John",
      mk: "1:1", lk: "3:1-2",
      weave: [["mk", "1:1"], ["lk", "3:1-2"]],
      notes: [
        "Mark's first line is the title of his whole book: “the beginning of the gospel of Jesus Christ.” He has no birth story; for him the gospel begins with John.",
        "Luke dates the moment like a historian, naming seven rulers, from the emperor down to the high priests. The fifteenth year of Tiberius is most likely AD 28–29, though some count from an earlier date and arrive at AD 26–27.",
      ],
    },
    {
      id: "voice", day: "wilderness", title: "A Voice in the Wilderness",
      mt: "3:1-6", mk: "1:2-6", lk: "3:3-6",
      weave: [["mt", "3:1-2"], ["lk", "3:4-6"], ["mt", "3:4-6"]],
      notes: [
        "All three Gospels apply Isaiah 40:3 to John. Mark adds Malachi 3:1 (“I will send My messenger ahead of You”), and Luke continues Isaiah's prophecy to its end: “all humanity will see God's salvation.”",
        "Only Matthew and Mark describe John's camel's-hair garment and leather belt, the dress of Elijah (2 Kings 1:8).",
      ],
    },
    {
      id: "johns-preaching", day: "wilderness", title: "John's Call to Repentance",
      mt: "3:7-10", lk: "3:7-14",
      weave: [["mt", "3:7-10"], ["lk", "3:10-14"]],
      notes: [
        "Matthew aims John's warning at “many of the Pharisees and Sadducees”; Luke, at “the crowds.” The words themselves are almost identical.",
        "Only Luke records what John told each group to do: share coats and food, collect no more than required, extort no one. His call to repentance is strikingly practical.",
      ],
    },
    {
      id: "one-is-coming", day: "wilderness", title: "One More Powerful Is Coming",
      mt: "3:11-12", mk: "1:7-8", lk: "3:15-18",
      weave: [["lk", "3:15-18"]],
      notes: [
        "Untying sandals was a slave's task; John says he is not worthy even of that.",
        "Matthew and Luke say the coming one will baptize “with the Holy Spirit and with fire”; Mark has only “with the Holy Spirit.”",
      ],
    },

    /* ───────────── BAPTISM & TEMPTATION ───────────── */
    {
      id: "baptism", day: "beloved", title: "Jesus Is Baptized",
      mt: "3:13-17", mk: "1:9-11", lk: "3:21-22",
      weave: [["mt", "3:13-17"]],
      notes: [
        "Only Matthew records John's protest, “I need to be baptized by You,” and Jesus' answer, “it is fitting for us to fulfill all righteousness.”",
        "In Mark and Luke the voice speaks to Jesus: “You are My beloved Son.” In Matthew it speaks about Him: “This is My beloved Son.” Only Luke says Jesus was praying.",
        "John's Gospel does not narrate the baptism, but John the Baptist describes seeing the Spirit descend like a dove (John 1:32–34).",
      ],
    },
    {
      id: "temptation", day: "beloved", title: "The Temptation in the Wilderness",
      mt: "4:1-11", mk: "1:12-13", lk: "4:1-13",
      weave: [["mt", "4:1-11"]],
      notes: [
        "Matthew and Luke give the second and third temptations in opposite order: Matthew ends on the mountain with the kingdoms of the world, Luke at the pinnacle of the temple in Jerusalem, a city that matters throughout his Gospel.",
        "Mark tells it in two verses and adds a detail of his own: “He was with the wild animals.”",
        "Each of Jesus' answers quotes Deuteronomy (8:3, 6:16, 6:13), from Israel's forty years in the wilderness.",
      ],
    },

    /* ───────────── COME AND SEE ───────────── */
    {
      id: "priests-question-john", day: "come-and-see", title: "“Who Are You?”",
      jn: "1:19-28",
      notes: [
        "A delegation of priests and Levites from Jerusalem asks whether John is the Christ, Elijah, or “the Prophet” promised by Moses (Deuteronomy 18:15). He denies all three and calls himself only a voice.",
        "This Bethany, “beyond the Jordan,” is a different place from Bethany near Jerusalem, where Lazarus lived.",
      ],
    },
    {
      id: "lamb-of-god", day: "come-and-see", title: "“Look, the Lamb of God!”",
      jn: "1:29-34",
      notes: [
        "John's Gospel looks back on the baptism through John the Baptist's eyes: he saw the Spirit descend and remain on Jesus. Most harmonies place this testimony after the temptation, some weeks after the baptism itself.",
      ],
    },
    {
      id: "first-disciples", day: "come-and-see", title: "The First Disciples",
      jn: "1:35-51",
      notes: [
        "Andrew and another disciple of John, often thought to be John son of Zebedee, are the first to follow Jesus. Andrew brings his brother Simon, whom Jesus renames Cephas, Peter.",
        "This first meeting comes before the call by the Sea of Galilee told in Matthew, Mark, and Luke (“Follow Me, and I will make you fishers of men”). Most harmonies see two stages: first acquaintance here, a call to leave everything later.",
        "Nathanael appears only in John. Many identify him with Bartholomew, who is paired with Philip in the other Gospels' lists of the Twelve.",
      ],
    },

    /* ───────────── CANA ───────────── */
    {
      id: "water-into-wine", day: "cana", title: "The Wedding at Cana",
      jn: "2:1-11",
      notes: [
        "John calls Jesus' miracles “signs.” This is the first; the healing of an official's son, also at Cana, is the second (John 4:54).",
        "Six stone jars of twenty or thirty gallons each held well over a hundred gallons: a lavish gift for a village wedding that might last a week.",
      ],
    },
    {
      id: "capernaum-stay", day: "cana", title: "A Few Days in Capernaum",
      jn: "2:12",
    },

    /* ───────────── PASSOVER ───────────── */
    {
      id: "first-cleansing", day: "passover", title: "Jesus Clears the Temple",
      jn: "2:13-22",
      notes: [
        "John places a cleansing of the temple at the start of Jesus' ministry; Matthew, Mark, and Luke place one in the last week. Many readers see two cleansings; others think John moved the one event forward to open his Gospel with it.",
        "“Forty-six years” is a useful clue to the date: Herod began rebuilding the temple around 20 BC, which points to the Passover of about AD 27 or 28.",
      ],
    },
    {
      id: "nicodemus", day: "passover", title: "Nicodemus Comes by Night",
      jn: "2:23-25; 3:1-21",
      notes: [
        "Nicodemus appears three times in John: here by night, later defending Jesus before the council (7:50–51), and finally at the burial with Joseph of Arimathea (19:39).",
        "The Greek for “born again” also means “born from above.” Nicodemus hears the first meaning; Jesus intends both.",
        "Ancient manuscripts had no quotation marks, and it is unclear where Jesus' words end. Many translations close them after verse 15 and read 16–21 as John's own reflection.",
      ],
    },
    {
      id: "baptist-last-witness", day: "passover", title: "“He Must Increase”",
      jn: "3:22-36",
      notes: [
        "For a time Jesus' disciples and John's were baptizing in the same region, and John's followers felt the competition. John answers as the best man at a wedding: “He must increase; I must decrease.”",
        "Aenon near Salim, “because the water was plentiful there,” is not certainly identified; proposals lie in the Jordan Valley and in Samaria.",
      ],
    },

    /* ───────────── SAMARIA ───────────── */
    {
      id: "leaves-judea", day: "samaria", title: "John Is Imprisoned; Jesus Leaves Judea",
      mt: "4:12", mk: "1:14", lk: "3:19-20; 4:14", jn: "4:1-4",
      weave: [["lk", "3:19-20"], ["jn", "4:1-4"]],
      notes: [
        "All four Gospels agree that Jesus went to Galilee at this point. Matthew and Mark connect it with John's arrest; John with the Pharisees' attention to Jesus' growing following.",
        "Luke tells of John's arrest here, out of sequence, to finish John's story before Jesus' ministry begins. The full account of his imprisonment and death comes later (Mark 6:17–29).",
        "Samaria lay on the direct road from Judea to Galilee, about three days' walk, though many Jews took the longer route through the Jordan Valley.",
      ],
    },
    {
      id: "woman-at-well", day: "samaria", title: "The Woman at the Well",
      jn: "4:5-42",
      notes: [
        "Jews and Samaritans had been divided for centuries over worship, scripture, and descent; the Samaritans' temple on Mount Gerizim had been destroyed by a Jewish ruler about 150 years earlier. That a Jewish teacher would ask a Samaritan woman for a drink is what surprises her.",
        "This is the longest conversation Jesus has with anyone in the Gospels, and the first time in John that He plainly says He is the Messiah.",
      ],
    },
    {
      id: "welcomed-in-galilee", day: "samaria", title: "Welcomed in Galilee",
      jn: "4:43-45",
      notes: [
        "Here the first three Gospels pick up the story again: “Jesus went into Galilee and proclaimed the gospel of God” (Mark 1:14–15). The great Galilean ministry that follows is the next story.",
      ],
    },
  ],
}]);
