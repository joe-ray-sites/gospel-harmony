/*
 * Glossary: places, customs and objects of the birth and childhood story
 * (Matthew 1–2, Luke 1–2 and 3:23–38, John 1:1–18). Format: see places.js and things.js.
 */
window.GLOSSARY_PARTS = (window.GLOSSARY_PARTS || []).concat([
  /* ───────────── PLACES ───────────── */
  {
    id: "bethlehem",
    type: "place",
    major: true,
    name: "Bethlehem",
    role: "Town of David, where Jesus was born",
    aliases: ["Bethlehem", { t: "city of David", in: ["lk 2"] }],
    summary: "A small hill town about six miles (9–10 km) south of Jerusalem, the home of King David’s family. Matthew and Luke both say Jesus was born there, and it has been a goal of Christian pilgrims since at least the second century.",
    sections: [
      { h: "Then", p: [
        "Bethlehem sits on a ridge at the edge of the Judean hills, where farmland gives way to the dry wilderness sloping down to the Dead Sea. Its name means “house of bread” in Hebrew. It was Rachel’s burial place in Israelite memory (Genesis 35:19), the setting of the book of [[ruth|Ruth]], and the hometown of Jesse’s family, where Samuel anointed the young [[david|David]] as king (1 Samuel 16). That is why Luke calls it “the city of David,” a title the Old Testament normally gives to Jerusalem’s citadel.",
        "The prophet Micah foretold that a ruler of Israel would come from Bethlehem Ephrathah, “least among the clans of Judah” (Micah 5:2), and Matthew has the [[chief-priests|chief priests]] and [[scribes]] quote this to [[herod-great|Herod]]. In Jesus’ day it was a village, probably of a few hundred people, on the road south toward Hebron. On the skyline a few miles to the southeast rose Herod’s fortress-palace, the Herodium.",
      ]},
      { h: "In the birth story", p: [
        "Matthew and Luke reach Bethlehem by different roads. In Luke, [[joseph|Joseph]] and [[mary-mother|Mary]] live in [[nazareth|Nazareth]] and come south for the Roman [[census]]; the child is laid in a [[manger]] and [[shepherds]] from the nearby fields come to see him. In Matthew, the family seems already to live in Bethlehem, in a “house” (Matthew 2:11), when the [[magi|Magi]] arrive, and they settle in Nazareth only after returning from [[egypt|Egypt]].",
        "Bethlehem’s joy turns to grief when Herod orders the killing of its boys “two years old and under” (Matthew 2:16). No other ancient source mentions the massacre, but in a village this size it may have meant a handful of infants, a crime small enough to go unrecorded in a reign full of larger ones.",
      ]},
      { h: "In “At the Feasts in Jerusalem”", p: [
        "At the Feast of Tabernacles some in the crowd objected that Jesus could not be the Christ: “Doesn’t the Scripture say that the Christ will come from the line of David and from Bethlehem, the village where David lived?” (John 7:42), thinking of Micah 5:2. John does not correct them. Many readers take this as irony, since Matthew and Luke both say Jesus was born in Bethlehem and John’s first readers may well have known it; others think John either did not know the tradition or chose not to argue it, since for him what matters is that Jesus comes from the Father.",
      ]},
      { h: "Today", p: [
        "Around AD 155 Justin Martyr wrote that Jesus was born in a cave near the village, and a century later Origen says the cave was being shown to visitors. Constantine and his mother Helena built a church over it, dedicated around 339; after damage in the 500s it was rebuilt on a larger scale under Justinian, and that basilica still stands, one of the oldest churches in continuous use. Beneath it, in the Grotto of the Nativity, a silver star marks the traditional spot. The scholar Jerome lived in Bethlehem from 386 and made his Latin translation of the Bible there.",
        "Bethlehem is now a Palestinian city in the West Bank, joined almost seamlessly to the neighboring towns of Beit Jala and Beit Sahour, where Shepherds’ Field is remembered. Its Christian community is old but has shrunk to a minority. The Church of the Nativity and the pilgrimage route became a UNESCO World Heritage Site in 2012. Visitors enter the basilica stooping through the low “Door of Humility.”",
      ]},
    ],
    facts: [
      "Only Matthew and Luke tell the birth story, and both place it in Bethlehem; John 7:42 shows the crowds expected the Messiah to come from there.",
      "The Church of the Nativity is shared under a centuries-old arrangement among the Greek Orthodox, Roman Catholic (Franciscan) and Armenian churches.",
      "The Bible never mentions a cave, an ox and a donkey, or a date; December 25 is first clearly attested as Christ’s birthday in Rome in the fourth century.",
      "A different Bethlehem, in Galilee near Nazareth, is named in Joshua 19:15.",
    ],
    connections: [
      { id: "david", label: "Born and anointed here" },
      { id: "ruth", label: "Married Boaz here; David’s great-grandmother" },
      { id: "shepherds", label: "Kept watch in the fields nearby" },
      { id: "magi", label: "Followed the star here" },
      { id: "herod-great", label: "Killed its boys" },
      { id: "rachel", label: "Buried on the road nearby" },
    ],
    refs: ["Luke 2:1–20", "Matthew 2:1–12", "Matthew 2:16–18", "Micah 5:2", "1 Samuel 16:1–13", "John 7:42"],
    debated: "Many critical scholars think Jesus was born in Nazareth and that Bethlehem entered the story to show him as David’s heir; others reply that Matthew and Luke agree on almost nothing else here yet independently name Bethlehem. A minority suggests Bethlehem of Galilee. The cave tradition is early but cannot be proven.",
  },
  {
    id: "egypt",
    type: "place",
    major: true,
    name: "Egypt",
    role: "Refuge from Herod for the holy family",
    aliases: ["Egypt"],
    summary: "The ancient land of the Nile, by then a Roman province and home to the largest Jewish community outside Judea. Warned in a dream, Joseph took Mary and the child there to escape Herod, and they stayed until the king died.",
    sections: [
      { h: "Then", p: [
        "Egypt had been a Roman province since 30 BC, when Augustus defeated Antony and Cleopatra, and it was the empire’s granary. It lay beyond [[herod-great|Herod]]’s reach. The frontier, near the “Brook of Egypt” at modern el-Arish, was roughly 90 miles (150 km) from Bethlehem as the crow flies, a journey of a week or more on foot.",
        "Jews had lived in Egypt for centuries. Alexandria had a huge Jewish quarter; the philosopher Philo, a contemporary of Jesus, put the Jews of Egypt at a million, surely an exaggeration but a sign of their numbers. The Greek translation of the Scriptures, the Septuagint, was made there, and a Jewish temple stood at Leontopolis in the Nile Delta. A refugee family from Judea could have found people who spoke its language and kept its customs.",
      ]},
      { h: "In the birth story", p: [
        "Egypt is the land of Israel’s slavery and exodus, and Matthew tells Jesus’ childhood as Israel’s story relived. A tyrant kills Hebrew boys, as Pharaoh did in [[moses|Moses]]’ day; the child is saved, goes down to Egypt like the patriarch Joseph, and is called back out of it. Matthew quotes Hosea 11:1, “Out of Egypt I called My Son,” words that originally recalled the nation’s exodus, and applies them to Jesus as Israel’s true son.",
        "The family returned after Herod’s death, probably in 4 BC. Matthew does not say how long they stayed or where they lived.",
      ]},
      { h: "Today", p: [
        "Egypt’s Coptic Christians cherish the memory of the holy family’s visit. Later legends, some in the apocryphal infancy gospels, trace a long route up the Nile, and churches and monasteries mark stops along it, among them the old Church of Saints Sergius and Bacchus (Abu Serga) in Cairo, built over a crypt where the family is said to have sheltered. In recent years the Egyptian government has promoted the route for pilgrims. None of these sites can be traced back to the first century.",
      ]},
    ],
    facts: [
      "Fleeing to Egypt had a long history: Jeroboam fled there from Solomon (1 Kings 11:40), and the prophet Uriah from King Jehoiakim (Jeremiah 26:21).",
      "Only Matthew tells of the flight to Egypt; Luke has the family return from the temple straight to Nazareth (Luke 2:39).",
      "The Coptic Church keeps a feast of the holy family’s entry into Egypt each June.",
    ],
    connections: [
      { id: "joseph", label: "Led the family there after a dream" },
      { id: "herod-great", label: "The king they fled" },
      { id: "moses", label: "Saved from a king who killed boys" },
      { id: "archelaus", label: "Ruled Judea when they returned" },
    ],
    refs: ["Matthew 2:13–15", "Matthew 2:19–21", "Hosea 11:1", "Exodus 1:15–2:10"],
    debated: "Many scholars doubt the flight is historical, since no other source mentions it and it mirrors the Moses story closely; others note that it fits Herod’s known brutality and the long habit of Judeans seeking refuge in Egypt.",
  },
  {
    id: "hill-country",
    type: "place",
    major: true,
    name: "Hill country of Judea",
    role: "Home of Zechariah and Elizabeth",
    aliases: ["hill country of Judah", "hill country of Judea"],
    summary: "The rugged highland ridge running south from Jerusalem through Bethlehem to Hebron. Zechariah and Elizabeth lived in an unnamed town there, where Mary visited them and John the Baptist was born; tradition places it at Ein Karem, west of Jerusalem.",
    sections: [
      { h: "Then", p: [
        "The Judean hills are a limestone upland, about 2,500–3,300 feet (750–1,000 m) high, terraced for olives, vines and grain, and falling away eastward to the Judean wilderness. Most priests did not live in [[jerusalem|Jerusalem]]; they lived in towns and villages around it and went up to the [[temple]] when their [[priestly-division|division]] was on duty, returning home afterward (Luke 1:23).",
        "Luke names neither the town nor the road. From [[nazareth|Nazareth]], [[mary-mother|Mary]]’s journey south would have been about 80–100 miles (130–160 km), several days on foot, probably with other travelers.",
      ]},
      { h: "In the birth story", p: [
        "Here [[elizabeth|Elizabeth]] hid herself for five months, Mary’s greeting made the unborn [[john-baptist|John]] leap, and Mary sang her song of praise, the Magnificat. Three months later John was born and circumcised, and [[zechariah|Zechariah]]’s tongue was loosed. Luke says the news spread “throughout the hill country of Judea” (Luke 1:65), the first ripple of the excitement John would one day stir.",
      ]},
      { h: "Today", p: [
        "Since Byzantine times, tradition has placed Zechariah’s home at Ein Karem (“spring of the vineyard”), a village in a green valley about 4 miles (6–7 km) west of Jerusalem’s Old City. Two Franciscan churches mark the story: the Church of St. John the Baptist, over a grotto shown as John’s birthplace, and on the opposite slope the Church of the Visitation, completed in 1955, whose walls carry the Magnificat in dozens of languages. A spring in the valley is known as Mary’s Spring.",
        "Ein Karem was an Arab village until the 1948 war; it is now a neighborhood on Jerusalem’s western edge, popular for its churches, galleries and walks.",
      ]},
    ],
    facts: [
      "Luke writes “hill country of Judah” at 1:39 and “hill country of Judea” at 1:65; both mean the same highland region.",
      "Hebron, at the southern end of the hills, was one of the old priestly cities (Joshua 21:11–13), and some have suggested Zechariah lived there.",
      "The Magnificat closely echoes Hannah’s prayer in 1 Samuel 2:1–10.",
    ],
    connections: [
      { id: "zechariah", label: "Lived here when off duty at the temple" },
      { id: "elizabeth", label: "Hid herself here, then bore John" },
      { id: "mary-mother", label: "Visited for about three months" },
      { id: "john-baptist", label: "Born here" },
    ],
    refs: ["Luke 1:23–25", "Luke 1:39–56", "Luke 1:57–66"],
    debated: "The Ein Karem identification rests on tradition from the Byzantine period, not on evidence from the Gospel. Some have proposed Hebron, or the priestly town of Juttah (Joshua 21:16), reading Luke’s “a town of Judah” as a garbled place name.",
  },
  {
    id: "ramah",
    type: "place",
    major: true,
    name: "Ramah",
    role: "Town where Rachel weeps in Jeremiah",
    aliases: ["Ramah"],
    summary: "A town of the tribe of Benjamin, a few miles north of Jerusalem. Matthew quotes Jeremiah’s picture of Rachel weeping at Ramah for her lost children to mourn the boys Herod killed in Bethlehem.",
    sections: [
      { h: "Then", p: [
        "Ramah (“height”) is usually identified with the modern village of er-Ram, about 5 miles (8 km) north of Jerusalem on the ridge road. When Babylon conquered Judah in 586 BC, captives were gathered at Ramah in chains before being led away into exile; [[jeremiah|Jeremiah]] himself was released there (Jeremiah 40:1). Rachel, the beloved wife of Jacob and mother of Joseph and Benjamin, was remembered as the mother of the northern tribes, and her tomb was placed in Benjamin’s territory (1 Samuel 10:2).",
      ]},
      { h: "In the birth story", p: [
        "Jeremiah imagined Rachel weeping from her grave as her descendants were marched past into exile (Jeremiah 31:15). Matthew hears the same cry in Bethlehem, because Genesis says Rachel was buried “on the way to Ephrath (that is, Bethlehem)” (Genesis 35:19). The oracle does not end in grief: Jeremiah goes straight on, “Restrain your voice from weeping… for your work will be rewarded,” and the same chapter promises a new covenant (Jeremiah 31:16, 31). Matthew’s readers would hear the hope behind the lament.",
      ]},
      { h: "Today", p: [
        "Two traditions of Rachel’s grave reflect the Bible’s two hints. The one that prevailed is Rachel’s Tomb at the northern entrance to Bethlehem, a small domed building that took its present form in Ottoman times and was restored by Sir Moses Montefiore in 1841. Honored by Jews, Christians and Muslims, it is now walled inside the Israeli separation barrier and reached from the Jerusalem side. Er-Ram, the likely site of Ramah, is a Palestinian town just north of Jerusalem.",
      ]},
    ],
    facts: [
      "Ramah is also linked with the prophet Samuel, whose home was at “Ramah” (1 Samuel 7:17), though his town may be a different place of the same name.",
      "Each of the four prophecies Matthew quotes in chapter 2 is tied to a place: Bethlehem, Egypt, Ramah, and Nazareth.",
      "Rachel’s Tomb is mentioned by the Bordeaux Pilgrim in AD 333.",
    ],
    connections: [
      { id: "rachel", label: "Weeps for her children here" },
      { id: "jeremiah", label: "Wrote the oracle Matthew quotes" },
      { id: "bethlehem", label: "Rachel’s Tomb stands at its edge" },
      { id: "herod-great", label: "His massacre is the occasion" },
    ],
    refs: ["Matthew 2:16–18", "Jeremiah 31:15–17", "Jeremiah 40:1", "Genesis 35:16–20", "1 Samuel 10:2"],
  },

  /* ───────────── CUSTOMS & OBJECTS ───────────── */
  {
    id: "census",
    type: "thing",
    major: true,
    name: "The census",
    role: "Roman registration that brought Joseph to Bethlehem",
    aliases: ["census", { t: "register", in: ["lk 2:3-5"] }],
    summary: "A Roman registration of people and property for taxation. Luke says a decree of Caesar Augustus sent Joseph to Bethlehem to register, which is how Jesus came to be born in David’s town. Its date is one of the best-known puzzles in the Gospels.",
    sections: [
      {
        h: "What it was",
        p: [
          "Rome counted its subjects to tax them. [[augustus|Augustus]] boasts in his Res Gestae of three censuses of Roman citizens (28 BC, 8 BC and AD 14), and provinces such as Gaul and Egypt were assessed separately. In Roman Egypt, papyri preserve household census returns made every fourteen years, and an edict of AD 104 orders everyone away from home to return to their own district for the registration, a striking parallel to Luke’s “everyone went to his own town to register” (Luke 2:3).",
          "Josephus describes a census of Judea carried out in AD 6 by [[quirinius|Quirinius]], the governor of Syria, when Rome deposed Herod’s son [[archelaus|Archelaus]] and took over Judea directly. It sparked a tax revolt led by Judas the Galilean, which Luke himself mentions in Acts 5:37 (“in the days of the census”)."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "For Luke the decree is more than a date. The emperor hailed across the empire as savior and bringer of peace sets the world moving, and without knowing it brings the true Savior to be born in the [[bethlehem|city of David]]. The census also explains how a family from [[nazareth|Nazareth]] came to be in Bethlehem: Joseph was “of the house and line of David” (Luke 2:4), perhaps with family or property there.",
          "Luke says [[mary-mother|Mary]] went with him. Roman practice did not always require women to appear, so she may have come because the birth was near, or because she too was registered."
        ]
      }
    ],
    facts: [
      "The Greek word Luke uses, apographē, means an enrollment or registration, the first step of a tax assessment.",
      "Quirinius is known from other sources as a capable soldier and consul (12 BC) who became governor of Syria in AD 6.",
      "Herod’s subjects took an oath of loyalty to Augustus late in his reign, Josephus says, showing Rome’s close interest in his kingdom."
    ],
    connections: [
      { id: "augustus", label: "Issued the decree" },
      { id: "quirinius", label: "Governor of Syria, named by Luke" },
      { id: "joseph", label: "Went to Bethlehem to register" },
      { id: "bethlehem", label: "Joseph’s ancestral town" },
      { id: "caesar", label: "The imperial title" }
    ],
    refs: ["Luke 2:1–5", "Acts 5:37"],
    debated: "Matthew and Luke both date Jesus’ birth to Herod the Great’s reign, and Herod died in 4 BC, ten years before Quirinius’ census of AD 6. Proposed solutions include an earlier census or an earlier term for Quirinius in Syria; translating Luke 2:2 as the census “before” Quirinius was governor; or simply that Luke confused two events. No solution has won general agreement."
  },
  {
    id: "manger",
    type: "thing",
    major: true,
    name: "The manger",
    role: "Feeding trough where the baby was laid",
    aliases: ["manger"],
    summary: "A feeding trough for animals. Mary laid her newborn in one, and the angel gave the shepherds this unlikely detail as their sign: the promised Savior would be found lying where the animals ate.",
    sections: [
      {
        h: "What it was",
        p: [
          "Luke’s word, phatnē, means a feeding trough or the stall where animals were fed. In the rocky Judean hills, troughs were often carved from stone or cut into the rock, though wooden ones were used too. Ordinary village houses often kept the family’s animals under the same roof at night, at a lower level or in a cave or room attached to the house, with troughs at hand; many Bethlehem houses were built against or over caves.",
          "Luke mentions no stable, no animals, and no innkeeper. Laying a baby in a trough lined with straw or cloth was simply a practical solution in a crowded house."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The manger is named three times in Luke 2 (verses 7, 12, 16). It was the [[shepherds]]’ sign: they would know the child by where he lay. A king born in David’s town but bedded among the animals is the reversal [[mary-mother|Mary]] sang about, the lowly lifted up (Luke 1:52). Many readers also hear Isaiah 1:3, “the donkey knows its master’s manger,” though Israel did not know its God.",
          "That verse is where the ox and donkey of Christmas scenes came from; they appear in Christian art by the fourth century and later in the apocryphal Gospel of Pseudo-Matthew, but not in Luke."
        ]
      }
    ],
    facts: [
      "Francis of Assisi staged a live nativity scene with a manger, an ox and a donkey at Greccio in 1223, popularizing the crib scene.",
      "The Basilica of Santa Maria Maggiore in Rome displays wooden boards venerated as relics of the manger.",
      "Luke uses the same word in 13:15, where Jesus says anyone would untie an ox or donkey from its stall on the Sabbath."
    ],
    connections: [
      { id: "shepherds", label: "Found the baby lying in it" },
      { id: "mary-mother", label: "Laid her son in it" },
      { id: "inn", label: "Why there was nowhere else" },
      { id: "swaddling", label: "The other half of the sign" },
      { id: "bethlehem", label: "Where it stood" }
    ],
    refs: ["Luke 2:7", "Luke 2:12", "Luke 2:16", "Isaiah 1:3"]
  },
  {
    id: "inn",
    type: "thing",
    major: false,
    name: "The inn (kataluma)",
    role: "The lodging where there was no room",
    aliases: [{ t: "inn", in: ["lk 2:7"] }],
    summary: "Luke says there was “no room for them in the inn.” His Greek word, kataluma, is the same one used for the “guest room” of the Last Supper, and many scholars now think it means a family’s guest room rather than a commercial inn.",
    sections: [
      {
        h: "What it was",
        p: [
          "Kataluma means a place to unharness and stop for the night: any lodging. Luke uses it again for the [[upper-room|guest room]] where Jesus ate the Passover (Luke 22:11; Mark 14:14). When Luke means a real inn, in the parable of the Good Samaritan, he uses a different word, pandocheion, a house that “receives all” (Luke 10:34).",
          "A typical village house had one main room where the family lived and slept, sometimes with an area at one end where animals were brought in at night, and some houses had a guest room on the roof or at the side. If that guest room was already full of relatives in town for the [[census]], Mary’s baby could have been born in the main room and laid in a [[manger]] beside the family’s animals."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The traditional picture, an innkeeper turning the couple away to a stable, comes from later retelling, not from Luke. Luke does not say they arrived that night or that anyone refused them; he says the birth came “while they were there” (Luke 2:6). Whichever reading is right, Luke’s point is the same: the Son of David arrived with nowhere proper to lay him."
        ]
      }
    ],
    facts: [
      "The Greek translation of the Old Testament uses kataluma for lodging places and guest chambers, as in 1 Samuel 9:22.",
      "The guest-room reading was popularized by Kenneth Bailey, drawing on Middle Eastern village houses, and refined by Stephen Carlson (2010), who argues the kataluma was the family space where the couple stayed, too small for the birth."
    ],
    connections: [
      { id: "upper-room", label: "The same Greek word: “guest room”" },
      { id: "manger", label: "Where the baby was laid instead" },
      { id: "bethlehem", label: "The crowded town" }
    ],
    refs: ["Luke 2:6–7", "Luke 22:11", "Luke 10:34"],
    debated: "Scholars still differ over whether kataluma here means a public lodging or caravanserai, a guest room in a relative’s house, or simply “the place where they were staying.”"
  },
  {
    id: "star",
    type: "thing",
    major: true,
    name: "The star of Bethlehem",
    role: "Sign that led the Magi",
    aliases: [{ t: "star", in: ["mt 2"] }],
    summary: "The star the Magi saw “in the east” and took as the sign of a newborn king of the Jews. It later went ahead of them to Bethlehem and stopped over the house. Whether it was a natural event, a miracle, or a symbol has been argued for four centuries.",
    sections: [
      {
        h: "What it was",
        p: [
          "Matthew says only that the [[magi|Magi]] “saw His star in the east” (or “at its rising,” as the Greek can also mean), that [[herod-great|Herod]] asked them exactly when it had appeared, and that it then “went ahead of them until it stood over the place where the Child was” (Matthew 2:9). Ancient people widely believed the heavens announced the births and deaths of great rulers; Roman writers tell of a comet after Julius Caesar’s death that was hailed as his soul rising to the gods.",
          "Astronomers have proposed several candidates. In 7 BC Jupiter and Saturn met three times in the constellation Pisces, a conjunction Johannes Kepler drew attention to in the early 1600s. Chinese records note a new “star” or comet visible for about seventy days in 5 BC. Others suggest planetary groupings in 3–2 BC, or a lunar occultation of Jupiter in Aries in 6 BC."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Matthew’s readers knew Balaam’s oracle: “A star will come forth from Jacob, and a scepter will arise from Israel” (Numbers 24:17), a text read as messianic in Jesus’ day. The star makes Gentile stargazers the first to seek the King of the Jews, while Jerusalem’s experts, who know the Scriptures, stay home. Herod’s question about its timing lies behind his order to kill boys “two years old and under.”"
        ]
      }
    ],
    facts: [
      "Giotto painted the star as a comet in his Adoration of the Magi (c. 1305), perhaps inspired by Halley’s Comet of 1301.",
      "Halley’s Comet itself passed in 12 BC, probably too early.",
      "A silver star in the Grotto of the Nativity marks the traditional birthplace.",
      "The church remembers the Magi and their star at Epiphany, January 6."
    ],
    connections: [
      { id: "magi", label: "Saw it rise and followed it" },
      { id: "herod-great", label: "Asked when it had appeared" },
      { id: "bethlehem", label: "Where it stopped" },
      { id: "magi-gifts", label: "Brought to the child it marked" }
    ],
    refs: ["Matthew 2:1–12", "Numbers 24:17"],
    debated: "No natural explanation fits every detail: conjunctions and comets do not move ahead of travelers and stop over a single house. Some scholars take the star as a miracle, some as a real sky event retold in theological language, and some as a symbol drawn from Numbers 24:17."
  },
  {
    id: "magi-gifts",
    type: "thing",
    major: true,
    name: "Gold, frankincense and myrrh",
    role: "The Magi’s royal gifts",
    aliases: ["gold and frankincense and myrrh"],
    summary: "The three costly gifts the Magi presented to the child: a precious metal and two aromatic resins from Arabia and the Horn of Africa. They were gifts fit for a king, and from early times Christians read each one as a sign of who Jesus was.",
    sections: [
      {
        h: "What it was",
        p: [
          "Frankincense is the milky resin of Boswellia trees, which grow in southern Arabia (today’s Oman and Yemen) and Somalia; burned, it gives off a sweet white smoke. It was an ingredient of the holy [[incense]] of the temple (Exodus 30:34). Myrrh is the reddish resin of Commiphora shrubs from the same regions, used in perfume, medicine, and the holy anointing oil (Exodus 30:23). Both came north by camel caravan along the Incense Route and were among the most valuable goods of the ancient world.",
          "Opening “their treasures” (Matthew 2:11) probably means their treasure chests or caskets."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Matthew’s scene echoes the Scriptures about nations bringing tribute to Israel’s king: “All Sheba will come, bearing gold and frankincense” (Isaiah 60:6), and “the kings of Sheba and Seba will offer gifts” (Psalm 72:10). Around AD 180 Irenaeus read the gifts as a creed in miniature: gold for a king, frankincense for God, myrrh for one who would die. Myrrh does reappear at the end of the story, offered in wine at the cross and brought by Nicodemus for the [[burial-spices|burial]] (Mark 15:23; John 19:39).",
          "Matthew never says how many Magi came; the tradition of three grew from the three gifts, and the names Caspar, Melchior and Balthasar appear only centuries later."
        ]
      }
    ],
    facts: [
      "The Monastery of St. Paul on Mount Athos displays what it says are the original gifts.",
      "Frankincense trade sites in Oman are a UNESCO World Heritage Site, the “Land of Frankincense.”",
      "The gifts lie behind the Christmas custom of giving presents, especially at Epiphany in many countries."
    ],
    connections: [
      { id: "magi", label: "Brought them to the child" },
      { id: "star", label: "Led them to the house" },
      { id: "burial-spices", label: "Myrrh returns at his burial" },
      { id: "incense", label: "Frankincense burned in the temple" }
    ],
    refs: ["Matthew 2:11", "Isaiah 60:6", "Psalm 72:10–15", "John 19:39"]
  },
  {
    id: "incense",
    type: "thing",
    major: false,
    name: "Incense offering",
    role: "Daily rite in the temple sanctuary",
    aliases: [{ t: "incense", in: ["lk 1"] }, "altar of incense"],
    summary: "Twice a day a priest entered the temple sanctuary to burn incense on a golden altar before the veil, while the people prayed outside. Zechariah was chosen by lot for this once-in-a-lifetime honor, and there Gabriel appeared to him.",
    sections: [
      {
        h: "What it was",
        p: [
          "The Law commanded incense to be burned every morning and evening on a small gold-covered altar standing in the Holy Place, just before the [[temple-veil|veil]] that hid the Most Holy Place (Exodus 30:1–10). The incense was a sacred blend of four spices, including frankincense, which could be made for no other use (Exodus 30:34–38).",
          "The Mishnah describes how lots were cast each day to assign the priests’ tasks, and says a new priest was always chosen for the incense, so no one offered it twice. With thousands of priests serving in rotation, most never had the chance. The offerer went in with helpers, who withdrew; alone in the sanctuary, he burned the incense and prostrated himself, then came out to join the blessing of the people."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Rising smoke was a picture of prayer: “May my prayer be set before You like incense” (Psalm 141:2), and in Revelation the incense rises with “the prayers of the saints” (8:3–4). So while “the whole congregation was praying outside” (Luke 1:10), [[gabriel|Gabriel]] told [[zechariah|Zechariah]], “your prayer has been heard.” Daniel had seen Gabriel at the time of the evening offering too (Daniel 9:21). The crowd’s wait for the priest to come out, and his silence when he did, become the opening scene of Luke’s Gospel."
        ]
      }
    ],
    facts: [
      "Luke’s Gospel begins and ends in the temple: with Zechariah’s offering, and with the disciples “continually in the temple, blessing God” (Luke 24:53).",
      "Luke does not say whether Zechariah served at the morning or the evening offering.",
      "Josephus says that when Pompey entered the sanctuary in 63 BC he saw the golden table, the lampstand and a store of spices, but touched none of them."
    ],
    connections: [
      { id: "zechariah", label: "Chosen by lot to offer it" },
      { id: "gabriel", label: "Appeared beside the altar" },
      { id: "temple", label: "Burned in its sanctuary" },
      { id: "priestly-division", label: "The rotation that brought him there" },
      { id: "magi-gifts", label: "Frankincense, one of its spices" }
    ],
    refs: ["Luke 1:8–22", "Exodus 30:1–10", "Exodus 30:34–38", "Psalm 141:2"]
  },
  {
    id: "priestly-division",
    type: "thing",
    major: false,
    name: "Priestly divisions",
    role: "The rota of temple service",
    aliases: ["priestly division of Abijah", { t: "division", in: ["lk 1:8"] }],
    summary: "The priests of Israel were organized into 24 divisions, or courses, that took turns serving in the temple a week at a time. Zechariah belonged to the eighth, the division of Abijah.",
    sections: [
      {
        h: "What it was",
        p: [
          "According to 1 Chronicles 24, King [[david|David]] divided the descendants of Aaron into 24 groups by lot; the eighth lot fell to Abijah (24:10). After the exile the system was rebuilt with the old names. Each division came up to Jerusalem for a week, from Sabbath to Sabbath, roughly twice a year, and all the divisions served together at the great pilgrim feasts. The rest of the year priests lived at home, often farming or working at a trade, in towns around Judea and, later, Galilee.",
          "Within each division, families took turns day by day, and individual tasks were assigned by lot, as Luke says (Luke 1:9)."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Luke stresses that both of John’s parents were of priestly stock: [[zechariah|Zechariah]] served in Abijah’s division, and [[elizabeth|Elizabeth]] was “a descendant of Aaron” (Luke 1:5). The forerunner of Jesus thus came from the heart of Israel’s temple worship, though he would preach in the wilderness, far from the altar."
        ]
      }
    ],
    facts: [
      "A marble inscription found at Caesarea in 1962 listed the 24 divisions and the Galilean towns where they later lived; it is one of the earliest non-Christian mentions of Nazareth.",
      "Some Dead Sea Scrolls track the rotation of the priestly courses through a calendar of many years.",
      "Attempts to date Jesus’ birth from the week of Abijah’s service depend on uncertain assumptions about when the cycle began."
    ],
    connections: [
      { id: "zechariah", label: "Served in the division of Abijah" },
      { id: "elizabeth", label: "Herself a descendant of Aaron" },
      { id: "incense", label: "The task Zechariah’s lot fell on" },
      { id: "temple", label: "Where each division served its week" }
    ],
    refs: ["Luke 1:5–9", "Luke 1:23", "1 Chronicles 24:1–19"]
  },
  {
    id: "purification",
    type: "thing",
    major: false,
    name: "Purification after childbirth",
    role: "Offering that ended a mother’s forty days",
    aliases: ["time of purification", "pair of turtledoves or two young pigeons"],
    summary: "Under the Law, a mother was ritually unclean for forty days after the birth of a son, and then brought an offering to the temple. Mary and Joseph gave the offering allowed for those who could not afford a lamb.",
    sections: [
      {
        h: "What it was",
        p: [
          "Leviticus 12 set out the rule: after bearing a son a woman was unclean for seven days, the boy was circumcised on the eighth, and she waited another thirty-three days (twice as long for a daughter). Then she brought a year-old lamb as a burnt offering and a pigeon or turtledove as a sin offering, and the priest made atonement for her. “But if she cannot afford a lamb, she shall take two turtledoves or two young pigeons” (Leviticus 12:8).",
          "Ritual impurity was not moral guilt. Birth, like death and certain illnesses, touched the boundary between life and death, and the rites marked a return to ordinary life and worship."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Luke quotes the poor family’s option, a quiet sign of the household Jesus grew up in. He joins the purification to the presentation of the [[firstborn]], so that the family’s first visit to the [[temple]] becomes the occasion for [[simeon|Simeon]] and [[anna|Anna]] to recognize the child. The Greek actually says “their purification,” and interpreters differ on whether Luke means Mary and Joseph, mother and child, or the Jewish people in general."
        ]
      }
    ],
    facts: [
      "Forty days after Christmas, on February 2, many churches keep the Feast of the Presentation, also called Candlemas.",
      "Doves and pigeons for offerings were sold in the temple courts, where Jesus later overturned the sellers’ seats (Mark 11:15)."
    ],
    connections: [
      { id: "mary-mother", label: "Completed her days of purification" },
      { id: "temple", label: "Where the offering was made" },
      { id: "firstborn", label: "Presented on the same visit" },
      { id: "law-of-moses", label: "Set out the rite" },
      { id: "simeon", label: "Met the family that day" }
    ],
    refs: ["Luke 2:22–24", "Leviticus 12:1–8"]
  },
  {
    id: "circumcision",
    type: "thing",
    major: false,
    name: "Circumcision",
    role: "Sign of the covenant, on the eighth day",
    aliases: ["circumcision", "circumcise"],
    summary: "The removal of a baby boy’s foreskin on the eighth day after birth, the sign of God’s covenant with Abraham. Both John and Jesus were circumcised and named on that day.",
    sections: [
      {
        h: "What it was",
        p: [
          "God gave circumcision to [[abraham|Abraham]] as “the sign of the covenant” between him and his descendants, to be done on the eighth day (Genesis 17:10–12), and the Law repeated the command (Leviticus 12:3). It was done even on the [[sabbath|Sabbath]] if the eighth day fell then (John 7:22). In Jesus’ day it was usually a family occasion at home, with relatives and neighbors present."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Luke’s two circumcision scenes are also naming scenes. At John’s, the relatives expect him to be named for his father, until Elizabeth and the mute Zechariah insist on “John” (Luke 1:59–63). Eight days after his birth, Jesus receives the name the angel had given (Luke 2:21). Luke shows that both boys entered fully into the covenant people, and that Jesus was “born under the law” (Galatians 4:4)."
        ]
      },
      {
        h: "In “At the Feasts in Jerusalem”",
        p: [
          "At the Feast of Tabernacles Jesus used the rule that a boy must be circumcised on the eighth day, even when it fell on a Sabbath, to defend healing on the [[sabbath|Sabbath]] (John 7:22–23). The Mishnah (c. AD 200) agrees that circumcision and everything needed for it may be done on the Sabbath (Shabbat 18:3; 19:2). Jesus argues from the lesser to the greater: if the Law allows work on the Sabbath to complete one part of a boy’s body, it should welcome making “the whole man well.”",
          "He adds that circumcision came “not from Moses, but from the patriarchs”: it was first given to [[abraham|Abraham]] (Genesis 17:9–14), centuries before the Law, and Moses only repeated it (Leviticus 12:3).",
        ]
      },
    ],
    facts: [
      "A rabbinic argument attributed to Eleazar ben Azariah, of the early second century, runs very like Jesus’: if circumcision, which concerns one part of the body, overrides the Sabbath, how much more saving the whole body (Babylonian Talmud, Yoma 85b).",
      "Luke’s Gospel is the earliest clear evidence for naming a boy on the day of his circumcision.",
      "Whether Gentile believers had to be circumcised became the first great controversy of the early church (Acts 15).",
      "Many churches once kept January 1, the eighth day after Christmas, as the Feast of the Circumcision."
    ],
    connections: [
      { id: "abraham", label: "Received it as the covenant sign" },
      { id: "john-baptist", label: "Circumcised and named on the eighth day" },
      { id: "zechariah", label: "Wrote “His name is John”" },
      { id: "law-of-moses", label: "Commanded it" }
    ],
    refs: ["Luke 1:59–64", "Luke 2:21", "Genesis 17:9–14", "Leviticus 12:3"]
  },
  {
    id: "immanuel",
    type: "thing",
    major: false,
    name: "Immanuel",
    role: "“God with us”",
    aliases: ["Immanuel"],
    summary: "A Hebrew name meaning “God with us,” from a sign Isaiah gave King Ahaz. Matthew sees it fulfilled in Jesus’ birth to a virgin, and the theme of God’s presence frames his whole Gospel.",
    sections: [
      {
        h: "What it was",
        p: [
          "Around 735 BC, Syria and the northern kingdom of Israel threatened Jerusalem, and King Ahaz panicked. [[isaiah|Isaiah]] told him that a young woman would bear a son and call him Immanuel, and before the boy was old enough to know right from wrong, the two enemy kings would be gone (Isaiah 7:14–16). The name returns in Isaiah 8:8 and 8:10. Isaiah’s Hebrew word, ‘almah, means a young woman of marriageable age; the Greek translation used by Matthew renders it parthenos, “virgin.”"
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Matthew quotes the verse after the angel tells [[joseph|Joseph]] that Mary’s child is from the Holy Spirit (Matthew 1:22–23). The child will be named Jesus, “the Lord saves,” and be called Immanuel, God present with his people. Matthew’s Gospel ends on the same note: “I am with you always, to the end of the age” (Matthew 28:20)."
        ]
      }
    ],
    facts: [
      "Matthew is the only New Testament writer to use the name, and he translates it for his readers.",
      "Matthew 1:22 is the first of about ten formula quotations in which Matthew says an event happened “to fulfill” a prophet’s words."
    ],
    connections: [
      { id: "isaiah", label: "Gave the sign to King Ahaz" },
      { id: "joseph", label: "Heard it from the angel" },
      { id: "mary-mother", label: "The virgin who would bear the child" }
    ],
    refs: ["Matthew 1:20–23", "Isaiah 7:10–16", "Isaiah 8:8–10", "Matthew 28:20"],
    debated: "Scholars differ over whether Isaiah’s sign first referred to a child born in Ahaz’s own day, perhaps Hezekiah or a son of Isaiah, with Matthew seeing a fuller fulfillment, or pointed directly and only to the Messiah."
  },
  {
    id: "swaddling",
    type: "thing",
    major: false,
    name: "Swaddling cloths",
    role: "Bands wrapped around a newborn",
    aliases: ["swaddling cloths"],
    summary: "Strips of cloth wound snugly around a newborn to keep it warm and its limbs straight. Every caring mother swaddled her baby; together with the manger, the cloths were the shepherds’ sign.",
    sections: [
      {
        h: "What it was",
        p: [
          "After a birth the baby was washed, rubbed with salt, and wrapped in cloth bands; Ezekiel’s picture of an abandoned newborn lists all four steps as things no one did for her (Ezekiel 16:4). The practice was nearly universal in the ancient world and continued in much of Europe and the Middle East into modern times."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "The cloths show that Mary cared for her son like any mother; the Wisdom of Solomon has King Solomon say that he too “was nursed with care in swaddling cloths,” for no king begins life any other way (Wisdom 7:4–5). What was unusual was not the wrapping but the [[manger]]. Many later preachers saw a foreshadowing of the [[linen-cloths|linen cloths]] in which his body was wrapped at the end."
        ]
      }
    ],
    facts: [
      "Luke uses a single Greek verb, sparganoō, “wrapped in swaddling bands”; the BSB, like the King James Version, keeps the traditional phrase."
    ],
    connections: [
      { id: "manger", label: "The other half of the sign" },
      { id: "shepherds", label: "Told to look for them" },
      { id: "linen-cloths", label: "Wrapped again at his burial" }
    ],
    refs: ["Luke 2:7", "Luke 2:12", "Ezekiel 16:4"]
  },
  {
    id: "firstborn",
    type: "thing",
    major: false,
    name: "Firstborn",
    role: "Son consecrated to the Lord",
    aliases: ["firstborn"],
    summary: "Every firstborn son in Israel belonged to God and had to be redeemed. Luke calls Jesus Mary’s firstborn and shows his parents presenting him in the temple as the Law required.",
    sections: [
      {
        h: "What it was",
        p: [
          "Because God spared Israel’s firstborn when he struck Egypt’s on the night of the [[passover|Passover]], every firstborn male, human or animal, was declared his (Exodus 13:2, 12–15). Animals were sacrificed; sons were “redeemed” by a payment of five shekels to a priest when they were a month old (Numbers 18:15–16). The firstborn son also had the rights of the heir, including a double share of the inheritance."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Luke does not mention the five shekels. Instead he says Jesus’ parents brought him to the [[temple]] “to present Him to the Lord” (Luke 2:22), recalling how Hannah brought the boy Samuel to serve at the sanctuary (1 Samuel 1:24–28). For Luke the firstborn of Mary is offered to God, and there [[simeon|Simeon]] greets him as God’s salvation. The New Testament later calls Christ “the firstborn over all creation” and “firstborn from the dead” (Colossians 1:15, 18)."
        ]
      }
    ],
    facts: [
      "The redemption of the firstborn son (pidyon haben) is still practiced in Jewish families today.",
      "A Jewish woman’s epitaph from Egypt, dated 5 BC, says she died giving birth to her “firstborn” child: the word did not imply that others followed."
    ],
    connections: [
      { id: "mary-mother", label: "Her firstborn son" },
      { id: "temple", label: "Where he was presented" },
      { id: "purification", label: "Completed on the same visit" },
      { id: "passover", label: "The night the firstborn were spared" },
      { id: "moses", label: "Gave the law of the firstborn" }
    ],
    refs: ["Luke 2:7", "Luke 2:22–24", "Exodus 13:1–2", "Exodus 13:11–16", "Numbers 18:15–16"],
    debated: "Whether Mary had other children after Jesus is debated along confessional lines. Many Protestants take the brothers and sisters named in Mark 6:3 as her children; Catholic and Orthodox tradition holds that she remained a virgin and that they were cousins or Joseph’s children by an earlier marriage."
  },
  {
    id: "law-of-moses",
    type: "thing",
    major: false,
    name: "The Law of Moses",
    role: "The Torah that shaped the family’s life",
    aliases: [
      { t: "Law of Moses", in: ["lk 2"] },
      { t: "Law of the Lord", in: ["lk 2"] },
      { t: "Law", in: ["lk 2:27"] },
      { t: "law", in: ["jn 1:17"] },
      { t: "Law", in: ["mt 5:18"] },
      { t: "law of Moses", in: ["jn 7:23"] },
      { t: "law", in: ["jn 7:19", "jn 7:49", "jn 7:51"] },
      { t: "Law", in: ["jn 8:5", "jn 8:17", "jn 10:34", "lk 10:26"] },
    ],
    summary: "God’s instruction given through Moses, written in the first five books of the Bible. Luke mentions it five times in a single scene to show that Jesus’ parents did everything it required, and John contrasts the law given through Moses with the grace and truth that came through Jesus.",
    sections: [
      {
        h: "What it was",
        p: [
          "“Law” translates the Hebrew torah, which means teaching or instruction as well as legal command. It covered worship, sacrifices, festivals, purity, family life and justice, and in Jesus’ day was read and taught in synagogues every Sabbath. Faithful Jews like [[zechariah|Zechariah]] and [[elizabeth|Elizabeth]], “walking blamelessly in all the commandments and decrees of the Lord” (Luke 1:6), and [[joseph|Joseph]], “a righteous man” (Matthew 1:19), shaped their lives by it."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "In Luke 2:22–39 the [[circumcision]], the mother’s [[purification]], and the presentation of the [[firstborn]] are all done “according to the Law,” and only when the parents “had done everything required by the Law of the Lord” do they return home (Luke 2:39). Luke shows Jesus born into a devout, law-keeping household. John’s prologue states the relation differently: “the law was given through Moses; grace and truth came through Jesus Christ” (John 1:17), not as opposites but as God’s gift and its fulfillment."
        ]
      }
    ],
    facts: [
      "Luke uses “Law of the Lord” only in this chapter; elsewhere in the Gospels the usual phrase is “the Law of Moses” or simply “the Law.”",
      "The risen Jesus tells his disciples that everything written about him “in the Law of Moses, the Prophets, and the Psalms” must be fulfilled (Luke 24:44)."
    ],
    connections: [
      { id: "moses", label: "Gave the Law" },
      { id: "purification", label: "One of its rites" },
      { id: "circumcision", label: "Commanded in it" },
      { id: "firstborn", label: "Its law of consecration" },
      { id: "the-word", label: "John’s contrast: law and grace" }
    ],
    refs: ["Luke 2:22–24", "Luke 2:39", "John 1:17", "Luke 1:6"]
  },
  {
    id: "the-word",
    type: "thing",
    major: true,
    name: "The Word (Logos)",
    role: "John’s name for the Son before all things",
    aliases: [{ t: "Word", in: ["jn 1:1-14"] }],
    summary: "John opens his Gospel not with a birth but with “the Word,” who was with God in the beginning, was God, and “became flesh.” The Greek word logos carried meaning for both Jewish and Greek readers.",
    sections: [
      {
        h: "What it was",
        p: [
          "Logos means word, speech, or reason. In the Hebrew Scriptures God creates by speaking (“And God said…”, Genesis 1; “By the word of the LORD the heavens were made,” Psalm 33:6), and Wisdom is pictured beside God at creation (Proverbs 8:22–31). Jewish writers before John said that Wisdom came to dwell in Israel. Greek philosophers, especially the Stoics, used logos for the rational order running through the universe, and Philo of Alexandria, a Jewish contemporary of Jesus, called the Logos God’s firstborn and the instrument of creation.",
          "John’s opening words, “In the beginning,” repeat the first words of Genesis. The prologue moves from creation to John the Baptist’s witness to the moment when “the Word became flesh and made His dwelling among us” (John 1:14)."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "John 1:1–18 is the fourth Gospel’s account of Christmas, told from eternity rather than from Bethlehem. “Made His dwelling” translates a verb meaning “pitched His tent,” recalling the tabernacle where God’s glory lived among Israel in the wilderness; so John adds, “We have seen His glory.” What Matthew and Luke tell as a birth, John tells as the eternal Word entering his own creation."
        ]
      }
    ],
    facts: [
      "The prologue is often read at Christmas services, including as the final reading of the traditional Service of Nine Lessons and Carols.",
      "Logos is never used again as a title in John’s Gospel after the prologue; it reappears in 1 John 1:1 and Revelation 19:13."
    ],
    connections: [
      { id: "john-baptist", label: "Sent to testify about the Light" },
      { id: "moses", label: "Law through Moses; grace through Christ" },
      { id: "law-of-moses", label: "Contrasted in John 1:17" }
    ],
    refs: ["John 1:1–18", "Genesis 1:1–3", "Proverbs 8:22–31", "1 John 1:1–3"],
    debated: "How far John drew on Greek philosophy, on Jewish Wisdom writings, or on the Aramaic paraphrases that speak of God’s “Word” (Memra) is debated. Grammarians also discuss “the Word was God,” where the Greek has no article before “God”; most take it to describe the Word’s nature, not to make him a lesser god."
  },
  {
    id: "exile",
    type: "thing",
    major: false,
    name: "The exile to Babylon",
    role: "Turning point of Matthew’s genealogy",
    aliases: ["exile to Babylon"],
    summary: "The deportation of Judah’s king and people to Babylon in the early 500s BC. Matthew builds his family tree of Jesus around it: fourteen generations to David, fourteen to the exile, fourteen to the Christ.",
    sections: [
      {
        h: "What it was",
        p: [
          "Nebuchadnezzar of Babylon took King Jeconiah (Jehoiachin) and Jerusalem’s leading families captive in 597 BC, and in 586 BC destroyed the city and Solomon’s temple. The line of [[david|David]] lost its throne. After Persia conquered Babylon in 539 BC, exiles began to return, among them Jeconiah’s grandson Zerubbabel, who appears in both Matthew’s and Luke’s genealogies."
        ]
      },
      {
        h: "Why it matters here",
        p: [
          "Matthew’s three sets of fourteen generations run from promise (Abraham) to kingdom (David), from kingdom to loss (the exile), and from loss to restoration in the Christ (Matthew 1:17). Many Jews of Jesus’ day felt that, though back in the land under foreign rule, the exile had not truly ended; Matthew presents Jesus, “son of David,” as the one who brings it to an end. Fourteen may also be a deliberate number: the Hebrew letters of David’s name add up to fourteen."
        ]
      }
    ],
    facts: [
      "To reach three fourteens Matthew leaves out some kings known from 1–2 Kings and 1–2 Chronicles, a common practice in ancient genealogies.",
      "Babylonian ration tablets found in Babylon name “Ya’u-kinu, king of the land of Yahudu,” that is, Jehoiachin, in captivity."
    ],
    connections: [
      { id: "david", label: "The dynasty that lost its throne" },
      { id: "abraham", label: "Where Matthew’s genealogy begins" },
      { id: "jeremiah", label: "Prophet of the exile" },
      { id: "ramah", label: "Where the captives were gathered" }
    ],
    refs: ["Matthew 1:11–17", "2 Kings 24:10–17", "2 Kings 25:8–12"]
  },
]);
