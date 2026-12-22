// Tamboti's content: the six regions, the small-group departures with their seat plans, guest stories, the example
// WhatsApp and email updates, the lead reminders the operator sees, the guides, and example rates for when the live
// Beachcomber feed can't be read. All of it is example content for a sample site, and the pages say so.

/** Photographs (Unsplash CDN ids; MEDIA.md says what each shows). */
export const PHOTO = {
  elephantsDusk: "1564760055775-d63b17a55c44",
  elephantPlains: "1557050543-4d5f4e07ef46",
  elephantGrass: "1535941339077-2dd1c7963098",
  elephantWalk: "1581852017103-68ac65514cf7",
  elephantForest: "1549366021-9f761d450615",
  leopardRock: "1534759846116-5799c33ce22a",
  leopardDark: "1517825738774-7de9363ef735",
  rhinos: "1547970810-dc1eac37d174",
  rhinoCalf: "1535338454770-8be927b5a00b",
  lionesses: "1504173010664-32509aeebb62",
  lionTree: "1546182990-dffeafbe841d",
  lionsNuzzle: "1583499871880-de841d1ace2a",
  cruiserSunset: "1516426122078-c23e76319801",
  acaciaSunset: "1547471080-7cc2caa01a7e",
  acaciaDusk: "1516026672322-bc52d61a55d5",
  giraffeDusk: "1523805009345-7448845a9e53",
  kilimanjaro: "1489392191049-fc10c97e64b6",
  buffaloSunset: "1528277342758-f1d7613953a2",
  zebra: "1526095179574-86e545346ae6",
  roller: "1535083783855-76ae62b2914e",
  eland: "1518709766631-a6a7f45921c3",
  blyde: "1484318571209-661cf29a69c3",
  dunes: "1542401886-65d6c61db217",
  desertDusk: "1612892483236-52d32a0e0ac1",
  beach: "1586500036706-41963de24d8b",
  coastAerial: "1547036967-23d11aacaee0",
  capeTown: "1580060839134-75a5edca2e99",
  campsBay: "1576485290814-1c72aa4bbb8e",
} as const;

export type Region = {
  slug: string;
  name: string;
  country: string;
  /** Where it sits on the map of Africa (map.tsx's 400 × 380 drawing). */
  at: [number, number];
  coords: string;
  tagline: string;
  intro: string;
  hero: string;
  gallery: [string, string];
  /** Months that are at their best (1 = January). */
  best: number[];
  bestTime: string;
  getThere: string;
  wildlife: string[];
  days: [string, string][];
  camps: [string, string][];
};

