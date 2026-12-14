/*
 * Story: The Road to Jerusalem — the later Perean ministry, from the Jordan to Jericho, including the raising of Lazarus.
 * Follows A. T. Robertson's Harmony, sections 112–127 (checked against Aland's Synopsis).
 * Format: see data/stories/passion.js.
 */
window.STORIES = (window.STORIES || []).concat([{
  id: "road",
  title: "The Road to Jerusalem",
  short: "Road",
  era: "c. AD 29–30 · Perea, Judea & Jericho",
  act: "ministry",
  order: 80,
  sub: "From beyond the Jordan, by way of Bethany, up through Jericho.",
  blurb: "In the last months before His death, Jesus teaches in the villages east of the Jordan and tells some of His best-loved parables: the great banquet, the lost sheep, the prodigal son, the rich man and Lazarus. He raises Lazarus at Bethany, the council resolves to kill Him, and He sets His face for the last time toward Jerusalem by way of Jericho.",
  lede: "Driven out of Jerusalem in the winter, Jesus goes back across the Jordan to where John had baptized, and the crowds follow Him there. Luke fills these months with teaching on the move — at a Pharisee's table, among tax collectors and sinners, on the road — and with parables found nowhere else: a son who comes home, a beggar at a rich man's gate, a tax collector who will not lift his eyes. John tells of a friend who is dying in Bethany, and of a raising that seals the council's decision. Then all four Gospels converge on the road up from Jericho, where a blind beggar calls Jesus the Son of David.",
  colophon: "Section divisions follow A. T. Robertson's <i>Harmony of the Gospels</i> (sections 112–127), checked against Kurt Aland's <i>Synopsis of the Four Gospels</i>. Most of this story comes from Luke's long “travel narrative” (9:51–19:27), which is framed as a single journey to Jerusalem but gives few markers of place or time; how its material should be arranged is much debated. Robertson places the raising of Lazarus and the retreat to Ephraim (John 11) within it, between Luke 17:10 and 17:11, and reads Luke 17:11 as the start of a final journey along the border of Samaria and Galilee and down through Perea, where Mark and Matthew rejoin the story. That arrangement is a reasonable reconstruction, not something the Gospels themselves state. Dates are approximate.",
  start: "prodigal-son",
  range: {
    mt: [[[19, 1], [20, 34]]],
    mk: [[[10, 1], [10, 52]]],
    lk: [[[13, 22], [19, 27]]],
    jn: [[[10, 40], [11, 54]]],
  },

  days: [
    {
      id: "perea", kicker: "Part One", short: "Perea", label: "Beyond the Jordan", theme: "Teaching on the Way",
      desc: "Jesus withdraws from Jerusalem to the place across the Jordan where John had baptized. He teaches in the towns and villages as He goes, and is warned that Herod Antipas wants Him dead.",
    },
    {
      id: "table", kicker: "Part Two", short: "The Table", label: "At the Pharisee's Table", theme: "Banquets and the Cost of Following",
      desc: "Over a Sabbath meal Jesus heals a man and talks about seats of honor, guest lists, and a great banquet whose invited guests refuse to come. Then He turns to the crowds and tells them to count the cost.",
    },
    {
      id: "lost-found", kicker: "Part Three", short: "Lost & Found", label: "Lost and Found", theme: "Parables of Grace and of Money",
      desc: "When the Pharisees grumble that Jesus welcomes sinners, He answers with a lost sheep, a lost coin, and a lost son. Then come stories about money and what it reveals: a shrewd manager, and a rich man who never noticed the beggar at his gate.",
    },
    {
      id: "bethany", kicker: "Part Four", short: "Bethany", label: "The Resurrection and the Life", theme: "The Raising of Lazarus",
      desc: "Word comes that Lazarus is ill. Jesus waits, then goes to Bethany, two miles from Jerusalem, and calls a man four days dead out of his tomb. The council meets and decides that He must die.",
    },
    {
      id: "last-journey", kicker: "Part Five", short: "Last Journey", label: "The Last Journey Begins", theme: "Faith, Prayer, and the Kingdom",
      desc: "Along the border of Samaria and Galilee ten lepers are healed. Jesus speaks of the coming of the kingdom, tells two parables about prayer, answers a test question on divorce, and blesses the children.",
    },
    {
      id: "jericho-road", kicker: "Part Six", short: "Jericho", label: "Up Through Jericho", theme: "The First Will Be Last",
      desc: "A rich man walks away sad. Jesus tells of laborers paid alike, foretells His death a third time, and answers James and John's request for the best seats. At Jericho a blind man receives his sight and a tax collector his salvation.",
    },
  ],

  pericopes: [
    /* ───────────── BEYOND THE JORDAN ───────────── */
    {
      id: "across-the-jordan", day: "perea", title: "Back Across the Jordan",
      jn: "10:40-42",
      notes: [
        "After the Feast of Dedication (c. December AD 29), Jesus leaves Jerusalem for the place where John had first baptized — “Bethany beyond the Jordan” (John 1:28). Its location is uncertain; the traditional site is at Wadi al-Kharrar, on the east bank opposite Jericho.",
        "The region east of the Jordan was called Perea (“the land beyond”). Like Galilee it was ruled by Herod Antipas, so Jesus is out of reach of the Jerusalem authorities here.",
        "The people's verdict is a last tribute to John: he did no miracles, but everything he said about Jesus was true.",
      ],
    },
    {
      id: "narrow-door", day: "perea", title: "The Narrow Door",
      lk: "13:22-30",
      notes: [
        "Luke reminds the reader that Jesus is still “making His way toward Jerusalem” (9:51; 13:22; 17:11). The travel narrative is built around this journey, though its stages are hard to trace.",
        "Asked whether only a few will be saved, Jesus does not give a number. He turns the question back: “Make every effort to enter through the narrow door.” Matthew has a similar saying about a narrow gate in the Sermon on the Mount (7:13–14).",
        "People will come from east and west, north and south to recline at the feast in the kingdom, while some who ate with Jesus are shut out. Matthew has the saying after the centurion's faith (8:11–12).",
      ],
    },
    {
      id: "that-fox", day: "perea", title: "“Go Tell That Fox”",
      lk: "13:31-35",
      notes: [
        "Herod Antipas had already executed John the Baptist. Whether the Pharisees who warn Jesus are friendly or are trying to frighten Him out of Herod's territory, Luke does not say.",
        "The fox was proverbially crafty. Some scholars also note that in Jewish idiom a fox could stand for an insignificant person, in contrast to a lion. Either way it is a pointed name for a king.",
        "“It is not admissible for a prophet to perish outside of Jerusalem” is irony: Jerusalem, not Herod, will be the place of His death.",
        "Matthew places the lament “O Jerusalem, Jerusalem” in the temple in the last week (23:37–39). Jesus may have said it more than once, or one of the evangelists has placed it by theme.",
      ],
    },

    /* ───────────── AT THE PHARISEE'S TABLE ───────────── */
    {
      id: "dropsy", day: "table", title: "A Man with Dropsy",
      lk: "14:1-6",
      notes: [
        "Dropsy is an old name for edema, a swelling caused by fluid in the body's tissues — a symptom of heart, liver, or kidney disease.",
        "This is the last of several Sabbath controversies in Luke (6:1–11; 13:10–17). Again Jesus argues from ordinary mercy: no one leaves a son or an ox in a pit until the Sabbath is over. Some manuscripts read “donkey or ox.”",
        "Sabbath meals were prepared the day before, and inviting guests after the synagogue service was a common custom.",
      ],
    },
    {
      id: "places-of-honor", day: "table", title: "The Lowest Seat",
      lk: "14:7-14",
      notes: [
        "At a formal meal guests reclined on couches around the table, and places nearer the host carried more honor. Jesus' advice echoes Proverbs 25:6–7: better to be told “Come up here” than to be sent down.",
        "To the host He says: invite those who cannot invite you back — “the poor, the crippled, the lame, and the blind,” the same list that fills the hall in the parable that follows.",
      ],
    },
    {
      id: "great-banquet", day: "table", title: "The Great Banquet",
      lk: "14:15-24",
      notes: [
        "A guest's pious remark about the feast in the kingdom of God prompts the parable. Those who assume they will be there are the ones who refuse to come.",
        "Guests were invited in advance and then summoned when the meal was ready (compare Esther 6:14). To refuse the second call, after accepting the first, was an insult to the host.",
        "Matthew's parable of the wedding banquet (22:1–14), told in Jerusalem, is similar but differs in many details. Whether they are two parables or one adapted is debated.",
        "“Compel them to come in” means urgent persuasion of the poor and the outsiders. Augustine later used the phrase to defend forcing heretics back into the church — a use far from its meaning here.",
      ],
    },
    {
      id: "count-the-cost", day: "table", title: "Counting the Cost",
      lk: "14:25-35",
      notes: [
        "“Hate” father and mother is a Semitic way of saying “love less by comparison,” as Matthew's parallel puts it: “Anyone who loves his father or mother more than Me” (10:37).",
        "A man building a tower and a king going to war both sit down first to count the cost. Jesus wants followers who know what they are undertaking, not a crowd swept along.",
        "Salt can “lose its saltiness”: the salt of the region was gathered from the Dead Sea and mixed with other minerals, and the salt itself could be leached away, leaving the rest. Matthew and Mark have the saying elsewhere (Matthew 5:13; Mark 9:50).",
      ],
    },

    /* ───────────── LOST AND FOUND ───────────── */
    {
      id: "lost-sheep-coin", day: "lost-found", title: "The Lost Sheep and the Lost Coin",
      lk: "15:1-10",
      notes: [
        "The setting explains all three parables of Luke 15: the Pharisees and scribes grumble, “This man welcomes sinners and eats with them.” Sharing a meal implied acceptance.",
        "A hundred sheep was a modest flock. Matthew uses the lost sheep in another setting, about caring for “these little ones” (18:12–14).",
        "The coin is a drachma, a Greek silver coin worth about a day's wage. Some suggest it came from a string of coins worn as a dowry, but the text does not say so. A one-room house with small windows would have been dark; she needs a lamp.",
      ],
    },
    {
      id: "prodigal-son", day: "lost-found", title: "The Lost Son",
      lk: "15:11-32",
      notes: [
        "Under the Law the firstborn received a double share (Deuteronomy 21:17), so the younger of two sons would inherit a third. To ask for it while his father was alive was highly unusual; many commentators take it as a deep insult, though how strongly a first-century hearer would have felt this is debated.",
        "Feeding pigs, animals unclean under the Law (Leviticus 11:7), in a far country among Gentiles is as low as a Jewish son could fall. The “pods” were probably carob pods, used as animal fodder.",
        "The father runs, embraces him, and gives him the best robe, a ring, and sandals — marks of a son, not a hired servant — before the son can finish his speech.",
        "The parable ends with the elder brother outside, and the father pleading with him. Jesus does not say whether he went in; the Pharisees listening are left to finish the story.",
      ],
    },
    {
      id: "shrewd-manager", day: "lost-found", title: "The Shrewd Manager",
      lk: "16:1-13",
      notes: [
        "A manager ran a wealthy man's estate and could make contracts in his name. Facing dismissal, this one reduces the tenants' debts — a hundred measures of oil to fifty, a hundred of wheat to eighty — so that they will owe him a favor.",
        "Whether he was simply cheating his master, or cutting his own commission or a hidden interest charge, is debated. In verse 8 it is “the master” in the story who praises his shrewdness, not his honesty.",
        "The word translated “money” and “worldly wealth” is <i>mammon</i>, an Aramaic term for wealth and possessions. Jesus treats it almost as a rival master: “You cannot serve both God and money.”",
      ],
    },
    {
      id: "lovers-of-money", day: "lost-found", title: "The Law and the Kingdom",
      lk: "16:14-18",
      notes: [
        "Luke calls the Pharisees who scoff “lovers of money” — a link between the parable before and the one after.",
        "These sayings appear in different settings in Matthew: the Law and the Prophets until John (11:12–13), not a stroke of the Law failing (5:18), and divorce and remarriage (5:32; 19:9).",
      ],
    },
    {
      id: "rich-man-lazarus", day: "lost-found", title: "The Rich Man and Lazarus",
      lk: "16:19-31",
      notes: [
        "Purple dye, made from murex shellfish, was a luxury, and fine linen was costly; this man feasts every day. The beggar at his gate is the only character in any of Jesus' parables given a name: Lazarus, a form of Eleazar, “God helps.”",
        "The rich man is often called Dives, but that is simply the Latin word for “rich man” in the Vulgate, not a name.",
        "Whether the picture of Hades and “Abraham's side” is meant to describe the afterlife or uses familiar imagery to make a point is debated. The point itself is plain: “If they do not listen to Moses and the Prophets, they will not be persuaded even if someone rises from the dead.”",
        "The Lazarus of the parable is not the Lazarus of Bethany, but in John's next chapter a man named Lazarus does rise from the dead, and the leaders' response is to plot.",
      ],
    },
    {
      id: "unworthy-servants", day: "lost-found", title: "Stumbling, Forgiveness, and Faith",
      lk: "17:1-10",
      notes: [
        "A millstone big enough to need a donkey to turn it: better to drown with it than to cause a little one to stumble. Matthew and Mark have the saying in Galilee (Matthew 18:6; Mark 9:42).",
        "Forgive a brother “seven times in a day”; Matthew's version is “seventy-seven times” (18:22). The apostles' response is “Increase our faith!”",
        "The “mulberry tree” is probably the black mulberry, known for its deep roots. Faith the size of a mustard seed is enough.",
        "The parable of the servant who comes in from the field ends the section: even after doing everything commanded, “We are unworthy servants; we have only done our duty.”",
      ],
    },

    /* ───────────── BETHANY ───────────── */
    {
      id: "lazarus-ill", day: "bethany", title: "Lazarus Is Ill",
      jn: "11:1-16",
      notes: [
        "Bethany lay on the eastern slope of the Mount of Olives, about two miles (fifteen stadia) from Jerusalem. The modern Arabic name of the village, al-Eizariya, comes from Lazarus.",
        "John introduces Mary as the one who anointed the Lord — an event he will not tell until chapter 12. He assumes his readers already know the story.",
        "Jesus stays two more days where He is. When He decides to go, the disciples remind Him that the Judeans had just tried to stone Him, and Thomas says, “Let us also go, so that we may die with Him.”",
      ],
    },
    {
      id: "lazarus-raised", day: "bethany", title: "“I Am the Resurrection and the Life”",
      jn: "11:17-44",
      notes: [
        "By the time Jesus arrives Lazarus has been in the tomb four days. Later rabbinic writings record a belief that the soul lingered near the body for three days; whether that belief lies behind John's detail is uncertain, but four days leaves no doubt that he was dead.",
        "Martha's confession, “You are the Christ, the Son of God, who was to come into the world,” is as full as Peter's. Many Jewish people believed in a resurrection at the last day; Jesus says it is present in Him.",
        "“Jesus wept” is the shortest verse in most English Bibles. He weeps knowing He is about to raise Lazarus.",
        "This is the last and greatest of the seven signs John narrates. Matthew, Mark, and Luke do not mention it; why is debated. Some suggest they left Lazarus out to protect him, since the chief priests later planned to kill him too (John 12:10); others note that their accounts focus on Galilee until the final week.",
      ],
    },
    {
      id: "caiaphas-counsel", day: "bethany", title: "“One Man Should Die for the People”",
      jn: "11:45-54",
      notes: [
        "The council fears that a popular movement will bring Roman retaliation: “the Romans will come and take away both our place and our nation.” “Our place” probably means the temple.",
        "Caiaphas was high priest from about AD 18 to 36. “High priest that year” means in that fateful year, not that the office changed yearly. An ornate ossuary inscribed “Joseph son of Caiaphas,” found in Jerusalem in 1990, may be his, though the identification is not certain.",
        "Caiaphas means it as political calculation. John sees in it an unwitting prophecy, spoken by virtue of his office: Jesus would die for the nation, and for the scattered children of God.",
        "Ephraim is usually identified with the village of et-Taiyibeh, about 20 km (12 miles) northeast of Jerusalem, on the edge of the wilderness above the Jordan valley.",
      ],
    },

    /* ───────────── THE LAST JOURNEY ───────────── */
    {
      id: "ten-lepers", day: "last-journey", title: "Ten Lepers",
      lk: "17:11-19",
      notes: [
        "Luke says Jesus was passing “between Samaria and Galilee” — along the border between them, probably heading east toward the Jordan valley. Robertson connects this with the journey from Ephraim; the village is not named.",
        "The lepers keep their distance, as the Law required (Leviticus 13:45–46), and Jesus sends them to show themselves to the priests before anything has happened. They are healed on the way.",
        "Shared misery had brought Jews and a Samaritan together. Only the Samaritan, a “foreigner,” comes back to give thanks — a theme Luke returns to often (compare the Good Samaritan, 10:25–37).",
      ],
    },
    {
      id: "days-of-the-son", day: "last-journey", title: "The Coming of the Kingdom",
      lk: "17:20-37",
      notes: [
        "“The kingdom of God is in your midst” can also be translated “within you.” The Greek allows both; most modern versions prefer “in your midst” — present already in Jesus, among them.",
        "Many of these sayings — the days of Noah, the lightning, one taken and one left, the vultures — appear in Matthew's discourse on the Mount of Olives in the last week (24:26–28, 37–41). Only Luke adds the days of Lot and “Remember Lot's wife.”",
        "Verse 36, “Two men will be in the field: one will be taken and the other left,” is missing from the earliest manuscripts and is omitted in most modern translations; it was probably added from Matthew 24:40.",
      ],
    },
    {
      id: "persistent-widow", day: "last-journey", title: "The Persistent Widow",
      lk: "18:1-8",
      notes: [
        "Widows were the Old Testament's standard example of the defenseless, whom judges were to protect (Exodus 22:22; Deuteronomy 24:17). This judge neither fears God nor respects people.",
        "The judge's complaint, “she will wear me out,” uses a boxing word that literally means “give me a black eye.”",
        "The argument runs from lesser to greater: if even an unjust judge gives way, how much more will God answer His chosen ones? Luke states the point before the parable begins: they should always pray and not lose heart.",
      ],
    },
    {
      id: "pharisee-tax-collector", day: "last-journey", title: "The Pharisee and the Tax Collector",
      lk: "18:9-14",
      notes: [
        "The Law required one fast a year, on the Day of Atonement. Fasting twice a week, as this Pharisee does, was a mark of special devotion; a later Christian text, the Didache, says those who did so fasted on Mondays and Thursdays.",
        "The tax collector beats his breast, a gesture of grief, and asks, “God, have mercy on me, a sinner.” The verb he uses is related to the word for the atoning sacrifice.",
        "Jesus' verdict overturns his hearers' expectations: the tax collector, not the Pharisee, goes home justified.",
      ],
    },
    {
      id: "divorce-question", day: "last-journey", title: "“What God Has Joined Together”",
      mt: "19:1-12", mk: "10:1-12",
      weave: [["mk", "10:1-12"], ["mt", "19:10-12"]],
      notes: [
        "Mark and Matthew rejoin the story here: Jesus leaves Galilee and comes into “the region of Judea beyond the Jordan” — Perea, the territory of Herod Antipas, who had imprisoned John the Baptist for condemning his marriage. The test question may have been meant to entangle Jesus in the same way.",
        "Deuteronomy 24:1 allowed divorce for “something indecent.” The school of Shammai read this narrowly, as unchastity; the school of Hillel read it broadly, as almost any cause. Matthew's form of the question, “for any reason,” reflects that debate.",
        "Only Matthew records the exception “except for sexual immorality” (also 5:32), and the disciples' dismayed reply, followed by the saying about eunuchs. Only Mark mentions a woman divorcing her husband, which Roman law allowed and Jewish custom generally did not.",
      ],
    },
    {
      id: "little-children", day: "last-journey", title: "Let the Little Children Come to Me",
      mt: "19:13-15", mk: "10:13-16", lk: "18:15-17",
      weave: [["mk", "10:13-16"]],
      notes: [
        "Parents brought children to be blessed by a respected teacher. Luke says some were infants.",
        "Only Mark says Jesus was indignant with the disciples, and that He took the children in His arms.",
        "Luke rejoins the account of Mark here, after his long section of material found nowhere else (9:51–18:14).",
      ],
    },

    /* ───────────── UP THROUGH JERICHO ───────────── */
    {
      id: "rich-ruler", day: "jericho-road", title: "The Rich Young Ruler",
      mt: "19:16-30", mk: "10:17-31", lk: "18:18-30",
      weave: [["mk", "10:17-28"], ["mt", "19:28"], ["mk", "10:29-31"]],
      notes: [
        "The traditional name combines all three Gospels: Matthew says he was young, Luke that he was a ruler, and all three that he was rich. Only Mark says he ran up and knelt, and that Jesus looked at him and loved him.",
        "In Mark and Luke Jesus asks, “Why do you call Me good?” In Matthew the question is “Why do you ask Me about what is good?” Each version leads the man toward God's commandments.",
        "A camel through the eye of a needle is a deliberate impossibility; later rabbinic sayings use an elephant through a needle's eye in the same way. The idea of a small Jerusalem gate called “the Eye of the Needle” has no ancient evidence and appears only many centuries later.",
        "Only Matthew has the promise of twelve thrones for the Twelve (Luke has a similar saying at the Last Supper, 22:30), and only Mark adds “along with persecutions” to the rewards.",
      ],
    },
    {
      id: "vineyard-workers", day: "jericho-road", title: "The Workers in the Vineyard",
      mt: "20:1-16",
      notes: [
        "A denarius was the usual pay for a day's labor. The Law required that a hired worker be paid before sunset on the day he worked (Deuteronomy 24:15).",
        "The hours are counted from about 6 a.m.: the third hour is about 9, the eleventh about 5 in the afternoon, with only one hour of work left.",
        "“Are you envious because I am generous?” is literally “Is your eye evil because I am good?” — an evil eye being the Jewish idiom for envy.",
        "Only Matthew tells this parable. It answers Peter's question in the previous scene and is framed by the saying “The last will be first, and the first will be last.”",
      ],
    },
    {
      id: "third-prediction", day: "jericho-road", title: "Jesus Foretells His Death a Third Time",
      mt: "20:17-19", mk: "10:32-34", lk: "18:31-34",
      weave: [["mk", "10:32-34"], ["lk", "18:34"]],
      notes: [
        "Jerusalem stands about 750 m (2,500 ft) above sea level and Jericho about 250 m (800 ft) below it, so the pilgrims literally go “up” to Jerusalem.",
        "Only Mark describes Jesus walking ahead while the disciples are astonished and the followers afraid.",
        "This is the most detailed of the predictions: He will be handed over to the Gentiles, mocked, spat on, flogged, and killed. Matthew says crucified. Only Luke adds that the disciples understood none of it.",
      ],
    },
    {
      id: "sons-of-zebedee", day: "jericho-road", title: "James and John Ask for the Best Seats",
      mt: "20:20-28", mk: "10:35-45",
      weave: [["mt", "20:20-21"], ["mk", "10:38-45"]],
      notes: [
        "In Mark, James and John make the request themselves; in Matthew their mother makes it with them. Comparing the lists of women at the cross (Matthew 27:56; Mark 15:40) suggests she may have been Salome, though that is not certain.",
        "The cup is an Old Testament image for suffering and judgment (Isaiah 51:17). James would be put to death by Herod Agrippa I in about AD 44 (Acts 12:2), the first of the apostles to die.",
        "“To give His life as a ransom for many” — a ransom was the price paid to free a slave or captive. Many hear an echo of the Servant who bore the sin of many (Isaiah 53:11–12).",
        "Luke has a similar dispute about greatness at the Last Supper (22:24–27).",
      ],
    },
    {
      id: "bartimaeus", day: "jericho-road", title: "Blind Bartimaeus",
      mt: "20:29-34", mk: "10:46-52", lk: "18:35-43",
      weave: [["mk", "10:46-52"], ["lk", "18:43", { start: "And all the people" }]],
      notes: [
        "Mark names him Bartimaeus, “son of Timaeus,” perhaps because he was later known to Mark's readers. Matthew tells of two blind men; Mark and Luke focus on one. Robertson's heading, “Bartimaeus and his companion,” follows the usual harmonizing view that Mark and Luke name only the one who spoke.",
        "Mark and Matthew say Jesus was leaving Jericho; Luke says He was approaching it. One proposed solution is that there were two Jerichos — the ancient town on its mound and the new Herodian town with its palaces about 2 km (1 mile) to the south — and the healing took place between them. Others think Luke placed the healing before Zacchaeus for the sake of his narrative. The question is unresolved.",
        "“Son of David” is a messianic title. In Mark this is the first time anyone uses it of Jesus, and He does not silence it — the entry into Jerusalem is only days away.",
      ],
    },
    {
      id: "zacchaeus", day: "jericho-road", title: "Zacchaeus",
      lk: "19:1-10",
      notes: [
        "Jericho was a rich oasis town on the road from Perea to Jerusalem, known for its palms and balsam. Herod the Great built winter palaces there and died there in 4 BC. A busy customs point, it was a natural place for a chief tax collector.",
        "“Chief tax collector” occurs nowhere else in the New Testament. Zacchaeus probably held a contract to collect tolls and employed others to collect them, profiting from whatever they took above the sum owed to the authorities.",
        "The sycamore was a sycamore-fig (<i>Ficus sycomorus</i>), not the English sycamore: a sturdy tree with low, spreading branches, easy to climb.",
        "Fourfold repayment was what the Law demanded for a stolen sheep (Exodus 22:1), far beyond the usual one-fifth added to restitution (Numbers 5:7). “The Son of Man came to seek and to save the lost” sums up the parables of Luke 15.",
      ],
    },
    {
      id: "ten-minas", day: "jericho-road", title: "The Parable of the Ten Minas",
      lk: "19:11-27",
      notes: [
        "Luke gives the reason for the parable: they were near Jerusalem, and the people thought the kingdom of God would appear at once.",
        "A nobleman travels to a distant country to receive a kingdom, while his subjects send a delegation after him to oppose it. This is what had happened to Archelaus, Herod's son, who went to Rome in 4 BC to be confirmed as king; Josephus records the Jewish embassy that opposed him. Archelaus had rebuilt the royal palace at Jericho.",
        "A mina was worth one hundred drachmas, about a hundred days' wages. Matthew's parable of the talents (25:14–30) is similar, but its sums are far larger and it has no rebellious citizens; whether the two are versions of one parable is debated.",
      ],
    },
  ],
}]);
