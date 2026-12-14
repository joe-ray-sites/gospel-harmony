/*
 * Story: The Sermon on the Mount — Matthew 5–7 beside Luke's Sermon on the Plain (Luke 6:17–49).
 * Follows A. T. Robertson's Harmony, section 54 and its eight subdivisions (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "sermon",
  title: "The Sermon on the Mount",
  short: "Sermon",
  era: "c. AD 28 · A mountain in Galilee",
  act: "ministry",
  order: 40,
  sub: "The kingdom's blessings, its righteousness, and the house built on the rock.",
  blurb: "The most famous words Jesus ever spoke: the Beatitudes, salt and light, “love your enemies,” the Lord's Prayer, the birds of the air, the narrow gate, and the two builders. Matthew's sermon read beside Luke's shorter Sermon on the Plain.",
  lede: "Having chosen the Twelve, Jesus sits down to teach. Matthew gathers His words into three great chapters on a mountain; Luke gives a shorter sermon on “a level place” with blessings and woes. The two share a beginning, an ending, and much in between, and most scholars think they record the same occasion. Here they are read together, in Matthew's order, with Luke beside him wherever he runs in parallel. Matthew has material Luke places elsewhere, such as the Lord's Prayer (Luke 11), and the notes point these out.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (section 54, with his eight subdivisions), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. Luke's verses are set beside their closest parallels in Matthew; Luke 6:31, the Golden Rule, stands where Matthew places it.",
  start: "beatitudes",
  absent: { mk: "Mark records no sermon here", jn: "John records no sermon here" },
  range: {
    mt: [[[5, 1], [8, 1]]],
    lk: [[[6, 17], [6, 49]]],
  },

  days: [
    {
      id: "blessed", kicker: "Part One", short: "Blessed", label: "Blessed Are You", theme: "The Beatitudes",
      desc: "Crowds gather from Judea, Jerusalem and the coast of Tyre and Sidon. Jesus begins with blessings on the poor, the mourning and the persecuted, and in Luke with woes on the rich and well fed.",
    },
    {
      id: "law", kicker: "Part Two", short: "Salt & Light", label: "Salt, Light, and the Law", theme: "The Theme of the Sermon",
      desc: "His followers are salt and light. He has not come to abolish the Law and the Prophets but to fulfill them, and their righteousness must surpass that of the scribes and Pharisees.",
    },
    {
      id: "antitheses", kicker: "Part Three", short: "But I Tell You", label: "“But I Tell You”", theme: "Six Contrasts",
      desc: "“You have heard that it was said … but I tell you.” Anger, lust, divorce, oaths, retaliation and love for enemies: Jesus goes beneath the commandments to the heart.",
    },
    {
      id: "secret", kicker: "Part Four", short: "In Secret", label: "Your Father Who Sees in Secret", theme: "Giving, Prayer, Fasting",
      desc: "Real devotion is done for God, not for an audience. In the middle stands the prayer Jesus taught His disciples.",
    },
    {
      id: "treasure", kicker: "Part Five", short: "Treasure", label: "Treasure in Heaven", theme: "Single-Hearted Devotion",
      desc: "No one can serve two masters. Look at the birds of the air and the lilies of the field; seek first the kingdom of God.",
    },
    {
      id: "judging", kicker: "Part Six", short: "Judging & Asking", label: "Ask, Seek, Knock", theme: "Judging Others, Prayer, the Golden Rule",
      desc: "Take the beam out of your own eye first. Ask, and it will be given. Do to others as you would have them do to you.",
    },
    {
      id: "two-ways", kicker: "Part Seven", short: "Two Ways", label: "The Rock and the Sand", theme: "The Conclusion",
      desc: "A narrow gate and a wide one, good trees and bad, and two houses in a storm. The crowds are astonished: He teaches as one who has authority.",
    },
  ],

  pericopes: [
    /* ───────────── BLESSED ───────────── */
    {
      id: "sermon-setting", day: "blessed", title: "The Crowds and the Mountain",
      mt: "5:1-2", lk: "6:17-19",
      weave: [["lk", "6:17-19"], ["mt", "5:2"]],
      notes: [
        "Matthew says Jesus went up the mountain and sat down — the posture of a rabbi teaching. Luke says He came down and stood on “a level place.” A level area on a hillside would suit both; many readers also see Matthew deliberately echoing Moses on Sinai.",
        "Tradition places the sermon on the hill above Tabgha, near Capernaum, now called the Mount of Beatitudes. The Gospels do not name the mountain.",
        "Luke's crowd includes people from the coast of Tyre and Sidon — Gentile territory.",
      ],
    },
    {
      id: "beatitudes", day: "blessed", title: "The Beatitudes",
      mt: "5:3-12", lk: "6:20-23",
      weave: [["mt", "5:3-12"]],
      notes: [
        "Matthew has nine blessings, Luke four. Matthew's are mostly in the third person (“Blessed are the poor in spirit”); Luke's are addressed directly to the hearers (“Blessed are you who are poor”).",
        "Luke's are sharper and more concrete: the poor, the hungry “now,” those who weep “now.” Matthew's draw out the inner side: poor “in spirit,” hungry “for righteousness.”",
        "“Blessed” translates makarios: not a wish but a declaration that someone is truly well off in God's sight.",
      ],
    },
    {
      id: "woes-rich", day: "blessed", title: "Woe to You Who Are Rich",
      lk: "6:24-26",
      notes: [
        "Only Luke has the woes, which mirror his four blessings point for point: rich and poor, full and hungry, laughing and weeping, well spoken of and hated.",
        "Luke returns often to wealth and poverty: Mary's song (1:53), the rich fool (12:13–21), and the rich man and Lazarus (16:19–31).",
      ],
    },

    /* ───────────── SALT, LIGHT, AND THE LAW ───────────── */
    {
      id: "salt-light", day: "law", title: "Salt and Light",
      mt: "5:13-16",
      notes: [
        "Salt in the ancient world preserved and flavored food. Sodium chloride itself cannot lose its saltiness, but the salt gathered around the Dead Sea was mixed with other minerals and could be left as tasteless residue once the salt leached out.",
        "Oil lamps were small clay dishes. Putting one under a “basket” (a grain measure) would hide it or put it out.",
        "Luke has similar sayings in other settings (14:34–35; 8:16; 11:33).",
      ],
    },
    {
      id: "fulfill-law", day: "law", title: "Not to Abolish but to Fulfill",
      mt: "5:17-20",
      notes: [
        "The “smallest letter” is the Hebrew yod; the “least stroke of a pen” is probably one of the small hooks that tell similar letters apart.",
        "The scribes and Pharisees were known for careful obedience, so surpassing their righteousness would have sounded impossible. The six contrasts that follow show what Jesus means: a righteousness of the heart.",
      ],
    },

    /* ───────────── BUT I TELL YOU ───────────── */
    {
      id: "anger", day: "antitheses", title: "Anger",
      mt: "5:21-26",
      notes: [
        "“Raca” is an Aramaic insult, roughly “empty-head.” Jesus ranks contempt alongside murder.",
        "Reconciliation comes before worship: leave your gift at the altar and go first to your brother.",
        "Some later manuscripts add “without cause” after “angry with his brother”; the earliest omit it.",
      ],
    },
    {
      id: "adultery", day: "antitheses", title: "Lust",
      mt: "5:27-30",
      notes: [
        "The commandment forbade the act (Exodus 20:14); Jesus finds its root in the look of desire.",
        "Tearing out an eye and cutting off a hand are deliberate exaggeration, a common teaching style. Matthew repeats the saying in 18:8–9.",
      ],
    },
    {
      id: "divorce", day: "antitheses", title: "Divorce",
      mt: "5:31-32",
      notes: [
        "Deuteronomy 24:1–4 regulated divorce with a written certificate. The rabbinic schools of Shammai and Hillel debated its grounds: Shammai allowed it only for serious sexual misconduct, Hillel for almost any cause.",
        "Matthew's exception, “except for sexual immorality,” is not in Mark 10 or Luke 16:18. How to understand it has been debated since the early church.",
      ],
    },
    {
      id: "oaths", day: "antitheses", title: "Oaths",
      mt: "5:33-37",
      notes: [
        "People swore by heaven, earth or Jerusalem to avoid using God's name, and argued over which oaths were binding. Jesus' answer cuts through it all: let your yes be yes.",
        "James 5:12 repeats the teaching almost word for word.",
      ],
    },
    {
      id: "retaliation", day: "antitheses", title: "Turn the Other Cheek",
      mt: "5:38-42", lk: "6:29-30",
      weave: [["mt", "5:38-42"]],
      notes: [
        "“An eye for an eye” (Exodus 21:24) was originally meant to limit revenge to a just measure in the courts.",
        "A blow to the right cheek from a right-handed person would most likely be a backhanded slap: an insult more than an attack.",
        "Roman soldiers could compel civilians to carry their gear for a mile. Matthew uses the same Greek verb when Simon of Cyrene is forced to carry the cross (27:32).",
        "Luke puts these sayings within his teaching on love for enemies.",
      ],
    },
    {
      id: "love-enemies", day: "antitheses", title: "Love Your Enemies",
      mt: "5:43-48", lk: "6:27-28; 6:32-36",
      weave: [["mt", "5:43-48"]],
      notes: [
        "The Law commanded “love your neighbor” (Leviticus 19:18); nowhere does it say “hate your enemy.” Jesus is quoting how the command was commonly understood. The Dead Sea Scrolls community, for example, was taught to hate the “sons of darkness.”",
        "Matthew ends “be perfect, as your heavenly Father is perfect”; Luke, “be merciful, just as your Father is merciful.”",
      ],
    },

    /* ───────────── IN SECRET ───────────── */
    {
      id: "giving", day: "secret", title: "Giving to the Needy",
      mt: "6:1-4",
      notes: [
        "“Hypocrite” was the Greek word for a stage actor. Those who perform their piety “have their reward” — in full, already paid.",
        "There is no known record of trumpets actually blown for donors; the phrase is probably a vivid picture of self-advertisement.",
      ],
    },
    {
      id: "lords-prayer", day: "secret", title: "The Lord's Prayer",
      mt: "6:5-15",
      notes: [
        "Luke gives a shorter form of the prayer in a different setting, when a disciple asks, “Lord, teach us to pray” (Luke 11:1–4). Jesus may have taught it more than once.",
        "The familiar ending, “For Yours is the kingdom and the power and the glory forever,” is not in the earliest manuscripts of Matthew. A shorter form (“for Yours is the power and the glory forever”) appears in the Didache, an early church manual, and the line was probably added to Matthew from worship.",
        "“Debts” is Matthew's word; Luke has “sins.” In Aramaic one word could mean both.",
      ],
    },
    {
      id: "fasting-secret", day: "secret", title: "Fasting",
      mt: "6:16-18",
      notes: [
        "Those fasting sometimes went unwashed and put ashes on their heads. Jesus says to wash and anoint your head as on any normal day.",
        "Jesus assumes His followers will fast (“when you fast”), as He told the Pharisees they would once the bridegroom was taken (Mark 2:20).",
      ],
    },

    /* ───────────── TREASURE ───────────── */
    {
      id: "treasures", day: "treasure", title: "Treasures in Heaven",
      mt: "6:19-24",
      notes: [
        "Wealth was often stored as fine clothing, which moths could ruin, and in houses whose mud-brick walls thieves could dig through.",
        "“Money” is the Aramaic mamōna, wealth treated almost as a rival god.",
        "Luke has these sayings in other settings (12:33–34; 11:34–36; 16:13).",
      ],
    },
    {
      id: "do-not-worry", day: "treasure", title: "Do Not Worry",
      mt: "6:25-34",
      notes: [
        "The “lilies of the field” may be the wildflowers that cover Galilee's hills in spring, such as anemones. Dried grasses were used as fuel for clay ovens.",
        "Luke places a close parallel after the parable of the rich fool (12:22–31).",
      ],
    },

    /* ───────────── JUDGING & ASKING ───────────── */
    {
      id: "judging-others", day: "judging", title: "Do Not Judge",
      mt: "7:1-6", lk: "6:37-42",
      weave: [["lk", "6:37-42"], ["mt", "7:6"]],
      notes: [
        "Luke adds the image of grain poured into the fold of a robe, “pressed down, shaken together, and running over.”",
        "The speck and the beam may have been a carpenter's joke.",
        "Pigs were unclean animals, and “dogs” here are scavenging street dogs, not pets. The saying calls for discernment alongside the warning not to judge.",
      ],
    },
    {
      id: "ask-seek", day: "judging", title: "Ask, Seek, Knock",
      mt: "7:7-11",
      notes: [
        "Luke gives this teaching after the Lord's Prayer and the parable of the friend at midnight (11:9–13), and there says the Father gives “the Holy Spirit” rather than “good things.”",
        "Galilean fish and the flat round loaves of the time are the everyday food of the lakeside towns.",
      ],
    },
    {
      id: "golden-rule", day: "judging", title: "The Golden Rule",
      mt: "7:12", lk: "6:31",
      weave: [["mt", "7:12"]],
      notes: [
        "Rabbi Hillel, a generation earlier, is remembered as putting it negatively: “What is hateful to you, do not do to your neighbor; that is the whole Torah.” Jesus puts it positively.",
        "Luke places it in the middle of his teaching on love for enemies, between 6:30 and 6:32.",
      ],
    },

    /* ───────────── TWO WAYS ───────────── */
    {
      id: "narrow-gate", day: "two-ways", title: "The Narrow Gate",
      mt: "7:13-14",
      notes: [
        "The image of two ways, one to life and one to destruction, goes back to Deuteronomy 30:15–20 and Psalm 1.",
        "Luke has a similar saying about a narrow door on the road to Jerusalem (13:23–24).",
      ],
    },
    {
      id: "trees-fruit", day: "two-ways", title: "A Tree and Its Fruit",
      mt: "7:15-23", lk: "6:43-46",
      weave: [["mt", "7:15-20"], ["lk", "6:45"], ["mt", "7:21-23"]],
      notes: [
        "Only Luke has “out of the overflow of the heart the mouth speaks” here; Matthew uses it in another setting (12:34).",
        "Matthew warns against false prophets who work miracles; Luke has the shorter question “Why do you call Me ‘Lord, Lord,’ but do not do what I say?”",
      ],
    },
    {
      id: "two-builders", day: "two-ways", title: "The Wise and Foolish Builders",
      mt: "7:24-27", lk: "6:47-49",
      weave: [["mt", "7:24-27"]],
      notes: [
        "Galilean wadis are dry most of the year, but winter rains can turn them into torrents in hours. A house built on the dry sandy bed would look fine until the first storm.",
        "Luke's builder “dug down deep” to reach rock, and his flood is a river bursting its banks.",
        "Both sermons end with this parable, which is one reason most scholars think they record the same sermon.",
      ],
    },
    {
      id: "with-authority", day: "two-ways", title: "As One Who Had Authority",
      mt: "7:28-29; 8:1",
      notes: [
        "“When Jesus had finished saying these things” closes each of the five great blocks of teaching in Matthew (7:28; 11:1; 13:53; 19:1; 26:1). Many readers see an echo of the five books of Moses.",
        "Luke goes straight on to Capernaum and the centurion's servant (7:1).",
      ],
    },
  ],
}]);
