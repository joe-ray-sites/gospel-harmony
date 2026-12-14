/* Atlas: hand-drawn SVG maps of first-century Jerusalem and the region, built from real coordinates.
 * Positions of ancient features (walls, palaces) are approximate; several sites are debated, and are marked so.
 * Exposes window.ATLAS = { maps, points, journeys, focus, svg(mapId, opts) }.
 */
(function () {
  "use strict";

  /* ───────────── Maps (projection bounds) ───────────── */
  const maps = {
    city: { n: 31.7872, s: 31.7655, w: 35.2245, e: 35.2650, minW: 820, unit: "m" },
    region: { n: 33.60, s: 31.55, w: 34.55, e: 35.90, minW: 38000, unit: "km" },
    levant: { n: 33.35, s: 29.75, w: 29.75, e: 36.55, minW: 60000, unit: "km" },
  };

  /* ───────────── Points ─────────────
   * term: glossary id (clickable). lab: label side (t/b/l/r). minor: only drawn when focused or zoomed in.
   */
  const points = {
    // Jerusalem
    temple: { map: "city", lat: 31.7780, lng: 35.2354, name: "Temple", term: "temple", lab: "t" },
    treasury: { map: "city", lat: 31.7776, lng: 35.2362, name: "Treasury (Court of the Women)", term: "treasury", lab: "b", minor: true },
    antonia: { map: "city", lat: 31.7803, lng: 35.2338, name: "Antonia Fortress", lab: "t", note: "alt" },
    praetorium: { map: "city", lat: 31.7757, lng: 35.2282, name: "Herod’s Palace (Praetorium)", term: "praetorium", lab: "l" },
    gabbatha: { map: "city", lat: 31.7764, lng: 35.2290, name: "The Stone Pavement", term: "gabbatha", lab: "r", minor: true },
    hasmonean: { map: "city", lat: 31.7768, lng: 35.2324, name: "Hasmonean Palace", sub: "Herod Antipas’ likely lodging", lab: "t", minor: true },
    "upper-room": { map: "city", lat: 31.7718, lng: 35.2290, name: "Upper Room", sub: "traditional site", term: "upper-room", lab: "l" },
    "high-priest-house": { map: "city", lat: 31.7714, lng: 35.2318, name: "High Priest’s House", sub: "traditional site", term: "high-priest-house", lab: "b" },
    gethsemane: { map: "city", lat: 31.7795, lng: 35.2398, name: "Gethsemane", term: "gethsemane", lab: "r" },
    "mount-of-olives": { map: "city", lat: 31.7787, lng: 35.2446, name: "Mount of Olives", term: "mount-of-olives", lab: "t" },
    kidron: { map: "city", lat: 31.7728, lng: 35.2380, name: "Kidron Valley", term: "kidron", lab: "r", kind: "label" },
    golgotha: { map: "city", lat: 31.7786, lng: 35.2296, name: "Golgotha", term: "golgotha", lab: "l" },
    tomb: { map: "city", lat: 31.7781, lng: 35.2293, name: "The Tomb", term: "tomb", lab: "b", minor: true },
    "field-of-blood": { map: "city", lat: 31.7683, lng: 35.2330, name: "Field of Blood", sub: "Akeldama", term: "field-of-blood", lab: "b" },
    bethesda: { map: "city", lat: 31.7814, lng: 35.2357, name: "Pool of Bethesda", term: "bethesda", lab: "t", minor: true },
    siloam: { map: "city", lat: 31.7705, lng: 35.2353, name: "Pool of Siloam", term: "siloam", lab: "r", minor: true },
    "solomons-colonnade": { map: "city", lat: 31.7781, lng: 35.2368, name: "Solomon’s Colonnade", term: "solomons-colonnade", lab: "r", minor: true },
    "pater-noster": { map: "city", lat: 31.7784, lng: 35.2403, name: "Pater Noster", sub: "traditional site of the Lord’s Prayer", term: "lords-prayer", lab: "t", minor: true },
    bethphage: { map: "city", lat: 31.7801, lng: 35.2515, name: "Bethphage", term: "bethphage", lab: "t" },
    bethany: { map: "city", lat: 31.7712, lng: 35.2614, name: "Bethany", term: "bethany", lab: "b" },

    // Region
    jerusalem: { map: "region", lat: 31.778, lng: 35.235, name: "Jerusalem", term: "jerusalem", lab: "r" },
    "bethany-r": { map: "region", lat: 31.771, lng: 35.261, name: "Bethany", term: "bethany", lab: "b", minor: true },
    emmaus: { map: "region", lat: 31.839, lng: 34.990, name: "Emmaus", sub: "Nicopolis — one candidate", term: "emmaus", lab: "l" },
    motza: { map: "region", lat: 31.793, lng: 35.161, name: "Motza", sub: "another Emmaus candidate", lab: "b", minor: true },
    caesarea: { map: "region", lat: 32.500, lng: 34.892, name: "Caesarea Maritima", sub: "Pilate’s capital", lab: "r" },
    tiberias: { map: "region", lat: 32.795, lng: 35.531, name: "Tiberias", sub: "Antipas’ capital", lab: "l" },
    sepphoris: { map: "region", lat: 32.753, lng: 35.280, name: "Sepphoris", lab: "l", minor: true },
    nazareth: { map: "region", lat: 32.701, lng: 35.303, name: "Nazareth", term: "nazareth", lab: "b" },
    "sea-of-tiberias": { map: "region", lat: 32.80, lng: 35.59, name: "Sea of Galilee", sub: "Sea of Tiberias", term: "sea-of-tiberias", lab: "r", kind: "water" },
    galilee: { map: "region", lat: 32.88, lng: 35.22, name: "GALILEE", term: "galilee", kind: "label" },
    samaria: { map: "region", lat: 32.26, lng: 35.18, name: "SAMARIA", kind: "label" },
    judea: { map: "region", lat: 31.66, lng: 35.00, name: "JUDEA", term: "judea", kind: "label" },
    perea: { map: "region", lat: 32.05, lng: 35.70, name: "PEREA", term: "perea", kind: "label" },
    jordan: { map: "region", lat: 32.30, lng: 35.60, name: "Jordan R.", kind: "label", rot: 80 },
    "dead-sea": { map: "region", lat: 31.62, lng: 35.62, name: "Dead Sea", kind: "label" },
    "great-sea": { map: "region", lat: 32.15, lng: 34.62, name: "Mediterranean Sea", kind: "label", rot: -72 },

    // The Forerunner (first year of the ministry)
    "bethany-beyond": { map: "region", lat: 31.837, lng: 35.551, name: "Bethany beyond the Jordan", sub: "traditional baptism site", term: "bethany-beyond", lab: "l", minor: true },
    temptation: { map: "region", lat: 31.700, lng: 35.360, name: "Wilderness", sub: "the temptation", term: "wilderness", lab: "b", minor: true },
    cana: { map: "region", lat: 32.746, lng: 35.342, name: "Cana", term: "cana", lab: "r" },
    capernaum: { map: "region", lat: 32.881, lng: 35.575, name: "Capernaum", term: "capernaum", lab: "l" },
    "mount-beatitudes": { map: "region", lat: 32.882, lng: 35.556, name: "Mount of Beatitudes", sub: "traditional site", term: "mount-beatitudes", lab: "b", minor: true },
    bethsaida: { map: "region", lat: 32.910, lng: 35.630, name: "Bethsaida", term: "bethsaida", lab: "r", minor: true },
    nain: { map: "region", lat: 32.630, lng: 35.347, name: "Nain", term: "nain", lab: "l", minor: true },
    magdala: { map: "region", lat: 32.825, lng: 35.517, name: "Magdala", term: "magdala", lab: "l", minor: true },
    chorazin: { map: "region", lat: 32.911, lng: 35.564, name: "Chorazin", term: "chorazin", lab: "t", minor: true },
    kursi: { map: "region", lat: 32.826, lng: 35.650, name: "Kursi", sub: "the Gerasenes", term: "gerasenes", lab: "r", minor: true },
    tyre: { map: "region", lat: 33.271, lng: 35.196, name: "Tyre", term: "tyre-sidon", lab: "r", minor: true },
    sidon: { map: "region", lat: 33.563, lng: 35.371, name: "Sidon", term: "tyre-sidon", lab: "r", minor: true },
    "caesarea-philippi": { map: "region", lat: 33.248, lng: 35.694, name: "Caesarea Philippi", sub: "Banias", term: "caesarea-philippi", lab: "l", minor: true },
    hermon: { map: "region", lat: 33.416, lng: 35.857, name: "Mount Hermon", term: "mount-hermon", lab: "l", minor: true },
    "jericho-r": { map: "region", lat: 31.846, lng: 35.440, name: "Jericho", sub: "Herod’s winter palaces", term: "jericho", lab: "l", minor: true },
    ephraim: { map: "region", lat: 31.955, lng: 35.300, name: "Ephraim", sub: "probably et-Taiyibeh", term: "ephraim", lab: "r", minor: true },
    "samaria-border": { map: "region", lat: 32.50, lng: 35.42, name: "Border of Samaria & Galilee", sub: "village unnamed", lab: "r", minor: true },
    tabor: { map: "region", lat: 32.687, lng: 35.390, name: "Mount Tabor", term: "mount-tabor", lab: "r", minor: true },
    machaerus: { map: "region", lat: 31.564, lng: 35.626, name: "Machaerus", sub: "Herod’s fortress", term: "machaerus", lab: "r", minor: true },
    "jacobs-well": { map: "region", lat: 32.209, lng: 35.285, name: "Jacob’s Well", sub: "Sychar", term: "jacobs-well", lab: "r", minor: true },
    gerizim: { map: "region", lat: 32.199, lng: 35.273, name: "Mount Gerizim", term: "mount-gerizim", lab: "l", minor: true },
    aenon: { map: "region", lat: 32.380, lng: 35.530, name: "Aenon near Salim", sub: "one proposed site", term: "aenon", lab: "l", minor: true },

    // Egypt to Galilee (the birth and childhood story)
    "nazareth-l": { map: "levant", lat: 32.701, lng: 35.303, name: "Nazareth", term: "nazareth", lab: "r" },
    "jerusalem-l": { map: "levant", lat: 31.778, lng: 35.235, name: "Jerusalem", term: "jerusalem", lab: "r" },
    bethlehem: { map: "levant", lat: 31.705, lng: 35.202, name: "Bethlehem", term: "bethlehem", lab: "l" },
    "ein-karem": { map: "levant", lat: 31.768, lng: 35.162, name: "Ein Karem", sub: "traditional home of Zechariah", term: "hill-country", lab: "l", minor: true },
    herodium: { map: "levant", lat: 31.666, lng: 35.241, name: "Herodium", sub: "Herod’s fortress and tomb", lab: "r", minor: true },
    "rachel-tomb": { map: "levant", lat: 31.719, lng: 35.202, name: "Rachel’s Tomb", sub: "traditional site", term: "rachel", lab: "l", minor: true },
    ramah: { map: "levant", lat: 31.850, lng: 35.230, name: "Ramah", term: "ramah", lab: "r", minor: true },
    jericho: { map: "levant", lat: 31.856, lng: 35.460, name: "Jericho", sub: "where Herod died", lab: "r", minor: true },
    egypt: { map: "levant", lat: 30.55, lng: 31.45, name: "Egypt", sub: "the Nile Delta", term: "egypt", lab: "b" },
    alexandria: { map: "levant", lat: 31.20, lng: 29.92, name: "Alexandria", lab: "b", minor: true },
    east: { map: "levant", lat: 31.95, lng: 36.50, kind: "none", name: "" },
    "east-l": { map: "levant", lat: 32.28, lng: 36.15, name: "THE EAST", term: "magi", kind: "label" },
    "galilee-l": { map: "levant", lat: 32.98, lng: 34.95, name: "GALILEE", term: "galilee", kind: "label" },
    "judea-l": { map: "levant", lat: 31.40, lng: 34.95, name: "JUDEA", term: "judea", kind: "label" },
    "samaria-l": { map: "levant", lat: 32.25, lng: 35.02, name: "SAMARIA", kind: "label" },
    "sinai-l": { map: "levant", lat: 30.15, lng: 33.75, name: "SINAI", kind: "label" },
    "nile-l": { map: "levant", lat: 30.30, lng: 30.75, name: "Nile", kind: "label", rot: -60 },
    "med-l": { map: "levant", lat: 32.40, lng: 32.60, name: "Mediterranean Sea", kind: "label" },
    "dead-sea-l": { map: "levant", lat: 31.35, lng: 35.62, name: "Dead Sea", kind: "label", lab: "r" },
  };

  /* ───────────── Journeys ───────────── */
  const journeys = {
    entry: {
      map: "city", name: "Sunday: the Triumphal Entry",
      steps: [
        { from: "bethany", to: "bethphage", via: [[31.7742, 35.2588], [31.7778, 35.2548]], label: "From Bethany to Bethphage, where the colt is found", scene: "triumphal-entry" },
        { from: "bethphage", to: "temple", via: [[31.7797, 35.2470], [31.7790, 35.2425], [31.7786, 35.2392], [31.7783, 35.2372]], label: "Over the Mount of Olives, down across the Kidron, and into the temple", scene: "who-is-this" },
      ],
    },
    passion: {
      map: "city", name: "Thursday night to Friday",
      steps: [
        { from: "upper-room", to: "gethsemane", via: [[31.7710, 35.2328], [31.7707, 35.2352], [31.7728, 35.2376], [31.7772, 35.2388]], label: "After supper: down through the city, across the Kidron, to Gethsemane", scene: "gethsemane", time: "Thu ~11 p.m." },
        { from: "gethsemane", to: "high-priest-house", via: [[31.7766, 35.2391], [31.7724, 35.2381], [31.7709, 35.2358], [31.7710, 35.2332]], label: "Arrested and led bound to Annas, then to Caiaphas and the council", scene: "annas", time: "Fri, after midnight" },
        { from: "high-priest-house", to: "praetorium", via: [[31.7726, 35.2302], [31.7746, 35.2288]], label: "At daybreak, delivered to Pilate at the Praetorium", scene: "to-pilate", time: "Fri ~6 a.m." },
        { from: "praetorium", to: "hasmonean", via: [[31.7752, 35.2306]], label: "Sent across the Upper City to Herod Antipas", scene: "herod", time: "Fri morning" },
        { from: "hasmonean", to: "praetorium", via: [[31.7772, 35.2305]], label: "Sent back to Pilate; Barabbas released; Jesus condemned", scene: "handed-over", time: "Fri morning" },
        { from: "praetorium", to: "golgotha", via: [[31.7767, 35.2292], [31.7774, 35.2301]], label: "Led out of the city gate to Golgotha", scene: "via-dolorosa", time: "Fri ~9 a.m." },
        { from: "golgotha", to: "tomb", via: [], label: "Laid in a new tomb in a nearby garden", scene: "burial", time: "Fri before sunset" },
      ],
    },
    dolorosa: {
      map: "city", name: "The traditional Via Dolorosa", alt: true,
      steps: [
        { from: "antonia", to: "golgotha", via: [[31.7806, 35.2324], [31.7804, 35.2310], [31.7793, 35.2306]], label: "The traditional route from the Antonia Fortress (a later tradition)", scene: "via-dolorosa" },
      ],
    },
    after: {
      map: "region", name: "After the resurrection",
      steps: [
        { from: "jerusalem", to: "emmaus", via: [[31.81, 35.10]], label: "Sunday: two disciples walk to Emmaus and meet a stranger", scene: "emmaus" },
        { from: "jerusalem", to: "sea-of-tiberias", via: [[32.05, 35.52], [32.55, 35.56]], label: "Later: the disciples return to Galilee, as Jesus told them", scene: "breakfast" },
      ],
    },
  };

  journeys.risen = {
    map: "region", name: "The forty days",
    steps: [
      { from: "jerusalem", to: "emmaus", via: [[31.81, 35.10]], label: "Easter Sunday: two disciples walk to Emmaus and meet a stranger", scene: "emmaus" },
      { from: "jerusalem", to: "sea-of-tiberias", via: [[32.05, 35.52], [32.55, 35.56]], label: "The disciples return to Galilee, as Jesus told them; breakfast on the shore", scene: "breakfast" },
      { from: "sea-of-tiberias", to: "bethany-r", via: [[32.45, 35.30], [32.00, 35.27]], label: "Back in Jerusalem, Jesus leads them out as far as Bethany and is taken up into heaven", scene: "ascension" },
    ],
  };
  journeys.birth = {
    map: "levant", name: "The birth and childhood of Jesus",
    steps: [
      { from: "nazareth-l", to: "ein-karem", via: [[32.42, 35.13], [32.10, 35.08], [31.88, 35.10]], label: "Mary hurries to the hill country of Judah to visit Elizabeth", scene: "visitation" },
      { from: "nazareth-l", to: "bethlehem", via: [[32.40, 35.30], [32.05, 35.27], [31.88, 35.24]], label: "For the census, Joseph and Mary go up from Nazareth to Bethlehem", scene: "born-in-bethlehem", time: "c. 6–5 BC" },
      { from: "bethlehem", to: "jerusalem-l", via: [], label: "After forty days, the child is presented in the temple", scene: "presentation" },
      { from: "bethlehem", to: "egypt", via: [[31.55, 34.75], [31.28, 34.25], [31.10, 33.40], [31.00, 32.50], [30.80, 31.95]], label: "Warned in a dream, Joseph takes the family to Egypt by night", scene: "flight" },
      { from: "egypt", to: "nazareth-l", via: [[30.95, 32.10], [31.12, 33.20], [31.45, 34.35], [32.10, 34.82], [32.55, 34.98]], label: "After Herod dies, they return and settle in Nazareth, avoiding Judea", scene: "return", time: "after 4 BC" },
      { from: "nazareth-l", to: "jerusalem-l", via: [[32.48, 35.56], [32.05, 35.53], [31.86, 35.45]], label: "At twelve, Jesus goes up to Jerusalem for the Passover", scene: "boy-in-temple", time: "c. AD 7–8" },
    ],
  };
  journeys.forerunner = {
    map: "region", name: "The first year of the ministry",
    steps: [
      { from: "nazareth", to: "bethany-beyond", via: [[32.55, 35.47], [32.15, 35.475], [31.95, 35.50]], label: "Jesus comes from Nazareth to be baptized by John in the Jordan", scene: "baptism" },
      { from: "bethany-beyond", to: "temptation", via: [[31.77, 35.45]], label: "The Spirit leads Him into the wilderness for forty days", scene: "temptation" },
      { from: "bethany-beyond", to: "cana", via: [[32.00, 35.65], [32.40, 35.665], [32.60, 35.60], [32.655, 35.50], [32.71, 35.40]], label: "With His first disciples, north to a wedding at Cana", scene: "water-into-wine" },
      { from: "cana", to: "capernaum", via: [[32.82, 35.45]], label: "Down to Capernaum for a few days", scene: "capernaum-stay" },
      { from: "capernaum", to: "jerusalem", via: [[32.62, 35.565], [32.10, 35.555], [31.90, 35.48], [31.83, 35.36]], label: "Up to Jerusalem for the Passover", scene: "first-cleansing" },
      { from: "jerusalem", to: "jacobs-well", via: [[31.92, 35.23], [32.06, 35.26]], label: "Leaving Judea, through Samaria to Jacob’s well", scene: "woman-at-well" },
      { from: "jacobs-well", to: "cana", via: [[32.45, 35.30]], label: "On to Galilee, where the Galileans welcome Him", scene: "welcomed-in-galilee" },
    ],
  };
  journeys.galilee = {
    map: "region", name: "The great Galilean ministry begins",
    steps: [
      { from: "capernaum", to: "cana", via: [[32.82, 35.45]], label: "A royal official walks from Capernaum to Cana to beg Jesus to heal his son", scene: "officials-son" },
      { from: "cana", to: "nazareth", via: [], label: "Jesus reads Isaiah in the synagogue at Nazareth, and is driven out", scene: "nazareth-rejection" },
      { from: "nazareth", to: "capernaum", via: [[32.76, 35.40], [32.84, 35.50]], label: "He goes down to Capernaum and makes it His home", scene: "capernaum-home" },
      { from: "capernaum", to: "jerusalem", via: [[32.62, 35.565], [32.10, 35.555], [31.90, 35.48], [31.83, 35.36]], label: "Up to Jerusalem for a feast; a lame man healed at Bethesda", scene: "bethesda" },
      { from: "jerusalem", to: "capernaum", via: [[32.05, 35.25], [32.45, 35.30], [32.75, 35.47]], label: "Back in Galilee, the Sabbath controversies and the choice of the Twelve", scene: "grain-fields" },
    ],
  };
  journeys.feasts = {
    map: "city", name: "At the feasts",
    steps: [
      { from: "mount-of-olives", to: "temple", via: [[31.7790, 35.2400]], label: "After a night on the Mount of Olives, Jesus returns to the temple courts at dawn", scene: "woman-caught" },
      { from: "temple", to: "siloam", via: [[31.7745, 35.2365]], label: "The man born blind goes down to wash in the Pool of Siloam", scene: "born-blind" },
      { from: "temple", to: "pater-noster", via: [[31.7770, 35.2385]], label: "By tradition, on the Mount of Olives He teaches the disciples to pray", scene: "teach-us-pray" },
      { from: "pater-noster", to: "solomons-colonnade", via: [[31.7795, 35.2390]], label: "In winter, at the Feast of Dedication, He walks in Solomon’s Colonnade", scene: "dedication" },
    ],
  };
  journeys.road = {
    map: "region", name: "The road to Jerusalem",
    steps: [
      { from: "jerusalem", to: "bethany-beyond", via: [[31.80, 35.36], [31.82, 35.47]], label: "After the Feast of Dedication, Jesus withdraws across the Jordan to where John had baptized", scene: "across-the-jordan" },
      { from: "bethany-beyond", to: "bethany-r", via: [[31.86, 35.47], [31.85, 35.33]], label: "Word comes that Lazarus is ill; Jesus goes up to Bethany and calls him out of the tomb", scene: "lazarus-raised" },
      { from: "bethany-r", to: "ephraim", via: [[31.86, 35.29]], label: "The council resolves to kill Him; Jesus withdraws to Ephraim, near the wilderness", scene: "caiaphas-counsel" },
      { from: "ephraim", to: "samaria-border", via: [[32.15, 35.33], [32.35, 35.38]], label: "North to the border of Samaria and Galilee, where ten lepers are healed", scene: "ten-lepers" },
      { from: "samaria-border", to: "jericho-r", via: [[32.45, 35.62], [32.10, 35.66], [31.90, 35.56]], label: "Across the Jordan and down through Perea, teaching on the way, to Jericho: Bartimaeus and Zacchaeus", scene: "divorce-question" },
    ],
  };
  journeys.confession = {
    map: "region", name: "Beyond Galilee",
    steps: [
      { from: "capernaum", to: "bethsaida", via: [[32.905, 35.60]], label: "By boat to a quiet place near Bethsaida: five thousand fed", scene: "feeding-5000" },
      { from: "bethsaida", to: "capernaum", via: [[32.87, 35.615]], label: "Jesus walks to the disciples on the sea; the bread of life at Capernaum", scene: "walks-on-water" },
      { from: "capernaum", to: "tyre", via: [[33.05, 35.45]], label: "North to the region of Tyre: the Syrophoenician woman", scene: "syrophoenician" },
      { from: "tyre", to: "kursi", via: [[33.50, 35.36], [33.35, 35.60], [33.00, 35.72]], label: "Through Sidon and around to the Decapolis: a deaf man healed, four thousand fed", scene: "feeding-4000" },
      { from: "bethsaida", to: "caesarea-philippi", via: [[33.08, 35.66]], label: "Up the Jordan valley to Caesarea Philippi: “You are the Christ”", scene: "peters-confession" },
      { from: "caesarea-philippi", to: "capernaum", via: [[33.05, 35.57]], label: "Back through Galilee to Capernaum: who is the greatest?", scene: "who-is-greatest" },
      { from: "capernaum", to: "jerusalem", via: [[32.62, 35.36], [32.20, 35.27], [31.95, 35.22]], label: "Through Samaria toward Jerusalem; a Samaritan village refuses Him", scene: "samaritan-village" },
    ],
  };
  journeys.parables = {
    map: "region", name: "Parables and power",
    steps: [
      { from: "capernaum", to: "nain", via: [[32.80, 35.50], [32.70, 35.40]], label: "Jesus goes to Nain and raises a widow's only son", scene: "widow-of-nain" },
      { from: "capernaum", to: "kursi", via: [[32.875, 35.625]], label: "Crossing the lake, Jesus stills the storm; on the far shore He frees the man called Legion", scene: "storm-stilled" },
      { from: "kursi", to: "capernaum", via: [[32.835, 35.595]], label: "Back across the lake: Jairus' daughter and the woman who touched His cloak", scene: "jairus-daughter" },
      { from: "capernaum", to: "nazareth", via: [[32.84, 35.48], [32.76, 35.37]], label: "Rejected again at Nazareth; the Twelve are sent out through Galilee", scene: "nazareth-again" },
    ],
  };
  journeys.magi = {
    map: "levant", name: "The magi", alt: true,
    steps: [
      { from: "east", to: "jerusalem-l", via: [[31.90, 35.95]], label: "Magi from the east arrive in Jerusalem, asking for the newborn king", scene: "magi" },
      { from: "jerusalem-l", to: "bethlehem", via: [], label: "Sent on by Herod, they follow the star to Bethlehem", scene: "magi" },
    ],
  };

  /* ───────────── What each deep dive shows ───────────── */
  const P = (k) => ["passion", k];
  const B = (k) => ["birth", k];
  const F = (k) => ["forerunner", k];
  const focus = {
    jerusalem: { map: "city", points: ["temple", "praetorium", "golgotha", "gethsemane", "upper-room", "high-priest-house", "mount-of-olives"], journeys: ["passion"] },
    temple: { map: "city", points: ["temple", "antonia", "treasury", "praetorium", "mount-of-olives"], journeys: ["entry"], steps: [["entry", 1]] },
    treasury: { map: "city", points: ["temple", "treasury", "antonia"], journeys: [] },
    "mount-of-olives": { map: "city", points: ["mount-of-olives", "gethsemane", "temple", "bethphage"], journeys: ["entry", "passion"], steps: [["entry", 1], P(0)] },
    bethphage: { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"], steps: [["entry", 0], ["entry", 1]] },
    bethany: { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"], steps: [["entry", 0]] },
    kidron: { map: "city", points: ["kidron", "gethsemane", "temple", "upper-room", "high-priest-house"], journeys: ["passion", "entry"], steps: [P(0), P(1), ["entry", 1]] },
    gethsemane: { map: "city", points: ["upper-room", "gethsemane", "high-priest-house", "kidron"], journeys: ["passion"], steps: [P(0), P(1)] },
    "upper-room": { map: "city", points: ["upper-room", "gethsemane", "high-priest-house"], journeys: ["passion"], steps: [P(0)] },
    "high-priest-house": { map: "city", points: ["high-priest-house", "gethsemane", "praetorium", "upper-room"], journeys: ["passion"], steps: [P(1), P(2)] },
    praetorium: { map: "city", points: ["praetorium", "gabbatha", "antonia", "hasmonean", "high-priest-house", "golgotha"], journeys: ["passion", "dolorosa"], steps: [P(2), P(3), P(4), P(5)] },
    gabbatha: { map: "city", points: ["praetorium", "gabbatha", "antonia", "golgotha"], journeys: ["passion", "dolorosa"], steps: [P(4), P(5)] },
    golgotha: { map: "city", points: ["golgotha", "tomb", "praetorium", "antonia"], journeys: ["passion", "dolorosa"], steps: [P(5), P(6)] },
    tomb: { map: "city", points: ["golgotha", "tomb", "praetorium"], journeys: ["passion"], steps: [P(6)] },
    "field-of-blood": { map: "city", points: ["field-of-blood", "temple", "siloam", "high-priest-house"], journeys: [] },
    emmaus: { map: "region", points: ["jerusalem", "emmaus", "motza"], journeys: ["after"], steps: [["after", 0]] },
    galilee: { map: "region", points: ["galilee", "nazareth", "sea-of-tiberias", "tiberias", "jerusalem"], journeys: ["after"], steps: [["after", 1]] },
    "sea-of-tiberias": { map: "region", points: ["sea-of-tiberias", "tiberias", "nazareth", "jerusalem"], journeys: ["after"], steps: [["after", 1]] },
    nazareth: { map: "levant", points: ["nazareth-l", "jerusalem-l", "bethlehem", "egypt"], journeys: ["birth"], steps: [B(1), B(4), B(5)] },
    judea: { map: "region", points: ["judea", "jerusalem", "caesarea", "emmaus"], journeys: [] },

    // People & things tied to places
    pilate: { map: "city", points: ["praetorium", "gabbatha", "antonia", "hasmonean", "golgotha"], journeys: ["passion"], steps: [P(2), P(3), P(4), P(5)] },
    "pilates-wife": { map: "city", points: ["praetorium", "gabbatha"], journeys: ["passion"], steps: [P(4)] },
    caiaphas: { map: "city", points: ["high-priest-house", "temple", "praetorium", "gethsemane"], journeys: ["passion"], steps: [P(1), P(2)] },
    annas: { map: "city", points: ["high-priest-house", "temple", "gethsemane"], journeys: ["passion"], steps: [P(1)] },
    "herod-antipas": { map: "city", points: ["hasmonean", "praetorium"], journeys: ["passion"], steps: [P(3), P(4)] },
    sanhedrin: { map: "city", points: ["high-priest-house", "temple", "praetorium"], journeys: ["passion"], steps: [P(1), P(2)] },
    judas: { map: "city", points: ["upper-room", "gethsemane", "temple", "field-of-blood"], journeys: ["passion"], steps: [P(0), P(1)] },
    peter: { map: "city", points: ["upper-room", "gethsemane", "high-priest-house", "tomb"], journeys: ["passion"], steps: [P(0), P(1)] },
    malchus: { map: "city", points: ["gethsemane", "high-priest-house"], journeys: ["passion"], steps: [P(1)] },
    barabbas: { map: "city", points: ["praetorium", "gabbatha", "antonia"], journeys: ["passion"], steps: [P(4)] },
    "simon-cyrene": { map: "city", points: ["praetorium", "golgotha"], journeys: ["passion"], steps: [P(5)] },
    "joseph-arimathea": { map: "city", points: ["golgotha", "tomb", "praetorium"], journeys: ["passion"], steps: [P(6)] },
    nicodemus: { map: "city", points: ["golgotha", "tomb"], journeys: ["passion"], steps: [P(6)] },
    "mary-magdalene": { map: "city", points: ["golgotha", "tomb"], journeys: ["passion"], steps: [P(6)] },
    lazarus: { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"] },
    "mary-bethany": { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"] },
    martha: { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"] },
    "simon-leper": { map: "city", points: ["bethany", "bethphage", "temple"], journeys: ["entry"] },
    cleopas: { map: "region", points: ["jerusalem", "emmaus", "motza"], journeys: ["after"], steps: [["after", 0]] },
    crucifixion: { map: "city", points: ["golgotha", "praetorium"], journeys: ["passion"], steps: [P(5)] },
    flogging: { map: "city", points: ["praetorium", "gabbatha"], journeys: ["passion"], steps: [P(4)] },
    "crown-of-thorns": { map: "city", points: ["praetorium", "gabbatha"], journeys: ["passion"], steps: [P(4)] },
    "purple-robe": { map: "city", points: ["praetorium", "gabbatha"], journeys: ["passion"], steps: [P(4)] },
    "thirty-silver": { map: "city", points: ["temple", "field-of-blood"], journeys: [] },
    "temple-veil": { map: "city", points: ["temple", "golgotha"], journeys: [] },

    // The Forerunner
    "jordan-river": { map: "region", points: ["bethany-beyond", "aenon", "sea-of-tiberias", "jerusalem", "jordan"], journeys: ["forerunner"], steps: [F(0)] },
    wilderness: { map: "region", points: ["temptation", "bethany-beyond", "jerusalem"], journeys: ["forerunner"], steps: [F(1)] },
    "bethany-beyond": { map: "region", points: ["bethany-beyond", "temptation", "jerusalem"], journeys: ["forerunner"], steps: [F(0), F(1), F(2)] },
    cana: { map: "region", points: ["cana", "nazareth", "capernaum", "sepphoris"], journeys: ["forerunner"], steps: [F(2), F(3), F(6)] },
    capernaum: { map: "region", points: ["capernaum", "bethsaida", "cana", "tiberias", "sea-of-tiberias"], journeys: ["forerunner"], steps: [F(3)] },
    bethsaida: { map: "region", points: ["bethsaida", "capernaum", "sea-of-tiberias"], journeys: [] },
    samaria: { map: "region", points: ["jacobs-well", "gerizim", "jerusalem", "nazareth", "samaria"], journeys: ["forerunner"], steps: [F(5), F(6)] },
    "jacobs-well": { map: "region", points: ["jacobs-well", "gerizim", "samaria"], journeys: ["forerunner"], steps: [F(5), F(6)] },
    sychar: { map: "region", points: ["jacobs-well", "gerizim", "samaria"], journeys: ["forerunner"], steps: [F(5), F(6)] },
    "mount-gerizim": { map: "region", points: ["gerizim", "jacobs-well", "samaria", "jerusalem"], journeys: [] },
    aenon: { map: "region", points: ["aenon", "bethany-beyond", "jacobs-well", "jordan"], journeys: [] },
    "john-baptist": { map: "region", points: ["bethany-beyond", "aenon", "temptation", "jerusalem"], journeys: ["forerunner"], steps: [F(0)] },
    nathanael: { map: "region", points: ["cana", "bethany-beyond", "bethsaida", "nazareth"], journeys: ["forerunner"], steps: [F(2)] },
    "samaritan-woman": { map: "region", points: ["jacobs-well", "gerizim", "samaria"], journeys: ["forerunner"], steps: [F(5)] },
    "money-changers": { map: "city", points: ["temple", "antonia", "treasury"], journeys: [] },

    // At the Feasts in Jerusalem
    siloam: { map: "city", points: ["siloam", "temple", "antonia"], journeys: ["feasts"], steps: [["feasts", 1]] },
    "solomons-colonnade": { map: "city", points: ["solomons-colonnade", "temple", "antonia", "mount-of-olives"], journeys: ["feasts"], steps: [["feasts", 4]] },

    // The Road to Jerusalem
    jericho: { map: "region", points: ["jericho-r", "jerusalem", "bethany-r", "bethany-beyond", "wilderness"], journeys: ["road"], steps: [["road", 4]] },
    ephraim: { map: "region", points: ["ephraim", "jerusalem", "bethany-r", "wilderness"], journeys: ["road"], steps: [["road", 2]] },
    perea: { map: "region", points: ["perea", "bethany-beyond", "jericho-r", "sea-of-tiberias"], journeys: ["road"], steps: [["road", 4]] },

    // Who Do You Say I Am?
    "caesarea-philippi": { map: "region", points: ["caesarea-philippi", "hermon", "bethsaida", "capernaum", "sea-of-tiberias"], journeys: ["confession"], steps: [["confession", 4]] },
    "mount-hermon": { map: "region", points: ["hermon", "caesarea-philippi", "sea-of-tiberias"], journeys: [] },
    "mount-tabor": { map: "region", points: ["tabor", "nazareth", "nain", "sea-of-tiberias"], journeys: [] },

    // Parables and Power
    nain: { map: "region", points: ["nain", "nazareth", "capernaum", "sea-of-tiberias"], journeys: ["parables"], steps: [["parables", 0]] },
    magdala: { map: "region", points: ["magdala", "capernaum", "tiberias", "sea-of-tiberias"], journeys: [] },
    chorazin: { map: "region", points: ["chorazin", "capernaum", "bethsaida", "sea-of-tiberias"], journeys: [] },
    gerasenes: { map: "region", points: ["kursi", "capernaum", "sea-of-tiberias"], journeys: ["parables"], steps: [["parables", 1], ["parables", 2]] },
    machaerus: { map: "region", points: ["machaerus", "jerusalem", "bethany-beyond", "wilderness"], journeys: [] },

    // The Kingdom Comes to Galilee
    bethesda: { map: "city", points: ["bethesda", "temple", "antonia"], journeys: [] },
    gennesaret: { map: "region", points: ["capernaum", "tiberias", "sea-of-tiberias", "bethsaida"], journeys: [] },

    // The birth and childhood story
    bethlehem: { map: "levant", points: ["bethlehem", "jerusalem-l", "herodium", "rachel-tomb"], journeys: ["birth", "magi"], steps: [B(1), B(2), B(3)] },
    egypt: { map: "levant", points: ["egypt", "alexandria", "bethlehem", "nazareth-l"], journeys: ["birth"], steps: [B(3), B(4)] },
    "hill-country": { map: "levant", points: ["ein-karem", "jerusalem-l", "bethlehem", "nazareth-l"], journeys: ["birth"], steps: [B(0)] },
    ramah: { map: "levant", points: ["ramah", "rachel-tomb", "bethlehem", "jerusalem-l"], journeys: [] },
    rachel: { map: "levant", points: ["rachel-tomb", "ramah", "bethlehem", "jerusalem-l"], journeys: [] },
    joseph: { map: "levant", points: ["nazareth-l", "bethlehem", "egypt"], journeys: ["birth"], steps: [B(1), B(3), B(4)] },
    "mary-mother": { map: "levant", points: ["nazareth-l", "ein-karem", "bethlehem", "jerusalem-l"], journeys: ["birth"], steps: [B(0), B(1), B(5)] },
    elizabeth: { map: "levant", points: ["ein-karem", "jerusalem-l", "nazareth-l"], journeys: ["birth"], steps: [B(0)] },
    zechariah: { map: "city", points: ["temple", "treasury"], journeys: [] },
    simeon: { map: "city", points: ["temple", "treasury"], journeys: [] },
    anna: { map: "city", points: ["temple", "treasury"], journeys: [] },
    magi: { map: "levant", points: ["east", "jerusalem-l", "bethlehem"], journeys: ["magi"] },
    star: { map: "levant", points: ["east", "jerusalem-l", "bethlehem"], journeys: ["magi"] },
    "magi-gifts": { map: "levant", points: ["east", "jerusalem-l", "bethlehem"], journeys: ["magi"] },
    "herod-great": { map: "levant", points: ["jerusalem-l", "bethlehem", "herodium", "jericho"], journeys: ["magi"] },
    archelaus: { map: "levant", points: ["jerusalem-l", "nazareth-l", "egypt"], journeys: ["birth"], steps: [B(4)] },
    shepherds: { map: "levant", points: ["bethlehem", "jerusalem-l", "herodium"], journeys: [] },
    census: { map: "levant", points: ["nazareth-l", "bethlehem"], journeys: ["birth"], steps: [B(1)] },
  };

  /* ───────────── Geography (lat, lng) ───────────── */
  const city = {
    kidron: [[31.7872, 35.2368], [31.7820, 35.2377], [31.7785, 35.2383], [31.7750, 35.2381], [31.7720, 35.2373], [31.7690, 35.2362], [31.7655, 35.2358]],
    hinnom: [[31.7800, 35.2245], [31.7778, 35.2257], [31.7750, 35.2264], [31.7722, 35.2268], [31.7700, 35.2280], [31.7688, 35.2305], [31.7684, 35.2332], [31.7688, 35.2357]],
    tyropoeon: [[31.7840, 35.2302], [31.7810, 35.2315], [31.7785, 35.2330], [31.7755, 35.2338], [31.7725, 35.2344], [31.7705, 35.2352]],
    firstWall: [[31.7770, 35.2277], [31.7772, 35.2300], [31.7769, 35.2322], [31.7766, 35.2342], [31.7760, 35.2343], [31.7756, 35.2367],
      [31.7735, 35.2369], [31.7715, 35.2363], [31.7701, 35.2358], [31.7692, 35.2338], [31.7692, 35.2312], [31.7700, 35.2287],
      [31.7728, 35.2272], [31.7752, 35.2270], [31.7770, 35.2277]],
    secondWall: [[31.7772, 35.2302], [31.7789, 35.2307], [31.7803, 35.2317], [31.7805, 35.2335]],
    templeMount: [[31.7806, 35.2336], [31.7797, 35.2370], [31.7756, 35.2367], [31.7760, 35.2342]],
    palace: [[31.7769, 35.2276], [31.7769, 35.2291], [31.7745, 35.2291], [31.7745, 35.2276]],
    antonia: [[31.7808, 35.2333], [31.7808, 35.2346], [31.7800, 35.2346], [31.7800, 35.2333]],
    sanctuary: [[31.7783, 35.2350], [31.7783, 35.2357], [31.7777, 35.2357], [31.7777, 35.2350]],
    olivesRidge: { lat: 31.7787, lng: 35.2446 },
  };
  const region = {
    coast: [[33.60, 35.40], [33.56, 35.37], [33.40, 35.27], [33.27, 35.19], [33.10, 35.10], [32.92, 35.07], [32.83, 34.98], [32.80, 34.95], [32.70, 34.93], [32.50, 34.89], [32.32, 34.85], [32.08, 34.77], [31.95, 34.70], [31.80, 34.63], [31.65, 34.55], [31.50, 34.45]],
    galileeSea: [[32.89, 35.60], [32.88, 35.64], [32.84, 35.65], [32.78, 35.64], [32.72, 35.59], [32.70, 35.57], [32.75, 35.54], [32.81, 35.52], [32.86, 35.53], [32.88, 35.56]],
    upperJordan: [[33.25, 35.65], [33.15, 35.62], [33.05, 35.61], [32.95, 35.61], [32.89, 35.615]],
    jordan: [[32.70, 35.57], [32.60, 35.56], [32.45, 35.575], [32.30, 35.55], [32.12, 35.535], [31.95, 35.52], [31.85, 35.545], [31.765, 35.56]],
    deadSea: [[31.765, 35.555], [31.745, 35.475], [31.60, 35.465], [31.50, 35.45], [31.50, 35.58], [31.70, 35.585], [31.765, 35.565]],
  };

  // Egypt to Galilee. Water lies north and west of the coast; the Nile splits below Cairo into its two main branches.
  const levant = {
    coast: [[33.40, 35.27], [33.27, 35.19], [33.10, 35.10], [32.92, 35.07], [32.83, 34.98], [32.70, 34.93], [32.50, 34.89], [32.32, 34.85], [32.08, 34.77],
      [31.95, 34.70], [31.80, 34.63], [31.67, 34.56], [31.52, 34.43], [31.32, 34.22], [31.18, 33.95], [31.13, 33.80], [31.10, 33.40], [31.12, 33.10],
      [31.05, 32.75], [31.10, 32.45], [31.27, 32.30], [31.45, 32.05], [31.52, 31.84], [31.48, 31.55], [31.60, 31.10], [31.55, 30.80], [31.46, 30.37],
      [31.38, 30.15], [31.25, 30.05], [31.20, 29.92], [31.05, 29.60]],
    sea: [[31.05, 28.50], [34.50, 28.50], [34.50, 35.40]],
    suez: [[29.97, 32.55], [29.75, 32.42], [29.40, 32.45], [29.40, 32.85], [29.75, 32.66], [29.97, 32.59]],
    nile: [
      [[29.60, 31.26], [29.85, 31.25], [30.05, 31.23], [30.20, 31.15]],
      [[30.20, 31.15], [30.45, 30.95], [30.75, 30.78], [31.05, 30.55], [31.25, 30.45], [31.46, 30.37]],
      [[30.20, 31.15], [30.50, 31.22], [30.80, 31.27], [31.05, 31.40], [31.30, 31.65], [31.52, 31.84]],
    ],
  };

  /* ───────────── Projection ───────────── */
  function proj(mapId) {
    const m = maps[mapId];
    const lat0 = ((m.n + m.s) / 2) * Math.PI / 180;
    const kx = 111320 * Math.cos(lat0), ky = 110540;
    return {
      W: (m.e - m.w) * kx, H: (m.n - m.s) * ky,
      xy: (lat, lng) => [(lng - m.w) * kx, (m.n - lat) * ky],
    };
  }
  const f = (n) => Math.round(n * 10) / 10;
  const pathOf = (pr, pts, close) => pts.map(([la, ln], i) => { const [x, y] = pr.xy(la, ln); return (i ? "L" : "M") + f(x) + " " + f(y); }).join("") + (close ? "Z" : "");
  function smoothPath(xy) { // Catmull-Rom → cubic bezier for gentle routes
    if (xy.length < 3) return xy.map((p, i) => (i ? "L" : "M") + f(p[0]) + " " + f(p[1])).join("");
    let d = `M${f(xy[0][0])} ${f(xy[0][1])}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[i - 1] || xy[i], p1 = xy[i], p2 = xy[i + 1], p3 = xy[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d;
  }
  const escX = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ───────────── Render ─────────────
   * opts: { points: [ids] (focus), journeys: [ids], steps: [[journey, index]] (highlighted), nameOf(term) }
   */
  let uid = 0;
  function svg(mapId, opts) {
    opts = opts || {};
    const m = maps[mapId];
    const pr = proj(mapId);
    const id = "m" + (++uid);

    // viewBox from focus points (or whole map)
    const fpts = (opts.points || []).map((k) => points[k]).filter((p) => p && p.map === mapId);
    let vx = 0, vy = 0, vw = pr.W, vh = pr.H;
    if (fpts.length && !opts.full) {
      const xy = fpts.map((p) => pr.xy(p.lat, p.lng));
      let x0 = Math.min(...xy.map((p) => p[0])), x1 = Math.max(...xy.map((p) => p[0]));
      let y0 = Math.min(...xy.map((p) => p[1])), y1 = Math.max(...xy.map((p) => p[1]));
      const pad = opts.pad || 1.5;
      vw = Math.max(m.minW, (x1 - x0) * pad);
      vh = Math.max(vw * (opts.aspect || 0.72), (y1 - y0) * pad);
      vw = Math.max(vw, vh / 1.4);
      vx = (x0 + x1) / 2 - vw / 2;
      vy = (y0 + y1) / 2 - vh / 2;
      vw = Math.min(vw, pr.W); vh = Math.min(vh, pr.H);
      vx = Math.max(0, Math.min(pr.W - vw, vx));
      vy = Math.max(0, Math.min(pr.H - vh, vy));
    }
    const u = vw / (opts.px || 460); // one screen pixel, given the width the map will be shown at
    const zoomed = mapId === "city" ? vw < 2200 : vw < (mapId === "levant" ? 150000 : 90000);
    const fs = 12.5 * u;

    const out = [];
    out.push(`<svg class="atlas atlas-${mapId}" viewBox="${f(vx)} ${f(vy)} ${f(vw)} ${f(vh)}" role="img" aria-label="${escX(opts.label || "Map")}" xmlns="http://www.w3.org/2000/svg">`);
    out.push(`<defs>
      <marker id="${id}-a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--route)"/></marker>
      <marker id="${id}-af" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--route-faint)"/></marker>
      <radialGradient id="${id}-ridge"><stop offset="0" stop-color="var(--ridge)" stop-opacity=".9"/><stop offset="1" stop-color="var(--ridge)" stop-opacity="0"/></radialGradient>
      <pattern id="${id}-hatch" width="${f(6 * u)}" height="${f(6 * u)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${f(6 * u)}" stroke="var(--wall)" stroke-width="${f(1 * u)}" opacity=".35"/></pattern>
    </defs>`);
    out.push(`<rect x="${f(vx - vw)}" y="${f(vy - vh)}" width="${f(vw * 3)}" height="${f(vh * 3)}" fill="var(--land)"/>`);

    if (mapId === "city") {
      // Mount of Olives ridge (soft shading + contours)
      const [rx, ry] = pr.xy(city.olivesRidge.lat, city.olivesRidge.lng);
      out.push(`<ellipse cx="${f(rx)}" cy="${f(ry)}" rx="${f(700)}" ry="${f(1300)}" fill="url(#${id}-ridge)"/>`);
      [300, 520, 760].forEach((r, i) => out.push(`<ellipse cx="${f(rx)}" cy="${f(ry)}" rx="${f(r * 0.6)}" ry="${f(r)}" fill="none" stroke="var(--contour)" stroke-width="${f(1 * u)}" opacity="${0.5 - i * 0.12}"/>`));
      // valleys
      [["kidron", 34], ["hinnom", 30], ["tyropoeon", 16]].forEach(([k, w]) => {
        const xy = city[k].map(([la, ln]) => pr.xy(la, ln));
        out.push(`<path d="${smoothPath(xy)}" fill="none" stroke="var(--valley)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`);
        out.push(`<path d="${smoothPath(xy)}" fill="none" stroke="var(--valley-line)" stroke-width="${f(1.2 * u)}" stroke-dasharray="${f(5 * u)} ${f(4 * u)}" opacity=".8"/>`);
      });
      // city fill + walls
      out.push(`<path d="${pathOf(pr, city.firstWall, true)}" fill="var(--city)" stroke="none"/>`);
      const nw = [[31.7772, 35.2302], [31.7789, 35.2307], [31.7803, 35.2317], [31.7806, 35.2336], [31.7760, 35.2342], [31.7769, 35.2322]];
      out.push(`<path d="${pathOf(pr, nw, true)}" fill="var(--city)" opacity=".75"/>`);
      out.push(`<path d="${pathOf(pr, city.firstWall, false)}" fill="none" stroke="var(--wall)" stroke-width="${f(2.4 * u)}" stroke-linejoin="round"/>`);
      out.push(`<path d="${pathOf(pr, city.secondWall, false)}" fill="none" stroke="var(--wall)" stroke-width="${f(2.4 * u)}" stroke-linejoin="round"/>`);
      // temple mount, sanctuary, palace, fortress
      out.push(`<path d="${pathOf(pr, city.templeMount, true)}" fill="var(--temple)" stroke="var(--wall)" stroke-width="${f(2 * u)}"/>`);
      out.push(`<path d="${pathOf(pr, city.sanctuary, true)}" fill="var(--sanctuary)"/>`);
      out.push(`<path d="${pathOf(pr, city.palace, true)}" fill="url(#${id}-hatch)" stroke="var(--wall)" stroke-width="${f(1.4 * u)}"/>`);
      out.push(`<path d="${pathOf(pr, city.antonia, true)}" fill="url(#${id}-hatch)" stroke="var(--wall)" stroke-width="${f(1.4 * u)}"/>`);
      if (zoomed) {
        const [lx, ly] = pr.xy(31.7744, 35.2312);
        out.push(`<text x="${f(lx)}" y="${f(ly)}" class="area-label" font-size="${f(fs * 0.8)}">UPPER CITY</text>`);
      }
    } else if (mapId === "levant") {
      out.push(`<path d="${pathOf(pr, levant.coast.concat(levant.sea), true)}" fill="var(--water)"/>`);
      out.push(`<path d="${pathOf(pr, levant.coast, false)}" fill="none" stroke="var(--water-line)" stroke-width="${f(1.5 * u)}"/>`);
      out.push(`<path d="${pathOf(pr, levant.suez, true)}" fill="var(--water)" stroke="var(--water-line)" stroke-width="${f(1.2 * u)}"/>`);
      [region.galileeSea, region.deadSea].forEach((poly) => out.push(`<path d="${pathOf(pr, poly, true)}" fill="var(--water)" stroke="var(--water-line)" stroke-width="${f(1.2 * u)}"/>`));
      [region.jordan, ...levant.nile].forEach((line) => out.push(`<path d="${smoothPath(line.map(([a, b]) => pr.xy(a, b)))}" fill="none" stroke="var(--water-line)" stroke-width="${f(1.8 * u)}"/>`));
    } else {
      out.push(`<path d="${pathOf(pr, region.coast, false)}L${f(-pr.W)} ${f(pr.H * 2)}L${f(-pr.W)} ${f(-pr.H)}Z" fill="var(--water)"/>`);
      out.push(`<path d="${pathOf(pr, region.coast, false)}" fill="none" stroke="var(--water-line)" stroke-width="${f(1.5 * u)}"/>`);
      out.push(`<path d="${pathOf(pr, region.galileeSea, true)}" fill="var(--water)" stroke="var(--water-line)" stroke-width="${f(1.2 * u)}"/>`);
      out.push(`<path d="${pathOf(pr, region.deadSea, true)}" fill="var(--water)" stroke="var(--water-line)" stroke-width="${f(1.2 * u)}"/>`);
      [region.jordan, region.upperJordan].forEach((line) => out.push(`<path d="${smoothPath(line.map(([a, b]) => pr.xy(a, b)))}" fill="none" stroke="var(--water-line)" stroke-width="${f(2 * u)}"/>`));
    }

    // Journeys
    const hi = new Set((opts.steps || []).map(([j, i]) => j + ":" + i));
    const anyHi = hi.size > 0;
    const stepNums = [];
    (opts.journeys || []).forEach((jk) => {
      const j = journeys[jk];
      if (!j || j.map !== mapId) return;
      j.steps.forEach((s, i) => {
        const a = points[s.from], b = points[s.to];
        const xy = [pr.xy(a.lat, a.lng), ...s.via.map(([la, ln]) => pr.xy(la, ln)), pr.xy(b.lat, b.lng)];
        const on = !anyHi || hi.has(jk + ":" + i);
        const cls = j.alt ? "route alt" : on ? "route on" : "route off";
        const w = on && !j.alt ? 3.2 : 2;
        out.push(`<path class="${cls}" d="${smoothPath(xy)}" fill="none" stroke-width="${f(w * u)}" ${j.alt ? `stroke-dasharray="${f(6 * u)} ${f(5 * u)}"` : ""} stroke-linecap="round" marker-end="url(#${id}-${on && !j.alt ? "a" : "af"})"><title>${escX(s.label)}</title></path>`);
        if (!j.alt && (on || !anyHi)) {
          const mid = xy[Math.floor(xy.length / 2)];
          const mx = xy.length === 2 ? (xy[0][0] + xy[1][0]) / 2 : mid[0];
          const my = xy.length === 2 ? (xy[0][1] + xy[1][1]) / 2 : mid[1];
          stepNums.push(`<g class="step-num${on ? " on" : ""}" data-scene="${s.scene}"><circle cx="${f(mx)}" cy="${f(my)}" r="${f(9 * u)}"/><text x="${f(mx)}" y="${f(my + 3.6 * u)}" font-size="${f(10.5 * u)}">${i + 1}</text></g>`);
        }
      });
    });

    // Points
    const focusSet = new Set(opts.points || []);
    Object.entries(points).forEach(([k, p]) => {
      if (p.map !== mapId) return;
      if (p.kind === "none" || (p.minor && !focusSet.has(k))) return;
      const [x, y] = pr.xy(p.lat, p.lng);
      if (x < vx - vw * 0.05 || x > vx + vw * 1.05 || y < vy - vh * 0.05 || y > vy + vh * 1.05) return;
      const isF = focusSet.has(k) && (opts.highlight || []).includes(k);
      const term = p.term ? ` data-term="${p.term}" tabindex="0" role="button"` : "";
      const name = escX(p.name);
      if (p.kind === "label" || p.kind === "water") {
        const big = p.kind === "label" && /^[A-Z ]+$/.test(p.name);
        out.push(`<text x="${f(x)}" y="${f(y)}" class="${big ? "region-label" : "feature-label"}${p.term ? " linked" : ""}${isF ? " focus" : ""}" font-size="${f(fs * (big ? 1.05 : 0.85))}" text-anchor="${p.lab === "r" ? "start" : p.lab === "l" ? "end" : "middle"}"${p.rot ? ` transform="rotate(${p.rot} ${f(x)} ${f(y)})"` : ""}${term}>${name}</text>`);
        return;
      }
      const r = (isF ? 6.5 : 4.5) * u;
      const off = 10 * u;
      let tx = x, ty = y, anchor = "middle";
      let lab = (opts.labs && opts.labs[k]) || p.lab; // a map may move a crowded label
      const estW = p.name.length * fs * 0.64 + 6 * u; // keep labels inside the frame
      if (lab === "l" && x - off - estW < vx) lab = "r";
      else if (lab === "r" && x + off + estW > vx + vw) lab = "l";
      else if ((lab === "t" || lab === "b") && x - estW / 2 < vx) lab = "r";
      else if ((lab === "t" || lab === "b") && x + estW / 2 > vx + vw) lab = "l";
      if (lab === "r") { tx = x + off; ty = y + fs * 0.35; anchor = "start"; }
      else if (lab === "l") { tx = x - off; ty = y + fs * 0.35; anchor = "end"; }
      else if (lab === "t") { ty = y - off; }
      else { ty = y + off + fs * 0.75; }
      const sub = p.sub && (zoomed || isF) ? `<tspan x="${f(tx)}" dy="${f(fs * 1.05)}" class="pt-sub" font-size="${f(fs * 0.72)}">${escX(p.sub)}</tspan>` : "";
      out.push(`<g class="pt${p.term ? " linked" : ""}${isF ? " focus" : ""}${p.note === "alt" ? " alt" : ""}"${term}>
        ${isF ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(14 * u)}" class="pt-halo"/>` : ""}
        <circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" class="pt-dot"/>
        <text x="${f(tx)}" y="${f(ty)}" text-anchor="${anchor}" font-size="${f(fs)}" class="pt-label">${name}${sub}</text>
      </g>`);
    });
    out.push(stepNums.join(""));

    // Scale bar + north
    const sb = mapId === "city" ? (vw > 2500 ? 500 : 200) : [10000, 20000, 50000, 100000, 200000].filter((n) => n <= vw / 5).pop() || 10000;
    const sx = vx + vw - 30 * u - sb, sy = vy + vh - 22 * u;
    out.push(`<g class="scale"><line x1="${f(sx)}" y1="${f(sy)}" x2="${f(sx + sb)}" y2="${f(sy)}" stroke-width="${f(2 * u)}"/>
      <text x="${f(sx + sb / 2)}" y="${f(sy - 6 * u)}" font-size="${f(fs * 0.7)}" text-anchor="middle">${m.unit === "m" ? sb + " m" : sb / 1000 + " km"}</text></g>`);
    out.push(`<g class="north" transform="translate(${f(vx + 26 * u)} ${f(vy + 30 * u)})"><path d="M0 ${f(-14 * u)}L${f(6 * u)} ${f(6 * u)}L0 ${f(2 * u)}L${f(-6 * u)} ${f(6 * u)}Z"/><text y="${f(20 * u)}" font-size="${f(fs * 0.7)}" text-anchor="middle">N</text></g>`);
    out.push(`</svg>`);
    return out.join("");
  }

  window.ATLAS = { maps, points, journeys, focus, svg };
})();
