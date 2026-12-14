/*
 * Glossary: places, people, customs and sayings of "The Sermon on the Mount" story
 * (Matthew 5:1–7:29 and 8:1, Luke 6:17–49).
 * Format: see places.js and things.js. Aliases are scoped to the sermon unless the word means the same thing elsewhere.
 */
window.GLOSSARY_PARTS = (window.GLOSSARY_PARTS || []).concat([
  /* ───────────── PERSON ───────────── */
  {
    id: "solomon",
    type: "person",
    major: false,
    name: "Solomon",
    role: "Son of David, Israel’s richest and wisest king",
    aliases: [{ t: "Solomon", in: ["mt 1", "mt 6", "mt 12:42", "lk 11:31", "lk 12:27"] }],
    summary: "The son of David and Bathsheba, who ruled Israel in the tenth century BC and built the first temple in Jerusalem. He was remembered for his wisdom and his splendor, and Jesus says that not even Solomon in all his glory was dressed like the wild flowers.",
    sections: [
      { h: "Who he was", p: [
        "Solomon succeeded his father [[david|David]] around 970 BC (traditional dates, c. 970–931 BC) and ruled a kingdom at peace. The Bible remembers him for three things: the wisdom he asked God for (1 Kings 3), the [[temple]] he built in [[jerusalem|Jerusalem]], and a court of legendary wealth, with ivory, gold and horses, which the Queen of Sheba came to see (1 Kings 10). It also records the price: forced labor, heavy taxes, many foreign wives and their gods, and a kingdom that split in two under his son.",
        "Tradition credited him with much of Proverbs, with the Song of Songs and Ecclesiastes, and later writings such as the Wisdom of Solomon and the Psalms of Solomon were issued under his name. Archaeologists still debate how large and grand his kingdom actually was; outside the Bible he is not named in any inscription yet found.",
      ]},
      { h: "In the Gospels", p: [
        "Matthew lists Solomon in Jesus’ genealogy as the son of David “by [[bathsheba|Uriah’s wife]]” (Matthew 1:6–7), so that Jesus is the heir of the royal line. In the Sermon on the Mount he is the byword for magnificence: “Consider how the lilies of the field grow… not even Solomon in all his glory was adorned like one of these” (Matthew 6:28–29). The finest robes of Israel’s richest king are outshone by flowers God clothes for a day (see [[lilies-birds]]).",
        "Later Jesus says “something greater than Solomon is here” (Matthew 12:42), and in John he walks in the temple in “Solomon’s Colonnade” (John 10:23).",
      ]},
    ],
    facts: [
      "His name is connected with the Hebrew shalom, “peace.”",
      "1 Kings 4:32 credits him with 3,000 proverbs and 1,005 songs.",
      "Solomon’s temple was destroyed by the Babylonians in 587 or 586 BC; the temple Jesus knew was its successor, rebuilt by Herod the Great.",
    ],
    connections: [
      { id: "david", label: "His father" },
      { id: "bathsheba", label: "His mother" },
      { id: "temple", label: "Built the first temple on the site" },
      { id: "lilies-birds", label: "Outshone by the flowers of the field" },
    ],
    refs: ["Matthew 1:6–7", "Matthew 6:28–29", "Matthew 12:42", "1 Kings 3:5–14", "1 Kings 10:1–29", "2 Chronicles 9:1–28"],
  },

  /* ───────────── TEACHINGS, CUSTOMS AND OBJECTS ───────────── */
  {
    id: "beatitudes",
    type: "thing",
    major: true,
    name: "The Beatitudes",
    role: "The blessings that open the sermon",
    aliases: ["Blessed are the poor in spirit", "Blessed are you who are poor"],
    summary: "The series of blessings with which Jesus begins the sermon: nine in Matthew, four in Luke, followed in Luke by four matching woes. Each declares that people the world counts unfortunate, the poor, the grieving, the hungry and the persecuted, are in fact blessed, because the kingdom of God is theirs.",
    sections: [
      { h: "What they are", p: [
        "A beatitude is a saying that begins “Blessed is” or “Blessed are.” The name comes from the Latin beatitudo, “blessedness,” used for these verses in the Vulgate. The Greek word, makarios, does not wish someone well; it declares that they are truly fortunate, well off in God’s sight. The form was familiar from Israel’s wisdom and worship: “Blessed is the man who does not walk in the counsel of the wicked” (Psalm 1:1). A Dead Sea Scroll (4Q525) even contains a short chain of beatitudes in praise of wisdom.",
        "Jesus’ blessings are different because of whom they name. Several echo Isaiah 61, the passage he read in the synagogue at Nazareth, with its good news for the poor and comfort for those who mourn; “the meek will inherit the earth” repeats Psalm 37:11. The promises look forward: they will be comforted, filled, shown mercy, they will see God.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Matthew’s nine are mostly in the third person and give the inner side of each condition: poor “in spirit,” hungry and thirsty “for righteousness,” pure “in heart.” The first and eighth end with the same promise, “theirs is the [[kingdom-of-heaven|kingdom of heaven]],” which frames the series, and the ninth turns to address the disciples directly: “Blessed are you when people insult you.”",
        "Luke’s four speak straight to the listeners and are blunter: “Blessed are you who are poor,” you who hunger “now,” you who weep “now.” Then come the woes: “Woe to you who are rich… who are well fed now… who laugh now… when all men speak well of you” (Luke 6:24–26). Luke’s Jesus turns the world’s order upside down, as Mary’s song had promised (Luke 1:52–53).",
      ]},
      { h: "How they have been read", p: [
        "Christians have read the Beatitudes as a portrait of Christ himself, as a ladder of virtues, as the character of the kingdom’s citizens, and as pure gift to people who have nothing. They have been set to music in Orthodox liturgy for centuries, and the octagonal [[mount-beatitudes|Church of the Beatitudes]] was built with one side for each of the eight blessings usually counted in Matthew.",
      ]},
    ],
    facts: [
      "Matthew’s ninth blessing (5:11–12) is often treated as an expansion of the eighth, which is why tradition speaks of eight Beatitudes.",
      "Luke 6:20–23 has four blessings, each answered by a woe in 6:24–26.",
      "“Peacemakers” (Matthew 5:9) is a single Greek word found nowhere else in the New Testament.",
      "The Beatitudes are sung at the Divine Liturgy in many Eastern Orthodox churches.",
    ],
    connections: [
      { id: "mount-beatitudes", label: "Where tradition says they were spoken" },
      { id: "kingdom-of-heaven", label: "The promise that frames them" },
      { id: "isaiah", label: "His good news to the poor lies behind them" },
      { id: "false-prophets", label: "Luke’s last woe: all men spoke well of them" },
      { id: "treasure-in-heaven", label: "Luke’s woe on the rich" },
    ],
    refs: ["Matthew 5:3–12", "Luke 6:20–26", "Isaiah 61:1–3", "Psalm 37:11", "Psalm 1:1", "Luke 1:52–53"],
    debated: "Do Matthew’s “poor in spirit” and Luke’s “poor” mean the same people? Some scholars think Matthew spiritualized a blessing that was originally about economic poverty; others point out that in the Psalms and Isaiah “the poor” are often the humble and oppressed who depend on God, and that the Dead Sea Scrolls use the phrase “poor in spirit” too, so both versions may describe the same lowly people from different sides.",
  },
  {
    id: "salt",
    type: "thing",
    major: false,
    name: "Salt of the earth",
    role: "Image of the disciples’ effect on the world",
    aliases: [
      { t: "salt of the earth", in: ["mt 5:13"] },
      { t: "salted with fire", in: ["mk 9:49"] },
      { t: "Salt", in: ["mk 9:50", "lk 14:34"] },
    ],
    summary: "“You are the salt of the earth,” Jesus tells his followers, and warns that salt which loses its savor is good for nothing. Salt flavored and preserved food, sealed covenants and seasoned sacrifices.",
    sections: [
      { h: "What it was", p: [
        "Salt was essential and valuable. It flavored food, preserved fish and meat (an important trade at Magdala on the Sea of Galilee), and was offered with every grain offering: “you are to season each of your grain offerings with salt” (Leviticus 2:13). A lasting agreement could be called “a covenant of salt” (Numbers 18:19). Much of the salt in the region came from the shores of the Dead Sea, where it was scraped from marshes and evaporation pans mixed with other minerals.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Pure sodium chloride cannot lose its taste, which has led to several explanations of Jesus’ warning. Salt from the Dead Sea was often impure: if damp got in, the salt could leach away and leave a tasteless white residue that looked the same. The Greek verb for “loses its savor” also means “becomes foolish,” the same root as the fool in Matthew 5:22, so the saying may carry a play on words: disciples who lose their distinctiveness are as useless as foolish salt, fit only to be thrown on the road.",
        "The saying is paired with the [[lamp|light of the world]]. Both images assume that the disciples matter to everyone around them, not only to themselves.",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "Mark ends Jesus’ teaching in Capernaum with three sayings about salt: “For everyone will be salted with fire. Salt is good, but if the salt loses its saltiness, with what will you season it? Have salt among yourselves, and be at peace with one another” (Mark 9:49–50). The first is one of the most puzzling sentences in the Gospels. It probably recalls the Law’s command to salt every offering (Leviticus 2:13): disciples will be refined and offered to God through trial. “Have salt among yourselves” turns the image to the disciples who had just been arguing about who was greatest.",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "Luke puts the saying at the end of Jesus’ hard words to the crowds about the cost of discipleship: hating father and mother in comparison with him, carrying the cross, and giving up everything. “Salt is good, but if the salt loses its savor, with what will it be seasoned? It is fit neither for the soil nor for the manure pile, and it is thrown out” (Luke 14:34–35). Small amounts of salt were sometimes used on fields or mixed into manure; salt that had lost its savor was not even good for that. A disciple who will not pay the cost is like it.",
      ]},
    ],
    facts: [
      "Mark and Luke have the saying in other settings (Mark 9:50; Luke 14:34–35).",
      "Some scholars suggest the salt in question was the salt blocks used to line the floors of clay ovens, which lost their effect over time; the idea is suggestive but not proven.",
      "The English word “salary” comes from Latin salarium, connected with salt, though the story that Roman soldiers were paid in salt is unproven.",
    ],
    connections: [
      { id: "lamp", label: "The companion image of light" },
      { id: "beatitudes", label: "Spoken to those just called blessed" },
    ],
    refs: ["Matthew 5:13", "Mark 9:49–50", "Luke 14:34–35", "Leviticus 2:13", "Numbers 18:19"],
  },
  {
    id: "lamp",
    type: "thing",
    major: false,
    name: "Lamp, basket and stand",
    role: "The light of the world, set where all can see",
    aliases: [
      { t: "light of the world", in: ["mt 5:14"] },
      { t: "lamp", in: ["mt 5:15", "mt 6:22", "mk 4:21", "lk 8:16", "lk 11:33-36", "lk 15:8"] },
    ],
    summary: "A small clay lamp burning olive oil was the ordinary light of a first-century house. Jesus says no one lights one and hides it under a basket; it goes on a stand to light the whole house, and his followers are to shine in the same way.",
    sections: [
      { h: "What it was", p: [
        "Lamps of Jesus’ day were small, palm-sized clay vessels filled with olive oil, with a linen or flax wick laid in a spout. The common type in Judea and Galilee around the turn of the era, which archaeologists call the Herodian lamp, was wheel-made with a short, splayed nozzle shaved by a knife. One lamp gave a small, steady flame, enough to light a one-room house if it was set high on a stand, a niche or a ledge.",
        "The “basket” (Greek modios) was a wooden or woven measure for grain, holding about two gallons (nine liters). Every household had one. Turning it over a lamp would hide the light, or put it out.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "“You are the light of the world. A city on a hill cannot be hidden” (Matthew 5:14). Isaiah had called Israel “a light for the nations” (Isaiah 42:6; 49:6), and Jesus gives that calling to his disciples. The point of the lamp is practical: a light is lit to be used. So their “good deeds” are to be seen, not to win praise for themselves, but so that people “glorify your [[heavenly-father|Father in heaven]].”",
        "Later in the sermon the lamp returns: “The eye is the lamp of the body” (Matthew 6:22). Many ancient people thought of the eye as sending out light. In Jewish idiom a “good” eye was generous and a “bad” or evil eye was grudging and envious, which fits the sayings about money on either side (see [[treasure-in-heaven]] and [[mammon]]).",
      ]},
      { h: "In Parables and Power", p: [
        "Mark and Luke place the lamp saying right after the explanation of the [[sowing|sower]]: “Does anyone bring in a lamp to put it under a basket or under a bed? Doesn’t he set it on a stand?” (Mark 4:21). Here it answers the puzzle of the [[parable|parables]]: “there is nothing hidden that will not be disclosed, and nothing concealed that will not be brought to light” (Mark 4:22). What is veiled for a time is meant to be seen. Luke adds, “so those who enter can see the light” (Luke 8:16).",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "In the parable of the lost coin, the woman “does not light a lamp, sweep her house, and search carefully until she finds it” (Luke 15:8). Village houses had few and small windows, and a silver coin on a floor of beaten earth or between paving stones could only be found by lamplight and a broom. See [[lost-and-found]].",
      ]},
    ],
    facts: [
      "Mark and Luke use the lamp saying elsewhere, after the parable of the sower (Mark 4:21; Luke 8:16).",
      "In John 5:35 Jesus calls John the Baptist “a lamp that burned and gave light.”",
      "The Greek word for the good eye in Matthew 6:22, haplous, means single or sincere, and also generous.",
    ],
    connections: [
      { id: "salt", label: "The companion image" },
      { id: "heavenly-father", label: "Glorified by the disciples’ good deeds" },
      { id: "treasure-in-heaven", label: "The eye saying follows it" },
    ],
    refs: ["Matthew 5:14–16", "Matthew 6:22–23", "Mark 4:21", "Luke 8:16", "Luke 11:33–36", "Isaiah 49:6"],
  },
  {
    id: "law-and-prophets",
    type: "thing",
    major: true,
    name: "The Law and the Prophets",
    role: "The Scriptures Jesus came to fulfill",
    aliases: ["Law or the Prophets", "Law and the Prophets", { t: "jot", in: ["mt 5:18"] }, { t: "Moses and the Prophets", in: ["lk 16:29-31"] }],
    summary: "The usual Jewish shorthand for the Scriptures: the Law of Moses and the books of the Prophets. Jesus says he has come not to abolish them but to fulfill them, and that not a single jot will pass from the Law; later he sums them up in the Golden Rule.",
    sections: [
      { h: "What it was", p: [
        "The Law (Hebrew Torah, “instruction”) was the five books of [[moses|Moses]], Genesis to Deuteronomy, the heart of Israel’s faith. The Prophets included the historical books from Joshua to Kings as well as [[isaiah|Isaiah]], [[jeremiah|Jeremiah]], Ezekiel and the Twelve. A third group, later called the Writings, was still loosely defined in Jesus’ day; Luke once speaks of “the Law of Moses, the Prophets, and the Psalms” (Luke 24:44). Both were read in the synagogue every Sabbath.",
        "The “jot” (Greek iota) stands for the Hebrew letter yod, the smallest in the alphabet, barely more than a stroke. The “stroke of a pen” (Greek keraia, “little horn”) is the tiny hook or serif that tells one Hebrew letter from another. Older English Bibles render the pair “one jot or one tittle.”",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Matthew 5:17–20 is the hinge of the sermon. Jesus denies that he has come to abolish the Law or the Prophets: he has come “to fulfill them.” Then he gives six examples, each beginning “You have heard that it was said… but I tell you,” which go beneath the commandments to anger, lust, honesty and love (see [[eye-for-eye]]). The righteousness he asks for must exceed that of the [[scribes]] and [[pharisees|Pharisees]], not by adding rules but by doing what the Law was aiming at.",
        "The phrase returns at the end of the central section like a bracket: “do to others as you would have them do to you. For this is the essence of the Law and the Prophets” (Matthew 7:12; see [[golden-rule]]). Later Jesus says that all the Law and the Prophets hang on the two commandments to love God and neighbor (Matthew 22:40).",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "Luke has the saying in a short form: “The Law and the Prophets were proclaimed until John. Since that time, the gospel of the kingdom of God is being preached… But it is easier for heaven and earth to pass away than for a single stroke of a pen to drop out of the Law” (Luke 16:16–17). A few verses later, in the parable of the rich man and Lazarus, Abraham says that the rich man’s brothers “have Moses and the Prophets; let your brothers listen to them,” and that if they will not, “they will not be persuaded even if someone rises from the dead” (Luke 16:29–31; see [[hades]]). The Scriptures already said enough about the poor at the gate.",
      ]},
    ],
    facts: [
      "Matthew uses forms of “fulfill” more than any other Gospel, often for prophecies coming true in Jesus’ life.",
      "The pairing of the Law and the Prophets appears before Jesus in the prologue to Sirach (c. 130 BC) and in 2 Maccabees 15:9.",
      "Luke 16:16–17 has a shorter form of the saying about the Law’s smallest stroke.",
    ],
    connections: [
      { id: "law-of-moses", label: "The first half of the phrase" },
      { id: "moses", label: "The Lawgiver" },
      { id: "golden-rule", label: "Its summary, in Jesus’ words" },
      { id: "eye-for-eye", label: "One of the six “but I tell you” sayings" },
      { id: "scribes", label: "Teachers of the Law whose righteousness must be exceeded" },
      { id: "pharisees", label: "Named with the scribes in Matthew 5:20" },
    ],
    refs: ["Matthew 5:17–20", "Matthew 7:12", "Matthew 22:40", "Luke 16:16–17", "Luke 24:44", "Romans 3:21"],
    debated: "What Jesus means by “fulfill” is one of the most discussed questions in the sermon. Some read it as “keep and teach fully,” others as “bring to its intended goal,” so that the Law is now interpreted through Jesus himself, and others as “accomplish what it foretold.” How literally Matthew’s church still kept the Law’s commands is also debated.",
  },
  {
    id: "gehenna",
    type: "place",
    major: true,
    name: "Gehenna (hell)",
    role: "The valley that became a name for final judgment",
    aliases: [
      { t: "fire of hell", in: ["mt 5:22", "mt 18:9"] },
      { t: "hell", in: ["mt 5", "mt 10:28", "mt 23", "mk 9:43-47", "mt 18:9", "lk 12:5"] },
      { t: "fiery furnace", in: ["mt 13:42", "mt 13:50"] },
      { t: "unquenchable fire", in: ["mk 9:43"] },
      { t: "eternal fire", in: ["mt 18:8"] },
    ],
    summary: "The word translated “hell” in the Sermon on the Mount is Gehenna, from the Hebrew Ge Hinnom, the Valley of Hinnom on the south side of Jerusalem. Once the site of child sacrifice, it became in Jewish thought a name for the place of fiery punishment after the judgment.",
    sections: [
      { h: "Then", p: [
        "The Valley of Hinnom (or of the son of Hinnom) curves around the west and south sides of old [[jerusalem|Jerusalem]] and meets the [[kidron|Kidron]] Valley below the city. Under the kings Ahaz and Manasseh it held a shrine called Topheth, where children were burned as offerings (2 Kings 16:3; 21:6). King Josiah defiled the place to end the practice (2 Kings 23:10), and [[jeremiah|Jeremiah]] declared that it would be called “the Valley of Slaughter,” filled with the dead (Jeremiah 7:31–32; 19:6).",
        "In the centuries before Jesus the name came to stand for the place of God’s final judgment on the wicked. 1 Enoch describes an accursed valley beside Jerusalem where the godless will be judged, and 4 Ezra speaks of “the furnace of Gehenna.” By Jesus’ day the word no longer meant only a valley on the map.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Jesus uses the word three times in the sermon, always to show how seriously God takes what people treat as small. Calling a brother a fool makes one liable to “the fire of hell” (Matthew 5:22, see [[raca]]); it is better to lose an eye or a hand than for the whole body to be thrown into hell (5:29–30). The language is deliberately extreme, but it is not empty: the sermon ends with a house that falls (see [[two-builders]]).",
        "Matthew’s Gospel uses Gehenna seven times, more than the rest of the New Testament together. In Matthew 23 Jesus turns it on the [[scribes]] and [[pharisees|Pharisees]], who make a convert “twice as much a son of hell” as themselves.",
      ]},
      { h: "In Parables and Power", p: [
        "Sending out the Twelve, Jesus told them not to fear those who can kill only the body: “Instead, fear the One who can destroy both soul and body in hell” (Matthew 10:28). In the parables of the [[darnel|weeds]] and the [[dragnet|net]], the wicked are thrown at the end of the age “into the fiery furnace, where there will be weeping and gnashing of teeth” (Matthew 13:42, 50). The furnace recalls Daniel 3 and the “furnace of Gehenna” of 4 Ezra. In the same story Capernaum is warned that it will be “brought down to Hades,” the realm of the dead (Matthew 11:23).",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "In Capernaum, after warning against causing little ones to stumble, Jesus said it was better to enter life maimed, lame or with one eye than to be thrown “into hell, into the unquenchable fire” (Mark 9:43). Mark adds a quotation from the last verse of Isaiah, “where ‘their worm never dies, and the fire is never quenched’” (Mark 9:48; Isaiah 66:24), which pictures the corpses of God’s enemies outside Jerusalem. Matthew has the same sayings as “the eternal fire” and “the fire of hell” (Matthew 18:8–9). As in the Sermon on the Mount, the cutting off of hand and eye is a vivid demand for decisive action against sin, not an instruction to maim oneself.",
      ]},
      { h: "In “At the Feasts in Jerusalem”", p: [
        "In Luke Jesus tells his friends not to be afraid of those who can kill the body and then can do no more: “Fear the One who, after you have been killed, has authority to throw you into hell. Yes, I tell you, fear Him!” (Luke 12:4–5). Matthew’s parallel speaks of the One who can destroy both soul and body in hell (Matthew 10:28). In the next breath Jesus reminds them that not one sparrow is forgotten by God, and that they are worth more than many sparrows (Luke 12:6–7).",
      ]},
      { h: "Today", p: [
        "The valley, known in Hebrew as Gei Ben Hinnom, is now a park below Mount Zion and the Old City walls. Rock-cut tombs of the First Temple period line its slopes, and in one of them, at Ketef Hinnom, two tiny silver scrolls were found in 1979 bearing the priestly blessing of Numbers 6, among the oldest known texts of the Bible. Tradition places Akeldama, the [[field-of-blood|Field of Blood]] bought with Judas’s silver, on its southern side.",
      ]},
    ],
    facts: [
      "Gehenna appears twelve times in the New Testament: eleven times on Jesus’ lips in the first three Gospels, and once in James 3:6.",
      "Gehenna is different from [[hades|Hades]], the Greek name for the realm of the dead, where the rich man of Jesus’ parable finds himself (Luke 16:23).",
      "The silver scrolls from Ketef Hinnom are usually dated to around 600 BC.",
    ],
    connections: [
      { id: "jerusalem", label: "The city above the valley" },
      { id: "kidron", label: "The valley it joins" },
      { id: "field-of-blood", label: "Traditionally on its slope" },
      { id: "jeremiah", label: "Named it the Valley of Slaughter" },
      { id: "raca", label: "The insult that leads toward it" },
      { id: "hades", label: "The realm of the dead, a different idea" },
    ],
    refs: ["Matthew 5:22", "Matthew 5:29–30", "Matthew 10:28", "Matthew 23:15", "Matthew 23:33", "Mark 9:43–48", "2 Kings 23:10", "Jeremiah 7:31–32", "Matthew 18:8–9", "Isaiah 66:24"],
    debated: "A popular explanation says Gehenna was Jerusalem’s burning rubbish dump, where fires never went out. That idea is first found in the medieval commentator David Kimhi, around AD 1200; there is no ancient text or archaeological evidence for a dump there in Jesus’ day, and most scholars now think the imagery came from the valley’s history and from prophecy, such as Isaiah 66:24, rather than from smoldering refuse.",
  },
  {
    id: "raca",
    type: "thing",
    major: false,
    name: "Raca",
    role: "An Aramaic insult",
    aliases: ["Raca"],
    summary: "An Aramaic word of contempt, probably meaning “empty one” or “empty-head.” Jesus says that anyone who calls his brother Raca will answer to the council, a startling way of saying that contempt is a form of murder.",
    sections: [
      { h: "What it was", p: [
        "Matthew leaves the word untranslated, as Mark often does with Aramaic. It most likely represents reqa, “empty,” a term of scorn for a worthless or brainless person. Later Jewish writings use the same insult. The next word, “fool” (Greek mōros), is equally contemptuous, and it is the root of the English “moron.”",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "This is the first of Jesus’ six “but I tell you” sayings. The commandment said “Do not murder”; Jesus traces murder back to anger and contempt. The three steps, judgment, the [[sanhedrin|Sanhedrin]] and “the fire of [[gehenna|hell]],” mirror the rising seriousness of Jewish courts, from the local court to the high council in Jerusalem to God’s own judgment. The point is not to set penalties for name-calling but to show that God judges the heart. Jesus at once tells his hearers to be reconciled before they bring an offering to the altar.",
      ]},
    ],
    facts: [
      "Many later manuscripts of Matthew 5:22 add “without a cause” after “angry with his brother,” as in the King James Version; the earliest manuscripts lack it.",
      "Jesus himself calls the scribes and Pharisees “blind fools” in Matthew 23:17, using the same Greek word.",
    ],
    connections: [
      { id: "gehenna", label: "The final judgment it risks" },
      { id: "sanhedrin", label: "The council named in the saying" },
      { id: "law-and-prophets", label: "The Law whose meaning Jesus deepens" },
    ],
    refs: ["Matthew 5:21–26", "Exodus 20:13", "Matthew 23:17", "1 John 3:15"],
    debated: "Scholars differ over whether the three steps in Matthew 5:22 are meant as a real scale of courts and offenses or as an ironic exaggeration, a parody of legal hair-splitting that makes every angry word as serious as murder.",
  },
  {
    id: "divorce",
    type: "thing",
    major: false,
    name: "Certificate of divorce",
    role: "The written release of a wife under the Law",
    aliases: [
      { t: "certificate of divorce", in: ["mt 5:31", "mt 19:7", "mk 10:4"] },
      { t: "divorce", in: ["mt 19:3", "mt 19:8", "mk 10:2"] },
      { t: "divorces", in: ["mt 19:9", "mk 10:11-12", "lk 16:18"] },
    ],
    summary: "Under Deuteronomy 24, a husband who divorced his wife had to give her a written certificate so that she was free to remarry. Jesus says that divorce, except for sexual immorality, makes the woman an adulteress and calls remarriage adultery.",
    sections: [
      { h: "What it was", p: [
        "Only the husband could initiate divorce in Jewish law. Deuteronomy 24:1–4 assumes a man may send his wife away if he finds “some indecency” in her, and requires him to write a certificate and put it in her hand. The document protected the woman: it proved she was free and could marry again. Divorce documents of this kind have been found among the scrolls from the Judean Desert.",
        "In Jesus’ day the Pharisaic schools argued over the grounds. The school of Shammai allowed divorce only for unchastity; the school of Hillel allowed it for almost any reason, even a spoiled meal, according to the Mishnah (Gittin 9:10).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "In the third of his “but I tell you” sayings, Jesus moves the question from paperwork to faithfulness. A man who sends his wife away “brings adultery upon her,” because she will be pushed to remarry, and whoever marries her commits adultery too (Matthew 5:32). He returns to the subject when Pharisees test him, appealing to God’s purpose at creation (Matthew 19:3–9; Mark 10:2–12).",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "Beyond the Jordan, Pharisees came “to test Him.” In Matthew the question is, “Is it lawful for a man to divorce his wife for any reason?” (Matthew 19:3), which is the very point the schools of Hillel and Shammai disputed. Jesus did not take a side in their argument. He went behind Deuteronomy to Genesis: God “made them male and female,” and “the two will become one flesh… Therefore what God has joined together, let man not separate” (Matthew 19:4–6; Genesis 1:27; 2:24). Moses permitted the certificate “because of your hardness of heart. But it was not this way from the beginning” (Matthew 19:8).",
        "In Mark the saying is addressed to the disciples in private and runs both ways: a man who divorces his wife and marries another commits adultery “against her,” and a woman who divorces her husband does the same (Mark 10:11–12). Jewish law did not normally allow a wife to divorce her husband, though Roman law did, and Josephus says that Herodias, Herod Antipas’s wife, had defied Jewish custom by leaving her first husband while he lived (Antiquities 18.136). The disciples’ reaction in Matthew, “it is better not to marry,” leads to Jesus’ saying about those who live as eunuchs “for the sake of the kingdom of heaven” (Matthew 19:10–12). Luke keeps only the bare saying, among the sayings about the Law (Luke 16:18).",
      ]},
    ],
    facts: [
      "Luke has the saying in a different setting and without the exception (Luke 16:18).",
      "The Greek word in the exception, porneia, covers a range of sexual sins.",
      "The divorce question was put to Jesus in [[perea|Perea]], the territory of Herod Antipas, who had divorced his first wife to marry Herodias.",
    ],
    connections: [
      { id: "law-and-prophets", label: "The Law it comes from" },
      { id: "pharisees", label: "Debated its grounds" },
      { id: "wedding", label: "The covenant it ended" },
    ],
    refs: ["Matthew 5:31–32", "Matthew 19:3–9", "Mark 10:2–12", "Luke 16:18", "Deuteronomy 24:1–4", "Malachi 2:16"],
    debated: "The exception “except for sexual immorality,” found only in Matthew (5:32; 19:9), has been read in different ways: as permitting divorce and perhaps remarriage after adultery, as referring only to marriages forbidden by the Law’s degrees of kinship, or as unfaithfulness during betrothal, as Joseph suspected of Mary. Churches still differ on it.",
  },
  {
    id: "eye-for-eye",
    type: "thing",
    major: true,
    name: "Eye for eye",
    role: "The law of just retaliation",
    aliases: [{ t: "Eye for eye", in: ["mt 5:38"] }],
    summary: "The rule of the Law of Moses that punishment must match the injury, life for life and eye for eye, known by its Latin name, lex talionis. Jesus answers it with “do not resist an evil person”: turn the other cheek, give up the cloak, go the second mile.",
    sections: [
      { h: "What it was", p: [
        "The rule appears three times in the Law (Exodus 21:23–25; Leviticus 24:19–20; Deuteronomy 19:21). Similar laws stand in the Code of Hammurabi of Babylon (c. 1750 BC). Its purpose was to restrain revenge, not to license it: the penalty must not exceed the harm, rich and poor alike were treated the same, and the judges, not the victim, applied it.",
        "By Jesus’ day bodily retaliation was probably rare. The later Mishnah treats “eye for eye” as requiring payment of damages for injury, pain, healing, lost time and shame (Bava Kamma 8:1), and it sets fines for insults such as a slap, doubling the fine for a backhanded blow (8:6).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Jesus gives four examples. A slap on the right cheek, by a right-handed person, would be a backhanded blow, an insult rather than an attack; the answer is to “turn to him the other also.” If someone sues for your tunic, the long shirt worn next to the skin, let him have your cloak too, even though the Law protected a poor man’s cloak, which had to be returned by sunset (Exodus 22:26–27). If a soldier forces you to carry his load a mile, go two (see [[second-mile]]). Give and lend to whoever asks.",
        "Luke puts these sayings inside the command to “love your enemies” (Luke 6:27–30), and in his version someone takes the cloak first, more like a robbery than a lawsuit. In both Gospels the point is that Jesus’ followers do not answer evil with evil, but with generosity that leaves the other person surprised.",
      ]},
    ],
    facts: [
      "Paul echoes the teaching: “Do not repay anyone evil for evil… overcome evil with good” (Romans 12:17–21).",
      "The phrase “turn the other cheek” comes from this passage.",
      "Lamentations 3:30 speaks of offering one’s cheek to the one who strikes.",
    ],
    connections: [
      { id: "second-mile", label: "The third example" },
      { id: "law-and-prophets", label: "The Law Jesus interprets" },
      { id: "moses", label: "Gave the law of retaliation" },
      { id: "roman-soldiers", label: "Could force civilians into service" },
      { id: "golden-rule", label: "Luke’s sequel to the sayings" },
    ],
    refs: ["Matthew 5:38–42", "Luke 6:29–30", "Exodus 21:23–25", "Leviticus 24:19–20", "Deuteronomy 19:21", "Romans 12:17–21"],
    debated: "Whether Jesus forbids all use of force has divided Christians for centuries. Some, including many early Christian writers, Anabaptists and Quakers, take these sayings as a call to complete non-violence; others limit them to personal revenge, not to the work of courts or governments. Some modern scholars, notably Walter Wink, read them as creative, non-violent resistance that shames the aggressor, a view others think reads too much into the details.",
  },
  {
    id: "second-mile",
    type: "thing",
    major: false,
    name: "The second mile",
    role: "Forced service to soldiers and officials",
    aliases: [{ t: "forces you to go one mile", in: ["mt 5:41"] }],
    summary: "Roman soldiers and officials could press civilians, their animals and their carts into service to carry baggage or messages. Jesus tells his hearers that if they are forced to go one mile, they should go two.",
    sections: [
      { h: "What it was", p: [
        "The Greek verb in Matthew 5:41, angareuō, comes from a Persian word for the royal mounted couriers who could requisition horses and men along their routes. Under Rome the practice continued: soldiers on the march and officials on state business could compel local people to carry loads or lend animals. Complaints about abuse were common, and some Roman decrees tried to limit it.",
        "A Roman mile was a thousand paces (mille passus), a little less than an English mile, about 1,480 meters. Milestones marked the main Roman roads; in Judea most of the surviving ones date from after the revolt of AD 66–70.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "For Jesus’ Jewish hearers, being forced to carry a soldier’s pack was a daily reminder of occupation. Zealous nationalists would resist; most people would grudgingly do the minimum. Jesus tells them to do double, turning a humiliating demand into a free gift. It is the third example in his answer to “[[eye-for-eye|Eye for eye]].”",
        "The same verb returns at the crucifixion, when the soldiers “forced” [[simon-cyrene|Simon of Cyrene]] to carry Jesus’ cross (Matthew 27:32; Mark 15:21).",
      ]},
    ],
    facts: [
      "The phrase “go the extra mile” comes from this verse.",
      "The saying is in Matthew only; Luke has no parallel.",
      "It is often said that Roman law limited forced carrying to one mile, but there is no clear ancient evidence for that rule.",
    ],
    connections: [
      { id: "eye-for-eye", label: "Part of Jesus’ answer to it" },
      { id: "roman-soldiers", label: "Could compel civilians to carry loads" },
      { id: "simon-cyrene", label: "Forced to carry Jesus’ cross" },
    ],
    refs: ["Matthew 5:41", "Matthew 27:32", "Mark 15:21"],
  },
  {
    id: "almsgiving",
    type: "thing",
    major: false,
    name: "Almsgiving",
    role: "Gifts to the poor, a pillar of Jewish piety",
    aliases: [{ t: "give to the needy", in: ["mt 6"] }],
    summary: "Gifts to the poor, which with prayer and fasting made up the three great acts of Jewish devotion. Jesus says to give so quietly that “your left hand” does not know what “your right hand” is doing.",
    sections: [
      { h: "What it was", p: [
        "The Law commanded generosity to the poor, the widow, the orphan and the foreigner (Deuteronomy 15:7–11), and later Judaism made almsgiving a central duty. The book of Tobit says that “prayer with fasting, almsgiving and righteousness” are good, and that almsgiving delivers from death (Tobit 12:8–9). The Hebrew word tzedakah, “righteousness,” came to mean charity, which explains why Matthew 6:1 speaks of “righteous acts” before turning to giving.",
        "Gifts could be made privately or through the community. The [[temple]] had chests for offerings in the [[treasury]], and the Mishnah later describes weekly collections for the local poor and daily distributions of food.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Matthew 6:1–18 takes the three pillars in turn, giving, prayer and [[fasting]], with the same pattern each time: do not do it to be seen, as the [[hypocrites]] do; they “already have their full reward.” Do it in secret, and your Father, “who sees what is done in secret, will reward you.” The Greek for “they have” is a word used on receipts: paid in full.",
      ]},
    ],
    facts: [
      "The Greek word, eleēmosynē, “mercy-gift,” is the source of the English word “alms.”",
      "In Acts the centurion Cornelius is remembered for his prayers and gifts to the poor (Acts 10:2–4).",
      "Luke 11:41 and 12:33 also urge giving to the poor.",
    ],
    connections: [
      { id: "hypocrites", label: "Gave to be seen" },
      { id: "fasting", label: "Another of the three pillars" },
      { id: "treasury", label: "Where gifts were put in the temple" },
      { id: "treasure-in-heaven", label: "What such giving stores up" },
      { id: "heavenly-father", label: "Sees in secret and rewards" },
    ],
    refs: ["Matthew 6:1–4", "Deuteronomy 15:7–11", "Tobit 12:8–9", "Mark 12:41–44", "Acts 10:2–4"],
    debated: "Whether hypocrites literally “sounded a trumpet” is uncertain. Some think of the trumpet-shaped collection chests in the temple, others of trumpets blown at public fasts when gifts were made, but no source describes such a custom, and most take the phrase as a vivid picture of self-advertisement.",
  },
  {
    id: "hypocrites",
    type: "group",
    major: false,
    name: "Hypocrites",
    role: "Play-actors in religion",
    aliases: [
      { t: "hypocrites", in: ["mt 6", "mt 22-24", "mt 15:7", "mk 7:6", "lk 12:56", "lk 13:15"] },
      { t: "hypocrite", in: ["mt 7", "lk 6"] },
    ],
    summary: "The Greek hypokritēs was a stage actor. Jesus uses the word for people whose religion is a performance: giving, praying and fasting to be seen, or correcting others while ignoring their own faults.",
    sections: [
      { h: "What it was", p: [
        "Greek actors wore masks and played parts; the word for them, hypokritēs, originally meant one who answers or interprets. Theaters were familiar sights in the Hellenistic cities around Galilee. In the Gospels the word does not mean someone who fails to live up to their beliefs so much as someone who acts a part for an audience, whose outward show hides a different heart.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The hypocrites of Matthew 6 do their good works “in the synagogues and on the streets.” They [[almsgiving|give to the needy]] with fanfare, pray on street corners and make their faces gloomy when they [[fasting|fast]], all to be noticed. Jesus does not deny they are rewarded: they get the attention they wanted, and that is all they get. In chapter 7 the word turns on the listener: “You hypocrite! First take the beam out of your own eye” (see [[speck-and-beam]]).",
        "In Matthew 23 the same charge falls on the [[scribes]] and [[pharisees|Pharisees]] in seven woes. Matthew uses the word about thirteen times, far more than any other Gospel.",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "When Pharisees and scribes from Jerusalem complained that the disciples ate with unwashed hands, Jesus called them “hypocrites” and quoted Isaiah: “These people honor Me with their lips, but their hearts are far from Me” (Mark 7:6; Isaiah 29:13). The charge was that outward observance of the [[tradition-of-elders|tradition of the elders]] had taken the place of obedience from the heart, as in the vow of [[corban]] that excused a man from supporting his parents.",
      ]},
    ],
    facts: [
      "The Hebrew Scriptures have no exact equivalent; Isaiah 29:13 describes people who honor God with their lips while their hearts are far from him, a verse Jesus quotes in Mark 7:6.",
      "Luke uses the word three times, John not at all.",
      "A theater was built at Sepphoris, a few miles from Nazareth, though whether it already stood in Jesus’ day is debated.",
    ],
    connections: [
      { id: "almsgiving", label: "Gave to be seen" },
      { id: "fasting", label: "Disfigured their faces to be noticed" },
      { id: "speck-and-beam", label: "“You hypocrite!”" },
      { id: "pharisees", label: "Called hypocrites in Matthew 23" },
      { id: "scribes", label: "Called hypocrites in Matthew 23" },
      { id: "tradition-of-elders", label: "The dispute where Jesus used the word" },
    ],
    refs: ["Matthew 6:2", "Matthew 6:5", "Matthew 6:16", "Matthew 7:5", "Luke 6:42", "Matthew 23:13–29", "Isaiah 29:13", "Mark 7:6–8", "Matthew 15:7–9"],
  },
  {
    id: "lords-prayer",
    type: "thing",
    major: true,
    name: "The Lord’s Prayer",
    role: "The prayer Jesus taught his disciples",
    aliases: ["Our Father in heaven", { t: "teach us to pray", in: ["lk 11:1"] }],
    summary: "The prayer Jesus gave his disciples as a pattern: “Our Father in heaven, hallowed be Your name.” Matthew places it at the center of the sermon; Luke gives a shorter form in another setting. It has been prayed by Christians every day for nearly two thousand years.",
    sections: [
      { h: "What it says", p: [
        "Matthew’s form has an address and six requests. The first three concern God: that his name be honored as holy, that his kingdom come, and that his will be done on earth as in heaven. The last three concern us: bread for the day, forgiveness, and rescue from temptation and from the evil one. Luke’s version (Luke 11:2–4) begins simply “Father” and has five requests; it comes when a disciple asks, “Lord, teach us to pray, just as John taught his disciples.”",
        "Much of it echoes Jewish prayer. The Kaddish, an ancient Aramaic prayer still said in synagogues, also asks that God’s great name be hallowed and that he establish his kingdom soon; its present form is later than Jesus, but its core may be old. Calling God “Father” was known in Israel (Isaiah 63:16), though Jesus’ habit of addressing God as Abba, “Father,” in his own prayers was distinctive (Mark 14:36).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Jesus gives the prayer as an example of how to pray without babbling on “like pagans,” who think their many words will be heard (see [[gentiles]]). The [[heavenly-father|Father]] already knows what his children need. “Debts” is the language of Aramaic, where the same word means a debt and a sin, and the request for forgiveness is tied to forgiving others: Jesus adds at once that if you do not forgive, neither will your Father (Matthew 6:14–15).",
        "The rare Greek word translated “daily” (epiousios) is found almost nowhere outside this prayer. It may mean bread “for today,” “for tomorrow,” or “needed to live”; the church father Origen thought the evangelists had coined it.",
      ]},
      { h: "In “At the Feasts in Jerusalem”", p: [
        "Luke’s setting is different from Matthew’s. Jesus had been praying “in a certain place,” and when he finished, one of his disciples asked, “Lord, teach us to pray, just as John taught his disciples” (Luke 11:1). A teacher’s own prayer marked out his followers, as the [[john-disciples|disciples of John]] had theirs.",
        "Luke’s form is shorter: “Father,” without “our” or “in heaven,” and without “Your will be done” or “deliver us from the evil one.” Luke asks forgiveness of “sins” but keeps the language of debt in the second half, literally “for we ourselves forgive everyone who is indebted to us” (Luke 11:4). Jesus follows the prayer with the story of a friend who knocks at midnight and the promise that the Father will “give the Holy Spirit to those who ask Him” (Luke 11:5–13).",
      ]},
      { h: "Afterward", p: [
        "The Didache, an early Christian manual (c. late first or early second century), gives the prayer in Matthew’s form and tells believers to say it three times a day. In Latin it is known by its first words, Pater Noster. Christians of almost every tradition share it.",
      ]},
    ],
    facts: [
      "Matthew sets the prayer at the heart of the sermon’s middle section, on giving, prayer and fasting.",
      "Matthew 6:13 can be translated “deliver us from evil” or “from the evil one”; the Greek allows both.",
      "Luke places the prayer on Jesus’ journey to Jerusalem, after he was praying “in a certain place” (Luke 11:1).",
      "On the Mount of Olives the Church of the Pater Noster stands beside the ruins of the Eleona, a church built under Constantine in the fourth century over a cave where Jesus was remembered as teaching his disciples (Eusebius, Life of Constantine 3.43). The tradition that he taught the Lord’s Prayer there is first attested in the Crusader period. Its walls now carry the prayer on tiles in more than a hundred languages.",
    ],
    connections: [
      { id: "heavenly-father", label: "The one addressed" },
      { id: "kingdom-of-heaven", label: "“Your kingdom come”" },
      { id: "gentiles", label: "Unlike their babbling prayers" },
      { id: "hypocrites", label: "Unlike their public praying" },
      { id: "satan", label: "Perhaps “the evil one” of the last request" },
      { id: "john-disciples", label: "John too taught his disciples to pray" },
    ],
    refs: ["Matthew 6:5–15", "Luke 11:1–4", "Mark 11:25", "Mark 14:36", "Isaiah 63:16", "Romans 8:15"],
    debated: "The closing words familiar from worship, “For Yours is the kingdom and the power and the glory forever. Amen,” are missing from the earliest manuscripts of Matthew, and most modern Bibles, including the BSB, print them only in a footnote. They appear in a shorter form in the Didache and were probably added from early church worship, which often ended prayers with such praise (compare 1 Chronicles 29:11). Scholars also differ over which form, Matthew’s or Luke’s, is closer to the words Jesus first taught.",
  },
  {
    id: "heavenly-father",
    type: "thing",
    major: false,
    name: "Your Father in heaven",
    role: "How Jesus speaks of God in the sermon",
    aliases: [
      { t: "your Father in heaven", in: ["mt 5-7", "mk 11:25", "lk 11:13"] },
      { t: "your heavenly Father", in: ["mt 5-7"] },
      { t: "My Father in heaven", in: ["mt 7:21", "mt 10:32-33", "mt 12:50"] },
    ],
    summary: "Jesus speaks of God as “Father” seventeen times in the Sermon on the Mount, usually “your Father in heaven” or “your heavenly Father.” The sermon’s teaching on prayer, giving and worry all rests on this: God sees in secret, knows what his children need, and feeds the birds.",
    sections: [
      { h: "What it meant", p: [
        "Israel had long called God its father, the one who created and redeemed the nation (Deuteronomy 32:6; Isaiah 63:16; Jeremiah 31:9), and some Jewish writings of the time address him as Father in prayer (Sirach 23:1, 4). “In heaven” marks the difference between him and earthly fathers, much as Matthew’s “[[kingdom-of-heaven|kingdom of heaven]]” honors God by speaking of heaven.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The Father is the sermon’s quiet center. He makes his sun rise on the evil and the good, and his children are to love their enemies to be like him (Matthew 5:45). He sees what is done in secret and rewards it, so there is no need to perform for others (see [[hypocrites]]). He knows what his children need before they ask, feeds the [[lilies-birds|birds of the air]], and gives good things to those who ask him, much more than any human father would (7:11). Jesus speaks of “your” Father to the disciples and of “My Father” for himself; only in the [[lords-prayer|Lord’s Prayer]] does he give them the words “Our Father.”",
      ]},
    ],
    facts: [
      "Matthew uses “heavenly Father” or “Father in heaven” about twenty times; Mark has “your Father in heaven” only once (11:25).",
      "Luke’s parallel to “be perfect, as your heavenly Father is perfect” reads “be merciful, just as your Father is merciful” (Luke 6:36).",
    ],
    connections: [
      { id: "lords-prayer", label: "The prayer addressed to him" },
      { id: "kingdom-of-heaven", label: "His reign" },
      { id: "lilies-birds", label: "He feeds the birds and clothes the flowers" },
      { id: "almsgiving", label: "Sees in secret and rewards" },
    ],
    refs: ["Matthew 5:16", "Matthew 5:45–48", "Matthew 6:1–18", "Matthew 6:26–32", "Matthew 7:11", "Luke 6:36", "Isaiah 63:16"],
  },
  {
    id: "gentiles",
    type: "group",
    major: false,
    name: "Gentiles",
    role: "The nations outside Israel",
    aliases: [
      { t: "Gentiles", in: ["mt 5-7", "mt 10:5", "mt 10:18", "lk 2:32", "lk 21:24", "lk 22:25", "lk 12:30"] },
      { t: "pagans", in: ["mt 6:7"] },
      { t: "pagan", in: ["mt 18:17"] },
      { t: "Gentiles", in: ["lk 18:32", "mk 10:33", "mk 10:42", "mt 20:19", "mt 20:25"] },
    ],
    summary: "The non-Jewish peoples, in Hebrew the goyim, “the nations.” In the Sermon on the Mount they stand for people who do not know the God of Israel: they greet only their own, babble in prayer and chase after food and clothing.",
    sections: [
      { h: "Who they were", p: [
        "Jews divided humanity into Israel and “the nations,” Greek ethnē. Gentiles worshiped other gods, did not keep the Law and were ritually unclean, and devout Jews avoided eating with them. Yet the Prophets promised that the nations would one day come to Israel’s light (Isaiah 49:6; 60:3), and many Gentiles in Jesus’ time were drawn to the synagogue as God-fearers.",
        "Galilee itself had many Gentile neighbors. Luke says people came to hear Jesus from “the seacoast of Tyre and Sidon,” Phoenician territory, as well as from Judea and Jerusalem (Luke 6:17).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Jesus uses the Gentiles as a standard his followers must go beyond. Even Gentiles greet their own brothers (Matthew 5:47), as even [[tax-collectors|tax collectors]] love those who love them. Do not pray like “pagans,” who heap up words (6:7). Do not worry about food and clothes, “for the Gentiles strive after all these things” (6:32), while your Father already knows your needs.",
        "The same Gospel opens with Gentile [[magi]] worshiping the child and closes with the command to make disciples “of all nations” (Matthew 28:19), the same Greek word. Simeon had already called Jesus “a light for revelation to the Gentiles” (Luke 2:32).",
      ]},
      { h: "In “Who Do You Say I Am?”", p: [
        "Much of this story takes place on Gentile ground: the region of [[tyre-sidon|Tyre]], where a Syrophoenician woman begged for her daughter, the [[decapolis|Decapolis]], and [[caesarea-philippi|Caesarea Philippi]]. In Matthew 18:17 Jesus uses the word in its ordinary Jewish sense: a brother who refuses even the church’s correction is to be treated “as a pagan or a tax collector,” that is, as an outsider to the community. Matthew’s readers knew, though, that Jesus had welcomed both tax collectors and Gentiles.",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "On the way up to Jerusalem Jesus foretold that the Son of Man would be condemned by the chief priests and scribes and then “delivered over to the Gentiles” – the Roman authorities – to be mocked, flogged and killed. When James and John asked for the best seats, He pointed to the Gentile model of power as the one His followers must not copy: “those regarded as rulers of the Gentiles lord it over them, and their superiors exercise authority over them. But it shall not be this way among you.” Earlier, the one leper of ten who came back to give thanks was a Samaritan, whom Jesus called “this foreigner.”",
      ]},
    ],
    facts: [
      "In Matthew 5:47 and 6:7 the Greek word is ethnikoi, “people of the nations”; in 6:32 it is ethnē, “the nations.”",
      "Matthew 18:17 uses “a pagan or a tax collector” for someone outside the community.",
      "Luke’s parallel says “even sinners” instead of “even Gentiles” (Luke 6:32–33).",
    ],
    connections: [
      { id: "tax-collectors", label: "Paired with them as outsiders" },
      { id: "lords-prayer", label: "Given in contrast to their prayers" },
      { id: "magi", label: "The first Gentiles to worship Jesus" },
      { id: "greeks", label: "Gentiles who asked to see Jesus" },
      { id: "simeon", label: "Called Jesus a light for the Gentiles" },
    ],
    refs: ["Matthew 5:47", "Matthew 6:7–8", "Matthew 6:31–32", "Luke 6:17", "Luke 2:32", "Matthew 28:19", "Isaiah 49:6", "Matthew 18:17", "Mark 7:24–30"],
  },
  {
    id: "treasure-in-heaven",
    type: "thing",
    major: false,
    name: "Treasure in heaven",
    role: "Wealth that moth and rust cannot destroy",
    aliases: ["treasures on earth", "treasures in heaven", { t: "treasure in heaven", in: ["lk 12:33"] }],
    summary: "“Do not store up for yourselves treasures on earth, where moth and rust destroy, and where thieves break in and steal.” Jesus urges a wealth stored with God instead, “for where your treasure is, there your heart will be also.”",
    sections: [
      { h: "What it was", p: [
        "In a world without banks, people kept their wealth in things: fine clothing, grain, coins and jewelry hidden in jars or buried. Each had its enemy. Moths ate garments; the Greek word translated “rust,” brōsis, means “eating” and may refer to corrosion, mice or worms; and thieves “broke in,” literally “dug through” the mud-brick or rubble walls of a house.",
        "Jewish teachers already spoke of storing up treasure with God through obedience and generosity: “Lay up your treasure according to the commandments of the Most High, and it will profit you more than gold” (Sirach 29:11).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The saying opens a section on single-hearted devotion. Treasure on earth decays; treasure in heaven lasts, and, more to the point, the heart follows the treasure. Next comes the eye as the [[lamp]] of the body, and then the warning that no one can serve both God and [[mammon|money]]. In Luke, Jesus says it directly: “Sell your possessions and give to the poor… a treasure in heaven that will not fail” (Luke 12:33).",
      ]},
    ],
    facts: [
      "James 5:2–3 echoes the saying: “your garments are moth-eaten. Your gold and silver are corroded.”",
      "Achan hid a fine robe with his silver and gold under his tent (Joshua 7:21).",
      "Jesus tells the rich young man he will have “treasure in heaven” if he gives to the poor (Mark 10:21).",
    ],
    connections: [
      { id: "mammon", label: "The rival master" },
      { id: "almsgiving", label: "One way to store it" },
      { id: "lamp", label: "The saying that follows" },
      { id: "lilies-birds", label: "Why worry is unnecessary" },
    ],
    refs: ["Matthew 6:19–21", "Luke 12:33–34", "Mark 10:21", "James 5:1–3"],
  },
  {
    id: "mammon",
    type: "thing",
    major: false,
    name: "Mammon",
    role: "Money as a rival master",
    aliases: [{ t: "money", in: ["mt 6:24", "lk 16:13"] }, { t: "worldly wealth", in: ["lk 16:9-11"] }],
    summary: "“You cannot serve both God and money.” The word behind “money” is the Aramaic mamon, wealth or property, left untranslated in the Greek and rendered “mammon” in older English Bibles. Jesus pictures it as a master competing with God for a slave’s loyalty.",
    sections: [
      { h: "What it was", p: [
        "Mamon is an ordinary Aramaic and later Hebrew word for wealth or possessions, used in Jewish writings without any special bad sense. It may come from a root meaning “that in which one trusts,” though this is uncertain. Matthew and Luke keep the Aramaic word, mamōnas, in Greek, which gives it the feel of a name.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "“No one can serve two masters” is a saying about slavery. A slave might belong to two owners, but could never be equally devoted to both. Jesus makes wealth a rival lord, as if money could own a person. The saying stands between [[treasure-in-heaven|treasure in heaven]] and the call not to worry, and it explains both: whoever serves God need not hoard or fret.",
        "Luke places the saying after the parable of the shrewd manager (Luke 16:9–13), where Jesus also speaks of “worldly wealth,” literally “the mammon of unrighteousness.”",
      ]},
      { h: "In “The Road to Jerusalem”", p: [
        "Money runs through the teaching on the last journey. After the parable of the [[unjust-steward|shrewd manager]] Jesus says, “use worldly wealth to make friends for yourselves,” and asks, “if you have not been faithful with worldly wealth, who will entrust you with true riches?” before concluding, “You cannot serve both God and money” (Luke 16:9–13). Luke adds that the Pharisees, “who were lovers of money,” scoffed (Luke 16:14), and Jesus answered with the parable of the rich man and Lazarus (see [[hades]]).",
        "Later a rich man asks what he must do to inherit eternal life and goes away sad when told to sell everything and give to the poor, and Jesus says it is easier for a camel to go through the [[eye-of-a-needle|eye of a needle]] (Mark 10:17–25). At Jericho the chief tax collector Zacchaeus gives half his goods to the poor without being asked (Luke 19:8).",
      ]},
    ],
    facts: [
      "The King James Version keeps the word: “Ye cannot serve God and mammon.”",
      "In medieval legend and in Milton’s Paradise Lost, Mammon became the name of a demon of greed.",
      "Paul calls greed “idolatry” (Colossians 3:5).",
    ],
    connections: [
      { id: "treasure-in-heaven", label: "The saying before it" },
      { id: "lilies-birds", label: "The saying after it: do not worry" },
      { id: "denarius", label: "The coin of everyday wages" },
      { id: "eye-of-a-needle", label: "How hard it is for the rich" },
      { id: "hades", label: "Where the rich man found himself" },
    ],
    refs: ["Matthew 6:24", "Luke 16:9–14", "Mark 10:17–25", "1 Timothy 6:10"],
  },
  {
    id: "lilies-birds",
    type: "thing",
    major: false,
    name: "Lilies of the field, birds of the air",
    role: "Jesus’ answer to worry",
    aliases: [{ t: "birds of the air", not: ["mt 13", "mk 4", "lk 8", "lk 13:19"] }, "lilies of the field", { t: "ravens", in: ["lk 12:24"] }, { t: "lilies", in: ["lk 12:27"] }],
    summary: "“Look at the birds of the air… Consider how the lilies of the field grow.” Jesus points to the birds God feeds and the wild flowers God dresses, finer than Solomon, as reasons not to worry about food and clothing.",
    sections: [
      { h: "What they were", p: [
        "Which flowers Jesus meant cannot be known. The Greek krinon can mean any showy wild flower, and Galilee’s hills in spring are covered with them: red anemones, poppies, crown daisies, irises and wild gladioli. The red anemone, which blooms in vast numbers, is often suggested. The grass “thrown into the furnace” was dry grass and brush, the common fuel for clay ovens.",
        "The birds are ordinary wild birds; Luke’s parallel names ravens (Luke 12:24), which were unclean under the Law, and Jesus elsewhere notes that sparrows sold two for a penny are not forgotten by God (Matthew 10:29).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The argument runs from lesser to greater. Birds do not sow or reap or store grain in barns, the work of men; flowers do not labor or spin, the work of women. Yet God feeds the one and clothes the other more splendidly than [[solomon|Solomon]]. If he cares for what lasts a day, he will care for his children. Worry cannot add a single hour to life. Instead, “seek first the kingdom of God and His righteousness, and all these things will be added unto you” (Matthew 6:33).",
      ]},
    ],
    facts: [
      "Psalm 147:9 says God gives food to the young ravens when they call.",
      "“Hour” in Matthew 6:27 may also be translated “cubit,” a measure of height, as in older English Bibles.",
      "The parallel in Luke 12:22–31 follows the parable of the rich fool.",
    ],
    connections: [
      { id: "solomon", label: "Outshone by the flowers" },
      { id: "heavenly-father", label: "Feeds the birds and clothes the grass" },
      { id: "mammon", label: "The master whose service breeds worry" },
      { id: "kingdom-of-heaven", label: "What to seek first" },
    ],
    refs: ["Matthew 6:25–34", "Luke 12:22–31", "Psalm 147:9", "Matthew 10:29–31"],
  },
  {
    id: "speck-and-beam",
    type: "thing",
    major: false,
    name: "The speck and the beam",
    role: "Jesus’ picture of hypocritical judging",
    aliases: [{ t: "speck", in: ["mt 7", "lk 6"] }],
    summary: "“Why do you look at the speck in your brother’s eye but fail to notice the beam in your own eye?” A comic picture of a man with a roof beam in his eye trying to remove a splinter from his brother’s.",
    sections: [
      { h: "What it meant", p: [
        "The speck (Greek karphos) is a tiny bit of straw, chaff or wood; the beam (dokos) is a main timber of a roof. The exaggeration is meant to make listeners laugh, and then to see themselves. A similar proverb appears in the Talmud, where someone told to remove a splinter from his eye retorts, “Remove the beam from your own” (Arakhin 16b), showing that the image was known among Jewish teachers.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "It follows “Do not judge, or you will be judged”: the measure you use on others will be used on you. Jesus does not forbid all moral judgment; he goes on to say “do not give dogs what is holy” and to warn against [[false-prophets|false prophets]], both of which require discernment. What he forbids is the [[hypocrites|hypocrite’s]] judging, which condemns others while excusing oneself. Once the beam is out, one “will see clearly” to help a brother.",
        "In Luke the saying comes after two short parables, the blind leading the blind and the disciple who becomes like his teacher (Luke 6:39–40).",
      ]},
    ],
    facts: [
      "Older English Bibles say “mote” for speck.",
      "Jesus was known as a carpenter’s son, a builder (Greek tektōn), who would know beams well (Matthew 13:55).",
    ],
    connections: [
      { id: "hypocrites", label: "“You hypocrite!”" },
      { id: "false-prophets", label: "Discernment the sermon still requires" },
      { id: "golden-rule", label: "Treat others as you would be treated" },
    ],
    refs: ["Matthew 7:1–5", "Luke 6:37–42", "Romans 2:1"],
  },
  {
    id: "golden-rule",
    type: "thing",
    major: true,
    name: "The Golden Rule",
    role: "“Do to others as you would have them do to you”",
    aliases: [
      { t: "do to others as you would have them do to you", in: ["mt 7:12"] },
      { t: "Do to others as you would have them do to you", in: ["lk 6:31"] },
    ],
    summary: "Jesus’ summary of how to treat others: “In everything, then, do to others as you would have them do to you. For this is the essence of the Law and the Prophets.” Versions of the principle are found in many cultures, usually in a negative form.",
    sections: [
      { h: "Before Jesus", p: [
        "Many teachers had said something similar, usually as a prohibition. The book of Tobit advises, “What you hate, do not do to anyone” (Tobit 4:15). In a famous story from the Talmud (Shabbat 31a), a Gentile asked the sage Hillel, a generation before Jesus, to teach him the whole Law while standing on one foot. Hillel replied, “What is hateful to you, do not do to your neighbor. That is the whole Law; the rest is commentary. Go and learn.” Confucius gave a negative form in China centuries earlier, and Greek writers such as Isocrates had their own versions.",
        "Behind all the Jewish forms lies Leviticus 19:18, “Love your neighbor as yourself.”",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Matthew places the saying at the close of the sermon’s central section, so that “the Law and the Prophets” in 7:12 echoes 5:17 and brackets everything between (see [[law-and-prophets]]). Its “then” links it to the promise just before: the Father gives good things to those who ask, so his children should be generous in turn.",
        "Luke sets it in the middle of the call to “love your enemies” (Luke 6:27–36). There it leads straight into the warning that even sinners love those who love them; Jesus’ followers are to do good and lend expecting nothing back.",
      ]},
    ],
    facts: [
      "The name “Golden Rule” became common in English in the seventeenth century.",
      "The Didache, an early Christian manual, gives the rule in its negative form (Didache 1:2).",
      "Jesus’ two great commandments, to love God and neighbor, are also said to sum up the Law and the Prophets (Matthew 22:40).",
    ],
    connections: [
      { id: "law-and-prophets", label: "What it sums up" },
      { id: "eye-for-eye", label: "Luke joins it to love for enemies" },
      { id: "speck-and-beam", label: "The judging that comes before it" },
      { id: "heavenly-father", label: "Who gives good things to those who ask" },
    ],
    refs: ["Matthew 7:12", "Luke 6:31", "Leviticus 19:18", "Tobit 4:15", "Matthew 22:37–40", "Romans 13:8–10"],
    debated: "Scholars differ over how much weight to put on Jesus’ positive form. Some see it as a real advance, turning avoidance of harm into active goodwill; others think the negative and positive forms were used interchangeably and that the difference has been overstated, pointing out that Hillel, too, framed his saying as a summary of a Law that commands active love.",
  },
  {
    id: "narrow-gate",
    type: "thing",
    major: false,
    name: "The narrow gate",
    role: "The way that leads to life",
    aliases: ["narrow gate"],
    summary: "“Enter through the narrow gate. For wide is the gate and broad is the way that leads to destruction.” Jesus begins the sermon’s conclusion with a choice between two gates and two roads.",
    sections: [
      { h: "What it meant", p: [
        "The picture of “two ways” was old. Moses set before Israel “life and prosperity, death and destruction” and urged them to choose life (Deuteronomy 30:15–19), and Psalm 1 contrasts the way of the righteous with the way of the wicked. The Dead Sea Scrolls describe two spirits that rule two kinds of people, and the Didache opens, “There are two ways, one of life and one of death, and there is a great difference between the two.”",
        "A city gate was the obvious image: the main gate stood wide for traffic, while smaller gates and doors were narrow, so that a person had to go through alone and with little baggage.",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The conclusion of the sermon is a series of pairs that force a decision: two gates and ways, good and bad trees (see [[false-prophets]]), those who say “Lord, Lord” and those who do the Father’s will, and two builders (see [[two-builders]]). The narrow gate is not narrow because God is stingy but because the way is demanding, the way of the whole sermon. In Luke, asked whether only a few will be saved, Jesus answers, “Make every effort to enter through the narrow door” (Luke 13:24).",
      ]},
    ],
    facts: [
      "Jeremiah 21:8 echoes the two ways: “I set before you the way of life and the way of death.”",
      "John Bunyan’s The Pilgrim’s Progress (1678) makes the “wicket gate” the start of the Christian’s journey.",
    ],
    connections: [
      { id: "two-builders", label: "The last of the sermon’s paired choices" },
      { id: "false-prophets", label: "The warning that follows" },
      { id: "moses", label: "Set before Israel life and death" },
      { id: "kingdom-of-heaven", label: "Where the narrow way leads" },
    ],
    refs: ["Matthew 7:13–14", "Luke 13:23–24", "Deuteronomy 30:15–19", "Jeremiah 21:8", "Psalm 1:6"],
  },
  {
    id: "false-prophets",
    type: "group",
    major: false,
    name: "False prophets",
    role: "Wolves in sheep’s clothing",
    aliases: ["false prophets"],
    summary: "People who claim to speak for God but do not. Jesus warns that they come “in sheep’s clothing, but inwardly they are ravenous wolves,” and that they can be recognized by their fruit.",
    sections: [
      { h: "Who they were", p: [
        "Israel’s Law gave tests for prophets: a prophet who led people to other gods, or whose words did not come true, was false (Deuteronomy 13:1–5; 18:20–22). [[jeremiah|Jeremiah]] clashed with prophets who promised peace when there was no peace, among them Hananiah (Jeremiah 28). In the first century the historian Josephus describes men who led crowds into the wilderness promising signs of deliverance, such as Theudas and “the Egyptian,” who are also mentioned in Acts (5:36; 21:38).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "The danger is that false prophets look like the flock. Shepherds wore fleece, and prophets sometimes wore a hairy mantle, like [[elijah|Elijah]]; neither proves anything. The test is fruit: “Are grapes gathered from thornbushes, or figs from thistles?” Even miracles done in Jesus’ name are not enough; on “that day” he will say to some, “I never knew you” (Matthew 7:21–23).",
        "In Luke the phrase comes in the last woe: “Woe to you when all men speak well of you, for their fathers treated the false prophets in the same way” (Luke 6:26). Later, on the Mount of Olives, Jesus warns that false prophets will arise and perform signs to deceive even the elect (Matthew 24:11, 24; Mark 13:22).",
      ]},
    ],
    facts: [
      "The Didache, an early Christian manual, says a traveling prophet who stays more than two days, or asks for money, is a false prophet (Didache 11).",
      "1 John 4:1 urges readers to test the spirits, “because many false prophets have gone out into the world.”",
    ],
    connections: [
      { id: "jeremiah", label: "Opposed the false prophets of his day" },
      { id: "elijah", label: "The prophet’s hairy mantle" },
      { id: "narrow-gate", label: "The warning before it" },
      { id: "two-builders", label: "Hearing and doing, the final test" },
      { id: "beatitudes", label: "Luke’s woes end with them" },
    ],
    refs: ["Matthew 7:15–23", "Luke 6:26", "Luke 6:43–45", "Matthew 24:11", "Matthew 24:24", "Mark 13:22", "Deuteronomy 18:20–22", "Jeremiah 28"],
  },
  {
    id: "two-builders",
    type: "thing",
    major: false,
    name: "The house on the rock",
    role: "The parable of the two builders",
    aliases: ["built his house on the rock", "laid his foundation on the rock"],
    summary: "The parable that ends the sermon: one man builds his house on the rock, another on sand. When the storm comes, the first house stands and the second falls. Hearing Jesus’ words and doing them is building on rock.",
    sections: [
      { h: "What it was", p: [
        "In the land of Israel most streambeds, or wadis, are dry for much of the year. Their flat, sandy floors are easy to build on. But when the winter rains fall on the hills, a wadi can fill within minutes with a rushing torrent, the “rivers” of Matthew 7:25, that sweeps away anything in its path. A wise builder dug down to bedrock, even if it meant hard work and a less convenient site.",
        "Proverbs had used the same picture: “When the whirlwind passes, the wicked are no more, but the righteous are secure forever” (Proverbs 10:25), and Ezekiel spoke of a flimsy, whitewashed wall that collapses in the storm (Ezekiel 13:10–14).",
      ]},
      { h: "In the Sermon on the Mount", p: [
        "Both builders hear the same words; the difference is that one acts on them. The storm is usually read as God’s judgment, and the falling house closes the sermon with a crash: “great was its collapse!” Then Matthew notes the crowds’ amazement, because Jesus taught “as one who had authority, and not as their [[scribes]]” (Matthew 7:28–29). He did not cite earlier teachers; he said that everything depended on “these words of Mine.”",
        "Luke’s version (Luke 6:47–49) describes a man who “dug down deep” to lay a foundation, and a flood from a river bursting against the house, a scene that would suit a riverbank anywhere in the Roman world.",
      ]},
    ],
    facts: [
      "A rabbinic saying attributed to Elisha ben Abuyah (Avot de-Rabbi Natan 24) compares a man who studies the Law and does good works to one who builds with stones below and bricks above, so that floods cannot wash it away.",
      "Flash floods still kill hikers in the wadis of Israel and Jordan nearly every winter.",
      "Matthew’s wise and foolish builders are matched later by the wise and foolish virgins (Matthew 25:1–13).",
    ],
    connections: [
      { id: "narrow-gate", label: "The first of the closing choices" },
      { id: "false-prophets", label: "Saying “Lord, Lord” without doing" },
      { id: "scribes", label: "Whose teaching lacked his authority" },
      { id: "mount-beatitudes", label: "The setting of the sermon it ends" },
    ],
    refs: ["Matthew 7:24–29", "Luke 6:46–49", "Proverbs 10:25", "Ezekiel 13:10–14", "James 1:22–25"],
  },
]);