export const REGIONS: Region[] = [
  {
    slug: "okavango", name: "Okavango Delta", country: "Botswana", at: [235, 287], coords: "19°17′S 22°54′E",
    tagline: "A river that never reaches the sea.",
    intro: "Each winter the Okavango spills into the Kalahari and turns it into a maze of channels, lagoons and palm islands. We move between camps by light aircraft and explore by mokoro, boat, vehicle and on foot.",
    hero: PHOTO.elephantGrass, gallery: [PHOTO.roller, PHOTO.zebra], best: [5, 6, 7, 8, 9, 10],
    bestTime: "May to October, when the floodwater arrives and the game gathers on the islands.",
    getThere: "Fly Johannesburg to Maun (1 h 45), then a light aircraft to camp.",
    wildlife: ["Elephant", "Wild dog", "Lechwe", "Pel's fishing owl"],
    days: [
      ["Into the delta", "A 40-minute flight over the floodplains, lunch on the deck, a first drive along the water's edge."],
      ["By mokoro", "A poler takes you through the papyrus at water level. Reed frogs, lily pads, an elephant crossing ahead."],
      ["Walking the islands", "Out on foot with your guide and a tracker at first light, back for breakfast under the jackalberry trees."],
    ],
    camps: [["Delta Island Camp", "Eight tents on a palm island, reached only by air"], ["Lechwe Plains", "A family camp with two-bedroom tents and a plunge pool"]],
  },
  {
    slug: "sabi-sand", name: "Sabi Sand", country: "South Africa", at: [283, 314], coords: "24°48′S 31°27′E",
    tagline: "The best leopard viewing on the continent.",
    intro: "Private reserves on the unfenced western edge of the Kruger. Guides and trackers have known the same leopards for generations, and vehicles may leave the road to follow them.",
    hero: PHOTO.leopardRock, gallery: [PHOTO.rhinoCalf, PHOTO.blyde], best: [4, 5, 6, 7, 8, 9, 10],
    bestTime: "April to October for dry-season viewing; the summer rains bring newborns and green bush.",
    getThere: "Fly to Skukuza or Hoedspruit (1 h), or drive the Panorama Route from Johannesburg in a day.",
    wildlife: ["Leopard", "Lion", "White rhino", "Buffalo"],
    days: [
      ["Panorama Route", "Blyde River Canyon and God's Window on the drive in, lunch in Graskop, the lodge by sundown."],
      ["Two drives a day", "Out at dawn and again in the late afternoon, with a tracker on the bonnet seat and a fire to come home to."],
      ["A morning on foot", "A guided walk to read the tracks from the night, then a slow afternoon at the hide."],
    ],
    camps: [["Tamboti River Lodge", "Six suites over the Sand River, a boma and a pool deck"], ["Marula Ridge", "A private-use house for families and small groups"]],
  },
  {
    slug: "serengeti", name: "Serengeti", country: "Tanzania", at: [301, 202], coords: "2°19′S 34°50′E",
    tagline: "Two million animals on the move.",
    intro: "The great migration follows the rain in a slow circle between the Serengeti and the Masai Mara. Our mobile camps move with it, so the herds are never far from your tent.",
    hero: PHOTO.cruiserSunset, gallery: [PHOTO.buffaloSunset, PHOTO.lionesses], best: [1, 2, 6, 7, 8, 9, 10],
    bestTime: "June to October for the river crossings in the north; January and February for calving in the south.",
    getThere: "Fly Johannesburg to Kilimanjaro (3 h 15), then a light aircraft into the park.",
    wildlife: ["Wildebeest", "Lion", "Cheetah", "Crocodile"],
    days: [
      ["Following the herds", "Your guide reads the rain and the radio, and you head to wherever the herds are crossing that week."],
      ["The Mara River", "A long day at the river with a picnic, waiting for the first wildebeest to make up its mind."],
      ["Balloon at dawn", "An hour over the plains as the sun comes up, then breakfast in the grass where you land."],
    ],
    camps: [["Migration Camp North", "Ten canvas tents that move twice a year with the herds"], ["Kopje House", "Stone and thatch on a granite outcrop, open all year"]],
  },
  {
    slug: "amboseli", name: "Amboseli", country: "Kenya", at: [315, 205], coords: "2°39′S 37°15′E",
    tagline: "Elephants under the snows of Kilimanjaro.",
    intro: "Swamps fed by Kilimanjaro's snowmelt keep Amboseli green when the plains around it are dust. It is home to some of the most studied elephant families in Africa, and to big-tusked bulls.",
    hero: PHOTO.kilimanjaro, gallery: [PHOTO.elephantPlains, PHOTO.giraffeDusk], best: [1, 2, 6, 7, 8, 9, 10],
    bestTime: "June to October and January to February, when the mountain is clearest at dawn.",
    getThere: "Fly Johannesburg to Nairobi (4 h), then 45 minutes by light aircraft.",
    wildlife: ["Elephant", "Giraffe", "Hippo", "Flamingo"],
    days: [
      ["The mountain at dawn", "Kilimanjaro shows itself for an hour after sunrise. Coffee on the vehicle, elephants walking to the swamps."],
      ["With the Maasai", "A morning with a Maasai guide on the conservancy land around the park."],
      ["The swamps", "Elephants up to their shoulders in water, hippos, pelicans and a picnic on Observation Hill."],
    ],
    camps: [["Kilima Tented Camp", "Fourteen tents facing the mountain on a private conservancy"], ["Ol Tukai House", "A four-bedroom house with its own guide and vehicle"]],
  },
  {
    slug: "namib", name: "Namib Desert", country: "Namibia", at: [194, 313], coords: "24°44′S 15°17′E",
    tagline: "The oldest desert on earth.",
    intro: "Red dunes taller than any building in Africa, dry riverbeds where desert-adapted elephant and giraffe find water, and night skies with no light for a hundred kilometres.",
    hero: PHOTO.dunes, gallery: [PHOTO.desertDusk, PHOTO.giraffeDusk], best: [4, 5, 6, 7, 8, 9],
    bestTime: "April to September, when the days are mild and the nights are cold and clear.",
    getThere: "Fly Johannesburg to Windhoek (2 h), then by light aircraft or a slow road trip south.",
    wildlife: ["Oryx", "Desert elephant", "Brown hyena", "Giraffe"],
    days: [
      ["Sossusvlei at sunrise", "Up the dunes before the heat, then down to the white clay pan of Deadvlei."],
      ["Across the gravel plains", "A long drive with your guide, looking for oryx, springbok and fairy circles."],
      ["Under the stars", "A sleep-out on a deck in the dunes with a telescope and a bedroll."],
    ],
    camps: [["Dune Star Camp", "Nine stone-and-canvas suites on a private reserve"], ["Kuiseb Lodge", "On the edge of the canyon, with a resident astronomer"]],
  },
  {
    slug: "zanzibar", name: "Zanzibar coast", country: "Tanzania", at: [326, 221], coords: "6°09′S 39°12′E",
    tagline: "Salt water at the end of the dust.",
    intro: "Most of our East African safaris end here: white sand, warm water, dhows at sunset and the old stone town. A few slow days to let the bush settle in.",
    hero: PHOTO.coastAerial, gallery: [PHOTO.beach, PHOTO.coastAerial], best: [1, 2, 6, 7, 8, 9, 10, 12],
    bestTime: "June to October and December to February, between the long and short rains.",
    getThere: "A one-hour flight from the Serengeti, or fly direct from Johannesburg (3 h 30).",
    wildlife: ["Green turtle", "Dolphin", "Red colobus", "Whale shark (Oct–Mar)"],
    days: [
      ["Stone Town", "A walk through the alleys, the spice market and the old fort, dinner on a rooftop."],
      ["Mnemba", "Snorkelling the atoll with turtles and dolphins, lunch on the dhow."],
      ["Nothing at all", "A day on the beach. You have earned it."],
    ],
    camps: [["Matemwe Beach House", "Twelve rooms on the reef, no shoes required"], ["Kizimkazi Retreat", "Villas with private pools on the quiet south coast"]],
  },
];

