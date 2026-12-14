/*
 * Story: the Passion Week — a harmony of the four Gospels.
 *
 * Each story file adds one entry to window.STORIES. Fields:
 *   id, title, short, era, sub, blurb (library card), lede (story hero), colophon, start (first event for "side by side")
 *   absent: { g: "why this Gospel has nothing here" } (optional)
 *   days: the story's sections (kicker, label, theme, desc; short = label on the map and day bar; sep = gap before it in the day bar)
 *   pericopes: the events, in reading order. Each lists where it appears in each Gospel:
 *     mt / mk / lk / jn : reference string, e.g. "26:57, 59-68" or "15:18-27; 16:1-4"
 *                         ("," continues the same chapter, ";" starts a new chapter)
 *     weave: the order in which passages are read in "The Story" view, so that shared
 *            events are told once without repeating. Each entry is [gospel, ref, opts?].
 *            opts.start / opts.end trim the first / last verse to begin / end at that text.
 *            If omitted, the first listed Gospel's full passage is used.
 *     notes: short observations on how the accounts compare.
 *   range: per Gospel, the verses this story covers ([[ch, v], [ch, v]] spans) — checked by tools/check-harmony.mjs.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "passion",
  title: "The Passion Week",
  short: "Passion Week",
  era: "c. AD 30 · Jerusalem",
  order: 3,
  sub: "From Bethany to the empty tomb.",
  blurb: "Jesus' last week in Jerusalem, told by all four Gospels: the entry on a colt, the Last Supper, the trials, the cross, the empty tomb, and the days that followed.",
  lede: "Matthew, Mark, Luke, and John each tell of Jesus' final week — sometimes the same moments, often moments only one of them remembers. Here their accounts are woven into a single narrative, from the anointing at Bethany to the Ascension. Where the Gospels describe the same event, it is told once, drawing the distinctive details from each; a colored rule shows which Gospel every passage comes from.",
  colophon: "Section divisions were checked against Kurt Aland's <i>Synopsis of the Four Gospels</i> and A. T. Robertson's <i>Harmony of the Gospels</i>. The order of events follows a traditional harmony; where the Gospels arrange events differently, the notes explain. Some placements — the timing of the anointing, the Greeks seeking Jesus, the exact hour of each trial — are matters on which careful readers differ.",
  start: "triumphal-entry",
  range: { mt: [[[21, 1], [28, 20]]], mk: [[[11, 1], [16, 20]]], lk: [[[19, 28], [24, 53]]], jn: [[[11, 55], [21, 25]]] },

  days: [
    {
      id: "sat1", kicker: "Day 1", short: "Sat", label: "Saturday", theme: "Anointed at Bethany",
      desc: "Six days before the Passover, Jesus arrives at Bethany, the home of Lazarus, Martha, and Mary, just two miles from Jerusalem.",
    },
    {
      id: "sun1", kicker: "Day 2", short: "Sun", label: "Sunday", theme: "The King Enters Jerusalem",
      desc: "Jesus rides into the city on a colt as pilgrims crowd in for the feast. The day ends with a quiet look around the temple and a return to Bethany.",
    },
    {
      id: "mon", kicker: "Day 3", short: "Mon", label: "Monday", theme: "Fig Tree and Temple",
      desc: "On the way into the city Jesus curses a fruitless fig tree, then drives the merchants out of the temple courts.",
    },
    {
      id: "tue", kicker: "Day 4", short: "Tue", label: "Tuesday", theme: "Questions, Parables, and the End of the Age",
      desc: "The longest day of teaching in the Gospels. The religious leaders test Jesus with question after question; that evening on the Mount of Olives He speaks of the temple's fall and His return.",
    },
    {
      id: "wed", kicker: "Day 5", short: "Wed", label: "Wednesday", theme: "The Plot",
      desc: "“After two days the Passover is coming.” The Gospels record little of this day beyond the leaders' scheming and Judas' bargain.",
    },
    {
      id: "thu", kicker: "Day 6", short: "Thu", label: "Thursday", theme: "The Last Supper and Gethsemane",
      desc: "Jesus shares the Passover with the Twelve, washes their feet, gives the bread and the cup, speaks His farewell words, and prays in the garden before His arrest.",
    },
    {
      id: "fri", kicker: "Day 7", short: "Fri", label: "Friday", theme: "Trial, Cross, and Burial",
      desc: "Through the night and into the morning Jesus is tried before Annas, Caiaphas, the council, Pilate, and Herod. By nine in the morning He is crucified; by three He has died; by sundown He is in the tomb.",
    },
    {
      id: "sat2", kicker: "Day 8", short: "Sat", label: "Saturday", theme: "The Sabbath",
      desc: "The women rest according to the commandment. The authorities seal the tomb and set a guard.",
    },
    {
      id: "sun2", kicker: "Day 9", short: "Sun", label: "Sunday", theme: "He Is Risen",
      desc: "At dawn the women find the stone rolled away. Through the day the risen Jesus appears to Mary Magdalene, to the women, to two travelers on the Emmaus road, and in the evening to the disciples.",
    },
    {
      id: "later", kicker: "After the Resurrection", sep: true, short: "+8", label: "Eight Days Later", theme: "Thomas",
      desc: "A week after the resurrection, Jesus appears again to the disciples — this time with Thomas present.",
    },
    {
      id: "galilee", kicker: "After the Resurrection", short: "Galilee", label: "In Galilee", theme: "By the Sea and on the Mountain",
      desc: "As He promised, Jesus meets His disciples in Galilee: a breakfast by the sea, Peter's restoration, and the commission to make disciples of all nations.",
    },
    {
      id: "ascension", kicker: "After the Resurrection", short: "40th", label: "The Ascension", theme: "Forty Days Later",
      desc: "After appearing to His followers over forty days (Acts 1:3), Jesus leads them out near Bethany, blesses them, and is taken up into heaven.",
    },
  ],

  pericopes: [
    /* ───────────── SATURDAY ───────────── */
    {
      id: "passover-near", day: "sat1", title: "The Passover Draws Near",
      jn: "11:55-57",
    },
    {
      id: "anointing", day: "sat1", title: "Mary Anoints Jesus at Bethany",
      mt: "26:6-13", mk: "14:3-9", jn: "12:1-8",
      weave: [["jn", "12:1-6"], ["mk", "14:6-9"]],
      notes: [
        "John dates this dinner “six days before the Passover.” Matthew and Mark tell it later, just before Judas goes to the chief priests, likely placing it by theme: her extravagant devotion beside his betrayal.",
        "Matthew and Mark say the perfume was poured on Jesus' head; John says His feet. She may well have done both.",
        "Only John names the woman (Mary, sister of Lazarus) and the one who objected (Judas).",
        "Luke tells of a different anointing, earlier in Jesus' ministry (Luke 7:36–50).",
      ],
    },
    {
      id: "plot-lazarus", day: "sat1", title: "The Plot Against Lazarus",
      jn: "12:9-11",
    },

    /* ───────────── SUNDAY ───────────── */
    {
      id: "triumphal-entry", day: "sun1", title: "The Triumphal Entry",
      mt: "21:1-9", mk: "11:1-10", lk: "19:28-40", jn: "12:12-19",
      weave: [["mt", "21:1-9"], ["lk", "19:39-40"], ["jn", "12:16-19"]],
      notes: [
        "Only Matthew mentions two animals, a donkey and her colt, closely following Zechariah 9:9. Mark, Luke, and John mention only the colt Jesus rode.",
        "Only John mentions palm branches — the source of the name “Palm Sunday.” Mark has “leafy branches cut from the fields.”",
        "Only Luke records the Pharisees' objection and Jesus' reply about the stones crying out.",
      ],
    },
    {
      id: "weeps", day: "sun1", title: "Jesus Weeps Over Jerusalem",
      lk: "19:41-44",
    },
    {
      id: "who-is-this", day: "sun1", title: "“Who Is This?” — Jesus Enters the Temple",
      mt: "21:10-11", mk: "11:11",
      weave: [["mt", "21:10-11"], ["mk", "11:11"]],
      notes: [
        "Mark says that on Sunday Jesus only looked around the temple before returning to Bethany for the night; the cleansing came the next morning. Matthew moves straight from the entry to the cleansing, grouping events by subject.",
      ],
    },

    /* ───────────── MONDAY ───────────── */
    {
      id: "fig-cursed", day: "mon", title: "Jesus Curses the Fig Tree",
      mt: "21:18-19", mk: "11:12-14",
      weave: [["mk", "11:12-14"]],
      notes: [
        "Mark spreads the fig tree story over two mornings, with the temple cleansing in between — the barren tree pictures the fruitless temple. Matthew tells the whole story at once and says the tree withered immediately.",
      ],
    },
    {
      id: "temple-cleansed", day: "mon", title: "Jesus Cleanses the Temple",
      mt: "21:12-17", mk: "11:15-19", lk: "19:45-48",
      weave: [["mk", "11:15-17"], ["mt", "21:14-16"], ["lk", "19:47-48"], ["mt", "21:17"]],
      notes: [
        "Only Mark quotes Isaiah 56:7 in full — “a house of prayer for all the nations” — and adds that Jesus stopped people carrying goods through the courts.",
        "Only Matthew tells of the blind and lame healed in the temple and the children shouting “Hosanna.”",
        "John describes a temple cleansing at the start of Jesus' ministry (John 2:13–22). Many readers see two cleansings, one at the beginning and one at the end.",
      ],
    },
    {
      id: "greeks", day: "mon", title: "Some Greeks Seek Jesus",
      jn: "12:20-36",
      notes: ["John does not date this scene precisely; harmonies commonly place it early in the week, during Jesus' days of teaching in the temple."],
    },
    {
      id: "unbelief", day: "mon", title: "Belief and Unbelief",
      jn: "12:37-50",
    },

    /* ───────────── TUESDAY ───────────── */
    {
      id: "fig-withered", day: "tue", title: "The Withered Fig Tree",
      mt: "21:20-22", mk: "11:20-25",
      weave: [["mk", "11:20-25"]],
    },
    {
      id: "authority", day: "tue", title: "Jesus' Authority Challenged",
      mt: "21:23-27", mk: "11:27-33", lk: "20:1-8",
      weave: [["mt", "21:23-27"]],
    },
    {
      id: "two-sons", day: "tue", title: "The Parable of the Two Sons",
      mt: "21:28-32",
    },
    {
      id: "tenants", day: "tue", title: "The Parable of the Wicked Tenants",
      mt: "21:33-46", mk: "12:1-12", lk: "20:9-19",
      weave: [["mt", "21:33-46"]],
      notes: [
        "In Matthew the listeners themselves pronounce the verdict on the tenants; in Mark and Luke, Jesus does. In Luke the people respond, “May it never be!”",
      ],
    },
    {
      id: "wedding-banquet", day: "tue", title: "The Parable of the Wedding Banquet",
      mt: "22:1-14",
      notes: ["Luke records a similar parable of a great banquet, told earlier at a Pharisee's table (Luke 14:15–24)."],
    },
    {
      id: "caesar", day: "tue", title: "Paying Taxes to Caesar",
      mt: "22:15-22", mk: "12:13-17", lk: "20:20-26",
      weave: [["mt", "22:15-22"]],
    },
    {
      id: "sadducees", day: "tue", title: "The Sadducees and the Resurrection",
      mt: "22:23-33", mk: "12:18-27", lk: "20:27-40",
      weave: [["mt", "22:23-33"], ["lk", "20:39-40"]],
      notes: ["Only Luke adds that those raised are “sons of the resurrection” who can no longer die, being like the angels (20:35–36)."],
    },
    {
      id: "greatest-commandment", day: "tue", title: "The Greatest Commandment",
      mt: "22:34-40", mk: "12:28-34",
      weave: [["mk", "12:28-34"]],
      notes: [
        "Matthew presents the question as a test from a Pharisee lawyer; in Mark it comes from a scribe who agrees with Jesus and is told he is “not far from the kingdom of God.”",
        "Only Mark includes the opening words of the Shema: “Hear, O Israel, the Lord our God, the Lord is One.”",
      ],
    },
    {
      id: "davids-son", day: "tue", title: "Whose Son Is the Christ?",
      mt: "22:41-46", mk: "12:35-37", lk: "20:41-44",
      weave: [["mt", "22:41-46"]],
    },
    {
      id: "woes", day: "tue", title: "Jesus Denounces the Scribes and Pharisees",
      mt: "23:1-36", mk: "12:38-40", lk: "20:45-47",
      weave: [["mt", "23:1-36"]],
      notes: [
        "Mark and Luke record a brief warning against the scribes; Matthew gives a full discourse of seven woes.",
        "Matthew 23:14 is absent from the earliest manuscripts and is omitted from many modern translations.",
      ],
    },
    {
      id: "lament", day: "tue", title: "Jesus Laments Over Jerusalem",
      mt: "23:37-39",
      notes: ["Luke records nearly identical words spoken earlier, on the journey to Jerusalem (Luke 13:34–35)."],
    },
    {
      id: "widow", day: "tue", title: "The Widow's Offering",
      mk: "12:41-44", lk: "21:1-4",
      weave: [["mk", "12:41-44"]],
    },
    {
      id: "temple-foretold", day: "tue", title: "The Temple's Destruction Foretold",
      mt: "24:1-2", mk: "13:1-2", lk: "21:5-6",
      weave: [["mk", "13:1-2"]],
    },
    {
      id: "signs", day: "tue", title: "Signs of the End of the Age",
      mt: "24:3-14", mk: "13:3-13", lk: "21:7-19",
      weave: [["mk", "13:3-4"], ["mt", "24:4-8"], ["mk", "13:9-11"], ["mt", "24:9-14"]],
      notes: [
        "Only Mark names the four disciples who asked privately: Peter, James, John, and Andrew.",
        "Matthew frames the question as about “Your coming and the end of the age”; Mark and Luke ask only when the temple will fall.",
      ],
    },
    {
      id: "desolation", day: "tue", title: "The Abomination of Desolation",
      mt: "24:15-28", mk: "13:14-23", lk: "21:20-24",
      weave: [["mt", "24:15-21"], ["lk", "21:24"], ["mt", "24:22-28"]],
      notes: [
        "Where Matthew and Mark speak of “the abomination of desolation,” Luke speaks plainly of Jerusalem surrounded by armies — fulfilled when Rome besieged the city in AD 70.",
      ],
    },
    {
      id: "son-of-man", day: "tue", title: "The Coming of the Son of Man",
      mt: "24:29-31", mk: "13:24-27", lk: "21:25-28",
      weave: [["mt", "24:29-31"], ["lk", "21:28"]],
    },
    {
      id: "fig-lesson", day: "tue", title: "The Lesson of the Fig Tree",
      mt: "24:32-35", mk: "13:28-31", lk: "21:29-33",
      weave: [["mt", "24:32-35"]],
    },
    {
      id: "day-and-hour", day: "tue", title: "No One Knows the Day or Hour",
      mt: "24:36-44", mk: "13:32-37", lk: "21:34-36",
      weave: [["mt", "24:36-44"], ["mk", "13:33-37"], ["lk", "21:34-36"]],
    },
    {
      id: "faithful-servant", day: "tue", title: "The Faithful and Wise Servant",
      mt: "24:45-51",
    },
    {
      id: "ten-virgins", day: "tue", title: "The Parable of the Ten Virgins",
      mt: "25:1-13",
    },
    {
      id: "talents", day: "tue", title: "The Parable of the Talents",
      mt: "25:14-30",
      notes: ["Luke records a similar parable of the minas, told on the road just before the Triumphal Entry (Luke 19:11–27)."],
    },
    {
      id: "sheep-goats", day: "tue", title: "The Sheep and the Goats",
      mt: "25:31-46",
    },
    {
      id: "days-and-nights", day: "tue", title: "Days in the Temple, Nights on the Mount",
      lk: "21:37-38",
    },

    /* ───────────── WEDNESDAY ───────────── */
    {
      id: "plot", day: "wed", title: "The Plot to Kill Jesus",
      mt: "26:1-5", mk: "14:1-2", lk: "22:1-2",
      weave: [["mt", "26:1-5"]],
    },
    {
      id: "judas-bargain", day: "wed", title: "Judas Agrees to Betray Jesus",
      mt: "26:14-16", mk: "14:10-11", lk: "22:3-6",
      weave: [["lk", "22:3-4"], ["mt", "26:15"], ["lk", "22:6"]],
      notes: [
        "Only Matthew names the price: thirty pieces of silver (compare Zechariah 11:12).",
        "Only Luke says that Satan entered Judas.",
      ],
    },

    /* ───────────── THURSDAY ───────────── */
    {
      id: "preparation", day: "thu", title: "Preparing the Passover",
      mt: "26:17-19", mk: "14:12-16", lk: "22:7-13",
      weave: [["lk", "22:7-13"]],
      notes: ["Only Luke names the two disciples sent ahead: Peter and John."],
    },
    {
      id: "meal-begins", day: "thu", title: "The Passover Meal Begins",
      mt: "26:20", mk: "14:17", lk: "22:14-16",
      weave: [["lk", "22:14-16"]],
    },
    {
      id: "greatest", day: "thu", title: "Who Is the Greatest?",
      lk: "22:24-30",
      notes: ["Luke records this dispute after the bread and cup. Many harmonies place it as the meal began, before the foot washing — which may have been Jesus' answer to it."],
    },
    {
      id: "foot-washing", day: "thu", title: "Jesus Washes the Disciples' Feet",
      jn: "13:1-20",
    },
    {
      id: "betrayer", day: "thu", title: "“One of You Will Betray Me”",
      mt: "26:21-25", mk: "14:18-21", lk: "22:21-23", jn: "13:21-30",
      weave: [["jn", "13:21-22"], ["mt", "26:22-25"], ["jn", "13:23-30"]],
      notes: [
        "Luke places this announcement after the bread and the cup; Matthew, Mark, and John place it before.",
        "Only John describes the beloved disciple leaning back to ask, “Lord, who is it?” and Judas going out into the night.",
      ],
    },
    {
      id: "lords-supper", day: "thu", title: "The Lord's Supper",
      mt: "26:26-29", mk: "14:22-25", lk: "22:17-20",
      weave: [["lk", "22:17-19"], ["mt", "26:27-28"]],
      notes: [
        "Luke mentions two cups: one before the bread (22:17) and one after supper (22:20).",
        "Only Luke includes “Do this in remembrance of Me” — words Paul also records (1 Corinthians 11:23–26).",
        "Only Matthew adds that the blood of the covenant is poured out “for the forgiveness of sins.”",
        "John does not narrate the bread and cup, but devotes five chapters to what Jesus said at the table.",
      ],
    },
    {
      id: "new-commandment", day: "thu", title: "A New Commandment",
      jn: "13:31-35",
    },
    {
      id: "denial-foretold", day: "thu", title: "Peter's Denial Foretold",
      mt: "26:31-35", mk: "14:27-31", lk: "22:31-38", jn: "13:36-38",
      weave: [["jn", "13:36-38"], ["lk", "22:31-32"], ["mt", "26:31-33"], ["mt", "26:35"], ["lk", "22:35-38"]],
      notes: [
        "Luke and John set this warning at the supper table; Matthew and Mark tell it on the walk to the Mount of Olives. Jesus may have warned Peter more than once, or the writers placed one conversation differently.",
        "Only Mark says the rooster would crow twice — and in Mark's account of the denials it does (14:68, 72).",
        "Only Luke records “Simon, Simon, Satan has asked to sift you” and the exchange about the two swords.",
      ],
    },
    {
      id: "the-way", day: "thu", title: "The Way, the Truth, and the Life",
      jn: "14:1-14",
    },
    {
      id: "spirit-promised", day: "thu", title: "The Promise of the Holy Spirit",
      jn: "14:15-31",
    },
    {
      id: "vine", day: "thu", title: "The Vine and the Branches",
      jn: "15:1-17",
    },
    {
      id: "world-hates", day: "thu", title: "The World's Hatred",
      jn: "15:18-27; 16:1-4",
    },
    {
      id: "spirit-work", day: "thu", title: "The Work of the Holy Spirit",
      jn: "16:5-15",
    },
    {
      id: "grief-joy", day: "thu", title: "Grief Will Turn to Joy",
      jn: "16:16-33",
    },
    {
      id: "high-priestly-prayer", day: "thu", title: "Jesus Prays for His Disciples",
      jn: "17:1-26",
    },
    {
      id: "gethsemane", day: "thu", title: "Jesus Prays in Gethsemane",
      mt: "26:30, 36-46", mk: "14:26, 32-42", lk: "22:39-46", jn: "18:1",
      weave: [["mt", "26:30"], ["jn", "18:1"], ["mt", "26:36-39"], ["lk", "22:43-44"], ["mt", "26:40-46"]],
      notes: [
        "Only Matthew and Mark name the place, Gethsemane; only John calls it a garden, across the Kidron Valley.",
        "Only Mark preserves Jesus' Aramaic address to the Father: “Abba.”",
        "Only Luke mentions the strengthening angel and the sweat like drops of blood; these verses (22:43–44) are absent from some early manuscripts.",
      ],
    },
    {
      id: "arrest", day: "thu", title: "Betrayal and Arrest",
      mt: "26:47-56", mk: "14:43-52", lk: "22:47-53", jn: "18:2-12",
      weave: [
        ["jn", "18:2-3"], ["mk", "14:44-45"], ["lk", "22:48"], ["jn", "18:4-10"],
        ["lk", "22:51"], ["mt", "26:52-56"], ["jn", "18:12"], ["mk", "14:51-52"],
      ],
      notes: [
        "All four Gospels mention the ear being cut off. Only John names the swordsman (Peter) and the servant (Malchus); only Luke, the physician, records that Jesus healed the ear.",
        "Only Mark tells of the young man who fled naked — often thought to be Mark himself.",
      ],
    },

    /* ───────────── FRIDAY ───────────── */
    {
      id: "annas", day: "fri", title: "Jesus Before Annas",
      jn: "18:13-14, 19-24",
      notes: ["Only John records this preliminary hearing before Annas, the former high priest and father-in-law of Caiaphas."],
    },
    {
      id: "caiaphas", day: "fri", title: "Before Caiaphas and the Council",
      mt: "26:57, 59-68", mk: "14:53, 55-65", lk: "22:63-71",
      weave: [["mt", "26:57"], ["mt", "26:59-68"]],
      notes: [
        "Luke does not describe a night hearing. He tells of the guards mocking Jesus overnight, then sets the council's questioning at daybreak (22:66). Matthew and Mark tell it during the night and add a brief morning meeting (Matthew 27:1; Mark 15:1). The exchange is the same in all three: “Are You the Christ?”, the Son of Man at God's right hand, “Why do we need any more witnesses?”",
        "Asked if He is the Christ, Jesus answers in Mark with the plainest “I am”; in Matthew, “You have said it”; in Luke, “You say that I am.”",
      ],
    },
    {
      id: "peter-denies", day: "fri", title: "Peter Denies Jesus",
      mt: "26:58, 69-75", mk: "14:54, 66-72", lk: "22:54-62", jn: "18:15-18, 25-27",
      weave: [["jn", "18:15-18"], ["mt", "26:71-73"], ["jn", "18:26-27"], ["lk", "22:61-62"]],
      notes: [
        "All four Gospels record three denials, though they differ on who did the questioning; Luke notes about an hour passed between the second and third (22:59).",
        "Only Luke records that “the Lord turned and looked at Peter.”",
        "Only John mentions that a relative of Malchus recognized Peter from the garden.",
      ],
    },
    {
      id: "to-pilate", day: "fri", title: "Delivered to Pilate at Daybreak",
      mt: "27:1-2", mk: "15:1", lk: "23:1", jn: "18:28",
      weave: [["mt", "27:1"], ["jn", "18:28"]],
      notes: [
        "John notes the accusers would not enter the Praetorium so they could still eat the Passover — one of several details that have led to discussion of how John's timeline relates to the other Gospels'.",
      ],
    },
    {
      id: "judas-death", day: "fri", title: "Judas Hangs Himself",
      mt: "27:3-10",
      notes: ["Acts 1:18–19 gives another account of Judas' death and the “Field of Blood.”"],
    },
    {
      id: "pilate", day: "fri", title: "Jesus Before Pilate",
      mt: "27:11-14", mk: "15:2-5", lk: "23:2-5", jn: "18:29-38",
      weave: [["jn", "18:29-32"], ["lk", "23:2"], ["jn", "18:33-38"], ["mt", "27:12-14"], ["lk", "23:5"]],
      notes: [
        "Only Luke lists the three charges: subverting the nation, opposing taxes to Caesar, and claiming to be a king.",
        "Only John records the private conversation inside the Praetorium: “My kingdom is not of this world … What is truth?”",
      ],
    },
    {
      id: "herod", day: "fri", title: "Jesus Before Herod",
      lk: "23:6-12",
    },
    {
      id: "barabbas", day: "fri", title: "Jesus or Barabbas?",
      mt: "27:15-23", mk: "15:6-14", lk: "23:13-23", jn: "18:39-40",
      weave: [["lk", "23:13-16"], ["mt", "27:15-16"], ["mk", "15:7"], ["mt", "27:17-23"]],
      notes: [
        "Only Matthew tells of the message from Pilate's wife about her dream.",
        "Luke 23:17 is absent from the earliest manuscripts and is omitted from many modern translations.",
      ],
    },
    {
      id: "behold-the-man", day: "fri", title: "“Behold the Man!”",
      jn: "19:1-15",
      notes: ["Only John tells how Pilate had Jesus flogged and then presented Him to the crowd, still hoping to release Him."],
    },
    {
      id: "handed-over", day: "fri", title: "Pilate Hands Jesus Over",
      mt: "27:24-26", mk: "15:15", lk: "23:24-25", jn: "19:16",
      weave: [["mt", "27:24-25"], ["lk", "23:24-25"]],
      notes: ["Only Matthew records Pilate washing his hands before the crowd."],
    },
    {
      id: "soldiers-mock", day: "fri", title: "The Soldiers Mock Jesus",
      mt: "27:27-31", mk: "15:16-20",
      weave: [["mt", "27:27-31"]],
      notes: [
        "Matthew and Mark tell of this mockery after Pilate's sentence; John describes the crown of thorns and purple robe earlier, before the final verdict (19:2–3). It may be the same mockery told at a different point, or the soldiers' abuse may have gone on through the morning.",
      ],
    },
    {
      id: "via-dolorosa", day: "fri", title: "The Road to Golgotha",
      mt: "27:32", mk: "15:21", lk: "23:26-32", jn: "19:17",
      weave: [["mk", "15:21"], ["lk", "23:27-32"]],
      notes: [
        "John says Jesus went out carrying His own cross; the other three tell how Simon of Cyrene was compelled to carry it.",
        "Only Mark names Simon's sons, Alexander and Rufus — apparently known to Mark's first readers (compare Romans 16:13).",
        "Only Luke records Jesus' words to the daughters of Jerusalem.",
      ],
    },
    {
      id: "crucifixion", day: "fri", title: "The Crucifixion",
      mt: "27:33-38", mk: "15:22-28", lk: "23:33-34", jn: "19:18-24",
      weave: [["mk", "15:22-23"], ["lk", "23:33-34"], ["mk", "15:25"], ["jn", "19:19-22"], ["mt", "27:36"]],
      notes: [
        "The inscription in each Gospel — Matthew: “This is Jesus, the King of the Jews.” Mark: “The King of the Jews.” Luke: “This is the King of the Jews” (23:38). John: “Jesus of Nazareth, the King of the Jews,” written in Hebrew, Latin, and Greek. Each records the essential charge.",
        "Only Luke records the prayer, “Father, forgive them, for they do not know what they are doing.”",
        "Mark 15:28 is absent from the earliest manuscripts and is omitted from many modern translations.",
      ],
    },
    {
      id: "mother", day: "fri", title: "“Woman, Here Is Your Son”",
      jn: "19:25-27",
    },
    {
      id: "mocked-on-cross", day: "fri", title: "Mocked on the Cross",
      mt: "27:39-43", mk: "15:29-32", lk: "23:35-38",
      weave: [["mt", "27:39-43"], ["lk", "23:36-37"]],
    },
    {
      id: "thief", day: "fri", title: "The Two Criminals",
      mt: "27:44", lk: "23:39-43",
      weave: [["mt", "27:44"], ["lk", "23:39-43"]],
      notes: ["Matthew and Mark (15:32) say both criminals insulted Jesus; Luke tells how one of them changed his mind."],
    },
    {
      id: "death", day: "fri", title: "The Death of Jesus",
      mt: "27:45-50", mk: "15:33-37", lk: "23:44-46", jn: "19:28-30",
      weave: [
        ["mt", "27:45-47"], ["jn", "19:28-29"], ["mt", "27:49"],
        ["jn", "19:30", { end: "“It is finished.”" }], ["lk", "23:46"],
      ],
      notes: [
        "Each Gospel preserves different words from the cross. Matthew and Mark: “My God, My God, why have You forsaken Me?” John: “I am thirsty” and “It is finished.” Luke: “Father, into Your hands I commit My spirit.”",
      ],
    },
    {
      id: "after-death", day: "fri", title: "The Veil Torn; The Centurion's Confession",
      mt: "27:51-56", mk: "15:38-41", lk: "23:47-49",
      weave: [["mt", "27:51-54"], ["lk", "23:48"], ["mk", "15:40-41"]],
      notes: [
        "In Matthew and Mark the centurion says, “Truly this was the Son of God”; in Luke, “Surely this was a righteous man.”",
        "Only Matthew records the earthquake and the holy ones raised from their tombs.",
      ],
    },
    {
      id: "side-pierced", day: "fri", title: "His Side Is Pierced",
      jn: "19:31-37",
    },
    {
      id: "burial", day: "fri", title: "The Burial of Jesus",
      mt: "27:57-61", mk: "15:42-47", lk: "23:50-56", jn: "19:38-42",
      weave: [
        ["mk", "15:42-45"], ["jn", "19:39-42"], ["mt", "27:60", { start: "Then he rolled" }],
        ["mt", "27:61"], ["lk", "23:56"],
      ],
      notes: [
        "Only John mentions Nicodemus, who brought about seventy-five pounds of myrrh and aloes.",
        "Only Mark records Pilate's surprise that Jesus had already died, and his confirmation from the centurion.",
      ],
    },

    /* ───────────── SATURDAY ───────────── */
    {
      id: "guard", day: "sat2", title: "The Guard at the Tomb",
      mt: "27:62-66",
    },

    /* ───────────── SUNDAY ───────────── */
    {
      id: "empty-tomb", day: "sun2", title: "The Empty Tomb",
      mt: "28:1-8", mk: "16:1-8", lk: "24:1-11", jn: "20:1",
      weave: [
        ["mk", "16:1-4"], ["mt", "28:2-4"], ["lk", "24:3-7"], ["mk", "16:7"],
        ["lk", "24:8"], ["mt", "28:8"], ["lk", "24:9-11"],
      ],
      notes: [
        "Matthew and Mark mention one angel (Mark: “a young man dressed in a white robe”); Luke and John mention two.",
        "The Gospels name different women; together they include Mary Magdalene, Mary the mother of James, Salome, and Joanna. John focuses on Mary Magdalene alone.",
      ],
    },
    {
      id: "peter-john-run", day: "sun2", title: "Peter and John Run to the Tomb",
      lk: "24:12", jn: "20:2-10",
      weave: [["jn", "20:2-10"]],
    },
    {
      id: "mary-magdalene", day: "sun2", title: "Jesus Appears to Mary Magdalene",
      mk: "16:9-11", jn: "20:11-18",
      weave: [["jn", "20:11-18"]],
      notes: ["Mark 16:9–20 does not appear in the earliest manuscripts; many scholars regard it as a later summary of the resurrection appearances."],
    },
    {
      id: "women-meet", day: "sun2", title: "Jesus Meets the Women",
      mt: "28:9-10",
    },
    {
      id: "guards-report", day: "sun2", title: "The Guards' Report",
      mt: "28:11-15",
    },
    {
      id: "emmaus", day: "sun2", title: "On the Road to Emmaus",
      mk: "16:12-13", lk: "24:13-35",
      weave: [["lk", "24:13-35"]],
    },
    {
      id: "to-disciples", day: "sun2", title: "Jesus Appears to the Disciples",
      mk: "16:14", lk: "24:36-43", jn: "20:19-23",
      weave: [["jn", "20:19"], ["lk", "24:37-43"], ["jn", "20:21-23"]],
      notes: ["Only Luke records Jesus eating broiled fish to show He was not a spirit; only John records Him breathing on the disciples: “Receive the Holy Spirit.”"],
    },

    /* ───────────── EIGHT DAYS LATER ───────────── */
    {
      id: "thomas", day: "later", title: "Jesus and Thomas",
      jn: "20:24-29",
    },
    {
      id: "johns-purpose", day: "later", title: "That You May Believe",
      jn: "20:30-31",
    },

    /* ───────────── GALILEE ───────────── */
    {
      id: "breakfast", day: "galilee", title: "Breakfast by the Sea",
      jn: "21:1-14",
    },
    {
      id: "peter-restored", day: "galilee", title: "“Do You Love Me?”",
      jn: "21:15-19",
    },
    {
      id: "beloved-disciple", day: "galilee", title: "The Beloved Disciple",
      jn: "21:20-25",
    },
    {
      id: "great-commission", day: "galilee", title: "The Great Commission",
      mt: "28:16-20", mk: "16:15-18",
      weave: [["mt", "28:16-20"]],
    },

    /* ───────────── ASCENSION ───────────── */
    {
      id: "you-are-witnesses", day: "ascension", title: "“You Are Witnesses”",
      lk: "24:44-49",
      notes: ["Luke compresses the forty days into a single chapter; in Acts 1 he describes this final teaching and the ascension in more detail."],
    },
    {
      id: "ascension", day: "ascension", title: "The Ascension",
      mk: "16:19-20", lk: "24:50-53",
      weave: [["lk", "24:50-53"], ["mk", "16:20"]],
    },
  ],
}]);
