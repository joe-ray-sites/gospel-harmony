/*
 * Story: the birth and childhood of Jesus — Matthew 1–2, Luke 1–2 (with Luke's genealogy, 3:23–38) and John's prologue.
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "birth",
  title: "The Birth of Jesus",
  short: "Birth & Childhood",
  era: "c. 7 BC – AD 8 · Bethlehem & Nazareth",
  act: "beginnings",
  order: 10,
  sub: "From the promise to the boy in the temple.",
  blurb: "Angels and dreams, a census and a manger, shepherds and magi, a flight to Egypt, and a twelve-year-old in his Father's house. Only Matthew and Luke tell it, and each tells it differently.",
  lede: "Mark opens with Jesus already grown, and John reaches back before time began. Only Matthew and Luke tell of His birth, and they rarely tell the same moments: Luke follows Mary, Zechariah and the shepherds; Matthew follows Joseph, the magi and King Herod. Woven together, they run from an old priest in the temple to a boy of twelve in the same courts, and then fall silent for eighteen years.",
  colophon: "Section divisions were checked against Kurt Aland's <i>Synopsis of the Four Gospels</i> and A. T. Robertson's <i>Harmony of the Gospels</i>. Matthew and Luke share almost no events here, so their order is a reconstruction: most harmonies, as here, place the magi and the flight to Egypt after the presentation in the temple. The dates are approximate; Herod the Great died in 4 BC, so Jesus was born a few years before it.",
  start: "genealogy",
  absent: { mk: "Mark starts with Jesus as an adult" },
  range: { mt: [[[1, 1], [2, 23]]], lk: [[[1, 1], [2, 52]], [[3, 23], [3, 38]]], jn: [[[1, 1], [1, 18]]] },

  days: [
    {
      id: "prologue", kicker: "Prologue", short: "Beginnings", label: "In the Beginning", theme: "Three Ways to Begin",
      desc: "Luke begins as a historian, with a preface on his sources. John begins before creation, with the Word. Matthew begins with a family tree, and Luke places his own beside Jesus' baptism.",
    },
    {
      id: "promises", kicker: "Part One", short: "Promises", label: "Two Promises", theme: "Gabriel Brings News",
      desc: "In the last years of Herod the Great, the angel Gabriel appears twice: to an old priest in the temple, and six months later to a young woman in Nazareth.",
    },
    {
      id: "john", kicker: "Part Two", short: "John", label: "A Prophet Is Born", theme: "The Forerunner",
      desc: "Elizabeth's son is born and named John. His father, silent for nine months, breaks into a song of praise.",
    },
    {
      id: "nativity", kicker: "Part Three", short: "Birth", label: "The Birth of Jesus", theme: "In the Town of David",
      desc: "Joseph learns the truth in a dream. A Roman census takes him and Mary to Bethlehem, where the child is born and laid in a manger, and shepherds come to see.",
    },
    {
      id: "temple", kicker: "Part Four", short: "Temple", label: "Presented in the Temple", theme: "Simeon and Anna",
      desc: "On the eighth day the child is named. After forty days He is brought to the temple, where two elderly worshipers, Simeon and Anna, recognize Him.",
    },
    {
      id: "exile", kicker: "Part Five", short: "Magi", label: "Magi and Exile", theme: "A Star and a Tyrant",
      desc: "Magi from the east follow a star to Jerusalem and then to Bethlehem. Warned in a dream, Joseph takes the family to Egypt as Herod's soldiers kill Bethlehem's boys.",
    },
    {
      id: "nazareth", kicker: "Part Six", short: "Nazareth", label: "Growing Up in Nazareth", theme: "The Hidden Years",
      desc: "After Herod dies the family settles in Nazareth in Galilee. At twelve Jesus stays behind in the temple; then the Gospels say almost nothing for eighteen years.",
    },
  ],

  pericopes: [
    /* ───────────── PROLOGUE ───────────── */
    {
      id: "luke-preface", day: "prologue", title: "Luke Explains Why He Writes",
      lk: "1:1-4",
      notes: [
        "Luke is the only Gospel writer to speak in the first person about his method: he consulted eyewitnesses and investigated everything carefully. “Theophilus” means “friend of God”; he may have been Luke's patron.",
      ],
    },
    {
      id: "the-word", day: "prologue", title: "The Word Became Flesh",
      jn: "1:1-18",
      notes: [
        "John tells no birth story. He opens instead with the Word who was with God “in the beginning” and “became flesh and made His dwelling among us,” deliberately echoing Genesis 1.",
        "John the Baptist appears even here (verses 6–8 and 15), as the witness sent ahead of the light.",
      ],
    },
    {
      id: "genealogy", day: "prologue", title: "The Genealogy of Jesus",
      mt: "1:1-17", lk: "3:23-38",
      weave: [["mt", "1:1-17"], ["lk", "3:23-38"]],
      notes: [
        "Matthew traces the line forward from Abraham, in three sets of fourteen generations, through King David and Solomon. Luke traces it backward from Jesus all the way to Adam, “the son of God,” through David's son Nathan.",
        "From David to Joseph the two lists name different men. A common explanation is that one follows Joseph's line and the other Mary's; another is that one records legal heirs and the other natural descent. Neither Gospel explains.",
        "Matthew names four women besides Mary: Tamar, Rahab, Ruth, and “Uriah's wife” (Bathsheba). Most were outsiders to Israel, and each has an irregular story of her own.",
        "Luke places his genealogy after Jesus' baptism (Luke 3:23), at the start of His ministry. It is shown here beside Matthew's so the two can be compared.",
      ],
    },

    /* ───────────── PROMISES ───────────── */
    {
      id: "zechariah", day: "promises", title: "An Angel Appears to Zechariah",
      lk: "1:5-25",
      notes: [
        "Zechariah was one of several thousand priests, organized in 24 divisions that each served in the temple for a week at a time. Burning the incense in the sanctuary was assigned by lot; a priest could do it at most once in his life, and many never did.",
      ],
    },
    {
      id: "annunciation", day: "promises", title: "Gabriel Comes to Mary",
      lk: "1:26-38",
      notes: [
        "Luke tells the announcement from Mary's side; Matthew (1:18–25) tells it from Joseph's. The two angel visits mirror each other: both are told the child is from the Holy Spirit and both are given the name Jesus.",
      ],
    },
    {
      id: "visitation", day: "promises", title: "Mary Visits Elizabeth",
      lk: "1:39-45",
      notes: [
        "The “town in the hill country of Judah” is not named. Since Byzantine times tradition has placed it at Ein Karem, about 6 km west of Jerusalem.",
      ],
    },
    {
      id: "magnificat", day: "promises", title: "Mary's Song",
      lk: "1:46-56",
      notes: [
        "Known as the Magnificat, from its first word in Latin. It closely follows Hannah's prayer in 1 Samuel 2 and is woven from phrases of the Psalms and the Prophets.",
        "Mary stays about three months, until around the time John is born, and then returns home to Nazareth.",
      ],
    },

    /* ───────────── JOHN ───────────── */
    {
      id: "birth-of-john", day: "john", title: "The Birth of John the Baptist",
      lk: "1:57-66",
    },
    {
      id: "benedictus", day: "john", title: "Zechariah's Song",
      lk: "1:67-80",
      notes: [
        "Known as the Benedictus, from its first word in Latin. The first half blesses God for raising up a savior from David's house; the second turns to the infant John, “prophet of the Most High.”",
        "Verse 80 leaps ahead some thirty years: John grows up in the wilderness until he begins to preach.",
      ],
    },

    /* ───────────── NATIVITY ───────────── */
    {
      id: "joseph-dream", day: "nativity", title: "An Angel Appears to Joseph",
      mt: "1:18-25",
      notes: [
        "A Jewish betrothal was a binding contract that could only be ended by divorce, though the couple did not yet live together. Joseph, “a righteous man,” planned to end it quietly.",
        "Matthew quotes Isaiah 7:14, “The virgin will be with child… and they will call Him Immanuel,” the first of five Old Testament prophecies he quotes in his first two chapters.",
        "Verse 25 reaches past the birth itself, which Luke tells in detail (Luke 2:1–7).",
      ],
    },
    {
      id: "born-in-bethlehem", day: "nativity", title: "Jesus Is Born in Bethlehem",
      lk: "2:1-7",
      notes: [
        "Luke dates the birth by a census under Caesar Augustus while Quirinius governed Syria. Quirinius' well-known census was in AD 6, about ten years after Herod's death; how Luke's dating fits is one of the most debated questions in the Gospels.",
        "The “inn” (Greek kataluma) is the same word used for the “guest room” of the Last Supper (Luke 22:11). Many scholars think Luke means a family guest room that was full, so the baby was laid where the animals were kept.",
      ],
    },
    {
      id: "shepherds", day: "nativity", title: "The Shepherds and the Angels",
      lk: "2:8-20",
    },

    /* ───────────── TEMPLE ───────────── */
    {
      id: "named", day: "temple", title: "Jesus Is Circumcised and Named",
      lk: "2:21",
      notes: [
        "Matthew records the naming too, without the ceremony: Joseph “gave Him the name Jesus” (Matthew 1:25). The name, Yeshua in Hebrew, means “the LORD saves.”",
      ],
    },
    {
      id: "presentation", day: "temple", title: "Simeon and Anna Meet the Child in the Temple",
      lk: "2:22-38",
      notes: [
        "Two laws met here: a mother's purification forty days after a son's birth (Leviticus 12), and the dedication of a firstborn son to the Lord (Exodus 13). The offering of two birds was the one allowed to families who could not afford a lamb.",
        "Simeon's words, beginning “Now, Lord, You may dismiss Your servant in peace,” are known as the Nunc Dimittis. Anna, a widow of great age, is one of only a handful of women the New Testament calls a prophetess.",
      ],
    },

    /* ───────────── MAGI & EXILE ───────────── */
    {
      id: "magi", day: "exile", title: "The Magi Visit the Child",
      mt: "2:1-12",
      notes: [
        "Matthew never says there were three magi; the number comes from the three gifts. By the time they arrive the family is in a “house,” and Herod's order to kill boys “two years old and under” suggests Jesus may have been as old as one or two.",
        "Most harmonies place the magi after the presentation in the temple, since a family warned to flee would hardly have taken the child to Jerusalem afterward. Luke 2:39 moves straight from the temple to Nazareth without mentioning these events.",
      ],
    },
    {
      id: "flight", day: "exile", title: "The Flight to Egypt",
      mt: "2:13-15",
      notes: [
        "Egypt lay outside Herod's reach and held large Jewish communities, especially in Alexandria. Matthew sees Hosea 11:1, “Out of Egypt I called My Son,” fulfilled: Israel's story of exodus repeated in one child.",
      ],
    },
    {
      id: "massacre", day: "exile", title: "Herod Kills the Boys of Bethlehem",
      mt: "2:16-18",
      notes: [
        "No other ancient source mentions this massacre. Bethlehem was a small village, so the boys under two may have numbered no more than a dozen or two. The act fits what Josephus records of Herod, who executed his wife and three of his own sons.",
      ],
    },

    /* ───────────── NAZARETH ───────────── */
    {
      id: "return", day: "nazareth", title: "The Return to Nazareth",
      mt: "2:19-23", lk: "2:39",
      weave: [["mt", "2:19-23"]],
      notes: [
        "Herod died in 4 BC. His kingdom was divided among three sons: Archelaus in Judea, Antipas in Galilee, and Philip in the northeast. Archelaus was so brutal that Rome removed him in AD 6, so Joseph avoided Judea.",
        "Matthew suggests Joseph first meant to return to Judea; Luke simply says the family “returned to Galilee, to their own town of Nazareth.” Luke 2:39 is left out of the woven story because Matthew tells the same return.",
      ],
    },
    {
      id: "childhood", day: "nazareth", title: "The Child Grows Up in Nazareth",
      lk: "2:40",
    },
    {
      id: "boy-in-temple", day: "nazareth", title: "The Boy Jesus in the Temple",
      lk: "2:41-50",
      notes: [
        "At twelve a Jewish boy was nearing adult responsibility for the Law. Pilgrims traveled in large groups of family and neighbors, which is why Mary and Joseph could go a day's journey before missing Him.",
        "“I had to be in My Father's house” are the first words of Jesus recorded in any Gospel.",
      ],
    },
    {
      id: "silent-years", day: "nazareth", title: "The Years at Nazareth",
      lk: "2:51-52",
      notes: [
        "This is all the Gospels say about the next eighteen years. When the story resumes, Jesus is “about thirty years old” (Luke 3:23) and comes to John at the Jordan to be baptized. Mark 6:3 calls Him “the carpenter”; Matthew 13:55, “the carpenter's son.”",
      ],
    },
  ],
}]);