export const region = (slug: string) => REGIONS.find((r) => r.slug === slug);
/** The old route file imports `destination`. */
export const destination = region;

/** A small-group departure (Tribe Site Pro: bookings with seat limits). */
export type Departure = {
  slug: string;
  name: string;
  region: string;
  dates: string;
  nights: number;
  /** "cruiser": a game-drive vehicle, three benches of two (every seat a window); "caravan": a 12-seat bush plane. */
  vehicle: "cruiser" | "caravan";
  rows: number;
  taken: string[];
  price: string;
  includes: string;
  guide: string;
};

export const DEPARTURES: Departure[] = [
  {
    slug: "okavango-may", name: "The delta by air and water", region: "okavango", dates: "8–14 May 2027", nights: 6, vehicle: "caravan", rows: 6,
    taken: ["1A", "1B", "2A", "3B", "4A", "4B", "5A"], price: "R118 500",
    includes: "Flights from Johannesburg, three camps, all meals and drinks, mokoro and walking safaris.", guide: "Neo Sithole",
  },
  {
    slug: "sabi-june", name: "Leopard week in the Sabi Sand", region: "sabi-sand", dates: "14–19 June 2027", nights: 5, vehicle: "cruiser", rows: 3,
    taken: ["1A", "2B"], price: "R64 900",
    includes: "The Panorama Route by road, five nights at Tamboti River Lodge, two drives a day and a walking morning.", guide: "Pieter Botha",
  },
  {
    slug: "serengeti-july", name: "The river crossings", region: "serengeti", dates: "18–26 July 2027", nights: 8, vehicle: "caravan", rows: 6,
    taken: ["1A", "1B", "2A", "2B", "3A", "3B", "4A", "5B", "6A"], price: "R142 000",
    includes: "Flights, eight nights in mobile and permanent camps, the balloon flight and three nights in Zanzibar.", guide: "Joseph Mollel",
  },
  {
    slug: "amboseli-sept", name: "Kilimanjaro skies", region: "amboseli", dates: "2–7 Sept 2027", nights: 5, vehicle: "cruiser", rows: 3,
    taken: ["1A", "1B", "3A", "3B"], price: "R79 400",
    includes: "Flights via Nairobi, five nights on a private conservancy, a Maasai-guided walk and all park fees.", guide: "Joseph Mollel",
  },
  {
    slug: "namib-oct", name: "Dunes and desert elephants", region: "namib", dates: "3–9 Oct 2027", nights: 6, vehicle: "caravan", rows: 6,
    taken: ["1A", "2A", "2B", "6B"], price: "R96 800",
    includes: "Fly-in safari from Windhoek, two desert camps, a sleep-out under the stars and Sossusvlei at sunrise.", guide: "Anna Shikongo",
  },
];

