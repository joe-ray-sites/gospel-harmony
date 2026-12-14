/*
 * Story: At the Feasts in Jerusalem — the later Judean ministry, from the Feast of Tabernacles to the Feast of Dedication.
 * Follows A. T. Robertson's Harmony, sections 96–111 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "feasts",
  title: "At the Feasts in Jerusalem",
  short: "Feasts",
  era: "c. AD 29 · Jerusalem & Judea",
  act: "ministry",
  order: 70,
  sub: "From the Feast of Tabernacles to the Feast of Dedication.",
  blurb: "At the Feast of Tabernacles Jesus calls Himself living water and the light of the world, heals a man born blind, and names Himself the good shepherd. In the months before the winter Feast of Dedication He sends out the seventy-two, tells of a good Samaritan, teaches His disciples to pray, and warns the crowds to be ready.",
  lede: "Jesus goes up to Jerusalem for the Feast of Tabernacles quietly, but by the middle of the week He is teaching openly in the temple courts, and the city is divided about Him. Is He a good man or a deceiver, a prophet or the Christ? John follows Him from that autumn feast to the Feast of Dedication in winter, through arguments that twice end with stones in hand. Luke fills the months between with teaching found in no other Gospel: the good Samaritan, Martha and Mary, a friend at midnight, a rich fool. Woven together, they show Jesus in Judea, pressing the question of who He is ever closer to Jerusalem.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 96–111), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. John supplies the frame: the Feast of Tabernacles (autumn) and the Feast of Dedication (winter). Following Robertson, Luke 10:1–13:21 is set in the months between, as a ministry in Judea; but Luke himself places it only “on the way” to Jerusalem (9:51), with few markers of place or time, and Aland prints Luke's long travel section in Luke's own order without fixing it to John's calendar. Other harmonies place these chapters in Galilee, Samaria or Perea. The story of the woman caught in adultery (John 7:53–8:11) is printed in this Bible text and is kept here where it stands, as Robertson does; it is missing from the earliest manuscripts, and its note explains.",
  start: "good-samaritan",
  range: {
    lk: [[[10, 1], [13, 21]]],
    jn: [[[7, 11], [10, 39]]],
  },
  absent: {
    mt: "Matthew moves from Galilee straight to Jesus' last journey through Judea beyond the Jordan (19:1); much of the teaching here appears in other settings in his Gospel",
    mk: "Mark moves from Galilee straight to Jesus' last journey through Judea beyond the Jordan (10:1), and records nothing from these months",
  },

  days: [
    {
      id: "booths", kicker: "Part One", short: "Tabernacles", label: "The Feast of Tabernacles", theme: "“Where Is He?”",
      desc: "Pilgrims crowd Jerusalem for the autumn feast. Jesus arrives in secret and then teaches openly in the temple courts; on the last day He cries out, “If anyone is thirsty, let him come to Me.” The officers sent to arrest Him come back empty-handed.",
    },
    {
      id: "light", kicker: "Part Two", short: "Light", label: "The Light of the World", theme: "A Man Born Blind",
      desc: "In the temple courts Jesus claims to be the light of the world, and an argument about Abraham ends with stones in hand. Then He gives sight to a man blind from birth, whom the Pharisees throw out, and speaks of Himself as the good shepherd.",
    },
    {
      id: "the-seventy-two", kicker: "Part Three", short: "Seventy-Two", label: "Sent Ahead", theme: "The Seventy-Two, a Samaritan, and Two Sisters",
      desc: "Jesus sends seventy-two disciples ahead of Him two by two, and rejoices when they return. An expert in the law asks, “Who is my neighbor?” In a village, Martha works while Mary listens.",
    },
    {
      id: "teach-pray", kicker: "Part Four", short: "Prayer", label: "Lord, Teach Us to Pray", theme: "Prayer, a Strong Man, and a Pharisee's Table",
      desc: "Jesus teaches His disciples to pray and tells of a friend at midnight. Accused of driving out demons by Beelzebul, He answers His critics, and at a Pharisee's table He pronounces woes on Pharisees and experts in the law.",
    },
    {
      id: "be-ready", kicker: "Part Five", short: "Be Ready", label: "Be Ready", theme: "Greed, Worry, Watchfulness, and Repentance",
      desc: "To a crowd of thousands Jesus warns against hypocrisy and greed, tells His disciples not to worry, and urges everyone to be ready for the master's return. Told of Galileans killed by Pilate, He calls for repentance. On a Sabbath He heals a woman bent double for eighteen years.",
    },
    {
      id: "hanukkah", kicker: "Part Six", short: "Dedication", label: "The Feast of Dedication", theme: "“Tell Us Plainly”",
      desc: "In winter, at the feast that remembered the Maccabees' cleansing of the temple, Jesus walks in Solomon's Colonnade. “If You are the Christ, tell us plainly.” His answer brings out the stones again.",
    },
  ],

  pericopes: [
    /* ───────────── THE FEAST OF TABERNACLES ───────────── */
    {
      id: "midway-feast", day: "booths", title: "Teaching in the Middle of the Feast",
      jn: "7:11-24",
      notes: [
        "Tabernacles, or Booths (Sukkot), was the autumn harvest festival, kept for seven days from the 15th of Tishri (September–October) with an eighth day of assembly after it (Leviticus 23:33–43). Families lived in shelters of branches to remember the wilderness years. Josephus calls it the holiest and greatest feast of the Jews. If the year was AD 29, it fell in October.",
        "“Without having studied” means without training under a recognized teacher, as Paul studied under Gamaliel (Acts 22:3). The same was said of Peter and John (Acts 4:13).",
        "The “one miracle” is the healing at the pool of Bethesda on a Sabbath (5:1–18), perhaps a year and a half earlier on Robertson's chronology. Jesus argues from accepted practice: a boy is circumcised on the eighth day even when it falls on a Sabbath (the Mishnah, Shabbat 18:3–19:2, discusses this), so making a whole man well cannot break the Sabbath.",
      ],
    },
    {
      id: "where-from", day: "booths", title: "Is This the Christ?",
      jn: "7:25-36",
      notes: [
        "“No one will know where He is from”: some Jews expected the Messiah to appear suddenly, from concealment. The idea is attested in later sources, such as Justin Martyr's <i>Dialogue with Trypho</i> (c. AD 160), where a Jewish speaker says the Christ is unknown until Elijah anoints him.",
        "The officers were the temple police, Levites under the authority of the chief priests. John's “chief priests and Pharisees” stands for the council (Sanhedrin).",
        "“Where the Jews are dispersed among the Greeks” translates <i>diaspora</i>, the Jewish communities scattered across the Greek-speaking world. By the time John wrote, Jesus' followers had indeed gone there.",
      ],
    },
    {
      id: "living-water", day: "booths", title: "Rivers of Living Water",
      jn: "7:37-52",
      notes: [
        "On each of the seven mornings of the feast, the Mishnah says, a priest drew water from the Pool of Siloam in a golden pitcher, carried it up through the Water Gate to the sound of the shofar, and poured it out at the altar (Sukkah 4:9). The ceremony looked back to water from the rock and forward to rain. Zechariah 14, which speaks of living water flowing from Jerusalem and of the nations keeping Tabernacles, was linked with the feast.",
        "Whether “the last and greatest day” is the seventh day or the eighth is debated. The Mishnah lists the water-pouring for seven days only (Sukkah 4:1), so on the eighth day Jesus' cry would have come when the pouring had stopped.",
        "No single Old Testament verse matches “streams of living water will flow from within him”; Isaiah 58:11, Ezekiel 47:1–12 and Zechariah 14:8 are often suggested. It is also debated whether “him” means the believer or Christ Himself.",
        "The crowd's objection is ironic for readers who know that Jesus was born in Bethlehem (Micah 5:2; Matthew 2; Luke 2). The council's claim that no prophet comes from Galilee overlooks Jonah, from Gath-hepher in Galilee (2 Kings 14:25). Nicodemus, who came by night in John 3, speaks up mildly here and will help bury Jesus (19:39).",
      ],
    },
    {
      id: "woman-caught", day: "booths", title: "The Woman Caught in Adultery",
      jn: "7:53; 8:1-11",
      notes: [
        "This passage is missing from the earliest manuscripts of John, including the papyri P66 and P75 and the great 4th-century codices Sinaiticus and Vaticanus, and Greek church writers say almost nothing about it for a thousand years. Some manuscripts place it after John 7:36, 7:44 or 21:25, or after Luke 21:38. Most modern Bibles print it in brackets or with a note, as this text does.",
        "Many scholars nonetheless think it preserves a genuine early story about Jesus. The 3rd-century <i>Didascalia Apostolorum</i> refers to it, and Eusebius says Papias (early 2nd century) told of a woman accused before the Lord of many sins. In style and setting it resembles the stories in Luke, especially the questions put to Jesus in the temple in His last week.",
        "The Law prescribed death for both the man and the woman (Leviticus 20:10; Deuteronomy 22:22). The trap was double: to spare her would seem to set aside Moses; to condemn her would put Jesus in conflict with Rome, which reserved the death penalty to itself (compare John 18:31).",
        "What Jesus wrote on the ground is not recorded. Suggestions range from the accusers' sins to Jeremiah 17:13, “those who turn away will be written in the dust,” but they are guesses.",
      ],
    },

    /* ───────────── THE LIGHT OF THE WORLD ───────────── */
    {
      id: "light-of-world", day: "light", title: "“I Am the Light of the World”",
      jn: "8:12-20",
      notes: [
        "John sets these words “near the treasury,” in the Court of the Women. There, the Mishnah says, at the feast great golden lampstands were lit, and their light reached every courtyard in Jerusalem (Sukkah 5:2–3). Jesus' claim was spoken where that light had shone.",
        "The treasury probably refers to the thirteen trumpet-shaped offering chests that the Mishnah places in the temple (Shekalim 6), where Jesus later watched a poor widow give two small coins (Mark 12:41–44).",
        "The Law required two witnesses to establish a matter (Deuteronomy 19:15). Jesus names His two: Himself and the Father who sent Him.",
      ],
    },
    {
      id: "before-abraham", day: "light", title: "“Before Abraham Was Born, I Am”",
      jn: "8:21-59",
      notes: [
        "“I am He” (8:24, 28) is in Greek simply <i>egō eimi</i>, “I am.” It echoes God's words in Isaiah 43:10, “that you may know and believe Me and understand that I am He,” and the name God gave Moses in Exodus 3:14. The hearers understood it at verse 58: they took up stones, the penalty for blasphemy (Leviticus 24:16).",
        "“When you have lifted up the Son of Man” points to the cross, as in 3:14 and 12:32–33.",
        "“We have never been slaves to anyone” is a striking claim from a people who remembered Egypt and Babylon and lived under Rome; they probably meant that as Abraham's children they were free in spirit. Calling Jesus a Samaritan was an insult: Samaritans were seen as half-breeds and heretics.",
        "The conversation is with “the Jews who had believed Him” (8:31), yet it ends in fury. Interpreters debate whether John means a shallow belief that broke under the challenge, or a shift to a wider audience.",
      ],
    },
    {
      id: "born-blind", day: "light", title: "A Man Born Blind",
      jn: "9:1-12",
      notes: [
        "John does not say how long after the feast this happened; Robertson places it soon after.",
        "The disciples' question reflects a common belief that suffering was punishment for sin, either the parents' (compare Exodus 20:5) or the man's own. Jesus rejects the choice.",
        "Siloam (Hebrew Shiloah, “sent”; Isaiah 8:6) was the pool at the south end of the City of David, fed by Hezekiah's tunnel from the Gihon Spring (2 Kings 20:20). In 2004 workers repairing a sewer uncovered a large stepped pool of the Second Temple period, generally identified as the Siloam of Jesus' day. It was also the pool from which water was drawn for the feast.",
        "Jesus uses spittle in two healings in Mark (7:33; 8:23). Making mud was kneading, one of the thirty-nine kinds of work the Mishnah forbids on the Sabbath (Shabbat 7:2) — which is why the healing became a case.",
      ],
    },
    {
      id: "blind-man-tried", day: "light", title: "“I Was Blind, but Now I See”",
      jn: "9:13-41",
      notes: [
        "John tells this as a trial in several scenes: the man questioned, his parents questioned, the man questioned again and thrown out, and then found by Jesus. As the man's sight grows — “the man they call Jesus,” “a prophet,” “from God,” “Lord, I believe” — the Pharisees' blindness grows too.",
        "To be “put out of the synagogue” (9:22; also 12:42 and 16:2) meant exclusion from the community. Some scholars think the wording reflects a later, more formal break between church and synagogue in John's own day; others see no reason it could not have happened in Jesus' time. The question is debated.",
        "This is often counted as the sixth of the seven signs in John's Gospel, and it acts out the claim of 8:12: “I am the light of the world.”",
      ],
    },
    {
      id: "good-shepherd", day: "light", title: "The Good Shepherd",
      jn: "10:1-21",
      notes: [
        "Flocks were kept at night in a sheepfold, a walled enclosure with one opening, sometimes shared by several flocks; in the morning each shepherd called out his own sheep. John calls this a “figure” (<i>paroimia</i>, 10:6), not a parable: Jesus is both the gate and the shepherd.",
        "The words answer Ezekiel 34, where God condemns the shepherds of Israel who feed themselves and not the flock, and promises to shepherd His people Himself, with a shepherd like David.",
        "The “other sheep that are not of this fold” are usually taken to mean Gentiles who will believe.",
        "The chapter division hides the connection: the crowd's question, “Can a demon open the eyes of the blind?” shows that Jesus is still answering the Pharisees of chapter 9.",
      ],
    },

    /* ───────────── SENT AHEAD ───────────── */
    {
      id: "seventy-two-sent", day: "the-seventy-two", title: "The Seventy-Two Sent Ahead",
      lk: "10:1-16",
      notes: [
        "Manuscripts are divided between seventy and seventy-two. Either may echo Genesis 10, where the nations of the world number seventy in the Hebrew text and seventy-two in the Greek, or the seventy elders who shared Moses' spirit (Numbers 11:16–25). Only Luke tells of this mission.",
        "Much of the instruction matches what Matthew gives the Twelve (Matthew 10:7–16), and Luke's own account of the Twelve sent out (9:1–6). “The worker is worthy of his wages” is quoted as Scripture in 1 Timothy 5:18.",
        "“Do not greet anyone along the road”: greetings in the East could be long and elaborate. Elisha gave his servant the same order on an urgent errand (2 Kings 4:29).",
        "Matthew has the woes on Chorazin, Bethsaida and Capernaum in another setting (11:20–24).",
      ],
    },
    {
      id: "seventy-two-return", day: "the-seventy-two", title: "The Seventy-Two Return with Joy",
      lk: "10:17-24",
      notes: [
        "“I saw Satan fall like lightning from heaven”: the success of the mission is a sign of the enemy's defeat. Snakes and scorpions may echo Psalm 91:13.",
        "Jesus' prayer of praise has a close parallel in Matthew 11:25–27, in Galilee. Its language about the Father and the Son sounds so much like John's Gospel that it has been called a “bolt from the Johannine sky.”",
        "“Blessed are the eyes that see what you see” appears in Matthew in the parables chapter (13:16–17).",
      ],
    },
    {
      id: "good-samaritan", day: "the-seventy-two", title: "The Good Samaritan",
      lk: "10:25-37",
      notes: [
        "The lawyer joins Deuteronomy 6:5 (love God) with Leviticus 19:18 (love your neighbor). In Mark 12:28–34 and Matthew 22:34–40, in Jesus' last week, it is Jesus who joins the same two commandments in answer to a scribe. Aland prints the passages side by side; Robertson and many others count two occasions.",
        "The road from Jerusalem down to Jericho drops about 1,000 m (3,300 ft) in some 27 km (17 miles) through the Judean wilderness. It was notorious for robbers; Jerome, around AD 400, said the Ascent of Adummim (“the red ascent,” Joshua 15:7) on this road took its name from the blood shed there.",
        "A priest who touched a corpse became unclean (Leviticus 21:1–3; Numbers 19:11), and a man left “half dead” might look dead. Jesus does not give the priest's or the Levite's reasons.",
        "Jews and Samaritans had been bitter enemies for centuries; Luke has just told how a Samaritan village refused to receive Jesus (9:52–56). Two denarii was about two days' wages for a laborer (Matthew 20:2). Jesus turns the question from “Who is my neighbor?” to “Who acted as a neighbor?”",
      ],
    },
    {
      id: "martha-mary", day: "the-seventy-two", title: "Martha and Mary",
      lk: "10:38-42",
      notes: [
        "Luke does not name the village. John says Martha and Mary lived at Bethany, about 3 km (2 miles) from Jerusalem (11:1, 18), which is one reason Robertson sets this chapter of Luke near Jerusalem.",
        "To sit at a teacher's feet was the posture of a disciple (Acts 22:3). Mary takes a place usually given to men.",
        "Manuscripts differ in verse 42: some read “only one thing is necessary,” others “few things are needed, or only one.” Jesus' gentle play on words contrasts the many dishes Martha is preparing with the one thing that matters.",
      ],
    },

    /* ───────────── LORD, TEACH US TO PRAY ───────────── */
    {
      id: "teach-us-pray", day: "teach-pray", title: "“Lord, Teach Us to Pray”",
      lk: "11:1-4",
      notes: [
        "Matthew gives a longer form of the Lord's Prayer in the Sermon on the Mount (6:9–13). Robertson thinks Jesus taught it more than once; others think the evangelists placed one teaching in different settings. The closing doxology familiar from worship, “for Yours is the kingdom,” is in neither Gospel in the earliest manuscripts; an early form of it appears in the <i>Didache</i> (8:2).",
        "Luke's prayer begins simply “Father,” probably the Aramaic <i>Abba</i> that Jesus used in Gethsemane (Mark 14:36) and that Paul says believers cry out (Romans 8:15; Galatians 4:6).",
        "Luke does not say where this happened. Tradition places it on the Mount of Olives, where the Church of the Pater Noster stands beside the ruins of Constantine's 4th-century Eleona church, with the prayer displayed in many languages.",
        "This is the only Gospel mention of John the Baptist teaching his disciples to pray.",
      ],
    },
    {
      id: "friend-midnight", day: "teach-pray", title: "A Friend at Midnight",
      lk: "11:5-13",
      notes: [
        "Bread was baked daily, so it might run out by evening. Hospitality to a traveler was a sacred duty, and the whole village shared the honor or the shame of it. A peasant family slept together on mats in one room, so to get up and unbar the door would wake everyone.",
        "The word translated “persistence” (<i>anaideia</i>) means “shamelessness.” Whether it describes the bold asker or the sleeper who would be ashamed to refuse is debated.",
        "“Ask, and it will be given to you” closely matches Matthew 7:7–11, in the Sermon on the Mount. Where Matthew says the Father gives “good things,” Luke says He gives “the Holy Spirit.”",
      ],
    },
    {
      id: "beelzebul-judea", day: "teach-pray", title: "“By the Finger of God”",
      lk: "11:14-26",
      notes: [
        "Matthew (12:22–30, 43–45) and Mark (3:22–27) tell of the same charge in Galilee. Aland treats Luke's account as a parallel; Robertson thinks the accusation was made again on a later occasion. The core of Jesus' answer is the same in all three.",
        "“The finger of God” recalls Pharaoh's magicians, who admitted defeat with the same words (Exodus 8:19). Matthew has “the Spirit of God.”",
        "“Your sons” are Jewish exorcists. Josephus tells of one, Eleazar, who drew out demons in the presence of Vespasian using a ring and incantations ascribed to Solomon (<i>Antiquities</i> 8.46–49); compare the sons of Sceva in Acts 19:13–16.",
        "The house “swept clean and put in order” but left empty warns that being rid of evil is not enough.",
      ],
    },
    {
      id: "greater-than-jonah", day: "teach-pray", title: "Something Greater Than Jonah",
      lk: "11:27-36",
      notes: [
        "Only Luke has the woman who calls out a blessing on Jesus' mother, and His reply: blessed rather are those who hear the word of God and obey it.",
        "Matthew has the sign of Jonah after the Beelzebul controversy in Galilee (12:38–42), and again in 16:4. In Matthew the sign is Jonah's three days in the fish; in Luke it is Jonah himself, a prophet whose preaching brought Nineveh to repentance. The Queen of the South is the queen of Sheba (1 Kings 10).",
        "The sayings about the lamp appear in other settings too: on a stand (Matthew 5:15; Mark 4:21; Luke 8:16) and the eye as the lamp of the body (Matthew 6:22–23). A “good” or “bad” eye could also mean a generous or a stingy one.",
      ],
    },
    {
      id: "pharisee-table", day: "teach-pray", title: "Woes at a Pharisee's Table",
      lk: "11:37-54",
      notes: [
        "The meal was probably the late-morning one; Robertson calls it breakfast. The Pharisee is surprised that Jesus did not first wash — a ritual washing of the hands, which Mark explains for Gentile readers (7:1–5).",
        "Matthew gathers similar woes into one great speech in the temple in Jesus' last week (Matthew 23). Luke has six woes here, three on Pharisees and three on experts in the law.",
        "Tithing garden herbs went beyond the Law's tithe on grain, wine and oil (Deuteronomy 14:22–23). The Mishnah lists rue among plants exempt from tithes (Shevi'it 9:1); Matthew has mint, dill and cummin. Walking over an unmarked grave made a person unclean without knowing it (Numbers 19:16); Matthew has “whitewashed tombs.”",
        "From Abel (Genesis 4) to Zechariah, stoned in the temple court (2 Chronicles 24:20–22), spans the first and the last murders in the Hebrew Bible, which ends with Chronicles. The saying of “the wisdom of God” is not found in any known book.",
      ],
    },

    /* ───────────── BE READY ───────────── */
    {
      id: "fear-him", day: "be-ready", title: "Beware the Leaven of the Pharisees",
      lk: "12:1-12",
      notes: [
        "“A crowd of many thousands” is literally “myriads,” the largest crowd Luke describes. Jesus speaks first to His disciples, within earshot of all.",
        "Most of these sayings appear in Matthew's account of the sending of the Twelve (10:26–33, 19–20). The blasphemy against the Holy Spirit is in Matthew 12:31–32 and Mark 3:28–29, in the Beelzebul controversy.",
        "Matthew says two sparrows sold for a penny (10:29); Luke, five for two pennies — as if the fifth were thrown in for free. Even that one, Jesus says, is not forgotten by God.",
        "Jesus warned of the leaven of the Pharisees in Galilee too (Mark 8:15; Matthew 16:6). Here Luke explains it: hypocrisy.",
      ],
    },
    {
      id: "rich-fool", day: "be-ready", title: "The Rich Fool",
      lk: "12:13-21",
      notes: [
        "People brought disputes over inheritance to respected teachers of the Law. By the Law the eldest son received a double share (Deuteronomy 21:17). Jesus refuses to arbitrate and goes to the root: greed.",
        "The rich man talks only to himself: “I will … my crops … my barns.” “Eat, drink, and be merry” recalls Ecclesiastes 8:15 and Isaiah 22:13.",
        "“Your life will be required of you” uses the language of a loan being called in. Only Luke tells this parable; a shorter version also appears in the Gospel of Thomas, an early collection of sayings (saying 63).",
      ],
    },
    {
      id: "ravens-lilies", day: "be-ready", title: "Ravens and Lilies",
      lk: "12:22-34",
      notes: [
        "Matthew has almost the same words in the Sermon on the Mount (6:25–34, with 6:19–21 on treasure in heaven). Luke's “ravens” are Matthew's “birds of the air”; ravens were unclean under the Law (Leviticus 11:15), yet God feeds them.",
        "Which flower Jesus meant by “lilies” is uncertain; the red anemone and other wildflowers of the Galilean spring have been suggested. Dried grass and stalks were common fuel for clay ovens.",
        "“Little flock” and “sell your possessions and give to the poor” are only in Luke, who returns often to the danger of wealth.",
      ],
    },
    {
      id: "waiting-servants", day: "be-ready", title: "Servants Waiting for Their Master",
      lk: "12:35-48",
      notes: [
        "“Be dressed for service” is literally “let your loins be girded”: long robes were tucked into the belt for work or travel, as at the first Passover (Exodus 12:11).",
        "Jews commonly divided the night into three watches, Romans into four; the second or third watch is the dead of night. The master who serves his servants at table is a startling reversal; compare Luke 22:27 and the foot washing in John 13.",
        "The thief in the night and the faithful and wicked servants appear in Matthew in the Olivet discourse of the last week (24:43–51). Only Luke has Peter's question and the closing words about many and few blows: “from everyone who has been given much, much will be required.”",
      ],
    },
    {
      id: "fire-division", day: "be-ready", title: "Fire, Division, and the Signs of the Times",
      lk: "12:49-59",
      notes: [
        "The “baptism” Jesus must undergo is His coming suffering, as in Mark 10:38.",
        "The divided household echoes Micah 7:6. Matthew has these words in the mission discourse (10:34–36), with “I did not come to bring peace, but a sword.”",
        "In the land of Israel, clouds from the west come off the Mediterranean and bring rain; a south wind blows from the desert and brings heat. Matthew has a similar saying about the evening and morning sky (16:2–3), though those verses are missing from some manuscripts.",
        "The advice to settle with an adversary on the way to court appears in the Sermon on the Mount (Matthew 5:25–26). Luke's “penny” is the <i>lepton</i>, the smallest coin in circulation, the coin the poor widow gave.",
      ],
    },
    {
      id: "repent-or-perish", day: "be-ready", title: "Repent or Perish",
      lk: "13:1-9",
      notes: [
        "No other source mentions the Galileans killed by Pilate while offering sacrifices, but it fits what Josephus tells of him: he sent soldiers into a crowd protesting his use of temple funds for an aqueduct (<i>Antiquities</i> 18.60–62; <i>Jewish War</i> 2.175–177), and later attacked a gathering of Samaritans at Mount Gerizim (<i>Antiquities</i> 18.85–87), which led to his recall. Many commentators suggest it happened at a Passover, when pilgrims slaughtered their own lambs in the temple courts.",
        "The tower in Siloam is otherwise unknown. It probably stood in the walls near the Pool of Siloam, at the southern end of the city.",
        "Jesus refuses the idea that disaster marks the worst sinners, as He did with the man born blind (John 9:2–3).",
        "Under the Law the fruit of a new tree could not be eaten for three years (Leviticus 19:23), so a tree still barren three more years was a lost cause. Some connect the three years with the length of Jesus' ministry; that reading is debated. Luke has no account of the fig tree Jesus cursed in His last week (Mark 11:12–14; Matthew 21:18–19).",
      ],
    },
    {
      id: "bent-woman", day: "be-ready", title: "A Woman Bent Double",
      lk: "13:10-17",
      notes: [
        "This is the last time Luke shows Jesus teaching in a synagogue. Luke does not say where it was.",
        "The synagogue leader does not dare rebuke Jesus directly and speaks to the crowd instead. Jesus answers from everyday practice: animals were led to water on the Sabbath, and the Mishnah discusses enclosures around wells for watering cattle on that day (Eruvin 2:1–4).",
        "“A daughter of Abraham” is a rare title, matched by Zacchaeus, “a son of Abraham” (19:9). Satan had bound her, as one might tie an ox; on the Sabbath of all days she should be untied.",
        "Luke tells two more Sabbath healings: the withered hand (6:6–11) and a man with dropsy (14:1–6).",
      ],
    },
    {
      id: "mustard-leaven-again", day: "be-ready", title: "The Mustard Seed and the Leaven",
      lk: "13:18-21",
      notes: [
        "Matthew (13:31–33) and Mark (4:30–32) have these parables beside the Sea of Galilee. Robertson calls this a repetition; others think Luke has placed the same teaching here. Luke's Greek begins “therefore,” linking the parables to the crowd's joy at the healing: the kingdom is starting small but growing.",
        "In Luke the seed is sown in a garden and becomes a tree where birds nest, an image used for great kingdoms in Daniel 4:12 and Ezekiel 17:23.",
        "Three measures of flour was a very large batch, enough to feed a hundred people or more — the amount Sarah baked for the three visitors in Genesis 18:6.",
      ],
    },

    /* ───────────── THE FEAST OF DEDICATION ───────────── */
    {
      id: "dedication", day: "hanukkah", title: "“If You Are the Christ, Tell Us Plainly”",
      jn: "10:22-30",
      notes: [
        "The Feast of Dedication (Hanukkah) began on the 25th of Kislev, in December, and lasted eight days. It remembered the cleansing and rededication of the temple by Judas Maccabeus in 164 BC, three years after Antiochus IV had defiled it (1 Maccabees 4:52–59; 2 Maccabees 10:1–8). Josephus says it was called “Lights” (<i>Antiquities</i> 12.325). It came about two months after Tabernacles.",
        "Solomon's Colonnade (or Portico) was a covered colonnade along the east side of the temple courts, a sheltered place to walk in the winter rain. Josephus believed it preserved work from Solomon's day. The first believers later met there (Acts 3:11; 5:12).",
        "A feast that remembered a deliverer who freed the temple from a foreign tyrant was a natural time to ask whether Jesus was the Christ.",
        "“I and the Father are one” uses the neuter “one” (<i>hen</i>): one thing, not one person. How much it claims has been discussed since the early church, but the hearers took it as a claim to deity.",
      ],
    },
    {
      id: "stones-again", day: "hanukkah", title: "The Stones Again",
      jn: "10:31-39",
      notes: [
        "“I have said you are gods” comes from Psalm 82:6, where God addresses Israel's judges. Jesus argues from the lesser to the greater: if Scripture can call them “gods,” how much more can the One the Father sent be called the Son of God?",
        "The Father “sanctified” (consecrated) Him: the same idea as the feast itself, which celebrated the consecration of the temple. Jesus presents Himself as the One set apart by God.",
        "For the second time in this story, the crowd takes up stones (compare 8:59), and again Jesus slips away. He will next withdraw beyond the Jordan.",
      ],
    },
  ],
}]);
