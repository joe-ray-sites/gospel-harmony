/*
 * Story: The Kingdom Comes to Galilee — the opening of the great Galilean ministry, up to the choosing of the Twelve.
 * Follows A. T. Robertson's Harmony, sections 37–53 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "galilee",
  title: "The Kingdom Comes to Galilee",
  short: "Galilee",
  era: "c. AD 28 · Capernaum & Galilee",
  act: "ministry",
  order: 30,
  sub: "From the synagogue at Nazareth to the twelve on the mountain.",
  blurb: "Rejected in His hometown, Jesus makes Capernaum His base. He calls fishermen, heals the sick, touches a leper, forgives a paralyzed man, eats with tax collectors, and clashes with the Pharisees over the Sabbath — then chooses twelve to be with Him.",
  lede: "Back in Galilee, Jesus announces that the kingdom of God has come near, and for a season everything happens at once. Mark tells it at full speed — “immediately” is his favorite word — and Matthew and Luke follow much of his order, so this is where the first three Gospels run most closely side by side. John adds a visit to Jerusalem and a healing at the pool of Bethesda. By the end, the crowds come from every direction, the religious leaders are plotting, and Jesus has chosen the Twelve.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 37–53), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. The order follows Mark, which Luke largely shares. Matthew gathers many of these events into his chapters 8–9 and 12, arranged by theme around the Sermon on the Mount, so his parallels jump about; the notes point these out.",
  start: "fishers-of-men",
  range: {
    mt: [[[4, 13], [4, 25]], [[8, 2], [8, 4]], [[8, 14], [8, 17]], [[9, 1], [9, 17]], [[12, 1], [12, 21]]],
    mk: [[[1, 15], [3, 19]]],
    lk: [[[4, 15], [6, 16]]],
    jn: [[[4, 46], [5, 47]]],
  },

  days: [
    {
      id: "kingdom-near", kicker: "Part One", short: "Nazareth", label: "The Kingdom Is Near", theme: "Hometown and New Home",
      desc: "Jesus preaches across Galilee, heals an official's son from a distance, and is driven out of the synagogue in Nazareth. He settles in Capernaum, a fishing town on the lake.",
    },
    {
      id: "fishers", kicker: "Part Two", short: "Capernaum", label: "Fishers of Men", theme: "A Day in Capernaum",
      desc: "Jesus calls four fishermen from their nets. On a single Sabbath He drives out an unclean spirit in the synagogue, heals Simon's mother-in-law, and by sunset the whole town is at the door.",
    },
    {
      id: "authority", kicker: "Part Three", short: "Authority", label: "Authority on Earth", theme: "A Leper, a Paralytic, a Tax Collector",
      desc: "Jesus touches a man with leprosy, forgives a paralyzed man's sins before healing him, and calls a tax collector to follow Him — and then eats with his friends.",
    },
    {
      id: "sabbath", kicker: "Part Four", short: "Sabbath", label: "Lord of the Sabbath", theme: "The First Great Conflict",
      desc: "In Jerusalem and then in Galilee, Jesus heals on the Sabbath and defends His disciples for picking grain. The Pharisees begin to plot against Him.",
    },
    {
      id: "twelve", kicker: "Part Five", short: "The Twelve", label: "The Twelve", theme: "Chosen on the Mountain",
      desc: "Crowds come from as far as Idumea and Tyre. After a night of prayer, Jesus chooses twelve of His disciples and names them apostles.",
    },
  ],

  pericopes: [
    /* ───────────── THE KINGDOM IS NEAR ───────────── */
    {
      id: "kingdom-near", day: "kingdom-near", title: "“The Kingdom of God Is Near”",
      mt: "4:17", mk: "1:15", lk: "4:15",
      weave: [["mt", "4:17", { end: "began to preach," }], ["mk", "1:15"], ["lk", "4:15"]],
      notes: [
        "Matthew, writing for a Jewish audience, usually says “kingdom of heaven,” avoiding the divine name as many Jews did. Mark and Luke say “kingdom of God.” They mean the same thing: God's reign arriving in Jesus.",
      ],
    },
    {
      id: "officials-son", day: "kingdom-near", title: "An Official's Son Is Healed",
      jn: "4:46-54",
      notes: [
        "The man was probably an officer of Herod Antipas. Cana is about 25 km (16 miles) from Capernaum: Jesus heals the boy without going there, and the father learns it happened at the very hour Jesus spoke.",
        "John counts this as Jesus' “second sign,” the first being the water turned to wine in the same village.",
        "Some readers identify this with the centurion's servant in Matthew 8 and Luke 7, also healed at a distance in Capernaum. The differences (a son, not a servant; a Jewish official, not a Gentile soldier) lead most harmonies to treat them as two events.",
      ],
    },
    {
      id: "nazareth-rejection", day: "kingdom-near", title: "Rejected at Nazareth",
      lk: "4:16-30",
      notes: [
        "Luke places this visit at the start of Jesus' ministry as a kind of manifesto: Isaiah 61, “to proclaim good news to the poor.” Matthew (13:53–58) and Mark (6:1–6) tell of a rejection at Nazareth much later. Some think Luke moved that event forward; Robertson and many others count two visits.",
        "Jesus' examples — a widow of Sidon and Naaman the Syrian — were both Gentiles. That, more than the claim to fulfill Isaiah, is what enrages the congregation.",
      ],
    },
    {
      id: "capernaum-home", day: "kingdom-near", title: "A New Home in Capernaum",
      mt: "4:13-16",
      notes: [
        "Matthew sees Isaiah 9:1–2 fulfilled: “Galilee of the Gentiles … the people living in darkness have seen a great light.” Zebulun and Naphtali were the old tribal lands around the lake.",
        "Mark calls Capernaum Jesus' “home” (2:1), and Matthew His “own town” (9:1).",
      ],
    },

    /* ───────────── FISHERS OF MEN ───────────── */
    {
      id: "fishers-of-men", day: "fishers", title: "Fishers of Men",
      mt: "4:18-22", mk: "1:16-20", lk: "5:1-11",
      weave: [["lk", "5:1-11"]],
      notes: [
        "Mark and Matthew tell a brief call by the shore: “Follow Me, and I will make you fishers of men.” Luke tells a fuller story with a miraculous catch. Most harmonies take them as one event told two ways; some see two.",
        "Only Mark mentions the hired men left in the boat with Zebedee — a sign that the family fishing business was doing well.",
        "These men had met Jesus a year earlier at the Jordan (John 1:35–42). This is the moment they leave their work to follow Him.",
      ],
    },
    {
      id: "unclean-spirit", day: "fishers", title: "Authority in the Synagogue",
      mk: "1:21-28", lk: "4:31-37",
      weave: [["mk", "1:21-28"]],
      notes: [
        "The remains of a white limestone synagogue still stand at Capernaum. It dates from the 4th or 5th century, but it was built on the black basalt foundations of an earlier building, which may be the synagogue Jesus taught in.",
        "Unlike the scribes, who taught by citing earlier teachers, Jesus spoke on His own authority — and the spirit obeyed Him.",
      ],
    },
    {
      id: "mother-in-law", day: "fishers", title: "Simon's Mother-in-Law and Many Others",
      mt: "8:14-17", mk: "1:29-34", lk: "4:38-41",
      weave: [["mk", "1:29-34"], ["mt", "8:17"]],
      notes: [
        "Simon Peter was married; Paul mentions later that Peter's wife traveled with him (1 Corinthians 9:5). Excavations under an octagonal church at Capernaum uncovered a house venerated by early Christians as Peter's.",
        "The crowds wait until sunset because it is the Sabbath: carrying the sick would have been work.",
        "Only Luke, traditionally a physician, says it was a “high fever.”",
      ],
    },
    {
      id: "first-tour", day: "fishers", title: "Preaching Throughout Galilee",
      mt: "4:23-25", mk: "1:35-39", lk: "4:42-44",
      weave: [["mk", "1:35-39"], ["mt", "4:24-25"]],
      notes: [
        "Jesus slips away before dawn to pray, and refuses to stay where He is popular: “That is why I have come.”",
        "Luke says He preached in the synagogues “of Judea.” Some manuscripts read “Galilee”; Luke sometimes uses Judea for the whole land of the Jews.",
      ],
    },

    /* ───────────── AUTHORITY ───────────── */
    {
      id: "leper", day: "authority", title: "Jesus Touches a Leper",
      mt: "8:2-4", mk: "1:40-45", lk: "5:12-16",
      weave: [["mk", "1:40-45"], ["lk", "5:16"]],
      notes: [
        "The Law required anyone with a skin disease to live apart and call out “Unclean!” (Leviticus 13:45–46). Touching him should have made Jesus unclean; instead the man is made clean.",
        "Jesus sends him to the priest with the offering Moses commanded (Leviticus 14), “as a testimony to them.”",
        "Matthew places this healing just after the Sermon on the Mount, as the first of ten miracles in his chapters 8–9.",
      ],
    },
    {
      id: "paralytic", day: "authority", title: "Through the Roof",
      mt: "9:1-8", mk: "2:1-12", lk: "5:17-26",
      weave: [["mk", "2:1-2"], ["lk", "5:17"], ["mk", "2:3-12"]],
      notes: [
        "Mark says the friends uncovered the roof and made an opening; Luke, perhaps writing for readers used to tiled roofs, says they lowered him “through the tiles.” Galilean houses had flat roofs of beams, branches, and packed mud, reached by an outside stair.",
        "This is the first open clash with the scribes: only God can forgive sins, they reason, and they are right. Jesus heals the man to show that “the Son of Man has authority on earth to forgive sins.”",
      ],
    },
    {
      id: "levi", day: "authority", title: "The Call of Levi",
      mt: "9:9-13", mk: "2:13-17", lk: "5:27-32",
      weave: [["mk", "2:13-16"], ["mt", "9:12-13"]],
      notes: [
        "Mark and Luke call him Levi; Matthew's Gospel calls him Matthew. He may have had two names, as Simon was also Peter.",
        "His booth at Capernaum likely collected tolls on goods for Herod Antipas, on the trade road past the lake.",
        "Only Matthew adds Hosea 6:6, “I desire mercy, not sacrifice,” which Jesus quotes again in the grain fields (Matthew 12:7).",
      ],
    },
    {
      id: "fasting-question", day: "authority", title: "New Wine, New Wineskins",
      mt: "9:14-17", mk: "2:18-22", lk: "5:33-39",
      weave: [["mk", "2:18-22"], ["lk", "5:39"]],
      notes: [
        "Pious Jews often fasted twice a week (Luke 18:12); John's disciples and the Pharisees did. Jesus answers that no one fasts at a wedding while the bridegroom is present.",
        "Only Luke adds the wry last line: “no one after drinking old wine wants new.”",
      ],
    },

    /* ───────────── SABBATH ───────────── */
    {
      id: "bethesda", day: "sabbath", title: "The Pool of Bethesda",
      jn: "5:1-47",
      notes: [
        "John does not name the feast. Robertson suggests Passover, which would mark a second Passover in Jesus' ministry; others suggest Purim, Pentecost, or Tabernacles.",
        "Verse 4, about an angel stirring the water, is missing from the earliest manuscripts and is left out of most modern translations.",
        "Archaeologists have uncovered two large pools north of the temple, by St. Anne's Church, divided by a central wall. Colonnades around the four sides and one across the middle would make John's “five covered colonnades.”",
        "The healing sets off Jesus' long defense of His work: “My Father is working until now, and I am working.” From here on, John says, the leaders sought to kill Him.",
      ],
    },
    {
      id: "grain-fields", day: "sabbath", title: "Lord of the Sabbath",
      mt: "12:1-8", mk: "2:23-28", lk: "6:1-5",
      weave: [["mk", "2:23-26"], ["mt", "12:5-7"], ["mk", "2:27-28"]],
      notes: [
        "Picking grain by hand in a neighbor's field was allowed (Deuteronomy 23:25). The objection was that rubbing the heads to free the kernels was harvesting, one of the kinds of work forbidden on the Sabbath.",
        "Mark names Abiathar as high priest; in 1 Samuel 21 the priest is his father Ahimelech. Mark may mean “in the time of Abiathar,” who became the better-known high priest. Matthew and Luke leave the name out.",
        "Only Mark has the saying “The Sabbath was made for man, not man for the Sabbath.”",
      ],
    },
    {
      id: "withered-hand", day: "sabbath", title: "A Withered Hand",
      mt: "12:9-14", mk: "3:1-6", lk: "6:6-11",
      weave: [["mk", "3:1-6"]],
      notes: [
        "Only Matthew has Jesus' argument from a sheep fallen into a pit; only Luke says it was the man's right hand; only Mark mentions Jesus' anger.",
        "Mark says the Pharisees began plotting with the Herodians — supporters of Herod Antipas, ordinarily their opponents — how to destroy Him.",
      ],
    },

    /* ───────────── THE TWELVE ───────────── */
    {
      id: "crowds-by-sea", day: "twelve", title: "Crowds from Every Direction",
      mt: "12:15-21", mk: "3:7-12",
      weave: [["mk", "3:7-12"], ["mt", "12:17-21"]],
      notes: [
        "Mark's list of places — Galilee, Judea, Jerusalem, Idumea, beyond the Jordan, Tyre and Sidon — covers every direction, Jewish and Gentile.",
        "Matthew quotes Isaiah 42:1–4, the longest Old Testament quotation in his Gospel: “A bruised reed He will not break.”",
      ],
    },
    {
      id: "twelve-chosen", day: "twelve", title: "Jesus Chooses the Twelve",
      mk: "3:13-19", lk: "6:12-16",
      weave: [["lk", "6:12"], ["mk", "3:13-19"]],
      notes: [
        "Twelve echoes the twelve tribes of Israel: Jesus is reconstituting God's people around Himself.",
        "The four lists of the Twelve (Matthew 10, Mark 3, Luke 6, Acts 1) always begin with Peter and end with Judas Iscariot, and keep the names in the same three groups of four. One name differs: Mark and Matthew have Thaddaeus, Luke and Acts “Judas son of James.” He was probably one man with two names.",
        "Matthew gives his list later, when Jesus sends the Twelve out (Matthew 10:2–4).",
      ],
    },
  ],
}]);
