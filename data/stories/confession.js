/*
 * Story: “Who Do You Say I Am?” — the special training of the Twelve, from the feeding of the five thousand to the turn toward Jerusalem.
 * Follows A. T. Robertson's Harmony, sections 72–95 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "confession",
  title: "“Who Do You Say I Am?”",
  short: "Who Am I?",
  era: "c. AD 29 · Galilee, Phoenicia & Caesarea Philippi",
  act: "ministry",
  order: 60,
  sub: "Bread in the wilderness, Peter's confession, and the mountain of glory.",
  blurb: "Five thousand are fed and Jesus walks on the sea. Then He withdraws with the Twelve beyond Galilee, and at Caesarea Philippi asks the question at the heart of the Gospels: “Who do you say I am?” Peter answers, the Transfiguration follows, and Jesus sets His face toward Jerusalem.",
  lede: "This is the only miracle all four Gospels tell: five thousand fed from five loaves and two fish. The crowd wants to make Jesus king by force, and He refuses. From here He spends less time with the crowds and more with the Twelve, often outside Herod's Galilee — in the region of Tyre and Sidon, in the Decapolis, and at Caesarea Philippi near the source of the Jordan. There He asks who people say He is, and then, “But who do you say I am?” Peter's answer, “You are the Christ,” is the turning point of the first three Gospels. At once Jesus begins to teach that He must suffer, die and rise again. A week later three disciples see Him transfigured on a mountain, and the story ends as He resolutely sets out for Jerusalem.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 72–95), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. Mark's order is followed; Luke omits Mark 6:45–8:26 (sometimes called Luke's “great omission”), going straight from the feeding of the five thousand to Peter's confession. John joins the story for the feeding, the walking on the water, and the discourse on the bread of life.",
  start: "peters-confession",
  range: {
    mt: [[[8, 19], [8, 22]], [[14, 13], [18, 35]]],
    mk: [[[6, 30], [9, 50]]],
    lk: [[[9, 10], [9, 62]]],
    jn: [[[6, 1], [7, 10]]],
  },

  days: [
    {
      id: "bread", kicker: "Part One", short: "Bread", label: "Bread in the Wilderness", theme: "The Five Thousand",
      desc: "The Twelve return from their mission and Jesus feeds five thousand by the lake. The crowd wants to make Him king; He sends them away, walks to His disciples on the sea, and calls Himself the bread of life. Many stop following Him.",
    },
    {
      id: "beyond", kicker: "Part Two", short: "Beyond Galilee", label: "Beyond Galilee", theme: "Clean and Unclean",
      desc: "Pharisees from Jerusalem object to unwashed hands. Jesus goes north to the region of Tyre, where a Gentile mother will not take no for an answer, then into the Decapolis, where He heals a deaf man and feeds four thousand.",
    },
    {
      id: "christ", kicker: "Part Three", short: "The Christ", label: "“You Are the Christ”", theme: "Caesarea Philippi",
      desc: "Near the pagan shrines at the source of the Jordan, Jesus asks who His disciples say He is. Peter answers, and Jesus begins to teach that the Son of Man must suffer and die.",
    },
    {
      id: "mountain", kicker: "Part Four", short: "The Mountain", label: "The Mountain of Glory", theme: "The Transfiguration",
      desc: "Peter, James and John see Jesus transfigured, with Moses and Elijah. Below, the other disciples cannot heal a boy. Jesus foretells His death a second time.",
    },
    {
      id: "greatest", kicker: "Part Five", short: "The Greatest", label: "Who Is the Greatest?", theme: "Life Among the Disciples",
      desc: "Back in Capernaum the disciples argue over rank. Jesus sets a child among them and teaches about stumbling blocks, the lost sheep, and forgiving seventy-seven times.",
    },
    {
      id: "toward-jerusalem", kicker: "Part Six", short: "Jerusalem", label: "Set Toward Jerusalem", theme: "The Cost of Following",
      desc: "Jesus warns would-be followers of the cost, refuses His brothers' advice, and goes up to Jerusalem through Samaria, where a village will not receive Him.",
    },
  ],

  pericopes: [
    /* ───────────── BREAD IN THE WILDERNESS ───────────── */
    {
      id: "feeding-5000", day: "bread", title: "Five Thousand Fed",
      mt: "14:13-21", mk: "6:30-44", lk: "9:10-17", jn: "6:1-13",
      weave: [["mk", "6:30-37"], ["jn", "6:8-9"], ["mk", "6:38-44"], ["jn", "6:12-13"]],
      notes: [
        "This is the only miracle, apart from the resurrection, recorded in all four Gospels.",
        "Luke places it near Bethsaida, at the north end of the lake. Tradition marks it at Tabgha, where the Church of the Multiplication preserves a 5th-century mosaic of a basket of loaves between two fish.",
        "Only John says the loaves were barley — the bread of the poor — and that a boy brought them. John also notes that the Passover was near, linking the meal to the Exodus manna and the Last Supper.",
        "Mark's “green grass” fits early spring, when the hills around the lake are briefly green.",
      ],
    },
    {
      id: "make-him-king", day: "bread", title: "They Wanted to Make Him King",
      mt: "14:22-23", mk: "6:45-46", jn: "6:14-15",
      weave: [["jn", "6:14-15"], ["mk", "6:45-46"]],
      notes: [
        "Only John explains why Jesus hurried the disciples away: the crowd, calling Him “the Prophet,” meant to make Him king by force. A messiah who fed people in the wilderness looked like a new Moses and a rallying point for revolt.",
        "Matthew and Mark simply say He made the disciples leave at once and dismissed the crowd.",
      ],
    },
    {
      id: "walks-on-water", day: "bread", title: "Jesus Walks on the Water",
      mt: "14:24-33", mk: "6:47-52", jn: "6:16-21",
      weave: [["mt", "14:24-33"]],
      notes: [
        "The “fourth watch of the night” was about 3 to 6 a.m., by Roman reckoning.",
        "Only Matthew tells of Peter walking on the water and sinking. Mark, traditionally written from Peter's preaching, leaves it out.",
        "Jesus' words “Take courage! It is I” can also be translated “I am” — the divine name of Exodus 3:14. In the Old Testament, God alone “treads on the waves of the sea” (Job 9:8).",
        "Mark ends instead with the disciples' incomprehension: “their hearts were hardened.”",
      ],
    },
    {
      id: "gennesaret-healings", day: "bread", title: "Healings at Gennesaret",
      mt: "14:34-36", mk: "6:53-56",
      weave: [["mk", "6:53-56"]],
      notes: [
        "Gennesaret was the fertile plain on the northwest shore, between Magdala and Capernaum. Josephus praises its soil and climate.",
        "People begged to touch “the fringe of His cloak” — the tassels Jews wore at the corners of their garments (Numbers 15:38–39), as the bleeding woman had done.",
      ],
    },
    {
      id: "bread-of-life", day: "bread", title: "“I Am the Bread of Life”",
      jn: "6:22-59",
      notes: [
        "The crowd finds Jesus the next day in the synagogue at Capernaum (6:59) and asks for a sign like the manna Moses gave.",
        "This is the first of the seven “I am” sayings in John's Gospel.",
        "“Unless you eat the flesh of the Son of Man and drink His blood” shocked His hearers. Many Christians read these words in light of the Lord's Supper; others read them as a metaphor for believing. John records no institution of the Supper.",
      ],
    },
    {
      id: "words-of-life", day: "bread", title: "“To Whom Would We Go?”",
      jn: "6:60-71",
      notes: [
        "John's version of a confession by Peter: “You have the words of eternal life. We believe and know that You are the Holy One of God.”",
        "John notes here, for the first time, that Judas would betray Him.",
      ],
    },

    /* ───────────── BEYOND GALILEE ───────────── */
    {
      id: "unwashed-hands", day: "beyond", title: "Clean and Unclean",
      mt: "15:1-20", mk: "7:1-23", jn: "7:1",
      weave: [["jn", "7:1"], ["mk", "7:1-15"], ["mt", "15:12-14"], ["mk", "7:17-23"]],
      notes: [
        "The washing in question was ritual, not hygiene: the “tradition of the elders,” later written down in the Mishnah, required washing the hands before eating. Mark explains the custom for his Gentile readers.",
        "“Corban” (an offering) was a vow dedicating property to God. Jesus says it was being used to avoid supporting one's parents, breaking the fifth commandment.",
        "Mark adds a comment for his readers: “Thus all foods are clean” — a question the early church later had to settle (Acts 10; Romans 14).",
        "Mark 7:16 is missing from the earliest manuscripts and from most modern translations.",
      ],
    },
    {
      id: "syrophoenician", day: "beyond", title: "Crumbs from the Table",
      mt: "15:21-28", mk: "7:24-30",
      weave: [["mk", "7:24"], ["mt", "15:22-28"], ["mk", "7:30"]],
      notes: [
        "Mark calls her “a Greek, a Syrophoenician by birth”; Matthew calls her “a Canaanite,” the old name for Israel's ancient enemies.",
        "The word for “dogs” is the diminutive: household puppies, not street dogs. The woman turns Jesus' saying around, and He praises her faith.",
        "Tyre was a wealthy Gentile city that bought much of Galilee's grain. It is the farthest from Galilee into Gentile territory that Jesus is recorded traveling.",
      ],
    },
    {
      id: "deaf-man", day: "beyond", title: "“Ephphatha!”",
      mt: "15:29-31", mk: "7:31-37",
      weave: [["mk", "7:31-37"], ["mt", "15:30-31"]],
      notes: [
        "Jesus goes from Tyre north to Sidon and then to the Decapolis, a roundabout route that kept Him outside Herod Antipas' territory.",
        "Only Mark tells this healing, preserving another Aramaic word: “Ephphatha!” (“Be opened!”).",
        "Isaiah had promised that in the age to come “the ears of the deaf will be unstopped … and the mute tongue will shout for joy” (35:5–6).",
      ],
    },
    {
      id: "feeding-4000", day: "beyond", title: "Four Thousand Fed",
      mt: "15:32-38", mk: "8:1-9",
      weave: [["mk", "8:1-9"]],
      notes: [
        "Some scholars think this is a second telling of the feeding of the five thousand. Mark and Matthew present it as a separate event, and Jesus Himself refers to both (Mark 8:19–20).",
        "Set in the Decapolis, it may be a feeding of Gentiles, as the first was of Jews.",
        "The baskets differ: the twelve baskets of the five thousand were small wicker ones (kophinoi); the seven baskets here (spyrides) were large hampers, like the one in which Paul was lowered from the wall of Damascus (Acts 9:25).",
      ],
    },
    {
      id: "sign-from-heaven", day: "beyond", title: "A Sign from Heaven",
      mt: "15:39; 16:1-4", mk: "8:10-12",
      weave: [["mk", "8:10-12"], ["mt", "16:2-4"]],
      notes: [
        "Mark's “Dalmanutha” and Matthew's “Magadan” are both unknown; they may be other names for Magdala or a place near it.",
        "Matthew names the Sadducees alongside the Pharisees for the first time since John the Baptist's preaching. The two parties were usually rivals.",
        "Some manuscripts of Matthew lack the saying about reading the sky (16:2b–3).",
      ],
    },
    {
      id: "leaven-pharisees", day: "beyond", title: "The Leaven of the Pharisees",
      mt: "16:5-12", mk: "8:13-21",
      weave: [["mk", "8:13-21"]],
      notes: [
        "Leaven was a small piece of old fermented dough that spread through a whole batch — an image of hidden, pervasive influence. Mark warns of the leaven of Herod as well; Matthew, of the Sadducees.",
        "Mark's version ends with an unanswered question: “Do you still not understand?”",
      ],
    },
    {
      id: "blind-man-bethsaida", day: "beyond", title: "A Blind Man at Bethsaida",
      mk: "8:22-26",
      notes: [
        "The only healing in the Gospels that happens in two stages: first the man sees people “like trees walking,” then clearly.",
        "Mark sets it just before Peter's confession, where the disciples too begin to see who Jesus is, but only partly.",
        "Bethsaida had been rebuilt by Herod Philip as a city and renamed Julias.",
      ],
    },

    /* ───────────── “YOU ARE THE CHRIST” ───────────── */
    {
      id: "peters-confession", day: "christ", title: "“You Are the Christ”",
      mt: "16:13-20", mk: "8:27-30", lk: "9:18-21",
      weave: [["mt", "16:13-20"]],
      notes: [
        "Caesarea Philippi, near the springs of Banias at the foot of Mount Hermon, was a center of pagan worship. A cave there was sacred to the god Pan, and Herod the Great had built a temple to Augustus nearby.",
        "Only Matthew has Jesus' blessing of Peter: “You are Peter (Petros), and on this rock (petra) I will build My church.” What “this rock” means — Peter himself, his confession, or Christ — has divided Catholics and Protestants since the Reformation.",
        "Luke says Jesus was praying alone, and omits the place.",
        "Jesus orders them to tell no one, perhaps because “Messiah” meant a political liberator to most hearers.",
      ],
    },
    {
      id: "first-prediction", day: "christ", title: "The Son of Man Must Suffer",
      mt: "16:21-26", mk: "8:31-37", lk: "9:22-25",
      weave: [["mk", "8:31-32"], ["mt", "16:22", { start: "“Far be it" }], ["mk", "8:33-37"]],
      notes: [
        "This is the first of three predictions of the passion in Mark (8:31; 9:31; 10:33–34), each followed by the disciples' misunderstanding and teaching on discipleship.",
        "Peter, just praised as the rock, is now called “Satan” — a stumbling block tempting Jesus, as in the wilderness, to a kingdom without a cross.",
        "Crucifixion was a familiar sight. “Take up his cross” meant what a condemned man did on the way to execution.",
      ],
    },
    {
      id: "coming-in-glory", day: "christ", title: "Some Here Will Not Taste Death",
      mt: "16:27-28", mk: "8:38; 9:1", lk: "9:26-27",
      weave: [["mk", "8:38"], ["mk", "9:1"]],
      notes: [
        "What this promise refers to is debated: the Transfiguration that follows at once in all three Gospels, the resurrection and Pentecost, the fall of Jerusalem in AD 70, or the final coming.",
        "The chapter break in Mark between 8:38 and 9:1 was added in the Middle Ages.",
      ],
    },

    /* ───────────── THE MOUNTAIN OF GLORY ───────────── */
    {
      id: "transfiguration", day: "mountain", title: "The Transfiguration",
      mt: "17:1-8", mk: "9:2-8", lk: "9:28-36",
      weave: [["mt", "17:1-3"], ["lk", "9:31-32"], ["mt", "17:4-8"], ["lk", "9:36", { start: "The disciples kept" }]],
      notes: [
        "The Gospels do not name the mountain. Tradition since the 4th century says Mount Tabor in Galilee; many modern scholars prefer Mount Hermon, near Caesarea Philippi, where the story is set.",
        "Moses and Elijah stand for the Law and the Prophets. Both had met God on a mountain (Sinai, called Horeb in Elijah's story).",
        "Only Luke says what they discussed: Jesus' “departure” — in Greek, His exodus — about to be accomplished at Jerusalem.",
        "Matthew and Mark say “after six days”; Luke, “about eight days.” Both mean about a week.",
      ],
    },
    {
      id: "elijah-question", day: "mountain", title: "Elijah Has Already Come",
      mt: "17:9-13", mk: "9:9-13",
      weave: [["mk", "9:9-13"], ["mt", "17:13"]],
      notes: [
        "Malachi 4:5 promised that Elijah would come before the day of the Lord. Jesus says the promise was fulfilled in John the Baptist.",
        "The disciples are told to say nothing until the Son of Man has risen from the dead — and they wonder what “rising from the dead” means.",
      ],
    },
    {
      id: "demon-boy", day: "mountain", title: "“I Believe; Help My Unbelief!”",
      mt: "17:14-20", mk: "9:14-29", lk: "9:37-43",
      weave: [["mk", "9:14-29"], ["mt", "17:20"]],
      notes: [
        "Matthew describes the boy's symptoms with a word meaning “moonstruck,” the ancient term for epilepsy. All three Gospels present the cause as a demon.",
        "Only Mark has the father's cry: “I do believe; help my unbelief!”",
        "Mark 9:29 reads “prayer” in the earliest manuscripts; later ones add “and fasting.” Matthew 17:21, which repeats the saying, is missing from the earliest manuscripts.",
      ],
    },
    {
      id: "second-prediction", day: "mountain", title: "The Second Prediction",
      mt: "17:22-23", mk: "9:30-32", lk: "9:44-45",
      weave: [["mk", "9:30-32"]],
      notes: [
        "Jesus now travels through Galilee secretly, to teach the disciples.",
        "Matthew says the disciples were “deeply grieved”; Mark and Luke, that they did not understand and were afraid to ask.",
      ],
    },
    {
      id: "temple-tax", day: "mountain", title: "The Coin in the Fish's Mouth",
      mt: "17:24-27",
      notes: [
        "Every Jewish man paid a half-shekel a year for the temple (Exodus 30:13). After the temple's destruction in AD 70, Rome diverted the tax to the temple of Jupiter in Rome, which may be why Matthew's readers cared about this story.",
        "The coin, a stater, was worth a full shekel — enough for Jesus and Peter.",
        "The fish of the Sea of Galilee sold to pilgrims as “St. Peter's fish” is the tilapia; the story itself does not say what kind of fish it was.",
      ],
    },

    /* ───────────── WHO IS THE GREATEST? ───────────── */
    {
      id: "who-is-greatest", day: "greatest", title: "Like a Little Child",
      mt: "18:1-5", mk: "9:33-37", lk: "9:46-48",
      weave: [["mk", "9:33-37"], ["mt", "18:3-4"]],
      notes: [
        "Children had little status in the ancient world. To welcome a child in Jesus' name was to welcome the least important person present.",
        "This begins Matthew's fourth great discourse (chapter 18), on life in the community of disciples.",
      ],
    },
    {
      id: "strange-exorcist", day: "greatest", title: "Whoever Is Not Against Us",
      mk: "9:38-41", lk: "9:49-50",
      weave: [["mk", "9:38-41"]],
      notes: [
        "John, one of the “Sons of Thunder,” wants to stop a man driving out demons in Jesus' name. Moses had answered a similar complaint: “I wish all the LORD's people were prophets” (Numbers 11:29).",
        "Compare the reverse saying in Matthew 12:30: “Whoever is not with Me is against Me.”",
      ],
    },
    {
      id: "little-ones", day: "greatest", title: "Stumbling Blocks and the Lost Sheep",
      mt: "18:6-14", mk: "9:42-50",
      weave: [["mk", "9:42-50"], ["mt", "18:10-14"]],
      notes: [
        "A “large millstone” was the kind turned by a donkey, far heavier than a hand mill.",
        "Gehenna, the Valley of Hinnom outside Jerusalem, had been a place of child sacrifice (Jeremiah 7:31) and became a picture of final judgment.",
        "Verses 44 and 46 of Mark 9, and Matthew 18:11, are missing from the earliest manuscripts.",
        "Luke tells the parable of the lost sheep in another setting, with the lost coin and the prodigal son (15:3–7).",
      ],
    },
    {
      id: "brother-sins", day: "greatest", title: "If Your Brother Sins",
      mt: "18:15-20",
      notes: [
        "The steps — privately, then with witnesses, then before the church — build on Deuteronomy 19:15.",
        "“Church” (ekklēsia) appears in the Gospels only here and in Matthew 16:18.",
      ],
    },
    {
      id: "unmerciful-servant", day: "greatest", title: "Seventy-Seven Times",
      mt: "18:21-35",
      notes: [
        "Some rabbis taught that one should forgive three times. Peter's offer of seven seems generous; Jesus answers “seventy-seven times” (or “seventy times seven”), reversing Lamech's boast of seventy-sevenfold vengeance (Genesis 4:24).",
        "Ten thousand talents was an unpayable sum — a talent was about 6,000 denarii, twenty years' wages for a laborer. The fellow servant owed a hundred denarii, about four months' wages.",
      ],
    },

    /* ───────────── SET TOWARD JERUSALEM ───────────── */
    {
      id: "cost-of-following", day: "toward-jerusalem", title: "Foxes Have Dens",
      mt: "8:19-22", lk: "9:57-62",
      weave: [["lk", "9:57-62"]],
      notes: [
        "Matthew places these sayings early, before the storm on the lake; Luke places them on the road to Jerusalem. Robertson follows Luke's setting.",
        "“Let the dead bury their own dead” would have shocked: burying one's father was among the most sacred duties.",
        "The plowman image recalls Elisha, who asked to say goodbye to his parents before following Elijah (1 Kings 19:19–21).",
      ],
    },
    {
      id: "brothers-advice", day: "toward-jerusalem", title: "His Brothers' Advice",
      jn: "7:2-9",
      notes: [
        "The Feast of Tabernacles, in the autumn, was the most joyful of the pilgrim feasts. Families lived for a week in shelters made of branches.",
        "John adds that “not even His own brothers believed in Him.” After the resurrection they would be among the believers (Acts 1:14), and James would lead the church in Jerusalem.",
      ],
    },
    {
      id: "samaritan-village", day: "toward-jerusalem", title: "He Set His Face Toward Jerusalem",
      lk: "9:51-56", jn: "7:10",
      weave: [["jn", "7:10"], ["lk", "9:51-56"]],
      notes: [
        "Luke 9:51 begins Luke's long “travel narrative”: from here to 19:27 Jesus is on His way to Jerusalem.",
        "Samaritans often harassed Galilean pilgrims passing through on the way to Jerusalem; Josephus records a deadly clash in c. AD 52.",
        "James and John want to call down fire, as Elijah did (2 Kings 1:10–12). Some later manuscripts add Jesus' words, “You do not know what kind of spirit you are of.”",
      ],
    },
  ],
}]);