export const LETTERS = ["A", "B"] as const;
export const seatsIn = (d: Departure) => d.rows * 2;
export const seatsLeft = (d: Departure) => seatsIn(d) - d.taken.length;

/** Example Beachcomber rates, shown (and labelled) only when the live feed can't be read. */
export const EXAMPLE_RATES: { hotel: string; star: string; nights: number; board: string; from: string }[] = [
  { hotel: "Paradis Beachcomber Golf Resort", star: "5★", nights: 7, board: "Half board", from: "R38 900" },
  { hotel: "Trou aux Biches Beachcomber", star: "5★", nights: 7, board: "Half board", from: "R34 500" },
  { hotel: "Shandrani Beachcomber", star: "4★", nights: 7, board: "All inclusive", from: "R36 200" },
  { hotel: "Canonnier Beachcomber", star: "4★", nights: 7, board: "Half board", from: "R27 800" },
];

/** Example guest stories. */
export const STORIES: { region: string; who: string; trip: string; when: string; text: string; photo: string }[] = [
  { region: "sabi-sand", who: "Lindiwe and Sipho, Pretoria", trip: "Leopard week", when: "June 2026", photo: PHOTO.leopardRock,
    text: "Pieter knew the leopard by name and knew where she would be. We sat with her for an hour and nobody said a word." },
  { region: "okavango", who: "The Naidoo family, Durban", trip: "Delta by air and water", when: "August 2026", photo: PHOTO.elephantGrass,
    text: "The mokoro morning is the one the children talk about. Elephants crossing a channel twenty metres away, and total silence." },
  { region: "serengeti", who: "Johan and Marike, Stellenbosch", trip: "The river crossings", when: "July 2026", photo: PHOTO.buffaloSunset,
    text: "We waited four hours at the river and it was worth every minute. The planning before we left was as good as the trip." },
  { region: "namib", who: "Ama O., Johannesburg", trip: "Dunes and desert elephants", when: "September 2025", photo: PHOTO.dunes,
    text: "I travelled alone and never felt it. The sleep-out in the dunes was the quietest night of my life." },
];

/** The WhatsApp and email updates a guest gets (Tribe Site Pro). Example messages. */
export const MESSAGES: { channel: "whatsapp" | "email"; title?: string; text: string; time: string }[] = [
  { channel: "whatsapp", text: "Hi Lindiwe, it's Pieter from Tamboti. Your Sabi Sand proposal Q-2207 is ready: 5 nights, road transfers included. Tap to view.", time: "09:12" },
  { channel: "email", title: "Seats held: Leopard week, 14–19 June", text: "Seats 2A and 3B on the vehicle are yours for 48 hours.", time: "09:13" },
  { channel: "whatsapp", text: "A reminder that your deposit is due on Friday. Reply PAY and we'll send the secure link again.", time: "Tue 08:00" },
  { channel: "email", title: "Your safari documents", text: "Vouchers, flight times, a packing list and your day-by-day.", time: "Thu 16:40" },
  { channel: "whatsapp", text: "Three days to go. Soft bags only on the light aircraft, 20 kg each. See you at the lodge.", time: "Sat 10:05" },
];

/** What the operator sees when a lead goes quiet (Tribe Site Pro: lead reminders). Example data. */
export const REMINDERS: { who: string; what: string; quiet: string; action: string }[] = [
  { who: "Pieter", what: "Sabi Sand proposal for the Dlamini family", quiet: "3 days", action: "Follow up" },
  { who: "Neo", what: "Okavango enquiry from Jaco, 4 guests", quiet: "2 days", action: "WhatsApp nudge" },
  { who: "Joseph", what: "2 seats held on the river crossings", quiet: "36 h", action: "Hold ends tomorrow" },
  { who: "Anna", what: "Namib proposal opened 4 times", quiet: "1 day", action: "Call now" },
];

export const GUIDES: [string, string, string][] = [
  ["Neo Sithole", "Head guide, Okavango", "Grew up in Maun and has poled a mokoro since he was nine. Twenty years in the delta."],
  ["Pieter Botha", "Lowveld & Sabi Sand", "A tracker before he was a guide. Knows six generations of the Sand River leopards."],
  ["Joseph Mollel", "East Africa", "Maasai-born, Arusha-trained. Has followed the migration for fourteen seasons."],
  ["Anna Shikongo", "Namibia", "A geologist turned guide. Will tell you how old the sand under your feet is."],
];
