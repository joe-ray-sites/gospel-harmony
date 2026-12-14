/*
 * Glossary: places, customs and objects of "The Forerunner" story — John the Baptist and the first
 * year of Jesus’ ministry (Matthew 3:1–4:12, Mark 1:1–14, Luke 3:1–22 and 4:1–14, John 1:19–4:45).
 * Format: see places.js and things.js. Aliases that would mean something else in the other stories are scoped.
 */
window.GLOSSARY_PARTS = (window.GLOSSARY_PARTS || []).concat([
  /* ───────────── PLACES ───────────── */
  {
    id: "jordan-river",
    type: "place",
    major: true,
    name: "The Jordan River",
    role: "River where John baptized and Jesus was baptized",
    aliases: ["Jordan River", "Jordan"],
    summary: "The river that runs down the great rift valley from the slopes of Mount Hermon, through the Sea of Galilee, to the Dead Sea. John baptized crowds in its lower reaches near Jericho, and there Jesus came to be baptized.",
    sections: [
      { h: "Then", p: [
        "The Jordan rises from springs at the foot of Mount Hermon, flows through the Sea of Galilee, and then winds south to the Dead Sea, the lowest point on the earth’s land surface. The straight-line distance from the lake to the Dead Sea is about 65 miles (105 km), but the river meanders so much that its course is roughly twice as long. Its name is usually connected with the Hebrew yarad, “to go down.” In its lower valley it ran through a thicket of tamarisk and willow, below a bare, hot plain; Jeremiah speaks of the Jordan’s thickets as a place of danger (Jeremiah 12:5).",
        "The river was a boundary as much as a landmark. Israel crossed it under Joshua to enter the promised land, the waters standing still opposite Jericho (Joshua 3). [[elijah|Elijah]] struck it with his cloak and crossed on dry ground before he was taken up to heaven, and Elisha came back across it alone (2 Kings 2). The Syrian general Naaman was healed when he dipped himself in it seven times (2 Kings 5). In Jesus’ day the lower Jordan divided [[judea|Judea]] on the west from Perea on the east, which belonged, like [[galilee|Galilee]], to [[herod-antipas|Herod Antipas]].",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "[[john-baptist|John]] chose the river for his work, and crowds came down to him from [[jerusalem|Jerusalem]], all Judea and “the whole region around the Jordan” (Matthew 3:5), confessing their sins and being [[baptism|baptized]]. The place mattered. To go out to John was to leave the land, return to the [[wilderness]], and cross back as Israel once had, a people made new. John’s message drew on that memory: God, he said, could raise up children for Abraham from “these stones” (Matthew 3:9), perhaps pointing to the stones Joshua set up at the crossing (Joshua 4).",
        "Jesus came “from Nazareth in Galilee and was baptized by John in the Jordan” (Mark 1:9). As he came up out of the water, the heavens opened, the Spirit came down on him like a dove, and a voice from heaven called him “My beloved Son.” Luke says he then “returned from the Jordan” full of the Holy Spirit and was led into the wilderness (Luke 4:1). John’s Gospel places John’s work at [[bethany-beyond|Bethany beyond the Jordan]], on the eastern bank.",
      ]},
      { h: "Today", p: [
        "The lower Jordan is now a shadow of the river the Gospels knew. Since the mid-twentieth century most of its water, and that of the Sea of Galilee and the Yarmuk, has been diverted for farming and towns, and the stream near Jericho is often narrow, slow and muddy. Its middle course forms the border between Jordan and the Israeli-controlled West Bank.",
        "Two baptism sites face each other across the river a few miles north of the Dead Sea: [[bethany-beyond|Al-Maghtas]] on the Jordanian side and Qasr al-Yahud on the western side, each with steps down to the water. Further north, where the river leaves the Sea of Galilee, the modern baptismal site of Yardenit receives large numbers of pilgrims, though it has no ancient claim to the event. Eastern Orthodox and other churches bless the waters of the Jordan each year at the feast of Epiphany, or Theophany, which remembers Jesus’ baptism.",
      ]},
    ],
    facts: [
      "The Dead Sea, where the Jordan ends, lies about 1,400 feet (430 m) below sea level, and falling.",
      "Mark and Matthew call it “the Jordan River”; elsewhere the Gospels simply say “the Jordan.”",
      "Near the end of his ministry Jesus went back across the Jordan to the place where John had first baptized (John 10:40).",
      "Naaman, healed in the Jordan, is mentioned by Jesus in his sermon at Nazareth (Luke 4:27).",
    ],
    connections: [
      { id: "john-baptist", label: "Baptized in it" },
      { id: "baptism", label: "The rite performed in its waters" },
      { id: "bethany-beyond", label: "Where John baptized, on its eastern bank" },
      { id: "elijah", label: "Crossed it dry-shod before he was taken up" },
      { id: "wilderness", label: "The desert that runs down to its valley" },
    ],
    refs: ["Matthew 3:5–6", "Matthew 3:13–17", "Mark 1:5", "Mark 1:9–11", "Luke 3:3", "Luke 4:1", "John 1:28", "Joshua 3:14–17", "2 Kings 2:6–14", "2 Kings 5:1–14"],
    debated: "The Gospels do not say exactly where on the river Jesus was baptized. Tradition has favored the crossing opposite Jericho since at least the fourth century, but some scholars think John moved up and down the valley, and John 3:23 shows him baptizing at [[aenon|Aenon]] as well.",
  },
  {
    id: "wilderness",
    type: "place",
    major: true,
    name: "The wilderness of Judea",
    role: "Desert where John preached and Jesus was tempted",
    aliases: [
      "wilderness of Judea",
      { t: "wilderness", in: ["mt 3-4", "mk 1", "lk 3-4", "lk 1:80", "jn 1", "jn 11:54"] },
    ],
    summary: "The dry, broken country falling from the Judean hills down to the Dead Sea and the Jordan Valley. John preached and baptized at its edge, and the Spirit led Jesus into it for forty days of fasting and testing.",
    sections: [
      { h: "Then", p: [
        "Just east of the ridge that carries [[jerusalem|Jerusalem]] and [[bethlehem|Bethlehem]], the land drops some 4,000 feet (1,200 m) in about 15 miles (25 km) to the Dead Sea. The hills lie in the rain shadow of the ridge and get little rain, so the slopes are bare chalk and limestone, cut by deep gorges such as the Wadi Qelt. Shepherds grazed flocks there after the winter rains; otherwise it was a place of rocks, caves, wild animals and very few people. The Greek word the Gospels use, erēmos, means a deserted place rather than a sea of sand.",
        "The wilderness was full of memory. Israel had spent forty years in the wilderness between Egypt and the promised land, tested and fed by God. [[david|David]] hid there from Saul, and [[elijah|Elijah]] fled into the desert and was fed by an angel (1 Kings 19). [[isaiah|Isaiah]] heard a voice calling for a road to be built through the wilderness for the Lord’s return (Isaiah 40:3). In Jesus’ day rebels and prophets still led followers out into the desert to wait for God to act, and the community at Qumran, by the Dead Sea, had gone there to “prepare the way of the Lord” by studying the Law, quoting the same verse of Isaiah.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "Luke says [[john-baptist|John]] grew up “in the wilderness” (Luke 1:80), and the word of God came to him there (Luke 3:2). All four Gospels apply Isaiah 40:3 to him: he is “a voice of one calling in the wilderness.” Matthew calls the place “the wilderness of Judea” (Matthew 3:1). His clothing and diet, [[camels-hair|camel’s hair]] and [[locusts-honey|locusts and wild honey]], belonged to the desert too.",
        "After his baptism, Jesus was “led by the Spirit into the wilderness to be tempted by the devil” (Matthew 4:1); Mark says the Spirit “drove” him there, and adds that he was “with the wild animals” (Mark 1:12–13). His forty days of [[fasting]] echo Israel’s forty years, and each of his replies to the tempter is a quotation from Deuteronomy 6–8, Moses’ sermon on what Israel should have learned in the desert. Where Israel had grumbled and failed, Jesus trusted and obeyed.",
      ]},
      { h: "Today", p: [
        "The Judean Desert lies partly in Israel and partly in the West Bank. Since the fourth century it has drawn Christian hermits and monks, and some of their monasteries still cling to its cliffs: Mar Saba, founded in 483 above the Kidron gorge, and St. George’s Monastery in the Wadi Qelt.",
        "Tradition places Jesus’ temptation on the steep hill west of Jericho known in Arabic as Jebel Quruntul, from the Latin quarantena, “forty days.” A Greek Orthodox Monastery of the Temptation is built into its cliff face, and a cable car now carries visitors up from Jericho. The Gospels do not name the place, and the “very high mountain” of Matthew 4:8 may belong to a vision rather than to a map.",
      ]},
    ],
    facts: [
      "In the Hebrew of Isaiah 40:3 it is the way that is prepared in the wilderness; the Gospels, following the Greek Old Testament, place the calling voice there.",
      "The Dead Sea Scrolls were found from 1947 in caves at the eastern edge of the Judean Desert.",
      "In John 3:14 “the wilderness” is the desert of the Exodus, where Moses lifted up the [[bronze-serpent|bronze snake]].",
      "Near the end of his ministry, John says, Jesus withdrew “to a town called Ephraim in an area near the wilderness” (John 11:54).",
    ],
    connections: [
      { id: "john-baptist", label: "Preached in it" },
      { id: "satan", label: "Tempted Jesus there" },
      { id: "fasting", label: "Jesus fasted there forty days" },
      { id: "isaiah", label: "Foresaw a voice calling in it" },
      { id: "jordan-river", label: "Runs along its eastern edge" },
      { id: "moses", label: "Led Israel forty years in the desert" },
    ],
    refs: ["Matthew 3:1–3", "Matthew 4:1–11", "Mark 1:3–4", "Mark 1:12–13", "Luke 1:80", "Luke 3:2–6", "Luke 4:1–13", "John 1:23", "Isaiah 40:3–5", "Deuteronomy 8:2–3"],
    debated: "Some scholars have suggested that John grew up among, or was influenced by, the Qumran community, because of his priestly birth, his desert life, his use of Isaiah 40:3 and his washing rite. Others stress the differences: Qumran withdrew from the crowds, while John called all Israel to him. There is no direct evidence either way.",
  },
  {
    id: "capernaum",
    type: "place",
    major: true,
    name: "Capernaum",
    role: "Lakeside town that became Jesus’ base",
    aliases: ["Capernaum", { t: "His own town", in: ["mt 9:1"] }],
    summary: "A Jewish fishing and farming town on the north shore of the Sea of Galilee. After Cana, Jesus went down there with his family and disciples, and it later became the home base of his Galilean ministry.",
    sections: [
      { h: "Then", p: [
        "Capernaum, in Hebrew Kefar Nahum (“village of Nahum”), lay on the northwest shore of the lake, a little west of where the Jordan enters it. Excavations show a town of basalt houses grouped around shared courtyards, with a few thousand people at most, living from fishing, farming and trade. It stood near the frontier between [[herod-antipas|Herod Antipas]]’s [[galilee|Galilee]] and the territory of his brother [[philip-tetrarch|Philip]] to the east, so it had a toll office (Mark 2:14) and a small garrison under a centurion, who, Luke says, built the town’s synagogue (Luke 7:5).",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "John mentions only that after the wedding at [[cana|Cana]], Jesus “went down to Capernaum with His mother and brothers and His disciples, and they stayed there a few days” (John 2:12). “Down” is exact: Capernaum lies about 700 feet (210 m) below sea level, well below the hills around Cana and [[nazareth|Nazareth]].",
        "Matthew says that after [[john-baptist|John]] was arrested, Jesus left Nazareth and made his home in Capernaum (Matthew 4:13). It was the hometown of [[peter|Peter]] and [[andrew|Andrew]] (Mark 1:21, 29), and the Gospels set many healings there, including Peter’s mother-in-law, the paralyzed man let down through a roof, and the centurion’s servant. Yet Jesus later grieved that the town had not repented despite all it had seen (Matthew 11:23).",
      ]},
      { h: "In the Galilean ministry", p: [
        "Much of this story happens in Capernaum. Matthew calls it Jesus’ “own town” (Matthew 9:1) and sees in his move there the light Isaiah promised to [[zebulun-naphtali|Zebulun and Naphtali]] (Matthew 4:13–16). A [[royal-official|royal official]] from Capernaum walked up to Cana to beg Jesus to heal his son, who recovered at home at the very hour Jesus spoke (John 4:46–53).",
        "Mark describes a single Sabbath there: Jesus taught in the [[synagogue]] and drove out an unclean spirit, then went to the home of Simon and Andrew and healed [[simons-mother-in-law|Simon’s mother-in-law]]; at sunset, when the Sabbath ended and carrying was allowed again, “the whole town gathered at the door” with its sick (Mark 1:21–34). Back “home” a few days later, he forgave and healed a [[paralytic|paralyzed man]] let down through the [[galilean-house|roof]] (Mark 2:1–12), and walking by the lake he called [[levi|Levi]] from his tax booth, probably a customs post on the road into Herod Antipas’s territory (Mark 2:13–14).",
      ]},
      { h: "In Parables and Power", p: [
        "The story opens in Capernaum. A Gentile [[centurion-capernaum|centurion]], probably an officer in Herod Antipas’s service, sent to ask Jesus to heal his servant; the Jewish elders vouched for him because “he loves our nation and has built our synagogue” (Luke 7:5). He asked Jesus only to “say the word,” and Jesus marveled that he had not found such faith in Israel (Matthew 8:5–13; Luke 7:1–10).",
        "Yet Capernaum’s privilege made its failure worse. “And you, Capernaum, will you be lifted up to heaven? No, you will be brought down to Hades!” (Matthew 11:23). The words echo Isaiah’s taunt against the king of Babylon, who thought to climb to heaven (Isaiah 14:13–15), and Jesus adds that even [[sodom|Sodom]] would have repented at what Capernaum saw. With [[chorazin|Chorazin]] and [[bethsaida|Bethsaida]], it is one of the three towns he denounced.",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "Capernaum remains Jesus’ base in this story. After the feeding of the five thousand the crowd crossed the lake to find him there, and John says the discourse on the [[bread-of-life|bread of life]] was given “while teaching in the synagogue in Capernaum” (John 6:59). It ended with many disciples leaving him.",
        "Back in Capernaum after the Transfiguration, collectors of the [[temple-tax|temple tax]] asked Peter whether his Teacher paid it (Matthew 17:24). In “the house,” probably Peter’s, Jesus asked the disciples what they had been arguing about on the road; they had been discussing who was the greatest. He sat down, called the Twelve, and set a child among them (Mark 9:33–37). Capernaum’s basalt was also the stone of the town’s [[millstone|millstones]], an image Jesus used in the same conversation.",
      ]},
      { h: "Today", p: [
        "The site, called Tell Hum, was identified in the nineteenth century, and the Franciscans have owned its western part since 1894, with excavations there from 1905 on. Its best-known ruin is a white limestone synagogue, partly reconstructed, which most archaeologists date by coins found beneath its floor to the late fourth or fifth century; under it lie the black basalt foundations of an earlier building that its excavators believe was the synagogue of Jesus’ day.",
        "A few yards away, a fifth-century octagonal church was built over a house that had been honored by Christians since at least the fourth century, and pilgrims identified it as Peter’s house. A modern church, raised on pillars above the remains, was dedicated in 1990. The eastern part of the site belongs to a Greek Orthodox monastery with red-domed church.",
      ]},
    ],
    facts: [
      "Capernaum is not mentioned in the Old Testament; Josephus mentions a spring called Capharnaum and, after a fall from his horse, being carried to a village with a similar name.",
      "In John 6:59, Jesus gives his “bread of life” teaching in the synagogue at Capernaum.",
      "The town was home to the tax collector Matthew, called Levi in Mark and Luke.",
      "The Gospels say Jesus lived there, but none of them describes the house; “at home” in Mark 2:1 may mean Peter’s house.",
    ],
    connections: [
      { id: "peter", label: "Lived here" },
      { id: "andrew", label: "Lived here with his brother" },
      { id: "mary-mother", label: "Came down with Jesus after Cana" },
      { id: "cana", label: "Jesus came down from there" },
      { id: "galilee", label: "The region it belongs to" },
      { id: "tax-collectors", label: "Matthew sat at its toll booth" },
      { id: "synagogue", label: "Where Jesus taught and cast out a spirit" },
      { id: "galilean-house", label: "Its houses and the broken roof" },
      { id: "centurion-capernaum", label: "Built its synagogue" },
      { id: "chorazin", label: "Denounced with it" },
      { id: "bread-of-life", label: "Taught in its synagogue" },
      { id: "temple-tax", label: "Collected from Peter here" },
    ],
    refs: ["John 2:12", "John 4:46–54", "Matthew 4:13–16", "Matthew 9:1", "Mark 1:21–34", "Mark 2:1–14", "Luke 4:31–41", "Matthew 8:5–13", "Luke 7:1–10", "John 6:59", "Matthew 11:23–24", "John 6:24–59", "Matthew 17:24–27", "Mark 9:33–37"],
    debated: "The date of the limestone synagogue is still argued: the excavators’ fourth-to-fifth-century date is widely accepted, but some have held to an earlier date. Whether the basalt foundations beneath it belong to a first-century synagogue, and whether the venerated house really was Peter’s, cannot be proven, though both are plausible.",
  },
  {
    id: "cana",
    type: "place",
    major: true,
    name: "Cana",
    role: "Galilean village of the first sign",
    aliases: ["Cana"],
    summary: "A village in the hills of Galilee where Jesus turned water into wine at a wedding, the first of the signs in John’s Gospel. Its exact site is disputed: Kafr Kanna, near Nazareth, has the strongest tradition, and Khirbet Qana, farther north, has a strong scholarly case.",
    sections: [
      { h: "Then", p: [
        "Only John mentions Cana, and he always calls it “Cana in Galilee,” perhaps to tell it apart from a Kanah in the north (Joshua 19:28). The historian Josephus, who commanded in Galilee during the revolt of AD 66, once made his base at a village called Cana. It was a small farming community in the hills of lower [[galilee|Galilee]], within a day’s walk of [[nazareth|Nazareth]], so it is no surprise that [[mary-mother|Jesus’ mother]] was at a wedding there.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "On “the third day” after Jesus met [[nathanael|Nathanael]], a [[wedding]] took place at Cana. When the wine ran out, Jesus had the servants fill six [[water-jars|stone water jars]] with water, and the master of the banquet found it to be the best wine of the feast. John calls it “the first of His signs” (John 2:11), the moment the disciples first believed in him. Jesus returned to Cana later and, from there, healed an official’s dying son in [[capernaum|Capernaum]] by a word (John 4:46–54), the “second sign.” Nathanael, John adds at the end, was from Cana (John 21:2).",
      ]},
      { h: "Today", p: [
        "Since at least the seventeenth century pilgrims have been brought to Kafr Kanna, an Arab town about 4 miles (6–7 km) northeast of Nazareth on the road to Tiberias. A Franciscan Wedding Church, built in the late nineteenth century over older remains, and a Greek Orthodox church, which shows old stone jars, both commemorate the miracle, and many couples come to renew their wedding vows there.",
        "Khirbet Qana is an uninhabited hilltop ruin about 9 miles (14 km) north of Nazareth, overlooking the Beit Netofa Valley. Its Arabic name, “ruin of Cana,” preserves the old name more exactly, and excavations since the late 1990s have found a Jewish village of Jesus’ time and a cave complex that Christian pilgrims visited and marked with crosses and graffiti in Byzantine and Crusader times. Some medieval pilgrims describe a visit to Cana that fits this site better.",
      ]},
    ],
    facts: [
      "The name Cana probably comes from the Hebrew qaneh, “reed.”",
      "John numbers only the first two signs, both done at Cana (John 2:11; 4:54).",
      "A third candidate, Ain Qana, lies just north of Nazareth; a Qana in southern Lebanon also claims the miracle, but it is far outside Galilee.",
    ],
    connections: [
      { id: "wedding", label: "The feast held there" },
      { id: "water-jars", label: "Filled with water that became wine" },
      { id: "mary-mother", label: "Was at the wedding" },
      { id: "nathanael", label: "His hometown" },
      { id: "capernaum", label: "Jesus went down there afterward" },
      { id: "galilee", label: "The region it belongs to" },
    ],
    refs: ["John 2:1–12", "John 4:46–54", "John 21:2"],
    debated: "Kafr Kanna has the longer living tradition, while Khirbet Qana has the more exact name, a first-century Jewish village and evidence of early pilgrim veneration; many archaeologists now favor Khirbet Qana. The Gospel itself gives no distances.",
  },
  {
    id: "samaria",
    type: "place",
    major: true,
    name: "Samaria",
    role: "Hill country between Judea and Galilee",
    aliases: ["Samaria"],
    summary: "The central hill country of the land of Israel, between Judea to the south and Galilee to the north, home of the Samaritans. Jesus passed through it on his way back to Galilee and stayed two days with Samaritans who believed in him.",
    sections: [
      { h: "Then", p: [
        "The name comes from the city of Samaria, which King Omri built as the capital of the northern kingdom of Israel in the ninth century BC (1 Kings 16:24). When Assyria conquered the kingdom in 722 BC, many Israelites were deported and foreigners were settled in their place (2 Kings 17). The people of the region, the [[samaritans|Samaritans]], regarded themselves as true Israelites who kept the Law of Moses; Jews regarded them as a mixed people with a false temple on [[mount-gerizim|Mount Gerizim]]. Centuries of quarrels, including the Hasmonean destruction of that temple, left deep hostility.",
        "[[herod-great|Herod the Great]] rebuilt the old capital and renamed it Sebaste in honor of Augustus. After his son Archelaus was deposed in AD 6, Samaria was governed by Rome together with [[judea|Judea]], so in Jesus’ day it lay under the prefect [[pilate|Pontius Pilate]]. The direct road from Jerusalem to Galilee ran through it, a journey of about three days, and Josephus says it was the custom of Galileans going up to the festivals to travel that way, although trouble on the road could flare into bloodshed.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "Leaving Judea for Galilee, “He had to pass through Samaria” (John 4:4). Geography explains part of that: the alternative was a longer road down the Jordan Valley. But John often uses “had to” for God’s purpose, and the journey led to one of the longest conversations in the Gospels, with a [[samaritan-woman|Samaritan woman]] at [[jacobs-well|Jacob’s well]] near [[sychar|Sychar]]. Many from her town believed, and they called Jesus “the Savior of the world” (John 4:42).",
        "The scene opens a theme that runs through Luke and Acts as well: the Good Samaritan (Luke 10), the grateful Samaritan leper (Luke 17), and the risen Jesus sending his followers to “Judea and Samaria, and to the ends of the earth” (Acts 1:8). In Acts 8 Philip the evangelist preaches there with great success.",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "When Jesus “resolutely set out for Jerusalem,” he sent messengers ahead “into a village of the Samaritans to make arrangements for Him,” but the villagers “refused to welcome Him, because He was heading for Jerusalem” (Luke 9:51–53). The quarrel over where God should be worshiped (compare John 4:20) made Samaritans unwilling to help pilgrims bound for the temple, and Josephus tells of Galileans on their way to a feast in Jerusalem being attacked at a Samaritan village some twenty years later (Jewish War 2.232). James and John asked whether to call down fire from heaven, as Elijah had in the same territory (2 Kings 1:10–12); Jesus rebuked them, and they went on to another village.",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "“While Jesus was on His way to Jerusalem, He was passing between Samaria and Galilee” (Luke 17:11). The Greek can mean “through the middle of” or “along the border between,” and the order is odd, since Galilee lies north of Samaria. Many take it to mean that Jesus traveled east along the frontier toward the Jordan valley, to go down to Jerusalem by the Jordan road rather than through Samaria. At a village there he met ten lepers, and the only one who came back to thank him “was a Samaritan” (Luke 17:16). Jesus called him “this foreigner,” the one who gave glory to God (Luke 17:18).",
      ]},
      { h: "Today", p: [
        "Samaria is the northern part of the West Bank, with the Palestinian city of Nablus at its center. The ruins of Herod’s Sebaste, with a colonnaded street, theater and the remains of a temple to Augustus, lie beside the village of Sebastia, where an old tradition places the tomb of John the Baptist.",
        "A small Samaritan community survives, fewer than a thousand people, living partly on Mount Gerizim above Nablus and partly in Holon near Tel Aviv. They still keep the Law of Moses in their own form of the Hebrew script.",
      ]},
    ],
    facts: [
      "Matthew records Jesus once telling the Twelve not to enter “any town of the Samaritans” (Matthew 10:5), a limit lifted after the resurrection.",
      "Some of Jesus’ opponents called him “a Samaritan” as an insult (John 8:48).",
      "The New Testament uses “Samaria” both for the region and, in Acts 8:5, possibly for the city.",
    ],
    connections: [
      { id: "samaritans", label: "Its people" },
      { id: "samaritan-woman", label: "Met Jesus there" },
      { id: "mount-gerizim", label: "Its holy mountain" },
      { id: "sychar", label: "The town where Jesus stayed" },
      { id: "jacobs-well", label: "Where Jesus rested" },
      { id: "judea", label: "Neighboring region to the south" },
      { id: "james-zebedee", label: "Wanted to call down fire" },
    ],
    refs: ["John 4:3–43", "1 Kings 16:24", "2 Kings 17:24–41", "Luke 10:30–37", "Luke 17:11–19", "Acts 1:8", "Acts 8:4–25", "Luke 9:51–56", "2 Kings 1:9–12"],
  },
  {
    id: "bethany-beyond",
    type: "place",
    major: true,
    name: "Bethany beyond the Jordan",
    role: "Where John was baptizing",
    aliases: ["Bethany beyond the Jordan", { t: "beyond the Jordan", in: ["jn 3:26"] }, { t: "the place where John had first been baptizing", in: ["jn 10:40"] }],
    summary: "The place on the east side of the Jordan where John was baptizing when Jesus came to him, according to John’s Gospel. It is a different place from Bethany near Jerusalem, and its site is uncertain; the leading candidate is Al-Maghtas in Jordan, opposite Jericho.",
    sections: [
      { h: "Then", p: [
        "John writes, “All this happened at Bethany beyond the Jordan, where John was baptizing” (John 1:28). “Beyond the Jordan” means east of the river, in Perea, ruled by [[herod-antipas|Herod Antipas]]. The writer seems to add the phrase to keep readers from confusing it with the better-known [[bethany|Bethany]] near Jerusalem, home of Lazarus. No other ancient source names a Bethany by the Jordan, and by the third century it had disappeared from memory: Origen, unable to find it, preferred the reading “Bethabara,” which entered some manuscripts and the King James Version.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "Here priests and [[levites|Levites]] from Jerusalem questioned [[john-baptist|John]] about who he was. Here John pointed out Jesus as “the [[lamb-of-god|Lamb of God]],” and here [[andrew|Andrew]] and another disciple left John to follow Jesus, beginning the circle of disciples (John 1:19–42). Later John’s disciples speak of “the One who was with you beyond the Jordan” (John 3:26), and near the end of his ministry Jesus went back “across the Jordan to the place where John had first been baptizing” and stayed there (John 10:40), a refuge before the last journey to Jerusalem.",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "Driven from Jerusalem at the Feast of Dedication, Jesus “went back across the Jordan to the place where John had first been baptizing, and He stayed there” (John 10:40). The ministry that began here returns here near its end. Many came to him and said, “Although John never performed a sign, everything he said about this man was true,” and many believed (John 10:41–42). It was here, in John’s account, that word came from Martha and Mary that Lazarus was ill, and from here that Jesus set out for [[bethany|Bethany]] near Jerusalem (John 11:1–7). The place lay in [[perea|Perea]], outside the reach of the Jerusalem authorities.",
      ]},
      { h: "Today", p: [
        "Al-Maghtas (“the place of immersion”) lies on the Jordanian bank of the river, about 5½ miles (9 km) north of the Dead Sea, opposite Jericho. Excavations since the late 1990s, along the Wadi al-Kharrar that runs down to the river, have uncovered churches, baptismal pools, hermit caves and a monastery from the Byzantine period, gathered around a mound known as Elijah’s Hill, where tradition says [[elijah|Elijah]] was taken up to heaven. In 2015 UNESCO listed the site as a World Heritage Site under the name “Baptism Site ‘Bethany Beyond the Jordan’ (Al-Maghtas).”",
        "Directly across the river, on the western bank, is Qasr al-Yahud, named after the nearby Greek Orthodox Monastery of St. John the Baptist. Under Israeli control since 1967 and long closed as a military zone, it reopened to the public in 2011. The sixth-century Madaba mosaic map marks the baptism place on the west bank at “Bethabara.” Many churches now have chapels at Al-Maghtas, and several popes have visited it.",
      ]},
    ],
    facts: [
      "The name Bethany may mean “house of the boat” or “ferry,” which would suit a river crossing, but this is only a guess.",
      "John 10:40–42 says many people came to Jesus at this place and believed, remembering John’s testimony.",
      "Both baptism sites sit by the ford traditionally linked with Joshua’s crossing into the promised land.",
      "If Bethany beyond the Jordan was near Jericho, it was about a day’s walk from Bethany near Jerusalem, which fits John’s timing: the messenger’s journey, two days’ wait, Jesus’ journey, and Lazarus four days in the tomb (John 11:6, 17).",
    ],
    connections: [
      { id: "jordan-river", label: "The river it lay beyond" },
      { id: "john-baptist", label: "Baptized here" },
      { id: "bethany", label: "The other Bethany, near Jerusalem" },
      { id: "andrew", label: "First followed Jesus here" },
      { id: "lamb-of-god", label: "John’s words to Jesus here" },
      { id: "lazarus", label: "News of his illness reached Jesus here" },
    ],
    refs: ["John 1:19–42", "John 3:26", "John 10:40–42"],
    debated: "The site is uncertain. Most scholars accept the area of Al-Maghtas and the Wadi al-Kharrar, opposite Jericho. Others take “Bethany” as a form of Batanea, the old Bashan, far to the northeast in Philip’s territory, which would bring John within a day or two of Cana and Bethsaida and suit the brisk timetable of John 1–2. Whether the reading was originally “Bethany” or “Bethabara” has also been argued, though the best manuscripts read Bethany.",
  },
  {
    id: "jacobs-well",
    type: "place",
    major: true,
    name: "Jacob’s Well",
    role: "Ancient well where Jesus met the Samaritan woman",
    aliases: ["Jacob’s well"],
    summary: "A deep well near Shechem and Mount Gerizim, linked with the patriarch Jacob. Weary from walking, Jesus sat beside it at noon and asked a Samaritan woman for a drink, beginning a conversation about living water and true worship.",
    sections: [
      { h: "Then", p: [
        "Genesis tells how [[jacob|Jacob]] bought a plot of land near Shechem and set up an altar there (Genesis 33:18–20), and how he gave the land to his son Joseph (Genesis 48:22); Joseph’s bones were later buried there (Joshua 24:32). The Old Testament never mentions a well, but by Jesus’ time this one was linked with Jacob, and [[samaritans|Samaritans]] were proud of it: “Are You greater than our father Jacob, who gave us this well?” (John 4:12). It was dug deep through the rock to reach groundwater, so it could fill both from a spring and from seepage; John uses two Greek words for it, one meaning “spring” and one meaning a well or shaft.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "Jesus, “weary from His journey,” sat down by the well “about the sixth hour,” around noon (see [[hours]]), while his disciples went into [[sychar|Sychar]] for food. A woman came alone to draw water. In a few lines John shows Jesus crossing three barriers at once: he speaks to a woman, to a Samaritan, and to someone whose life was talked about. He asks for a drink, offers her [[living-water|living water]], and reveals himself as the [[messiah|Messiah]] (John 4:7–26). She leaves her water jar and runs to tell the town.",
        "John’s readers might also remember that wells are where marriages begin in Genesis and Exodus: Isaac’s servant meets Rebekah at a well, Jacob meets Rachel, and Moses meets Zipporah. At this well a different kind of meeting takes place.",
      ]},
      { h: "Today", p: [
        "The well is at Bir Ya‘qub on the eastern edge of Nablus, close to the mound of ancient Shechem (Tell Balata) and below [[mount-gerizim|Mount Gerizim]]. Jews, Samaritans, Christians and Muslims all agree on its identity, and the Bordeaux Pilgrim saw it in AD 333. A cross-shaped church was built over it in the late fourth century; later churches rose and fell over the same spot.",
        "Today the well lies in a crypt beneath a large Greek Orthodox church, finished in recent decades on the old foundations. Visitors can still let down a bucket on a rope and drink. The shaft was measured at more than 130 feet (40 m) deep in 1935, though fallen debris has since made it much shallower.",
      ]},
    ],
    facts: [
      "“You have nothing to draw with and the well is deep,” the woman says (John 4:11); travelers carried their own leather buckets.",
      "Joseph’s Tomb, honored by Jews and Samaritans, is nearby, on the plot Jacob gave to Joseph.",
      "Orthodox tradition names the Samaritan woman Photini, “the enlightened one,” and the church at the well is dedicated to her.",
    ],
    connections: [
      { id: "jacob", label: "The patriarch it is named after" },
      { id: "samaritan-woman", label: "Came to draw water" },
      { id: "living-water", label: "What Jesus offered beside it" },
      { id: "sychar", label: "The town nearby" },
      { id: "mount-gerizim", label: "Rises above it" },
      { id: "samaria", label: "The region around it" },
    ],
    refs: ["John 4:5–15", "Genesis 33:18–20", "Genesis 48:22", "Joshua 24:32"],
  },
  {
    id: "sychar",
    type: "place",
    major: false,
    name: "Sychar",
    role: "Samaritan town near Jacob’s well",
    aliases: ["Sychar"],
    summary: "The Samaritan town near Jacob’s well where the woman lived and where Jesus stayed for two days. It is usually identified with the village of Askar, at the foot of Mount Ebal, though some think it is a form of the name Shechem.",
    sections: [
      { h: "Then", p: [
        "John places Sychar “near the plot of ground that Jacob had given to his son Joseph” (John 4:5), close enough to [[jacobs-well|Jacob’s well]] that the woman came there for water and the townspeople walked out to meet Jesus. The disciples went into it to buy food, and after the woman’s report the [[samaritans|Samaritans]] asked Jesus to stay. He stayed two days, and many more believed (John 4:39–42).",
      ]},
      { h: "Today", p: [
        "The village of Askar, now part of Nablus’s eastern edge and home to a refugee camp, lies about half a mile (1 km) northeast of the well, at the foot of Mount Ebal; its name may echo Sychar. Ancient Shechem, at Tell Balata, is even closer to the well, but excavations suggest that it had been largely abandoned after John Hyrcanus destroyed it in the late second century BC.",
      ]},
    ],
    facts: [
      "Jerome thought Sychar was a copyist’s error for Shechem; a few ancient versions of John read “Sychem.”",
      "Askar seems to have had a spring of its own, which has made some wonder why the woman came to Jacob’s well.",
    ],
    connections: [
      { id: "jacobs-well", label: "The well nearby" },
      { id: "samaritan-woman", label: "Lived here" },
      { id: "samaritans", label: "Its people welcomed Jesus" },
      { id: "samaria", label: "The region it belongs to" },
    ],
    refs: ["John 4:5–8", "John 4:28–42"],
    debated: "Askar is the most common identification, but Shechem (Tell Balata), with a different spelling or a nickname, still has defenders. Nothing on the ground settles the question.",
  },
  {
    id: "mount-gerizim",
    type: "place",
    major: false,
    name: "Mount Gerizim",
    role: "The Samaritans’ holy mountain",
    aliases: [{ t: "this mountain", in: ["jn 4:20-21"] }],
    summary: "The mountain above Shechem where the Samaritans worshiped, as Jews worshiped in Jerusalem. When the woman at the well pointed to it, Jesus said a time was coming when true worship would belong to neither mountain.",
    sections: [
      { h: "Then", p: [
        "Gerizim (about 2,890 feet, 881 m) and Mount Ebal face each other across the narrow valley of Shechem. [[moses|Moses]] commanded that when Israel entered the land, the blessings of the covenant be pronounced from Gerizim and the curses from Ebal (Deuteronomy 11:29; 27:12–13). The [[samaritans|Samaritans]] held Gerizim to be the place God had chosen, and in their version of the Law of Moses the Ten Commandments end with a command to build an altar there.",
        "Excavations on the summit have uncovered a large Samaritan sacred precinct begun around the fifth century BC. The Hasmonean ruler John Hyrcanus destroyed it, around 110 BC, and the Samaritans never rebuilt their temple, but they went on worshiping on the mountain.",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "“Our fathers worshiped on this mountain,” the [[samaritan-woman|woman]] says, “but you Jews say that the place where one must worship is in Jerusalem” (John 4:20). From the well she could point straight up at it. Jesus does not pretend the question is unimportant (“salvation is from the Jews”), yet he answers that a time is coming “when you will worship the Father neither on this mountain nor in Jerusalem,” for “God is Spirit, and His worshipers must worship Him in spirit and in truth” (John 4:21–24). In John’s Gospel Jesus has just spoken of his own body as the new [[temple]] (John 2:21).",
      ]},
      { h: "Today", p: [
        "Mount Gerizim rises above Nablus. Near the summit is the Samaritan village of Kiryat Luza, and each spring the Samaritans still slaughter and roast lambs there for Passover, the only community that keeps the sacrifice as the Law of Moses describes it. The summit also has the ruins of a church of Mary built by the Byzantine emperor Zeno in 484, inside later fortifications, above the remains of the Samaritan precinct.",
      ]},
    ],
    facts: [
      "Jotham shouted his fable of the trees to the men of Shechem from the top of Mount Gerizim (Judges 9:7).",
      "Samaritans call it in Hebrew Har Bərakha, “the mountain of blessing.”",
      "Jacob’s well lies at its eastern foot.",
    ],
    connections: [
      { id: "samaritans", label: "Their holy mountain" },
      { id: "samaritan-woman", label: "Pointed to it" },
      { id: "jacobs-well", label: "At its foot" },
      { id: "temple", label: "Jerusalem’s rival sanctuary" },
      { id: "jerusalem", label: "The other place of worship" },
    ],
    refs: ["John 4:19–24", "Deuteronomy 11:29", "Deuteronomy 27:11–13", "Judges 9:7"],
  },
  {
    id: "bethsaida",
    type: "place",
    major: false,
    name: "Bethsaida",
    role: "Lakeside hometown of Philip, Andrew and Peter",
    aliases: ["Bethsaida"],
    summary: "A fishing town at the north end of the Sea of Galilee, near where the Jordan flows in. John says Philip, Andrew and Peter came from there.",
    sections: [
      { h: "Then", p: [
        "Bethsaida means “house of fishing” or “house of hunting.” It lay just east of the Jordan’s entry into the lake, in the territory of [[philip-tetrarch|Philip the tetrarch]], who raised it to the rank of a city and renamed it Julias in honor of a woman of the emperor’s family. Its people would have been mixed, Jewish and Gentile, and Greek was widely spoken, which may be why two of Jesus’ disciples from there bore Greek names, [[philip|Philip]] and [[andrew|Andrew]].",
      ]},
      { h: "At the start of Jesus’ ministry", p: [
        "John notes that Philip “was from Bethsaida, the same town as Andrew and Peter” (John 1:44). Mark later places [[peter|Peter]] and Andrew’s home in [[capernaum|Capernaum]] (Mark 1:29), a few miles west, so the brothers may have grown up in one town and worked from the other. In Passion Week, Greeks seeking Jesus approach Philip, “who was from Bethsaida in Galilee” (John 12:21). Jesus healed a blind man at Bethsaida (Mark 8:22–26), fed the five thousand nearby (Luke 9:10), and later lamented its unbelief (Matthew 11:21).",
      ]},
      { h: "In Parables and Power", p: [
        "“Woe to you, Chorazin! Woe to you, Bethsaida!” (Matthew 11:21). The hometown of three of the Twelve is named with [[chorazin|Chorazin]] among the towns where most of Jesus’ miracles had been done, and which had not repented. Jesus says that the pagan ports of [[tyre-sidon|Tyre and Sidon]] would have repented “long ago in sackcloth and ashes” if they had seen the same.",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "Luke sets the feeding of the five thousand near “a town called Bethsaida” (Luke 9:10), where Jesus had taken the apostles to rest; the crowds followed on foot around the shore. Mark, by contrast, has Jesus send the disciples by boat “to Bethsaida” after the feeding (Mark 6:45), and they land at [[gennesaret|Gennesaret]] instead. Perhaps the feeding took place in the open country belonging to Bethsaida, or Mark’s phrase means “toward Bethsaida”; harmonizers have long puzzled over it.",
        "Later Mark tells of a [[blind-man-bethsaida|blind man]] brought to Jesus at Bethsaida (Mark 8:22–26). Jesus led him out of the village, put saliva on his eyes and laid hands on him twice; at first the man saw people “like trees walking around,” then everything clearly. Mark calls the place a village (kōmē) although [[philip-tetrarch|Philip]] had made it a city named Julias, one of several small clues that feed the debate over where and what Bethsaida was.",
      ]},
      { h: "Today", p: [
        "Two sites compete. Et-Tell, a mound about 1.5 miles (2.5 km) from the present shore, has been excavated since 1987 and has an impressive Iron Age city and some Roman-era remains. El-Araj, right by the lake, has been excavated since 2016, and its excavators report a Roman-period settlement and a Byzantine church that they suggest may be the Church of the Apostles that pilgrims linked with Peter and Andrew’s house.",
      ]},
    ],
    facts: [
      "John calls it “Bethsaida in Galilee,” though it lay just across the Jordan from Galilee proper.",
      "Philip the tetrarch died at Julias, according to Josephus.",
    ],
    connections: [
      { id: "philip", label: "His hometown" },
      { id: "andrew", label: "His hometown" },
      { id: "peter", label: "His hometown" },
      { id: "philip-tetrarch", label: "Rebuilt it as Julias" },
      { id: "capernaum", label: "Neighboring lakeside town" },
      { id: "chorazin", label: "Denounced with it" },
      { id: "blind-man-bethsaida", label: "Healed in two stages here" },
      { id: "loaves-and-fishes", label: "Luke sets the feeding nearby" },
    ],
    refs: ["John 1:44", "John 12:21", "Mark 8:22–26", "Luke 9:10–17", "Matthew 11:21", "Mark 6:45"],
    debated: "Whether Bethsaida was at et-Tell or el-Araj, or both were parts of one settlement, is actively argued. The lake shore has shifted since antiquity, which complicates the question.",
  },
  {
    id: "aenon",
    type: "place",
    major: false,
    name: "Aenon near Salim",
    role: "Where John baptized later on",
    aliases: ["Aenon near Salim"],
    summary: "A place with abundant water where John was baptizing while Jesus’ disciples baptized in Judea. Its name means “springs,” but its location is unknown.",
    sections: [
      { h: "Then", p: [
        "John’s Gospel says that while Jesus and his disciples were baptizing in the Judean countryside, “John was also baptizing at Aenon near Salim, because the water was plentiful there” (John 3:23). Aenon comes from the Aramaic word for “springs,” and the remark suggests John was now using springs rather than the river. Here his disciples complained that everyone was going to Jesus, and John answered, “He must increase; I must decrease” (John 3:30).",
      ]},
      { h: "Where it was", p: [
        "Eusebius, in the early fourth century, placed Aenon eight Roman miles south of Scythopolis (Beth-shean), near Salim and the Jordan, and pilgrims were shown springs there. The sixth-century Madaba mosaic map also marks an Aenon east of the river, near the baptism site opposite Jericho. A third proposal places it in [[samaria|Samaria]], near a village called Salim east of Shechem, where there are springs at a place called ‘Ainun.",
      ]},
    ],
    facts: [
      "Aenon is mentioned only once in the Bible.",
      "If Aenon was in Samaria, John’s ministry there might help explain why the Samaritans of John 4 were ready to listen.",
    ],
    connections: [
      { id: "john-baptist", label: "Baptized here" },
      { id: "john-disciples", label: "Complained here about Jesus’ success" },
      { id: "baptism", label: "The plentiful water it needed" },
      { id: "jordan-river", label: "John’s other baptizing place" },
    ],
    refs: ["John 3:22–30"],
    debated: "The site is uncertain. The Beth-shean area has the oldest tradition (Eusebius); the Samarian site has a matching village name and springs; others prefer a place near the lower Jordan.",
  },
  {
    id: "ituraea",
    type: "place",
    major: false,
    name: "Ituraea and Trachonitis",
    role: "Territories of Philip the tetrarch",
    aliases: ["Ituraea and Trachonitis"],
    summary: "Regions north and east of the Sea of Galilee ruled by Herod’s son Philip. Luke names them to date the start of John’s preaching.",
    sections: [
      { h: "Then", p: [
        "Ituraea was the land of the Ituraeans, an Arab people of the Lebanon and Anti-Lebanon mountains and the slopes of Mount Hermon. Trachonitis (“rough country”) was a field of broken black lava southeast of Damascus, long a haunt of bandits. Augustus gave them to [[herod-great|Herod the Great]] to bring order, and after Herod’s death they passed with Gaulanitis, Batanea and neighboring districts to his son [[philip-tetrarch|Philip]], who ruled them from Caesarea Philippi until his death around AD 34. Most of his subjects were not Jews.",
        "Luke’s list of rulers in Luke 3:1 sets John’s ministry in the history of the empire and of the land: the emperor, the governor of Judea, and the three local rulers of Galilee, Philip’s territories and [[abilene|Abilene]].",
      ]},
    ],
    facts: [
      "Caesarea Philippi, where Peter later confessed Jesus as the Christ, was Philip’s capital.",
      "The area of Trachonitis is today the Lajat (al-Leja), in southern Syria.",
    ],
    connections: [
      { id: "philip-tetrarch", label: "Their ruler" },
      { id: "abilene", label: "Named beside them in Luke 3:1" },
      { id: "bethsaida", label: "A city in Philip’s territory" },
    ],
    refs: ["Luke 3:1"],
  },
  {
    id: "abilene",
    type: "place",
    major: false,
    name: "Abilene",
    role: "Small territory ruled by Lysanias",
    aliases: ["Abilene"],
    summary: "A small territory in the Anti-Lebanon mountains northwest of Damascus, around the town of Abila. Luke says it was ruled by Lysanias when John began to preach.",
    sections: [
      { h: "Then", p: [
        "Abilene took its name from Abila, on the road from Damascus to Beirut, by the Barada River in modern Syria. It lay outside the Jewish homeland, and Luke names it, with Ituraea and Trachonitis, to round out his survey of the rulers around Judea in “the fifteenth year of the reign of Tiberius Caesar,” usually reckoned as AD 28–29 (Luke 3:1). Later emperors gave it to Herod Agrippa I and then to Agrippa II.",
      ]},
    ],
    facts: [
      "An inscription found at Abila, from the reign of Tiberius, mentions “Lysanias the tetrarch,” supporting Luke’s reference.",
    ],
    connections: [
      { id: "lysanias", label: "Its tetrarch" },
      { id: "ituraea", label: "Named beside it in Luke 3:1" },
    ],
    refs: ["Luke 3:1"],
    debated: "Josephus mentions a Lysanias who ruled this area and was executed in 36 BC, long before John, and some once accused Luke of confusion. The inscription from Abila and Josephus’ own references to “Abila of Lysanias” suggest a later Lysanias, as Luke says.",
  },

  /* ───────────── CUSTOMS & OBJECTS ───────────── */
  {
    id: "baptism",
    type: "thing",
    major: true,
    name: "John’s baptism",
    role: "Immersion of repentance for forgiveness of sins",
    aliases: [
      { t: "baptism of repentance", in: ["mk 1", "lk 3"] },
      { t: "baptism", in: ["mt 3", "mk 1", "lk 3", "jn 1:19-51", "jn 3-4", "mt 21:25", "mk 11:30", "lk 20:4"] },
      { t: "baptized", in: ["mt 3", "mk 1", "lk 3", "jn 1:19-51", "jn 3-4"] },
      { t: "baptize", in: ["mt 3", "mk 1", "lk 3", "jn 1:19-51", "jn 3-4"] },
      { t: "baptizing", in: ["mt 3", "mk 1", "lk 3", "jn 1:19-51", "jn 3-4"] },
    ],
    summary: "John called Israel to be immersed in the Jordan as a sign of repentance, in preparation for the One coming after him. Washing in water was a familiar Jewish practice, but John’s baptism was new: done once, done by him, and done for the whole nation.",
    sections: [
      {
        h: "What it was",
        p: [
          "The Greek verb baptizō means to dip or immerse. Jews of Jesus’ day washed often for ritual purity: the Law of Moses required bathing after contact with a corpse, after childbirth or a discharge, and before entering holy places. Archaeologists have found hundreds of stepped immersion pools (in Hebrew, mikva’ot) from this period, in Jerusalem’s houses, beside the [[temple]], in villages and at farms. The community at Qumran by the Dead Sea bathed daily, and taught that washing was useless without a turning of the heart.",
          "John’s baptism differed. People did not immerse themselves; they were “baptized by him.” It seems to have been done once, not repeatedly. It was a “baptism of repentance for the forgiveness of sins” (Mark 1:4), linked to confession and to a changed life, and it looked forward to a greater baptism with “the Holy Spirit and with fire” by the One to come (Matthew 3:11). Some later Jewish sources describe the immersion of Gentile converts, and some scholars see a pointed message in John’s treating born Jews like outsiders who needed to enter Israel anew, though whether proselyte baptism was practiced this early is uncertain.",
          "The Jewish historian Josephus, writing about AD 93, describes John as “a good man” who urged Jews to practice justice toward each other and piety toward God and so come to baptism. He says the washing purified the body once the soul had already been cleansed by right conduct.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Crowds from Jerusalem and all Judea came to the [[jordan-river|Jordan]], and Luke records John’s practical advice to them: share food and clothing, collect no more than is due, do not extort (Luke 3:10–14). [[pharisees|Pharisees]] and [[sadducees|Sadducees]] who came to watch were told not to rely on being Abraham’s children.",
          "Then Jesus came to be baptized. John tried to stop him, “I need to be baptized by You” (Matthew 3:14), and Christians have asked ever since why the sinless one would accept a baptism of repentance. Matthew’s answer is Jesus’ own: “to fulfill all righteousness,” standing with his people. As he came up from the water the Spirit descended like a dove and the Father’s voice, echoing Psalm 2:7 and Isaiah 42:1, named him the beloved Son, a moment Christians have read as a revelation of Father, Son and Spirit together.",
          "John’s Gospel adds that Jesus’ disciples also baptized for a time in Judea, though not Jesus himself (John 3:22; 4:2). In Passion Week, Jesus answered a challenge to his own authority with a question: “John’s baptism — was it from heaven or from men?” (Mark 11:30).",
        ]
      }
    ],
    facts: [
      "John was known as “the Baptist” (literally “the baptizer”) both in the Gospels and in Josephus.",
      "Christian baptism, commanded in Matthew 28:19, grew from John’s practice but was given in the name of Jesus and linked with the gift of the Spirit (Acts 2:38; 19:1–6).",
      "Acts 19:1–7 meets disciples at Ephesus, years later, who knew only John’s baptism.",
      "Orthodox churches celebrate Jesus’ baptism at Theophany (January 6) with the blessing of the waters.",
    ],
    connections: [
      { id: "john-baptist", label: "Preached and performed it" },
      { id: "jordan-river", label: "Where it took place" },
      { id: "bethany-beyond", label: "Where John was baptizing" },
      { id: "aenon", label: "Where John baptized later" },
      { id: "water-jars", label: "Another kind of Jewish washing" },
      { id: "cup", label: "Jesus’ “baptism” of suffering" },
    ],
    refs: ["Matthew 3:1–17", "Mark 1:4–11", "Luke 3:3–22", "John 1:25–34", "John 3:22–26", "John 4:1–2", "Mark 11:29–33", "Acts 19:1–7"],
    debated: "Scholars debate where John’s practice came from: priestly purity washings, Qumran’s ritual baths, proselyte immersion, or John’s own prophetic creativity. The Gospels and Josephus also differ in emphasis: the Gospels link the baptism with forgiveness of sins, while Josephus says it did not itself remove sins.",
  },
  {
    id: "locusts-honey",
    type: "thing",
    major: false,
    name: "Locusts and wild honey",
    role: "John’s food in the wilderness",
    aliases: ["locusts and wild honey"],
    summary: "John lived on what the desert offered: locusts, which the Law permitted Israel to eat, and honey from wild bees. His diet marked him as a man apart, living outside the farms and markets of ordinary life.",
    sections: [
      {
        h: "What it was",
        p: [
          "Leviticus 11:22 allows four kinds of locust and grasshopper as clean food, the only insects Israel could eat. The Damascus Document, found at Qumran, gives rules for cooking them, and Bedouin and Yemenite Jews ate locusts into modern times, roasted, boiled, or dried and ground. In a swarm year they were plentiful and rich in protein.",
          "“Wild honey” most likely means honey from wild bees nesting in rock crevices and hollow trees, as when Samson found honey in a lion’s carcass (Judges 14:8) and Jonathan dipped his staff in a honeycomb in the woods (1 Samuel 14:27). Some think it could also mean sweet sap from trees. Either way it was gathered, not farmed.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Matthew and Mark describe John’s food together with his clothing of [[camels-hair|camel’s hair]]: a prophet living off the land in the [[wilderness]], dependent on God, like [[elijah|Elijah]] fed by ravens. Jesus later contrasted John, who “came neither eating nor drinking,” with himself, who came “eating and drinking,” and said people found fault with both (Matthew 11:18–19).",
        ]
      }
    ],
    facts: [
      "An early Jewish-Christian gospel known as the Gospel of the Ebionites, quoted by Epiphanius, made John a vegetarian: it drops the locusts and says his honey tasted “like a cake (enkris) in oil,” a pun on akris, “locust.”",
      "A later tradition held that John ate carob pods, which some still call “St. John’s bread.”",
      "Locusts are still sold as food in parts of Africa and Asia.",
    ],
    connections: [
      { id: "john-baptist", label: "His food" },
      { id: "camels-hair", label: "His clothing" },
      { id: "wilderness", label: "Where he found them" },
      { id: "elijah", label: "Another prophet fed in the wild" },
    ],
    refs: ["Matthew 3:4", "Mark 1:6", "Leviticus 11:20–23", "Matthew 11:18–19"],
  },
  {
    id: "camels-hair",
    type: "thing",
    major: false,
    name: "Camel’s hair and leather belt",
    role: "John’s prophet’s clothing",
    aliases: ["garment of camel’s hair", "camel’s hair"],
    summary: "John wore a rough garment woven from camel hair, tied with a leather belt. It was the dress of a desert prophet, and it recalled Elijah, whose return the prophets had promised.",
    sections: [
      {
        h: "What it was",
        p: [
          "Camel hair was woven into a coarse, durable cloth used by nomads for cloaks and tents; it was the opposite of the soft, fine clothing worn “in kings’ palaces” (Matthew 11:8). A leather belt held a long garment in place for work or travel.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "When King Ahaziah’s messengers described a man who had met them on the road as “a hairy man with a leather belt around his waist,” the king knew at once that it was Elijah the Tishbite (2 Kings 1:8). Zechariah 13:4 also speaks of prophets’ “hairy cloak.” Malachi had promised that God would send [[elijah|Elijah]] before the great day of the Lord (Malachi 4:5–6), so John’s clothes were a message in themselves. Jesus later said plainly that John was the Elijah who was to come (Matthew 11:14; 17:12–13), though in John’s Gospel John himself denies being Elijah (John 1:21), perhaps rejecting the idea that he was Elijah come back in person.",
        ]
      }
    ],
    facts: [
      "Luke, who otherwise says much about John, does not describe his clothing or food.",
      "Christian art from the Middle Ages on shows John in a shaggy pelt, often with a camel’s head hanging down.",
    ],
    connections: [
      { id: "john-baptist", label: "Wore it" },
      { id: "elijah", label: "Dressed the same way" },
      { id: "locusts-honey", label: "His food" },
    ],
    refs: ["Matthew 3:4", "Mark 1:6", "2 Kings 1:8", "Malachi 4:5–6", "Matthew 11:7–14"],
  },
  {
    id: "sandals",
    type: "thing",
    major: false,
    name: "Untying sandals",
    role: "A slave’s task John felt unworthy to do",
    aliases: [{ t: "sandals", in: ["mt 3:11", "mk 1:7", "lk 3:16", "jn 1:27"] }],
    summary: "Taking off and carrying a master’s sandals was a slave’s job. John said he was not worthy to do even that for the One coming after him, a saying found in all four Gospels.",
    sections: [
      {
        h: "What it was",
        p: [
          "Ordinary people wore leather sandals tied with straps. Feet and footwear were dirty from dusty roads, and removing someone’s sandals, washing their feet, and carrying the sandals were menial tasks left to household slaves. A later rabbinic saying holds that a disciple should do for his teacher everything a slave does for his master, except untie his sandal; that was too low even for a student.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "John was the most famous prophet of his day, with crowds and disciples of his own, yet he put himself below a slave in relation to the coming One (Mark 1:7). Matthew has “carry,” Mark, Luke and John “untie,” but all four keep the saying. In John’s Gospel, the coming One himself later takes the slave’s place and washes his disciples’ feet (John 13:4–15).",
        ]
      }
    ],
    facts: [
      "Sandals of leather and palm fiber from the first and second centuries have been found in caves by the Dead Sea, preserved by the dry climate.",
      "Paul quotes the same saying of John in a sermon in Acts 13:25.",
    ],
    connections: [
      { id: "john-baptist", label: "Felt unworthy to untie them" },
    ],
    refs: ["Matthew 3:11", "Mark 1:7", "Luke 3:16", "John 1:27", "Acts 13:25", "John 13:4–15"],
  },
  {
    id: "winnowing-fork",
    type: "thing",
    major: true,
    name: "The winnowing fork",
    role: "Tool for separating grain from chaff",
    aliases: ["winnowing fork"],
    summary: "A wooden fork used to toss threshed grain into the wind on the threshing floor, so the heavy grain fell back and the light chaff blew away. John pictured the coming One holding it ready to separate the true harvest from the worthless.",
    sections: [
      {
        h: "What it was",
        p: [
          "After the harvest, sheaves of wheat or barley were spread on a threshing floor, a flat, hard area of rock or packed earth, usually on an exposed rise to catch the wind. Oxen trampled the stalks or dragged a heavy sledge over them to loosen the grain. Then the farmer tossed the mixture into the air with a broad wooden fork; the afternoon or evening breeze carried off the light chaff and broken straw, and the grain dropped back to the floor. A wooden shovel finished the job. The clean grain was gathered into storage, and the chaff was swept up and burned.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The image of chaff blown away and burned was familiar from the prophets and psalms (Psalm 1:4; Isaiah 41:15–16; Jeremiah 15:7). John uses it for judgment: the coming One’s winnowing fork is already “in His hand,” and he will gather his wheat into the barn and burn the chaff “with unquenchable fire” (Matthew 3:12). The harvest is near, and the sorting has already begun. John’s listeners would also hear a call to bear fruit and not be found empty.",
        ]
      }
    ],
    facts: [
      "Winnowing with wooden forks and shovels continued in villages of the Middle East into the twentieth century.",
      "The site of Solomon’s temple was first a threshing floor, bought by David from Araunah the Jebusite (2 Samuel 24:18–25).",
      "Ruth went to Boaz at night on his threshing floor, where he was winnowing barley (Ruth 3:2).",
    ],
    connections: [
      { id: "john-baptist", label: "Used the image in his preaching" },
      { id: "kingdom-of-heaven", label: "The judgment it announces" },
    ],
    refs: ["Matthew 3:12", "Luke 3:17", "Psalm 1:4", "Isaiah 41:15–16", "Ruth 3:2"],
  },
  {
    id: "lamb-of-god",
    type: "thing",
    major: true,
    name: "The Lamb of God",
    role: "John’s title for Jesus",
    aliases: ["Lamb of God"],
    summary: "John the Baptist’s name for Jesus: “Look, the Lamb of God, who takes away the sin of the world!” It gathers up the sacrifices of Israel, above all the Passover lamb and the suffering servant of Isaiah, and points them to Jesus.",
    sections: [
      {
        h: "What it was",
        p: [
          "Lambs were at the center of Israel’s worship. A lamb was offered every morning and evening at the [[temple]] (Exodus 29:38–42), and at [[passover|Passover]] every household ate a lamb whose blood had once protected Israel in Egypt (Exodus 12). [[isaiah|Isaiah]] described the Lord’s suffering servant as “led like a lamb to the slaughter” who “bore the sin of many” (Isaiah 53:7, 12). Abraham told Isaac, “God Himself will provide the lamb” (Genesis 22:8). Some Jewish writings of the period also pictured a powerful horned lamb or ram leading God’s flock.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "In John’s Gospel these are John the Baptist’s first words about Jesus (John 1:29), and he repeats them the next day, sending two of his own disciples after Jesus (John 1:36). The title is never explained, but John’s Gospel later fills it in: Jesus dies at the hour the Passover lambs were being slaughtered, and none of his bones is broken, as the Law required of the Passover lamb (John 19:14, 36; Exodus 12:46). “Of the world” stretches the sacrifice beyond Israel.",
          "The book of Revelation calls Christ “the Lamb” more than twenty-five times, a lamb that was slain and now reigns.",
        ]
      }
    ],
    facts: [
      "The phrase appears in the Bible only in John 1:29 and 1:36.",
      "The Latin Agnus Dei (“Lamb of God, who takes away the sins of the world, have mercy on us”) was added to the Roman Mass in the late seventh century.",
      "A lamb with a cross or banner has been a symbol of Christ since early Christian art.",
    ],
    connections: [
      { id: "john-baptist", label: "Gave Jesus the title" },
      { id: "passover", label: "The lamb it recalls" },
      { id: "isaiah", label: "Pictured the servant as a lamb" },
      { id: "andrew", label: "Followed Jesus after hearing it" },
      { id: "bethany-beyond", label: "Where John said it" },
    ],
    refs: ["John 1:29–36", "Exodus 12:1–13", "Isaiah 53:4–12", "Genesis 22:7–8", "John 19:36", "1 Peter 1:18–19", "Revelation 5:6–12"],
    debated: "Scholars debate which background John the Baptist, and the evangelist, had chiefly in mind: the Passover lamb, Isaiah’s servant, the daily sacrifice, the ram of Genesis 22, or the conquering lamb of Jewish apocalyptic writing. Many think the title deliberately draws on several.",
  },
  {
    id: "the-prophet",
    type: "thing",
    major: false,
    name: "“The Prophet”",
    role: "The prophet like Moses whom Israel awaited",
    aliases: [
      { t: "the Prophet", in: ["jn 1", "jn 6:14", "jn 7:40"] },
    ],
    summary: "When the priests asked John, “Are you the Prophet?” they meant the prophet like Moses promised in Deuteronomy 18, one of several figures Jews expected at the end of the age. John said no.",
    sections: [
      {
        h: "What it was",
        p: [
          "In Deuteronomy 18:15–18 [[moses|Moses]] tells Israel, “The LORD your God will raise up for you a prophet like me from among your brothers. You must listen to him.” By Jesus’ day many read this as a promise of a single figure still to come. The community at Qumran waited for “the coming of a prophet and the Messiahs of Aaron and Israel,” and 1 Maccabees speaks of decisions postponed “until a trustworthy prophet should arise” (1 Maccabees 14:41). The [[samaritans|Samaritans]] too looked for a Moses-like figure, the Taheb, “the one who returns.”",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The delegation from Jerusalem ran through the possibilities: the [[messiah|Christ]], [[elijah|Elijah]], or the Prophet (John 1:19–25). John denied all three and called himself only “a voice.” Later, after the feeding of the five thousand, crowds said of Jesus, “Truly this is the Prophet who is to come into the world” (John 6:14), and some during the Feast of Tabernacles said the same (John 7:40). Peter and Stephen in Acts both identify Jesus as the prophet like Moses (Acts 3:22; 7:37).",
        ]
      },
      {
        h: "In “Who Do You Say I Am?”",
        p: [
          "After the feeding of the five thousand, the people said, “Truly this is the Prophet who is to come into the world” (John 6:14). Moses had fed Israel with manna in the wilderness, and now a new Moses had fed them with bread. The next verse shows what they expected: they were about to come and “make Him king by force,” and Jesus withdrew to the mountain alone. In the Synoptic Gospels, people also told the disciples that Jesus was John the Baptist, Elijah, Jeremiah, or “one of the prophets” (Mark 8:28). At the Transfiguration the voice from the cloud said, “Listen to Him!”, echoing Moses’ words about the coming prophet (Deuteronomy 18:15).",
        ]
      },
      {
        h: "In “At the Feasts in Jerusalem”",
        p: [
          "On the last day of the Feast of Tabernacles, after Jesus’ cry, “If anyone is thirsty, let him come to Me and drink,” some said, “This is truly the Prophet,” and others, “This is the Christ” (John 7:40–41). Some interpreters think the promise of water recalled Moses, who gave Israel water from the rock. The Pharisees retorted that “no prophet comes out of Galilee” (John 7:52).",
        ]
      },
    ],
    facts: [
      "John’s Gospel treats “the Prophet” and “the Christ” as different expectations (John 1:25; 7:40–41).",
      "Moses fed Israel in the wilderness; the crowds call Jesus “the Prophet” after he feeds them.",
    ],
    connections: [
      { id: "moses", label: "Promised a prophet like himself" },
      { id: "messiah", label: "A related expectation" },
      { id: "elijah", label: "Another awaited figure" },
      { id: "john-baptist", label: "Denied being him" },
      { id: "loaves-and-fishes", label: "The sign that led to the acclamation" },
    ],
    refs: ["John 1:19–25", "Deuteronomy 18:15–19", "John 6:14", "John 7:40", "Acts 3:22–23"],
  },
  {
    id: "rabbi",
    type: "thing",
    major: false,
    name: "Rabbi",
    role: "Respectful title for a teacher",
    aliases: ["Rabbi", "Rabboni"],
    summary: "A Hebrew and Aramaic title meaning “my master” or “my teacher,” used by disciples and others to address a respected teacher. John translates it “Teacher” for his Greek readers.",
    sections: [
      {
        h: "What it was",
        p: [
          "Rabbi comes from rab, “great,” with the ending “my”: literally “my great one.” In Jesus’ day it was a courteous form of address for a teacher of the Law, not yet the formal title of an ordained scholar that it became among the sages after AD 70. Rabboni, a stronger form, is what [[mary-magdalene|Mary Magdalene]] cries out in the garden by the empty tomb (John 20:16).",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "In John’s first chapters the title is used by John’s disciples, by [[andrew|Andrew]] and his companion, by [[nathanael|Nathanael]] and by [[nicodemus|Nicodemus]], himself “Israel’s teacher,” showing how people first saw Jesus: as a teacher who gathered disciples, like John (John 1:38; 3:2, 26). In Passion Week [[judas|Judas]] greets Jesus with “Rabbi!” as he kisses him (Mark 14:45), and Jesus warns his followers not to seek the title for themselves (Matthew 23:7–8).",
        ]
      }
    ],
    facts: [
      "Jesus had no formal training as a scribe; people wondered how he knew so much “without having studied” (John 7:15).",
      "Luke, writing for Gentiles, never uses the word, preferring Greek words for “master” and “teacher.”",
    ],
    connections: [
      { id: "nicodemus", label: "Called Jesus Rabbi" },
      { id: "nathanael", label: "Called Jesus Rabbi" },
      { id: "john-disciples", label: "Called John Rabbi" },
      { id: "scribes", label: "Teachers of the Law" },
    ],
    refs: ["John 1:38", "John 1:49", "John 3:2", "John 3:26", "John 4:31", "Matthew 23:7–8", "John 20:16"],
  },
  {
    id: "water-jars",
    type: "thing",
    major: true,
    name: "Stone water jars",
    role: "Vessels for Jewish purification at Cana",
    aliases: ["stone water jars", { t: "jars", in: ["jn 2:7"] }],
    summary: "Six large stone jars stood at the wedding in Cana, holding water for the Jewish washings. Stone was used because, under Jewish purity rules, it could not become ritually unclean; Jesus had them filled to the brim and the water became wine.",
    sections: [
      {
        h: "What it was",
        p: [
          "Pottery could become ritually impure and then had to be broken, but stone, according to the purity rules later written down in the Mishnah, could not. So in the first century Jewish households used vessels carved from soft white chalkstone for water and food that had to stay pure, from small mugs with handles to great jars turned on a lathe. They are found in large numbers wherever Jews lived in Judea and Galilee, and almost nowhere else, and they disappear after the second century. Workshops have been excavated near Jerusalem and in Lower Galilee, in the hills around Nazareth.",
          "Water from such jars was used for washing hands before meals and for other rinsings (Mark 7:3–4). A large household celebrating a wedding with many guests would need a great deal of it.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "John says each jar held “from twenty to thirty gallons” (literally two or three measures), so together they held something like 120 to 180 gallons (450–700 liters), a vast amount of wine. The jars “for the Jewish rites of purification” are the very vessels Jesus fills, as if the old order of washings is being filled and transformed into the wine of the messianic feast (compare Amos 9:13–14; Isaiah 25:6). The servants filled them “to the brim”: there was no room to add anything.",
        ]
      }
    ],
    facts: [
      "Stone vessels from the period, including large jars, are displayed in the Israel Museum in Jerusalem.",
      "Churches at Kafr Kanna show old stone jars to pilgrims, though none can be linked to the wedding.",
      "Stone vessels are one of the clearest archaeological signs of a Jewish household in the first century.",
    ],
    connections: [
      { id: "cana", label: "Where they stood" },
      { id: "wedding", label: "The feast they supplied" },
      { id: "baptism", label: "Another kind of Jewish washing" },
      { id: "mary-mother", label: "Told the servants to obey Jesus" },
    ],
    refs: ["John 2:6–10", "Mark 7:3–4"],
  },
  {
    id: "wedding",
    type: "thing",
    major: true,
    name: "Weddings",
    role: "Village wedding feasts of Jesus’ day",
    aliases: [
      { t: "wedding", in: ["jn 2", "mt 22"] },
      { t: "wedding banquet", in: ["lk 12:36"] },
      "master of the banquet",
      { t: "bridegroom", in: ["jn 2-3", "mt 25", "mt 9:15", "mk 2:19-20", "lk 5:34-35"] },
    ],
    summary: "A Jewish wedding was a village celebration that could last a week, with the bridegroom’s family as hosts. At Cana the wine ran out, a serious embarrassment, and Jesus’ first sign spared the family shame.",
    sections: [
      {
        h: "What it was",
        p: [
          "Marriage came in two stages. Betrothal was a binding agreement, often a year before the wedding; then, on the wedding day, the bridegroom and his friends went in procession, often at night with lamps, to bring the bride from her father’s house to his own (compare Matthew 25:1–13). Feasting followed. Samson’s wedding lasted seven days (Judges 14:12), and the book of Tobit has a fourteen-day feast (Tobit 8:20). Later rabbinic rules set the wedding of a virgin on a Wednesday.",
          "The host’s family supplied the food and wine, often with gifts from guests who expected to be repaid at their own families’ celebrations. A “master of the banquet,” a head steward or a guest chosen to preside, oversaw the tables and the mixing of the wine (compare Sirach 32:1–2). “The friend of the bridegroom,” something like a best man, helped arrange the wedding and attended the groom (John 3:29).",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "To run out of wine was to fail as a host before the whole village. [[mary-mother|Mary]] saw the problem first. Jesus’ reply, “Woman, what is that to you and to Me? My hour has not yet come” (John 2:4), sounds distant, yet he acted, quietly, so that only the servants knew. The master of the banquet praised the bridegroom for saving the best wine until last.",
          "The prophets pictured God’s coming salvation as a wedding between God and his people and a feast with abundant wine (Isaiah 25:6; 62:4–5; Hosea 2:19–20). [[john-baptist|John the Baptist]] uses the same picture when he calls Jesus the bridegroom and himself the groom’s friend, glad to step aside (John 3:29–30). In Passion Week Jesus tells parables of a king’s wedding banquet (Matthew 22:1–14) and of bridesmaids waiting for the bridegroom (Matthew 25:1–13).",
        ]
      },
      {
        h: "In the Galilean ministry",
        p: [
          "Asked why his disciples did not [[fasting|fast]], Jesus called them “the guests of the bridegroom,” literally “the sons of the bridal chamber,” the groom’s friends who shared the week of celebration (Mark 2:19). Fasting during a wedding would be absurd; later rabbinic rules even excused the groom’s attendants from some religious duties during the feast. By casting himself as the bridegroom, Jesus took a role the prophets gave to God, who rejoices over his people “as a bridegroom rejoices over his bride” (Isaiah 62:5). But the bridegroom would be “taken from them” (Mark 2:20), and then they would fast.",
        ]
      }
    ],
    facts: [
      "Wine was normally mixed with water before drinking.",
      "Jesus compares his disciples to wedding guests who cannot fast while the bridegroom is with them (Mark 2:19).",
      "Revelation ends with “the marriage supper of the Lamb” (Revelation 19:9).",
    ],
    connections: [
      { id: "cana", label: "Where the wedding took place" },
      { id: "water-jars", label: "The water that became wine" },
      { id: "mary-mother", label: "Noticed the wine had run out" },
      { id: "john-baptist", label: "Called himself the bridegroom’s friend" },
      { id: "banquet", label: "Feasts, guests and places of honor" },
    ],
    refs: ["John 2:1–11", "John 3:29–30", "Mark 2:18–20", "Isaiah 25:6–8", "Isaiah 62:4–5", "Matthew 22:1–14", "Matthew 25:1–13"],
  },
  {
    id: "money-changers",
    type: "thing",
    major: true,
    name: "Money changers and the temple market",
    role: "Traders who served pilgrims in the temple courts",
    aliases: ["money changers"],
    summary: "Bankers who exchanged pilgrims’ coins for the silver required for the temple tax, alongside dealers who sold animals for sacrifice. Jesus overturned their tables, an act that John places at the start of his ministry and the other Gospels at the end.",
    sections: [
      {
        h: "What it was",
        p: [
          "Every Jewish man paid a half-shekel each year for the upkeep of the [[temple]] (Exodus 30:13; Matthew 17:24). According to rabbinic sources it had to be paid in the silver of Tyre, the purest and most stable coin in the region, even though Tyrian shekels bore the head of the god Melqart, or Heracles, and an eagle. The Mishnah says changers set up tables in the provinces a month before Passover and in the temple itself shortly after, and that they charged a small fee.",
          "Pilgrims also needed animals and birds without blemish for their offerings: cattle and sheep, and doves for the poor (Leviticus 12:8). Buying them on the spot saved a long journey with livestock and the risk that an animal would fail inspection. The trade was useful, but it was big business, under the control of the [[chief-priests|chief priests]], and it was carried on inside the sacred precinct, probably in the great Royal Stoa along the south side of the outer court.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "In John 2:13–17, at the first [[passover|Passover]] of his ministry, Jesus made a whip of cords, drove out the sheep and cattle, poured out the changers’ coins and overturned their tables, and told the dove sellers, “How dare you turn My Father’s house into a marketplace!” His disciples remembered Psalm 69:9, “Zeal for Your house will consume Me.” The act echoes Zechariah 14:21, which foresees a day when there will be no more traders in the house of the Lord.",
          "Matthew, Mark and Luke describe the same kind of action after Jesus’ entry into Jerusalem in his last week, with words from Isaiah 56:7 and Jeremiah 7:11: “a house of prayer… a den of robbers” (Mark 11:15–17). There it helps bring about his arrest.",
        ]
      }
    ],
    facts: [
      "Tyrian shekels were minted from about 126 BC until the Jewish revolt, and many hoards have been found in the land of Israel.",
      "Only John mentions the whip and the cattle and sheep.",
      "The Greek word for the changers in John 2:14, kermatistai, comes from kerma, a small coin.",
    ],
    connections: [
      { id: "temple", label: "Where they did business" },
      { id: "passover", label: "The feast that brought the crowds" },
      { id: "chief-priests", label: "Controlled the temple’s trade" },
      { id: "denarius", label: "One of the coins they exchanged" },
    ],
    refs: ["John 2:13–17", "Matthew 21:12–13", "Mark 11:15–18", "Luke 19:45–46", "Exodus 30:11–16", "Zechariah 14:21"],
    debated: "Did Jesus clear the temple once or twice? Many scholars think there was one event, which John moved to the beginning of his Gospel for theological reasons, while the Synoptics kept it at the end; others, noting the different details and words, think Jesus did it twice, at the start and at the close of his ministry. Some have also suggested that the market had only recently moved from the Mount of Olives into the temple courts, but this is uncertain.",
  },
  {
    id: "born-again",
    type: "thing",
    major: true,
    name: "Born again",
    role: "Jesus’ words to Nicodemus about new birth",
    aliases: ["born again"],
    summary: "Jesus told Nicodemus that no one can see the kingdom of God without being “born again,” a phrase that in Greek also means “born from above.” Nicodemus took it literally; Jesus meant a new beginning given by the Spirit of God.",
    sections: [
      {
        h: "What it was",
        p: [
          "The Greek word anōthen means both “again” and “from above.” John uses it elsewhere for what comes “from above” (John 3:31; 19:11), and he seems to intend both senses here. [[nicodemus|Nicodemus]], a [[pharisees|Pharisee]] and teacher, hears only the first and asks how a grown man can enter his mother’s womb a second time (John 3:4). Jesus explains: one must be “born of water and the Spirit” (John 3:5), and the Spirit moves like the wind (the same Greek word, pneuma), unseen but real.",
          "Jesus expected “Israel’s teacher” to understand. Ezekiel had promised that God would sprinkle clean water on his people and give them a new heart and a new spirit (Ezekiel 36:25–27). Later rabbis compared a Gentile convert to “a newborn child,” but Jesus applies new birth to a respected Israelite.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The conversation comes right after Jesus’ first Passover in Jerusalem, where many believed because of his signs but he “did not entrust Himself to them” (John 2:23–25). Nicodemus comes “at night,” impressed by the signs, and is told that signs are not enough: a person needs a birth from God. The theme runs through John’s Gospel from its opening, “born not of blood… but born of God” (John 1:13), and the conversation leads into John 3:16, “For God so loved the world….”",
        ]
      }
    ],
    facts: [
      "“Water and the Spirit” has been read as a reference to [[baptism]], to natural birth, or to Ezekiel’s cleansing water; interpreters still differ.",
      "1 Peter 1:3, 23 also speaks of being born again.",
      "The phrase “born-again Christian” became widely used in the United States in the 1970s.",
    ],
    connections: [
      { id: "nicodemus", label: "Heard the words" },
      { id: "kingdom-of-heaven", label: "What new birth lets one see" },
      { id: "bronze-serpent", label: "Jesus’ next image in the same talk" },
      { id: "baptism", label: "Water and the Spirit" },
    ],
    refs: ["John 3:1–8", "John 1:12–13", "Ezekiel 36:25–27", "1 Peter 1:3, 23", "Titus 3:5"],
  },
  {
    id: "bronze-serpent",
    type: "thing",
    major: true,
    name: "The bronze snake",
    role: "Moses’ serpent lifted up in the wilderness",
    aliases: [{ t: "the snake", in: ["jn 3:14"] }],
    summary: "When venomous snakes struck Israel in the wilderness, Moses made a bronze snake on a pole, and whoever looked at it lived. Jesus told Nicodemus that the Son of Man must be lifted up in the same way.",
    sections: [
      {
        h: "What it was",
        p: [
          "Numbers 21:4–9 tells how the Israelites, weary of the desert and the manna, complained against God and [[moses|Moses]]. Poisonous snakes came among them and many died. When they confessed their sin, God told Moses to make a snake and set it on a pole; Moses made it of bronze, and anyone who was bitten and looked at it lived.",
          "Centuries later the bronze snake, called Nehushtan, was kept in Jerusalem and had become an object of worship, so King Hezekiah broke it in pieces (2 Kings 18:4). Jewish teachers insisted that the snake had no power of its own: the Wisdom of Solomon says the one who turned to it “was saved, not by what he saw, but by You, the Savior of all” (16:7), and the Mishnah says Israel was healed when they looked upward and set their hearts on their Father in heaven.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "“Just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up, that everyone who believes in Him may have eternal life” (John 3:14–15). In John’s Gospel “lifted up” has a double meaning: raised on the [[crucifixion|cross]] and exalted in glory (John 8:28; 12:32–33). As dying Israelites were healed by looking at the very thing that was killing them, raised up by God’s command, so believers live by looking in faith to the crucified Jesus.",
        ]
      }
    ],
    facts: [
      "A small copper snake from the late second millennium BC was found in 1969 in a shrine at the Timna copper mines in the Arabah.",
      "A modern bronze snake-and-cross sculpture stands on Mount Nebo in Jordan, where Moses viewed the promised land.",
      "The bronze snake is unrelated to the snake-entwined rod of the Greek healing god Asclepius, though the two are often confused.",
    ],
    connections: [
      { id: "moses", label: "Made and lifted it up" },
      { id: "nicodemus", label: "Heard Jesus explain it" },
      { id: "crucifixion", label: "The lifting up it foreshadowed" },
      { id: "born-again", label: "Part of the same conversation" },
    ],
    refs: ["John 3:14–15", "Numbers 21:4–9", "2 Kings 18:4", "John 12:32–33"],
  },
  {
    id: "living-water",
    type: "thing",
    major: false,
    name: "Living water",
    role: "Flowing spring water, and Jesus’ gift",
    aliases: ["living water"],
    summary: "In everyday speech “living water” meant fresh, flowing water from a spring or stream, as opposed to stored water in a cistern. Jesus offered the Samaritan woman living water that would become “a fount of water springing up to eternal life.”",
    sections: [
      {
        h: "What it was",
        p: [
          "The Hebrew phrase mayim hayyim, “living water,” described running water from a spring, river or flowing well. It was more prized than rainwater stored in plastered cisterns, which could go stale, and the Law of Moses required it for certain purifications (Leviticus 14:5; Numbers 19:17). [[jacobs-well|Jacob’s well]] was fed partly by groundwater, so the [[samaritan-woman|woman]] could fairly wonder whether Jesus meant water from a better spring.",
          "The prophets used the image for God himself and his life-giving presence. Through Jeremiah God complains that his people “have forsaken Me, the fountain of living water, and they have dug their own cisterns, cracked cisterns that cannot hold water” (Jeremiah 2:13). Zechariah 14:8 foresees living water flowing out from Jerusalem, and Ezekiel 47 sees a river flowing from the temple, bringing life wherever it goes.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The conversation turns on the double meaning. The woman thinks of buckets and wells; Jesus speaks of a gift of God that satisfies thirst for good (John 4:10–14). Later, at the Feast of Tabernacles, he cries out, “If anyone is thirsty, let him come to Me and drink,” and John explains that he meant the Spirit (John 7:37–39).",
        ]
      },
      {
        h: "In “At the Feasts in Jerusalem”",
        p: [
          "“On the last and greatest day of the feast, Jesus stood up and called out in a loud voice, ‘If anyone is thirsty, let him come to Me and drink. Whoever believes in Me, as the Scripture has said: “Streams of living water will flow from within him”’” (John 7:37–38). He said it at the Feast of [[tabernacles|Tabernacles]], when water from the Pool of [[siloam|Siloam]] was carried up in procession each day and poured out at the altar. John explains that he was speaking about the Spirit, “whom those who believed in Him were later to receive,” for the Spirit had not yet been given, because Jesus had not yet been glorified (John 7:39).",
          "No single Old Testament verse says exactly this. Readers have pointed to the water from the rock in the wilderness (Exodus 17:6; Psalm 78:15–16), to Ezekiel’s river flowing out from under the temple (Ezekiel 47:1–12), to Zechariah’s living water going out from Jerusalem (Zechariah 14:8), and to Isaiah’s promise that God’s people will be like a spring that never fails (Isaiah 58:11).",
        ]
      },
    ],
    facts: [
      "Some Jewish ritual baths were fed by springs, and later rabbis ranked “living water” as the highest grade for purification.",
      "Revelation 22:1 ends the Bible with “the river of the water of life” flowing from God’s throne.",
    ],
    connections: [
      { id: "jacobs-well", label: "Where Jesus offered it" },
      { id: "samaritan-woman", label: "Asked for it" },
      { id: "water-jars", label: "Water transformed at Cana" },
      { id: "tabernacles", label: "The feast of water-pouring" },
      { id: "siloam", label: "Where the feast’s water was drawn" },
    ],
    refs: ["John 4:10–15", "John 7:37–39", "Jeremiah 2:13", "Zechariah 14:8", "Ezekiel 47:1–12"],
    debated: "Whose “within” is meant in John 7:38? The Greek can be punctuated two ways. Most modern translations, including the BSB, make the believer the source: streams will flow from within whoever believes. Many scholars, following some early Latin writers, read instead, “If anyone is thirsty, let him come to Me; and let him drink who believes in Me,” so that the streams flow from Jesus himself, as water flowed from the rock in the wilderness and as blood and water later flowed from his side (John 19:34). The Greek word translated “within” is literally “belly.”",
  },
  {
    id: "messiah",
    type: "thing",
    major: true,
    name: "Messiah (the Christ)",
    role: "God’s anointed king whom Israel awaited",
    aliases: [
      "Messiah",
      { t: "the Christ", in: ["mt 3-4", "mk 1", "lk 3-4", "jn 1:19-51", "jn 2-4", "mt 16:16", "mt 16:20", "mk 8:29", "jn 7:26-42", "jn 9:22", "jn 10:24", "jn 11:27"] },
      { t: "The Christ of God", in: ["lk 9:20"] },
      { t: "Christ", in: ["mk 9:41"] },
      { t: "Son of David", in: ["mk 10:47-48", "mt 20:30-31", "lk 18:38-39"] },
    ],
    summary: "Messiah (Hebrew mashiach) and Christ (Greek christos) both mean “anointed one.” By Jesus’ day many Jews hoped for an anointed king from David’s line who would restore Israel. People wondered whether John was the Christ; John said he was not, and pointed to Jesus.",
    sections: [
      {
        h: "What it was",
        p: [
          "In the Old Testament, kings and priests were anointed with oil as a sign that God had chosen them, and the king was “the Lord’s anointed” (1 Samuel 24:6). After the fall of David’s dynasty, prophecies of a coming son of [[david|David]] (Isaiah 9 and 11; Jeremiah 23:5–6) fed the hope of a future anointed ruler. Expectations in Jesus’ day varied. The Psalms of Solomon, written in the first century BC, pray for a son of David who would purge Jerusalem of Gentiles and rule in righteousness; the Qumran community looked for two messiahs, a priest and a king; others hoped for no messiah at all but for God himself to act. The [[samaritans|Samaritans]] awaited a teacher and restorer, the Taheb.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The question runs all through this story. “The people were waiting expectantly” and wondered whether [[john-baptist|John]] could be the Christ (Luke 3:15); John flatly denied it (John 1:20; 3:28). [[andrew|Andrew]] tells his brother, “We have found the Messiah” (John 1:41), and the Samaritan woman says, “I know that Messiah is coming. When He comes, He will explain everything to us,” to which Jesus answers, “I who speak to you am He” (John 4:25–26). She runs to her town asking, “Could this be the Christ?” In the other Gospels Jesus is far more guarded about the title, because of the political hopes it carried.",
        ]
      },
      {
        h: "In “Who Do You Say I Am?”",
        p: [
          "Near [[caesarea-philippi|Caesarea Philippi]] Jesus asked, “Who do you say I am?” Peter answered, “You are the Christ” (Mark 8:29); in Luke, “The Christ of God”; in Matthew, “the Christ, the Son of the living God.” It is the turning point of the Synoptic Gospels. Jesus at once ordered them to tell no one, and began to teach that the [[son-of-man|Son of Man]] must suffer and be killed. Peter took him aside and rebuked him, for a crucified Messiah was not what anyone expected, and Jesus rebuked Peter in turn: “Get behind Me, Satan! For you do not have in mind the things of God, but the things of men” (Mark 8:33).",
          "Why the command to silence? Many scholars think Jesus avoided the title in public because it was bound up with hopes of a warrior king; the crowd in John 6 had just tried to make him king by force. Only after the Transfiguration and the resurrection, Jesus implies, could its meaning be understood (Mark 9:9).",
        ]
      },
      {
        h: "In “At the Feasts in Jerusalem”",
        p: [
          "At the Feast of Tabernacles the crowds argued about whether Jesus could be the Christ, and their arguments show what people expected. Some said, “When the Christ comes, no one will know where He is from” (John 7:27), reflecting a belief that the Messiah would be hidden until he suddenly appeared; in Justin Martyr’s second-century Dialogue with Trypho the Jewish speaker says that the Christ, if he has been born, is unknown until Elijah comes to anoint him (Dialogue 8). Others asked whether the Christ would do more signs than this man. Still others objected that the Christ was to come from David’s line and from [[bethlehem|Bethlehem]], not from [[galilee|Galilee]] (John 7:41–42).",
          "The question had consequences. The Jews “had already determined that anyone who confessed Jesus as the Christ would be put out of the [[synagogue]]” (John 9:22). At the Feast of [[dedication-feast|Dedication]] they surrounded him in [[solomons-colonnade|Solomon’s Colonnade]]: “How long will You keep us in suspense? If You are the Christ, tell us plainly” (John 10:24). He answered that he had told them, and that his works testified for him, and ended, “I and the Father are one.”",
        ]
      },
      {
        h: "In “The Road to Jerusalem”",
        p: [
          "At Bethany, before Lazarus was raised, [[martha|Martha]] made the fullest confession in John’s Gospel up to that point: “I believe that You are the Christ, the Son of God, who was to come into the world” (John 11:27). John later says his whole book was written “so that you may believe that Jesus is the Christ, the Son of God” (John 20:31).",
          "On the road out of [[jericho|Jericho]] the blind beggar [[bartimaeus|Bartimaeus]] cried out, “Jesus, Son of David, have mercy on me!” and would not be silenced (Mark 10:47–48; Matthew 20:30–31; Luke 18:38–39). “Son of David” was a title for the expected king of David’s line, and in the Gospels it is used above all by people seeking healing. Jesus did not silence him; a few days later the crowds would greet him in Jerusalem with “Hosanna to the Son of David!” (Matthew 21:9).",
        ]
      },
    ],
    facts: [
      "John’s Gospel is the only New Testament book to use the transliterated word “Messiah” (Greek Messias), each time explained as “Christ” (John 1:41; 4:25).",
      "“Christ” soon became almost a second name for Jesus, as in Mark 1:1, “Jesus Christ, the Son of God.”",
      "In Passion Week the high priest asks Jesus directly, “Are You the Christ?” (Mark 14:61).",
    ],
    connections: [
      { id: "david", label: "The Messiah was to be his son" },
      { id: "john-baptist", label: "Denied being the Christ" },
      { id: "andrew", label: "“We have found the Messiah”" },
      { id: "samaritan-woman", label: "Heard Jesus say “I am He”" },
      { id: "the-prophet", label: "A related expectation" },
      { id: "caesarea-philippi", label: "Where Peter confessed him" },
      { id: "peter", label: "Confessed him as the Christ" },
    ],
    refs: ["Luke 3:15–16", "John 1:19–25", "John 1:41", "John 3:28", "John 4:25–29", "Psalm 2:2", "Isaiah 11:1–5", "Mark 8:27–33", "Matthew 16:13–23", "Luke 9:18–22"],
  },
  {
    id: "kingdom-of-heaven",
    type: "thing",
    major: false,
    name: "The kingdom of heaven",
    role: "God’s reign, announced by John and Jesus",
    aliases: [
      { t: "kingdom of heaven", in: ["mt 3-4", "mt 5-7", "mt 8:11", "mt 10:7", "mt 11:11-12", "mt 13", "mt 18", "mt 19-20"] },
      { t: "kingdom of God", in: ["jn 3", "mk 1:15", "lk 4:43", "mt 6:33", "lk 6:20", "mt 12:28", "mk 4", "lk 7:28", "lk 8:1", "lk 8:10", "lk 9", "mk 9", "lk 10:9-11", "lk 11:20", "lk 13:18-20", "mt 19:24", "mk 10", "lk 13:28-29", "lk 14-19"] },
      { t: "gospel of the kingdom", in: ["mt 4:23"] },
    ],
    summary: "God’s rule breaking into the world, the central theme of Jesus’ preaching. Matthew usually says “kingdom of heaven,” following the Jewish habit of speaking reverently of God by saying “heaven”; the other Gospels say “kingdom of God.” The meaning is the same.",
    sections: [
      {
        h: "What it was",
        p: [
          "The phrase means God’s kingship, his reign, more than a territory. The Psalms celebrate the Lord as king over all, and Daniel foresaw a kingdom set up by the God of heaven that would never be destroyed (Daniel 2:44; 7:13–14, 27). Jews in Jesus’ day prayed for God to establish his kingdom soon, and many expected it to come with the defeat of Israel’s enemies.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "In Matthew, [[john-baptist|John]] and Jesus preach the same opening message: “Repent, for the kingdom of heaven is near” (Matthew 3:2; 4:17). John’s images of the axe at the root and the [[winnowing-fork|winnowing fork]] stress judgment. In John’s Gospel the phrase appears only in the talk with [[nicodemus|Nicodemus]]: no one can see or enter the kingdom of God without being [[born-again|born again]], “of water and the Spirit” (John 3:3, 5).",
        ]
      },
      {
        h: "In the Galilean ministry",
        p: [
          "Mark sums up Jesus’ preaching in Galilee in one sentence: “The time is fulfilled, and the kingdom of God is near. Repent and believe in the gospel!” (Mark 1:15). The waiting is over; God’s reign has come close in Jesus himself. Matthew calls his message “the gospel of the kingdom” (Matthew 4:23), and in Luke Jesus says, “I must preach the good news of the kingdom of God to the other towns as well, because that is why I was sent” (Luke 4:43).",
          "The healings and exorcisms that crowd these chapters are signs of the kingdom at work: unclean spirits obey, the sick are made whole, lepers are cleansed, and sins are forgiven. Jesus later says, “if I drive out demons by the Spirit of God, then the kingdom of God has come upon you” (Matthew 12:28).",
        ]
      },
      {
        h: "In Parables and Power",
        p: [
          "This story is where Jesus explains the kingdom most fully, and he does it in [[parable|parables]]. It is like seed scattered on different soils ([[sowing]]), like seed that grows while the farmer sleeps, like a [[mustard-seed|mustard seed]] and like [[leaven]]: hidden and small at first, certain and vast in the end. It is like a [[darnel|field sown with weeds]] or a [[dragnet|net]] full of good and bad fish, with the sorting left to the end of the age; and it is like [[hidden-treasure|treasure and a pearl]] worth selling everything to gain. To the disciples, Jesus says, “the mystery of the kingdom of God has been given” (Mark 4:11).",
          "The kingdom is also something done. The Twelve are sent to preach “The kingdom of heaven is near” and to heal (Matthew 10:7), and Jesus says that the least in the kingdom is greater than [[john-baptist|John the Baptist]] (Matthew 11:11). At Capernaum he promises that many will come “from the east and the west” to feast with Abraham, Isaac and Jacob in the kingdom of heaven (Matthew 8:11).",
        ]
      },
      {
        h: "In “Who Do You Say I Am?”",
        p: [
          "Jesus promised that “some who are standing here will not taste death before they see the kingdom of God arrive with power” (Mark 9:1), and the Transfiguration follows at once, as if to give three of them a glimpse of it. When the disciples asked “Who then is the greatest in the kingdom of heaven?”, he set a child among them: “unless you change and become like little children, you will never enter the kingdom of heaven” (Matthew 18:1–3). Peter is promised the [[keys-of-kingdom|keys of the kingdom]], and the parable of the unforgiving servant shows that the kingdom’s forgiveness must be passed on (Matthew 18:23–35). To those who wanted to follow later, Jesus said, “No one who puts his hand to the plow and then looks back is fit for the kingdom of God” (Luke 9:62).",
        ]
      },
      {
        h: "In “At the Feasts in Jerusalem”",
        p: [
          "The seventy-two were sent to heal the sick and say, “The kingdom of God is near you,” and even a town that refused them was to be told, “The kingdom of God is near” (Luke 10:9–11). Answering the charge that he drove out demons by Beelzebul, Jesus said, “if I drive out demons by the finger of God, then the kingdom of God has come upon you” (Luke 11:20). “The finger of God” recalls the words of Pharaoh’s magicians when they could not match the plagues (Exodus 8:19); Matthew has “by the Spirit of God” (Matthew 12:28).",
          "Jesus also taught the disciples to pray, “Your kingdom come” (Luke 11:2), told them to seek God’s kingdom instead of worrying about food and clothing, “for your Father is pleased to give you the kingdom” (Luke 12:31–32), and once more compared it to a [[mustard-seed|mustard seed]] and to [[leaven]] (Luke 13:18–21).",
        ]
      },
      {
        h: "In “The Road to Jerusalem”",
        p: [
          "On the last journey the kingdom is the theme of many sayings. Asked by Pharisees when it would come, Jesus said, “The kingdom of God will not come with observable signs… For you see, the kingdom of God is in your midst” (Luke 17:20–21). The Greek entos hymōn can mean “within you” or “among you”; most modern translations prefer “among you” or “in your midst,” since Jesus was speaking to Pharisees and pointing to what was already happening in his work. Near Jerusalem, because people “thought the kingdom of God would appear imminently,” he told the parable of the [[mina|minas]], about a king who goes away and returns (Luke 19:11).",
          "The kingdom belongs to little children, and “anyone who does not receive the kingdom of God like a little child will never enter it” (Mark 10:14–15). For the rich it is so hard to enter that “it is easier for a camel to pass through the [[eye-of-a-needle|eye of a needle]]” (Mark 10:25). Luke pictures it as a feast where people from east and west “will recline at the table” (Luke 13:29; see [[banquet]]), and Matthew’s parable of the workers in the vineyard shows a kingdom where “the last will be first, and the first will be last” (Matthew 20:1–16).",
        ]
      },
    ],
    facts: [
      "Matthew uses “kingdom of heaven” about thirty times; it appears nowhere else in the New Testament.",
      "The Lord’s Prayer asks, “Your kingdom come, Your will be done, on earth as it is in heaven” (Matthew 6:10).",
    ],
    connections: [
      { id: "john-baptist", label: "Announced it was near" },
      { id: "nicodemus", label: "Told how to enter it" },
      { id: "born-again", label: "The way in" },
      { id: "parable", label: "How Jesus explained it" },
      { id: "mustard-seed", label: "Small beginnings, great end" },
      { id: "keys-of-kingdom", label: "Promised to Peter" },
    ],
    refs: ["Matthew 3:2", "Matthew 4:17", "Matthew 4:23", "Mark 1:15", "Luke 4:43", "John 3:3–5", "Mark 4:11", "Matthew 13:24–52", "Matthew 10:7", "Daniel 2:44", "Daniel 7:13–14", "Mark 9:1", "Matthew 18:1–4", "Matthew 18:23–35", "Luke 9:62"],
  },
  {
    id: "fasting",
    type: "thing",
    major: true,
    name: "Fasting",
    role: "Going without food as an act of devotion",
    aliases: ["fasting", { t: "ate nothing", in: ["lk 4:2"] }, { t: "fast", in: ["mt 9:14-15", "mk 2:18-20", "lk 5:33-35"] }],
    summary: "Going without food to humble oneself before God, to mourn, or to seek his help. Jesus fasted forty days and nights in the wilderness before being tempted, as Moses and Elijah had once done.",
    sections: [
      {
        h: "What it was",
        p: [
          "The Law of Moses commanded only one fast, on the Day of Atonement, when Israel was to “humble” itself (Leviticus 16:29–31). Other fasts grew up over time in memory of national disasters, and individuals fasted in grief, repentance or urgent prayer. Devout Jews in Jesus’ time often fasted regularly: a Pharisee in Luke’s parable fasts twice a week (Luke 18:12), and the early Christian Didache mentions Mondays and Thursdays as Jewish fast days. Fasts usually lasted from sunrise to sunset.",
          "In the birth story, the aged prophetess [[anna|Anna]] worshiped in the temple “with fasting and prayer” night and day (Luke 2:37). [[john-baptist|John]]’s disciples also fasted often (Mark 2:18).",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Forty days and nights is the length of [[moses|Moses]]’ fast on Sinai when he received the Law (Exodus 34:28; Deuteronomy 9:9) and of [[elijah|Elijah]]’s journey to the mountain of God, strengthened by one meal (1 Kings 19:8). It also echoes Israel’s forty years in the [[wilderness]]. “He was hungry,” Matthew says simply (Matthew 4:2), and the first temptation, to turn stones into bread, strikes there. Jesus answers with Deuteronomy 8:3: “Man shall not live on bread alone.” Luke says he “ate nothing during those days” (Luke 4:2).",
        ]
      },
      {
        h: "In the Galilean ministry",
        p: [
          "Soon afterward people asked why [[john-disciples|John’s disciples]] and the [[pharisees|Pharisees]] fasted often, while Jesus’ disciples “keep on eating and drinking” (Luke 5:33), perhaps on one of the regular fast days. Jesus answered with a picture from village life: guests at a [[wedding]] do not fast while the bridegroom is with them. “But the time will come when the bridegroom will be taken from them; then they will fast” (Mark 2:20). It is the first hint in Mark of Jesus’ death. Then come the sayings about a new patch and [[wineskins|new wine]], which do not fit old garments and old skins.",
          "The early church did fast, before choosing and sending out leaders (Acts 13:2–3; 14:23). The Didache, an early Christian manual, told believers to fast on Wednesdays and Fridays, not on the days “the hypocrites” fasted.",
        ]
      }
    ],
    facts: [
      "The forty days of Lent, a season of fasting before Easter, recall Jesus’ fast; they are attested by the fourth century.",
      "Jesus told his followers to fast in secret, not to be seen by others (Matthew 6:16–18).",
      "Muslims also fast, during Ramadan, and Jews still fast on Yom Kippur.",
    ],
    connections: [
      { id: "wilderness", label: "Where Jesus fasted" },
      { id: "satan", label: "Tempted Jesus when he was hungry" },
      { id: "moses", label: "Fasted forty days on Sinai" },
      { id: "elijah", label: "Went forty days on one meal" },
      { id: "anna", label: "Worshiped with fasting" },
      { id: "wedding", label: "No fasting while the bridegroom is present" },
    ],
    refs: ["Matthew 4:1–4", "Mark 2:18–20", "Luke 5:33–35", "Luke 4:1–4", "Exodus 34:28", "1 Kings 19:8", "Leviticus 16:29–31", "Luke 2:37", "Matthew 6:16–18"],
  },
  {
    id: "tax-collectors",
    type: "thing",
    major: false,
    name: "Tax collectors",
    role: "Despised collectors of tolls and taxes",
    aliases: ["tax collectors", "tax collector", "tax booth"],
    summary: "Local men who collected tolls and other taxes for the ruling powers, often by contract, and were widely despised as extortioners and collaborators. Some came to John for baptism, and Jesus later said they were entering the kingdom ahead of the religious leaders.",
    sections: [
      {
        h: "What it was",
        p: [
          "The Greek telōnēs usually means a collector of tolls and customs, the duties charged on goods at city gates, bridges, harbors and borders. The right to collect was often sold to the highest bidder, who then had to make a profit on top of what he paid; the system invited overcharging. In [[judea|Judea]] the money ultimately served Rome; in [[galilee|Galilee]] it served [[herod-antipas|Herod Antipas]]. Either way, collectors were Jews working for foreign or unpopular rulers, handling Gentile money, and getting rich at their neighbors’ expense. The Gospels group them with “sinners” and prostitutes, and the rabbis ranked them with robbers.",
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "“Even tax collectors came to be baptized,” Luke says, and asked John what they should do. His answer was not to quit but to be honest: “Collect no more than you are authorized” (Luke 3:12–13). Jesus went further, calling Matthew (Levi) from his toll booth at [[capernaum|Capernaum]] to be a disciple and eating with tax collectors, to the scandal of the [[pharisees|Pharisees]] (Mark 2:14–17). In Passion Week he told the [[chief-priests|chief priests]] and [[elders]], “the tax collectors and prostitutes are entering the kingdom of God ahead of you,” because they believed John and the leaders did not (Matthew 21:31–32).",
        ]
      },
      {
        h: "In the Galilean ministry",
        p: [
          "[[levi|Levi]], also called Matthew, sat at “the tax booth” in [[capernaum|Capernaum]], where goods passing along the lake road would have paid duty to [[herod-antipas|Herod Antipas]]. Jesus said “Follow Me,” and Levi “got up, left everything, and followed Him” (Luke 5:28). For a fisherman, leaving the boats was a risk; for a tax collector, who had bought or leased his post, it was a far bigger one.",
          "Levi then gave “a great banquet” at his house, and many tax collectors and “sinners” came (Luke 5:29). To share a table was to accept someone, which is why the [[scribes]] of the Pharisees asked, “Why does He eat with tax collectors and sinners?” Jesus answered as a doctor goes to the sick, “I have not come to call the righteous, but sinners” (Mark 2:17), and Matthew adds the words of Hosea 6:6: “I desire mercy, not sacrifice” (Matthew 9:13).",
        ]
      },
      {
        h: "In “The Road to Jerusalem”",
        p: [
          "Luke opens his chapter of lost things with “all the tax collectors and [[sinners]]” gathering to listen to Jesus, and the Pharisees grumbling. Later Jesus told of a Pharisee and a tax collector who went up to the temple to pray: the Pharisee thanked God he was not “like this tax collector,” while the tax collector stood far off, would not lift his eyes, beat his breast and said, “God, have mercy on me, a sinner!” It was the tax collector, Jesus said, who went home justified.",
          "The story then gives the parable a living face. At Jericho, a center of trade and revenue, Jesus singled out [[zacchaeus|Zacchaeus]], a “chief tax collector” and a rich man, and went to his house; Zacchaeus answered by promising half his goods to the poor and fourfold repayment to anyone he had cheated."
        ]
      }
    ],
    facts: [
      "Zacchaeus of Jericho, a “chief tax collector,” gave half his goods to the poor after meeting Jesus (Luke 19:1–10).",
      "In Jesus’ parable a tax collector who prays “God, have mercy on me, a sinner” goes home justified rather than the Pharisee (Luke 18:9–14).",
    ],
    connections: [
      { id: "john-baptist", label: "Came to him for baptism" },
      { id: "capernaum", label: "Matthew’s toll booth was there" },
      { id: "pharisees", label: "Objected to Jesus eating with them" },
      { id: "baptism", label: "Some received John’s baptism" },
      { id: "levi", label: "Called from the tax booth" },
      { id: "zacchaeus", label: "Chief tax collector of Jericho" },
      { id: "sinners", label: "“Tax collectors and sinners”" },
    ],
    refs: ["Luke 3:12–13", "Mark 2:14–17", "Luke 5:27–32", "Matthew 9:9–13", "Matthew 21:31–32", "Luke 7:29–30", "Luke 19:1–10"],
  },
]);
