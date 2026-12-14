/*
 * Story: Parables and Power — the height of the Galilean ministry, from the centurion's servant to the death of John the Baptist.
 * Follows A. T. Robertson's Harmony, sections 55–71 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "parables",
  title: "Parables and Power",
  short: "Parables",
  era: "c. AD 28–29 · Galilee & the lake",
  act: "ministry",
  order: 50,
  sub: "Seeds and storms, a dead girl raised, and the Twelve sent out.",
  blurb: "Jesus teaches in parables from a boat — the sower, the mustard seed, the hidden treasure — then shows His power over a storm, a legion of demons, sickness and death. His family thinks He is out of His mind, the scribes say He works for Beelzebul, and Herod has John beheaded.",
  lede: "Jesus is now famous across Galilee, and opinion about Him divides. A Roman centurion trusts Him completely; His own family comes to take Him home; scribes from Jerusalem say His power comes from the prince of demons; and in prison John the Baptist sends to ask, “Are You the One who was to come?” Jesus answers in two ways. He tells parables, stories that reveal the kingdom to those with ears to hear and hide it from those without. And He acts: He calms a storm, frees a man possessed by a legion, heals a woman by her touch, and raises a girl from the dead. The story ends as He sends the Twelve to do the same, and Herod, hearing of it, fears that John has come back to life.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 55–71), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. Mark's order is followed from the Beelzebul controversy onward. Matthew places the storm, the Gerasene demoniac and Jairus' daughter in his chapters 8–9, before the parables, as part of his collection of ten miracles; the notes point these out.",
  start: "sower",
  range: {
    mt: [[[8, 5], [8, 13]], [[8, 18], [8, 18]], [[8, 23], [8, 34]], [[9, 18], [11, 30]], [[12, 22], [14, 12]]],
    mk: [[[3, 20], [6, 29]]],
    lk: [[[7, 1], [9, 9]]],
  },
  absent: { jn: "John records none of these events" },

  days: [
    {
      id: "prophet", kicker: "Part One", short: "A Great Prophet", label: "A Great Prophet Has Appeared", theme: "Faith Found in Unexpected Places",
      desc: "A Gentile officer's faith, a widow's son raised at Nain, a question from John in prison, and a sinful woman at a Pharisee's table. Women who had been healed travel with Jesus and support Him.",
    },
    {
      id: "divided", kicker: "Part Two", short: "Beelzebul", label: "A House Divided", theme: "Opposition Hardens",
      desc: "Jesus' family thinks He is out of His mind. Scribes from Jerusalem say He drives out demons by the prince of demons. Others demand a sign. Jesus answers: whoever does God's will is My brother and sister and mother.",
    },
    {
      id: "by-the-sea", kicker: "Part Three", short: "Parables", label: "Parables by the Sea", theme: "Secrets of the Kingdom",
      desc: "From a boat Jesus teaches the crowds on the shore: a sower, seed that grows by itself, weeds among the wheat, a mustard seed, yeast. In the house He explains them to His disciples and adds more: treasure, a pearl, a net.",
    },
    {
      id: "power", kicker: "Part Four", short: "Power", label: "Even the Wind and the Sea", theme: "Power over Nature, Demons, Disease and Death",
      desc: "Jesus stills a storm on the lake, frees a man possessed by a legion of demons, heals a woman who touches His cloak, and raises Jairus' daughter.",
    },
    {
      id: "sent", kicker: "Part Five", short: "Sent Out", label: "Sent Out Two by Two", theme: "The Mission of the Twelve",
      desc: "Rejected again in Nazareth, Jesus sends the Twelve through Galilee to preach and heal. Herod hears of it and fears John has risen; the story of John's death is told.",
    },
  ],

  pericopes: [
    /* ───────────── A GREAT PROPHET ───────────── */
    {
      id: "centurions-servant", day: "prophet", title: "The Centurion's Servant",
      mt: "8:5-13", lk: "7:1-10",
      weave: [["lk", "7:1-9"], ["mt", "8:11-12"], ["lk", "7:10"]],
      notes: [
        "Luke says the centurion sent Jewish elders, and then friends, and never met Jesus himself; Matthew tells it as though he came in person. Ancient readers took it for granted that what a man does through his messengers, he does himself.",
        "A centurion commanded about a hundred soldiers. In Capernaum he probably served Herod Antipas, whose troops were organized on the Roman model, rather than Rome directly.",
        "Only Matthew has the saying about many coming from east and west to feast with Abraham; Luke has it in another setting (13:28–29).",
      ],
    },
    {
      id: "widow-of-nain", day: "prophet", title: "A Widow's Son at Nain",
      lk: "7:11-17",
      notes: [
        "Nain lies about 10 km (6 miles) southeast of Nazareth. Only Luke tells this story.",
        "A widow who lost her only son lost her support as well. Jesus touches the open bier, as He had touched the leper.",
        "The crowd's response, “A great prophet has appeared among us,” recalls Elijah, who raised a widow's son at Zarephath (1 Kings 17), and Elisha, who raised a boy at Shunem, just over the hill from Nain (2 Kings 4).",
      ],
    },
    {
      id: "johns-question", day: "prophet", title: "“Are You the One Who Was to Come?”",
      mt: "11:2-19", lk: "7:18-35",
      weave: [["mt", "11:2-15"], ["lk", "7:29-30"], ["mt", "11:16-19"]],
      notes: [
        "John was in prison at Machaerus, Herod's fortress east of the Dead Sea, according to Josephus. Expecting a Messiah who would bring judgment, he may have been puzzled by one who brought healing.",
        "Jesus answers with Isaiah's promises (35:5–6; 61:1): the blind see, the lame walk, the poor hear good news.",
        "“Among those born of women there has risen no one greater than John the Baptist” — yet “even the least in the kingdom of heaven is greater than he.”",
      ],
    },
    {
      id: "woes-cities", day: "prophet", title: "“Come to Me, All You Who Are Weary”",
      mt: "11:20-30",
      notes: [
        "Chorazin, Bethsaida and Capernaum lay within a few miles of one another at the north end of the lake. Their ruins can still be visited; Chorazin's black basalt synagogue dates from a few centuries later.",
        "Luke has the woes on the cities when Jesus sends out the seventy-two (10:13–15), and the prayer of thanks afterward (10:21–22).",
        "A yoke joined two oxen to a plow. Rabbis spoke of “the yoke of the Law”; Jesus offers His own yoke, which is easy.",
      ],
    },
    {
      id: "sinful-woman", day: "prophet", title: "A Sinful Woman Anoints Jesus' Feet",
      lk: "7:36-50",
      notes: [
        "Guests reclined on couches with their feet away from the table, so the woman could stand behind Him at His feet. Uninvited people could come in and watch a banquet.",
        "This is a different event from the anointing at Bethany in the last week (Mark 14, Matthew 26, John 12), though the host there is also named Simon. The woman is unnamed; tradition since Pope Gregory the Great (AD 591) identified her with Mary Magdalene, but the text does not.",
        "Jesus' parable of the two debtors: the one forgiven more will love more.",
      ],
    },
    {
      id: "women-followers", day: "prophet", title: "The Women Who Traveled with Jesus",
      lk: "8:1-3",
      notes: [
        "Only Luke mentions these women here. Mary Magdalene, Joanna and others will be the witnesses of the crucifixion and the empty tomb (Luke 23:49, 24:10).",
        "Joanna's husband Chuza managed Herod Antipas' household: Jesus' support reached even into Herod's court.",
        "Magdala was a fishing town on the western shore of the lake, a few miles south of Capernaum.",
      ],
    },

    /* ───────────── A HOUSE DIVIDED ───────────── */
    {
      id: "beelzebul", day: "divided", title: "A House Divided",
      mt: "12:22-37", mk: "3:20-30",
      weave: [["mk", "3:20-21"], ["mt", "12:22-23"], ["mk", "3:22-30"], ["mt", "12:33-37"]],
      notes: [
        "Only Mark says Jesus' family set out to take custody of Him, saying, “He is out of His mind.”",
        "Beelzebul may mean “lord of the house” or “lord of the heights”; a similar name, Baal-zebub (“lord of the flies”), was a Philistine god (2 Kings 1:2). Here it is a name for Satan.",
        "Jesus' reply: Satan would not fight against himself. Rather, Jesus has tied up the strong man and is plundering his house.",
        "The sin that will not be forgiven is blasphemy against the Holy Spirit — in context, calling the Spirit's work the devil's.",
      ],
    },
    {
      id: "sign-of-jonah", day: "divided", title: "The Sign of Jonah",
      mt: "12:38-45",
      notes: [
        "Jonah spent “three days and three nights” in the great fish; by Jewish reckoning, any part of a day counted as a day, so Friday to Sunday morning was “three days.”",
        "Luke has a version of this teaching later (11:24–26, 29–32).",
      ],
    },
    {
      id: "true-family", day: "divided", title: "Jesus' Mother and Brothers",
      mt: "12:46-50", mk: "3:31-35", lk: "8:19-21",
      weave: [["mk", "3:31-35"]],
      notes: [
        "Mark sandwiches the Beelzebul controversy between His family's setting out (3:21) and their arrival (3:31), so readers compare the two misunderstandings.",
        "Mark and Matthew name His brothers as James, Joses (or Joseph), Judas and Simon (Mark 6:3; Matthew 13:55). Whether they were younger sons of Mary, sons of Joseph by an earlier marriage, or cousins has been debated since the 4th century.",
        "Luke places this after the parables (8:19–21).",
      ],
    },

    /* ───────────── PARABLES BY THE SEA ───────────── */
    {
      id: "sower", day: "by-the-sea", title: "The Parable of the Sower",
      mt: "13:1-23", mk: "4:1-25", lk: "8:4-18",
      weave: [["mk", "4:1-12"], ["mt", "13:16-17"], ["mk", "4:13-25"]],
      notes: [
        "Jesus teaches from a boat. A cove near Tabgha, called the Bay of Parables, forms a natural amphitheater; acoustic tests there have shown a voice carries clearly from the water to a large crowd on the slope.",
        "In Palestine seed was often sown before plowing, so some inevitably fell on the path, on rocky ground and among thorns.",
        "A yield of thirtyfold or a hundredfold was extraordinary: ordinary harvests returned perhaps seven to tenfold.",
        "Parables both reveal and conceal. Jesus quotes Isaiah 6:9–10: the same story opens the eyes of some and leaves others seeing but not perceiving.",
      ],
    },
    {
      id: "seed-growing", day: "by-the-sea", title: "The Seed That Grows by Itself",
      mk: "4:26-29",
      notes: [
        "This is the only parable that appears in Mark alone. The farmer sleeps and rises, and the seed grows “he knows not how.”",
      ],
    },
    {
      id: "weeds", day: "by-the-sea", title: "The Weeds Among the Wheat",
      mt: "13:24-30",
      notes: [
        "The weed was probably darnel, a ryegrass that looks almost exactly like wheat until it heads out. Its seeds can carry a toxic fungus.",
        "Roman law had penalties for sowing darnel in an enemy's field, so the scenario was not far-fetched.",
      ],
    },
    {
      id: "mustard-seed", day: "by-the-sea", title: "The Mustard Seed and the Leaven",
      mt: "13:31-35", mk: "4:30-34",
      weave: [["mk", "4:30-32"], ["mt", "13:33"], ["mk", "4:33-34"]],
      notes: [
        "Black mustard can grow to the height of a man or more in a single season. The mustard seed was proverbially the smallest thing.",
        "Three measures of flour was a huge amount, perhaps 40 liters (about 9 gallons) — enough bread for a hundred people or more.",
        "Matthew quotes Psalm 78:2, a psalm of Asaph, whom 2 Chronicles 29:30 calls a seer.",
        "Luke has the mustard seed and the leaven later (13:18–21).",
      ],
    },
    {
      id: "weeds-explained", day: "by-the-sea", title: "The Weeds Explained",
      mt: "13:36-43",
      notes: [
        "Jesus leaves the crowds and explains the parable “in the house,” perhaps Peter's house at Capernaum.",
        "The field is the world; the harvest is the end of the age.",
      ],
    },
    {
      id: "treasure-pearl-net", day: "by-the-sea", title: "Treasure, a Pearl, and a Net",
      mt: "13:44-53",
      notes: [
        "In a land often crossed by armies, people buried valuables. A find in someone else's field would belong to the landowner, so the finder buys the field.",
        "Pearls came from the Red Sea, the Persian Gulf and India, and the finest were worth a fortune.",
        "The dragnet was weighted at the bottom and floated at the top; it caught everything, and the fishermen sorted the catch on shore. The Law forbade fish without fins and scales (Leviticus 11:9–12).",
        "“When Jesus had finished these parables” ends the third of Matthew's five great discourses.",
      ],
    },

    /* ───────────── EVEN THE WIND AND THE SEA ───────────── */
    {
      id: "storm-stilled", day: "power", title: "Jesus Calms the Storm",
      mt: "8:18; 8:23-27", mk: "4:35-41", lk: "8:22-25",
      weave: [["mk", "4:35-41"]],
      notes: [
        "The Sea of Galilee lies about 210 m (690 ft) below sea level, ringed by hills. Cool air pouring down from the heights can whip up sudden, violent storms.",
        "In 1986 drought uncovered the hull of a 1st-century fishing boat near Magdala, about 8 m (27 ft) long, large enough for Jesus and the Twelve. It is now displayed at Kibbutz Ginosar.",
        "Only Mark mentions the cushion in the stern and the other boats.",
        "In the Old Testament, only God rules the raging sea (Psalm 89:9; 107:29). The disciples' question — “Who is this?” — is the question of the whole story.",
      ],
    },
    {
      id: "gerasene", day: "power", title: "Legion",
      mt: "8:28-34", mk: "5:1-20", lk: "8:26-39",
      weave: [["mk", "5:1-20"]],
      notes: [
        "Manuscripts and Gospels vary between Gerasenes, Gadarenes and Gergesenes. Gerasa and Gadara were cities of the Decapolis some distance from the lake; the event most likely took place near Kursi on the eastern shore, where there is a steep slope near the water and a Byzantine monastery marks the site.",
        "Matthew has two demoniacs; Mark and Luke focus on one.",
        "A Roman legion had about 5,000 soldiers. Pigs mark this as Gentile territory: Jews did not keep them.",
        "Unusually, Jesus tells the healed man to go home and tell what God has done. He tells it throughout the Decapolis.",
      ],
    },
    {
      id: "jairus-daughter", day: "power", title: "Jairus' Daughter and the Woman Who Touched His Cloak",
      mt: "9:18-26", mk: "5:21-43", lk: "8:40-56",
      weave: [["mk", "5:21-43"]],
      notes: [
        "Mark interweaves two stories joined by the number twelve: a girl of twelve years and a woman ill for twelve years.",
        "The woman's bleeding made her ritually unclean (Leviticus 15:25–27), and anyone she touched as well. Instead, her touch makes her clean.",
        "Only Mark preserves Jesus' Aramaic words: “Talitha koum” — “Little girl, I say to you, get up!”",
        "Matthew has Jairus say his daughter “has just died”; in Mark and Luke she is dying, and messengers bring word of her death on the way.",
      ],
    },
    {
      id: "two-blind-men", day: "power", title: "Two Blind Men and a Mute",
      mt: "9:27-34",
      notes: [
        "“Son of David” was a messianic title. Matthew tells a similar story near Jericho (20:29–34).",
        "This completes Matthew's ten miracles in chapters 8–9.",
      ],
    },

    /* ───────────── SENT OUT ───────────── */
    {
      id: "nazareth-again", day: "sent", title: "A Prophet Without Honor",
      mt: "13:54-58", mk: "6:1-6",
      weave: [["mk", "6:1-6"]],
      notes: [
        "Mark calls Jesus “the carpenter”; Matthew, “the carpenter's son.” The Greek tektōn means a builder who worked in wood or stone. Sepphoris, a city Herod Antipas was rebuilding, was an hour's walk from Nazareth.",
        "Mark says Jesus “could not perform any miracles there,” except a few healings, and He “was amazed at their unbelief.” Matthew says He “did not do many miracles there.”",
        "Luke tells of a rejection at Nazareth at the start of the ministry (4:16–30); see the note in that story.",
      ],
    },
    {
      id: "twelve-sent", day: "sent", title: "The Twelve Sent Out",
      mt: "9:35-38; 10:1-42; 11:1", mk: "6:7-13", lk: "9:1-6",
      weave: [["mt", "9:35-38"], ["mt", "10:1-42"], ["mk", "6:12-13"]],
      notes: [
        "Matthew gathers Jesus' instructions into the second of his five great discourses. Parts of it look ahead to later persecution: governors, kings and the Gentiles.",
        "The Gospels differ on details: Mark allows a staff and sandals; Matthew and Luke forbid a staff, and Matthew sandals. Perhaps the point is the same — go as you are, without extra provision.",
        "Shaking the dust off one's feet was what pious Jews did on leaving Gentile land. Doing it to a Jewish town was a strong sign.",
        "Only Mark says they anointed the sick with oil (compare James 5:14).",
      ],
    },
    {
      id: "death-of-john", day: "sent", title: "The Death of John the Baptist",
      mt: "14:1-12", mk: "6:14-29", lk: "9:7-9",
      weave: [["mk", "6:14-29"]],
      notes: [
        "Herodias had left her first husband, another son of Herod the Great (Mark calls him Philip; he is not Philip the tetrarch), to marry his half-brother Antipas, who in turn divorced the daughter of the Nabataean king Aretas IV. John publicly condemned the marriage (Leviticus 18:16).",
        "Josephus names her daughter Salome and says John was executed at Machaerus, the fortress-palace east of the Dead Sea. He says Antipas feared John's influence might lead to an uprising.",
        "Mark calls Antipas “king,” a title he never officially held. His later request to Rome to be made king led to his exile in AD 39.",
        "Mark tells the story as a flashback: John had already died before the Twelve set out.",
      ],
    },
  ],
}]);
