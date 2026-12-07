/* ================================================================== *
 *  Evi & Marit, Run Coach · op naar de kwart marathon van Rotterdam
 *  18 weken (ma 7 dec 2026 t/m zo 11 apr 2027), twee loopdagen: di + do.
 *  Doel: 1/4 marathon Rotterdam (10,55 km) onder het uur (gem. 5:40/km).
 *  Allebei hetzelfde schema; ieder kiest haar naam en heeft eigen voortgang.
 *  Naast korfbal op ma en wo, dus het lopen is vooral rustig en opbouwend.
 *  Alles lokaal in de browser. Geen server nodig.
 * ================================================================== */

const CONFIG = {
  unit:       "km",
  zonePaceSuffix: "",
  footEmoji:  "🏃‍♀️",
  mottos: [
    "Klaar voor de start, strijder? 💙",
    "Lekker begonnen, strijder!",
    "Je bouwt 'm mooi op, strijder.",
    "Over de helft, doorpakken! ⚡",
    "Rotterdam komt eraan, strijder!",
    "Kwart marathon gelopen! Trots op je! 🏅",
  ],
  appName:    "Evi & Marit",
  runner:     "Evi & Marit",
  goal:       "Kwart marathon onder het uur",
  startDate:  new Date(2026, 11, 7),
  storeKey:   "evimarit.log.samen",
  coachName:  "Coach Bart",
  coachHandle:"@bartlopen",
  coachPhoto: "coach.jpg",
  athleteWord:"strijder",
  catchphrase:"Zet 'm op, strijder!",
};

const RUNNER = CONFIG.runner;
const GOAL = CONFIG.goal;
const START_DATE = CONFIG.startDate;

/* ----- Evi en Marit: wie heeft de app open? -------------------------- *
 *  Zelfde schema, ieder haar eigen voortgang op haar eigen telefoon.
 *  Nog niemand gekozen? Dan komt het onder "samen" te staan; bij de eerste
 *  keuze gaan die vinkjes mee naar wie er kiest.
 * --------------------------------------------------------------------- */
const WIE_KEY = "evimarit.wie";
const LOPERS = [["Evi", "💙"], ["Marit", "🩵"]];
const SAMEN_KEY = CONFIG.storeKey;
function wieBenIk() {
  try { return localStorage.getItem(WIE_KEY) || ""; } catch { return ""; }
}
function persoonsKey() {
  const wie = wieBenIk();
  return wie ? `evimarit.log.${wie.toLowerCase()}` : SAMEN_KEY;
}
const mijnNaam = () => wieBenIk() || "Evi en Marit";
let STORE_KEY = persoonsKey();
const TOTAL_WEEKS = 18;
const UNIT = CONFIG.unit === "min" ? "min" : "km";
const UNIT_LABEL = UNIT;
const nlNum = (v) => String(v).replace(".", ",");
const ZONE_SUFFIX = CONFIG.zonePaceSuffix ?? "/km";
const COACH_INITIAL = (CONFIG.coachName.replace(/^coach\s+/i, "")[0] || "C").toUpperCase();

/* --- Tempozones ------------------------------------------------------ */
const ZONES = [
  { key: "herstel",  name: "Wandelen & herstel",    pace: "heel rustig",  info: "RPE 1–2 · op adem komen" },
  { key: "interval", name: "Hardlopen en wandelen", pace: "afwisselen",   info: "RPE 3–4 in de loopstukjes · praten kan" },
  { key: "duur",     name: "Rustig",                pace: "6:30–7:00/km", info: "RPE 3–4 · je kunt nog kletsen" },
  { key: "lang",     name: "Lange duurloop",        pace: "6:30–7:00/km", info: "RPE 3–4 · de langste van je week" },
  { key: "tempo",    name: "Vlot",                  pace: "5:50–6:05/km", info: "RPE 6 · korte zinnen lukken nog" },
  { key: "doel",     name: "Racetempo",             pace: "5:30–5:40/km", info: "RPE 7 · het tempo voor onder het uur" },
];
const zoneByKey = Object.fromEntries(ZONES.map((z) => [z.key, z]));

/* --- Coach Bart (@bartlopen) ---------------------------------------- */
const COACH = {
  interval: [
    "Stukje rennen, stukje wandelen. Zo hoort het in het begin, strijder.",
    "Je conditie van korfbal is top. Je benen moeten nog wennen aan lopen, daarom de wandelpauzes.",
    "Rustig in de loopstukjes: je moet nog kunnen kletsen.",
    "Geen haast. Elke week een beetje meer, zo bouw je 'm sterk op.",
  ],
  duur: [
    "Rustig, strijder. Kun je praten? Dan zit je precies goed.",
    "Rustig lopen voelt misschien te makkelijk. Dat is juist de bedoeling.",
    "Schouders los, rustige adem. Lekker bezig.",
    "Deze rustige kilometers zijn je fundament. Saai, maar goud waard.",
  ],
  lang: [
    "De langste van je week. Rustiger starten dan je wilt.",
    "Tijd op de benen telt. Elke minuut maakt je sterker.",
    "Verdeel je krachten. Je kunt verder dan je denkt, strijder.",
    "Rustig tempo, hoofd erbij. Jij maakt dit af.",
  ],
  tempo: [
    "Vandaag mag het vlot, strijder. Stevig, maar niet alles geven.",
    "Vlot is geen sprint: korte zinnen moeten nog lukken.",
    "Tussen de blokken echt rustig joggen. Dat hoort erbij.",
    "Gelijkmatig is de kunst: het laatste blok net zo snel als het eerste.",
  ],
  doel: [
    "Racetempo! Zo voelt onder het uur. Onthoud dit gevoel.",
    "5:30 tot 5:40 per km. Niet sneller, ook al kan het.",
    "Je oefent je race. Rustig starten, gelijkmatig blijven.",
    "Dit tempo gaat elke week makkelijker voelen, strijder. 💙",
  ],
  herstel: [
    "Rustig aan vandaag. Herstel is ook trainen.",
    "Kort en makkelijk. Je laadt op voor wat komt.",
    "Niets forceren, gewoon lekker bewegen.",
    "Slim getraind is half gewonnen. Goed bezig, strijder.",
  ],
};
const coachLine = (zone) => {
  const arr = COACH[zone] || COACH.duur;
  return arr[Math.floor(Math.random() * arr.length)];
};

const DONE = [
  "💪 Knap gedaan, strijder!",
  "🔥 Weer eentje afgevinkt, trots op je!",
  "👏 Lekker bezig, strijder.",
  "🌟 Mooi volgehouden. Zo bouw je 'm op.",
  "✅ Weer een stukje sterker geworden.",
  "💙 Weer een stapje dichter bij Rotterdam.",
];

const WHY = {
  interval: "Je bent fit van korfbal, maar hardlopen is een andere belasting: elke pas landt op dezelfde manier, duizenden keren achter elkaar. Je hart en longen kunnen dat al, je pezen en botten moeten nog wennen. Door lopen en wandelen af te wisselen bouw je dat veilig op.",
  duur:     "Rustig lopen bouwt je duurvermogen: een sterker hart en benen die langer meegaan. Het meeste van je lopen hoort rustig te zijn. Snelheid krijg je van korfbal en later van de vlotte blokken.",
  lang:     "De langste loop van je week maakt je klaar voor de afstand. Rustig tempo, gewoon volhouden. Zo wordt 10,55 km straks iets wat je kunt, niet iets wat je hoopt.",
  tempo:    "Vlotte blokken leren je lichaam een hoger tempo langer vol te houden. Daardoor gaat racetempo straks makkelijker voelen. We houden het gecontroleerd, met rustig joggen ertussen.",
  doel:     "Hier oefen je het tempo van je race: 5:30 tot 5:40 per km. Zo weet je op 11 april precies hoe onder het uur voelt, en start je niet te hard.",
  herstel:  "Heel rustig bewegen houdt je los zonder nieuwe belasting. Juist op de rustige momenten word je sterker.",
};

/* --- Helpers om het schema compact te schrijven ---------------------- */
const di = (o) => ({ day: "di", dayLabel: "Dinsdag",   kind: "Hardlopen en wandelen", ...o });
const dn = (o) => ({ day: "do", dayLabel: "Donderdag", kind: "Hardlopen en wandelen", ...o });
const zo = (o) => ({ day: "zo", dayLabel: "Zondag",    kind: "Wedstrijd", ...o });
const runWalkBlock = (repeats, runMinutes, walkMinutes, runText = "rustig hardlopen") => {
  const nl = (value) => String(value).replace(".", ",");
  const pauses = Math.max(0, repeats - 1);
  return `${repeats}× ${nl(runMinutes)} min ${runText}; wandel ${nl(walkMinutes)} min tussen de loopblokken (${pauses} wandelpauzes, niet na het laatste blok)`;
};
const IN = "5 min stevig inwandelen";
const UIT = "5 min uitwandelen";

/* --- Het schema ----------------------------------------------------- */
const PLAN = [
  /* ---------- Fase 1 · Wennen aan lopen ---------- */
  { week: 1, dates: "7–13 dec", phase: "Fase 1 · Wennen aan lopen", note: "Welkom! Je bent fit van korfbal, dus je conditie is er al. Je benen moeten alleen nog wennen aan lopen. Daarom beginnen we met hardlopen en wandelen.", sessions: [
    di({ zone: "interval", km: 2.5, title: "Kennismaken · 6× 2 min", goal: "Rustig beginnen", why: "Je eerste loop! Het voelt misschien te makkelijk, en dat is precies goed. Je conditie is er al, maar je pezen en botten wennen langzamer dan je longen. Zo begin je zonder gedoe.", blocks: [
      IN, runWalkBlock(6, 2, 1.5), UIT,
      "Rustig is écht rustig: je kunt nog praten",
    ] }),
    dn({ zone: "interval", km: 3, title: "5× 3 min", goal: "Iets langere loopstukjes", blocks: [
      IN, runWalkBlock(5, 3, 1.5), UIT,
    ] }),
  ]},
  { week: 2, dates: "14–20 dec", phase: "Fase 1 · Wennen aan lopen", note: "De loopstukjes worden langer, de wandelpauzes korter.", sessions: [
    di({ zone: "interval", km: 3.5, title: "5× 4 min", goal: "Langer volhouden", blocks: [
      IN, runWalkBlock(5, 4, 1), UIT,
    ] }),
    dn({ zone: "interval", km: 4, title: "4× 6 min", goal: "Al 24 minuten lopen", blocks: [
      IN, runWalkBlock(4, 6, 1.5), UIT,
    ] }),
  ]},
  { week: 3, dates: "21–27 dec", phase: "Fase 1 · Wennen aan lopen", note: "Kerstweek! Ligt korfbal stil? Dan heb je misschien extra energie. Toch rustig houden, dat betaalt zich later terug.", sessions: [
    di({ zone: "interval", km: 4, title: "3× 8 min", goal: "Grotere blokken", blocks: [
      IN, runWalkBlock(3, 8, 1.5), UIT,
    ] }),
    dn({ zone: "interval", km: 4, title: "🎄 2× 12 min", goal: "Kerstavondrondje", blocks: [
      IN, runWalkBlock(2, 12, 2), UIT,
      "Lekker rustig, daarna van de kerst genieten",
    ] }),
  ]},
  { week: 4, dates: "28 dec–3 jan", phase: "Fase 1 · Wennen aan lopen", note: "Oud en nieuw, en donderdag je eerste mijlpaal: 20 minuten aan één stuk!", sessions: [
    di({ zone: "interval", km: 4, title: "3× 9 min", goal: "Klaar maken voor donderdag", blocks: [
      IN, runWalkBlock(3, 9, 1), UIT,
    ] }),
    dn({ zone: "duur", km: 3.5, kind: "Mijlpaal", title: "🎉 20 min aan één stuk", goal: "Je eerste keer zonder wandelen", why: "Vier weken geleden liep je 2 minuten, nu 20 aan één stuk. Rustig starten is hier het hele geheim. Wordt het zwaar? Langzamer lopen mag altijd, stoppen hoeft niet.", blocks: [
      IN, "20 min rustig aan één stuk", UIT,
      "Te zwaar? Gewoon langzamer, niet harder",
    ] }),
  ]},

  /* ---------- Fase 2 · Aan één stuk door ---------- */
  { week: 5, dates: "4–10 jan", phase: "Fase 2 · Aan één stuk door", note: "Vanaf nu loop je aan één stuk. De minuten groeien rustig, het tempo blijft laag.", sessions: [
    di({ zone: "duur", km: 4, kind: "Rustig", title: "25 min rustig", goal: "Wennen aan doorlopen", blocks: [
      IN, "25 min rustig aan één stuk (6:30–7:00/km)", UIT,
    ] }),
    dn({ zone: "lang", km: 4.5, kind: "Lange duurloop", title: "30 min aan één stuk", goal: "Een half uur!", blocks: [
      IN, "30 min rustig aan één stuk", UIT,
    ] }),
  ]},
  { week: 6, dates: "11–17 jan", phase: "Fase 2 · Aan één stuk door", sessions: [
    di({ zone: "duur", km: 4.5, kind: "Rustig", title: "25 min + versnellingen", goal: "Soepel leren lopen", blocks: [
      IN, "25 min rustig (6:30–7:00/km)",
      "4× 20 sec soepel versnellen op een vlak stuk, met 1 min wandelen ertussen",
      UIT,
    ] }),
    dn({ zone: "lang", km: 5.5, kind: "Lange duurloop", title: "35 min rustig", goal: "Tijd op de benen", blocks: [
      IN, "35 min rustig aan één stuk", UIT,
    ] }),
  ]},
  { week: 7, dates: "18–24 jan", phase: "Fase 2 · Aan één stuk door", sessions: [
    di({ zone: "duur", km: 5, kind: "Rustig", title: "30 min + versnellingen", goal: "Soepel en ontspannen", blocks: [
      IN, "30 min rustig (6:30–7:00/km)",
      "4× 20 sec soepel versnellen op een vlak stuk, met 1 min wandelen ertussen",
      UIT,
    ] }),
    dn({ zone: "lang", km: 6, kind: "Lange duurloop", title: "6 km aan één stuk", goal: "Ruim een half uur doorlopen", blocks: [
      IN, "6 km rustig (ongeveer 40 min)", UIT,
    ] }),
  ]},
  { week: 8, dates: "25–31 jan", phase: "Fase 2 · Aan één stuk door", recovery: true, note: "Rustweek: iets korter, zodat je lijf de opbouw kan verwerken. Hier word je sterker van.", sessions: [
    di({ zone: "duur", km: 4, kind: "Rustig", title: "Rustig 25 min", goal: "Lekker luchtig", blocks: [
      IN, "25 min rustig", UIT,
    ] }),
    dn({ zone: "duur", km: 5, kind: "Rustig", title: "Rustig 5 km", goal: "Ontspannen lopen", blocks: [
      IN, "5 km rustig", UIT,
    ] }),
  ]},

  /* ---------- Fase 3 · Sterker en sneller ---------- */
  { week: 9, dates: "1–7 feb", phase: "Fase 3 · Sterker en sneller", note: "Nu komt er op dinsdag vlot werk bij. Donderdag blijft rustig en groeit door.", sessions: [
    di({ zone: "tempo", km: 5.5, kind: "Vlot", title: "3× 5 min vlot", goal: "Eerste keer vlot", blocks: [
      IN, "1,5 km rustig inlopen",
      "3× 5 min vlot (5:50–6:05/km), met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 6.5, kind: "Lange duurloop", title: "6,5 km rustig", goal: "Een stukje verder", blocks: [
      IN, "6,5 km rustig", UIT,
    ] }),
  ]},
  { week: 10, dates: "8–14 feb", phase: "Fase 3 · Sterker en sneller", sessions: [
    di({ zone: "tempo", km: 6, kind: "Vlot", title: "4× 5 min vlot", goal: "Een blok erbij", blocks: [
      IN, "1,5 km rustig inlopen",
      "4× 5 min vlot (5:50–6:05/km), met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 7, kind: "Lange duurloop", title: "7 km rustig", goal: "Tijd op de benen", blocks: [
      IN, "7 km rustig", UIT,
    ] }),
  ]},
  { week: 11, dates: "15–21 feb", phase: "Fase 3 · Sterker en sneller", sessions: [
    di({ zone: "tempo", km: 6.5, kind: "Vlot", title: "3× 8 min vlot", goal: "Langere blokken", blocks: [
      IN, "1,5 km rustig inlopen",
      "3× 8 min vlot (5:50–6:05/km), met 2,5 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 8, kind: "Lange duurloop", title: "8 km rustig", goal: "Op weg naar de 10", blocks: [
      IN, "8 km rustig", "Neem wat te drinken mee als het warm is", UIT,
    ] }),
  ]},
  { week: 12, dates: "22–28 feb", phase: "Fase 3 · Sterker en sneller", note: "Testweek! Dinsdag loop je 5 km zo vlot als je volhoudt. Donderdag lekker rustig bijkomen.", sessions: [
    di({ zone: "doel", km: 7, kind: "Testloop", title: "⏱️ 5 km testloop", goal: "Waar sta je nu?", why: "Deze testloop laat zien hoe ver je al bent. Rond de 27 minuten of sneller? Dan is onder het uur op de kwart marathon goed haalbaar. Langzamer? Geen zorgen, je hebt nog zes weken en daar haal je veel uit.", blocks: [
      IN, "1,5 km rustig inlopen, met 3× 20 sec versnellen",
      "5 km zo vlot als je gelijkmatig volhoudt",
      "Start rustig, de laatste km mag je alles geven",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "duur", km: 6, kind: "Rustig", title: "Rustig 6 km", goal: "Bijkomen van je test", blocks: [
      IN, "6 km rustig", UIT,
    ] }),
  ]},

  /* ---------- Fase 4 · Op racetempo ---------- */
  { week: 13, dates: "1–7 mrt", phase: "Fase 4 · Op racetempo", note: "Nu oefen je het tempo van je race: 5:30–5:40 per km. Zo voelt onder het uur straks vertrouwd.", sessions: [
    di({ zone: "doel", km: 6.5, kind: "Racetempo", title: "3× 1,5 km racetempo", goal: "Voelen hoe onder het uur voelt", blocks: [
      IN, "1,5 km rustig inlopen",
      "3× 1,5 km op racetempo (5:30–5:40/km), met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 9, kind: "Lange duurloop", title: "9 km rustig", goal: "Bijna de afstand", blocks: [
      IN, "9 km rustig", "Neem wat te drinken mee", UIT,
    ] }),
  ]},
  { week: 14, dates: "8–14 mrt", phase: "Fase 4 · Op racetempo", note: "Donderdag je eerste 10 km. Rustig, op je eigen tempo. Dan weet je: ik kan het.", sessions: [
    di({ zone: "doel", km: 7.5, kind: "Racetempo", title: "4× 1,5 km racetempo", goal: "Een blok erbij", blocks: [
      IN, "1,5 km rustig inlopen",
      "4× 1,5 km op racetempo (5:30–5:40/km), met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 10, kind: "Mijlpaal", title: "🎯 Je eerste 10 km", goal: "De afstand, in je eigen tempo", why: "In december liep je 2 minuten, nu 10 km. Rustig, op 6:30–7:00 per km. Het gaat hier niet om de tijd, maar om het gevoel: ik kan deze afstand.", blocks: [
      IN, "10 km rustig (6:30–7:00/km)", "Rustig starten is hier alles", UIT,
    ] }),
  ]},
  { week: 15, dates: "15–21 mrt", phase: "Fase 4 · Op racetempo", recovery: true, note: "Rustweek na je eerste 10 km. Korter, zodat je fris de laatste weken in gaat.", sessions: [
    di({ zone: "duur", km: 5, kind: "Rustig", title: "5 km + versnellingen", goal: "Los en soepel", blocks: [
      IN, "5 km rustig",
      "4× 20 sec soepel versnellen, met 1 min wandelen ertussen",
      UIT,
    ] }),
    dn({ zone: "duur", km: 7, kind: "Rustig", title: "Rustig 7 km", goal: "Ontspannen", blocks: [
      IN, "7 km rustig", UIT,
    ] }),
  ]},
  { week: 16, dates: "22–28 mrt", phase: "Fase 4 · Op racetempo", note: "Je zwaarste week. Donderdag de generale: de hele afstand, met het einde op racetempo.", sessions: [
    di({ zone: "doel", km: 8, kind: "Racetempo", title: "2× 3 km racetempo", goal: "Langer op racetempo", blocks: [
      IN, "1,5 km rustig inlopen",
      "2× 3 km op racetempo (5:30–5:40/km), met 3 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "lang", km: 10.5, kind: "Generale", title: "Generale · 10,5 km", goal: "De hele afstand, met een sterk einde", blocks: [
      IN, "8 km rustig",
      "Laatste 2,5 km op racetempo (5:30–5:40/km)",
      "Kleed je zoals op de racedag, dan weet je wat werkt",
      UIT,
    ] }),
  ]},

  /* ---------- Fase 5 · Raceweken ---------- */
  { week: 17, dates: "29 mrt–4 apr", phase: "Fase 5 · Raceweken", taper: true, note: "Vanaf nu bouwen we af. Minder lopen, wel scherp blijven. Zo sta je fris aan de start.", sessions: [
    di({ zone: "doel", km: 7, kind: "Racetempo", title: "3× 2 km racetempo", goal: "Scherp blijven", blocks: [
      IN, "1,5 km rustig inlopen",
      "3× 2 km op racetempo (5:30–5:40/km), met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "duur", km: 7, kind: "Rustig", title: "Rustig 7 km", goal: "Lekker ontspannen", blocks: [
      IN, "7 km rustig", UIT,
    ] }),
  ]},
  { week: 18, dates: "5–11 apr", phase: "Fase 5 · Raceweken", race: true, raceLabel: "🏅 Kwart marathon", note: "Raceweek! Kort en makkelijk lopen, goed slapen en zondag genieten in Rotterdam.", sessions: [
    di({ zone: "duur", km: 5, kind: "Rustig", title: "Kort met racetempo", goal: "Benen wakker houden", blocks: [
      IN, "3 km rustig",
      "3× 1 min op racetempo, met 2 min rustig joggen ertussen",
      "1 km rustig uitlopen",
    ] }),
    dn({ zone: "herstel", km: 3, kind: "Herstel & loslopen", title: "Kort met versnellingen", goal: "Fris naar zondag", blocks: [
      IN, "2,5 km heel rustig",
      "3× 20 sec soepel versnellen, met 1 min wandelen ertussen",
      UIT, "Vrijdag en zaterdag rust (ook geen zware korfbal)",
    ] }),
    zo({ zone: "doel", km: 10.55, kind: "Wedstrijd", countdown: "kwart marathon", title: "🏅 Kwart marathon Rotterdam", goal: "Onder het uur, en genieten", why: "Achttien weken geleden liep je 2 minuten. Vandaag loop je 10,55 km door Rotterdam. Rustig starten, je tempo vinden en op het eind alles geven. Je hebt dit verdiend.", blocks: [
      "Onder het uur = gemiddeld 5:40 per km",
      "Km 1 en 2: rustig starten rond 5:45. Het is druk, dat is prima",
      "Km 3 tot 8: je ritme, 5:35–5:40 per km",
      "Laatste 2,5 km: alles wat je nog hebt",
      "Geniet van de sfeer in Rotterdam, strijder. Je hebt hier maanden voor gewerkt 💙",
    ] }),
  ]},
];

/* --- Coach-advies ---------------------------------------------------- */
const INFO = [
  { icon: "🎯", title: "Het doel", items: [
    "De kwart marathon van Rotterdam op zondag 11 april 2027: 10,55 km.",
    "Doel: onder het uur. Dat is gemiddeld 5:40 per km.",
    "18 weken, twee keer per week lopen: dinsdag en donderdag. Lukt dinsdag niet? Maandagochtend mag ook.",
    "Eerst hardlopen en wandelen, vanaf week 5 aan één stuk, vanaf week 9 komt er vlot werk bij.",
    "Week 12: een 5 km testloop. Week 14: je eerste 10 km. Week 16: de generale.",
  ]},
  { icon: "🏐", title: "Lopen naast korfbal", items: [
    "Korfbal op maandag en woensdag is ook training: sprinten, springen en draaien.",
    "Daarom is het meeste lopen rustig. Snelheid heb je al, hier bouw je je duurvermogen.",
    "Stijf na een zware korfbaltraining? Loop de dag erna dan extra rustig of iets korter.",
    "Een korfbalwedstrijd in het weekend telt als extra training. Extra loopjes zijn niet nodig.",
    "Raceweek: vrijdag en zaterdag voor de race geen zware korfbal.",
  ]},
  { icon: "💪", title: "Sterke kuiten en pezen", items: [
    "Lopen vraagt veel van je kuiten en achillespezen. Sterk maken voorkomt gedoe.",
    "Kuitheffen op een traptrede: met twee benen omhoog, op één been heel langzaam zakken. 3× 12, drie keer per week.",
    "Doe ze ook met gebogen knie: dan train je de diepe kuitspier.",
    "Begin elke loop met 5 min stevig wandelen. Koud starten is het zwaarst voor je pezen.",
    "Stijf of gevoelig boven je hiel? Die dag niet lopen, en laat het Coach Bart even weten.",
  ]},
  { icon: "👟", title: "Schoenen en ondergrond", items: [
    "Goede hardloopschoenen zijn je belangrijkste aankoop. Laat je adviseren in een loopwinkel.",
    "Geen korfbalschoenen of oude sneakers: daar zit te weinig demping in.",
    "Vlakke routes zijn het fijnst. Heuvels en trappen bewaren we voor later.",
    "Wissel af: asfalt, fietspad en af en toe een parkpad.",
  ]},
  { icon: "🌙", title: "Donker, koud en glad", items: [
    "In de winter loop je vaak in het donker. Draag iets fels of reflecterends.",
    "Kleed je in laagjes. Na 10 minuten heb je het warm, dus start liever een tikje koud.",
    "IJzel of gladde stoep? Niet lopen. Schuif de training een dag op.",
    "Loop in het donker een bekende, verlichte route, en laat thuis weten waar je bent.",
  ]},
  { icon: "🔢", title: "Zo lees je je trainingen", items: [
    "6× 2 min betekent: zes keer 2 minuten hardlopen, met een wandelpauze ertussen.",
    "Rustig is 6:30–7:00 per km. Je kunt nog praten. Langzamer mag altijd.",
    "Vlot is 5:50–6:05 per km: stevig, korte zinnen lukken nog.",
    "Racetempo is 5:30–5:40 per km: het tempo voor onder het uur.",
    "Versnellingen: 20 seconden soepel sneller lopen, geen sprint.",
    "In- en uitwandelen tellen niet mee in de kilometers.",
  ]},
  { icon: "😴", title: "Herstel, slaap en eten", items: [
    "Slaap is je beste hersteldrankje. Op jouw leeftijd is 8 tot 10 uur geen luxe.",
    "Loop niet met een lege maag: een boterham of banaan een uurtje vooraf is prima.",
    "Na een lange loop binnen een uur iets eten: brood, yoghurt, fruit.",
    "Een week gemist door school, ziekte of drukte? Geen ramp, gewoon de draad weer oppakken.",
    "Gebruik de knop bij het schema om alles een week op te schuiven als het even niet uitkomt.",
  ]},
  { icon: "🏁", title: "De racedag", items: [
    "Zondag 11 april 2027. Ruim op tijd in Rotterdam, dan blijft het ontspannen.",
    "Eet 2 tot 3 uur vooraf iets vertrouwds. Niets nieuws op de racedag.",
    "Loop in de schoenen en kleding waarin je getraind hebt.",
    "Start rustiger dan je wilt. Iedereen vertrekt te hard, jij niet.",
    "Lopen jullie samen? Spreek vooraf af of jullie bij elkaar blijven of ieder haar eigen tempo loopt.",
  ]},
];

/* --- Badges ---------------------------------------------------------- */
const klaarOp = (week, day) => !!log[sid(week, day)]?.done;
const BADGES = [
  { id: "first",   icon: "👟",   name: "Eerste training", desc: "1 training afgevinkt",       test: (s) => s.done >= 1 },
  { id: "three",   icon: "🔁",   name: "Drie gelopen",    desc: "3 trainingen gedaan",        test: (s) => s.done >= 3 },
  { id: "week",    icon: "✅",   name: "Week compleet",   desc: "Een hele week afgerond",     test: (s) => s.fullWeeks >= 1 },
  { id: "twintig", icon: "🎉",   name: "Twintig minuten", desc: "20 min aan één stuk",        test: () => klaarOp(4, "do") },
  { id: "streak",  icon: "🔥",   name: "Lekker bezig",    desc: "Reeks van 6 trainingen",     test: (s) => s.streak >= 6 },
  { id: "vijf",    icon: "🖐️",   name: "Vijf kilometer",  desc: "5 km in één training",       test: (s) => s.maxDist >= 5 },
  { id: "half",    icon: "🎯",   name: "Halverwege",      desc: "50% van je schema",          test: (s) => s.done >= s.total / 2 },
  { id: "getest",  icon: "⏱️",   name: "Getest",          desc: "5 km testloop gelopen",      test: () => klaarOp(12, "di") },
  { id: "tien",    icon: "🔟",   name: "Dubbele cijfers", desc: "10 km in één training",      test: (s) => s.maxDist >= 10 },
  { id: "winter",  icon: "❄️",   name: "Winterhard",      desc: "16 trainingen gedaan",       test: (s) => s.done >= 16 },
  { id: "finish",  icon: "🏅",   name: "Kwart marathon",  desc: "Rotterdam gelopen",          test: (s) => s.raceDone },
];

/* ================================================================== *
 *  State
 * ================================================================== */
const LEGACY_KEYS = CONFIG.legacyKeys || [];

function leesSleutel(k) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === "object" ? v : null; }
  catch { return null; }
}
function aantalSessies(o) { return o ? Object.keys(o).filter((k) => /^w\d+-/.test(k)).length : 0; }
function samenvoegen(hoofd, extra) { return { ...extra, ...hoofd }; }

/* Voortgang laden. Staat er iets onder een oudere opslagsleutel, dan nemen we
   dat over, zodat niemand zijn afgevinkte trainingen kwijtraakt. */
function loadLog() {
  let uit = leesSleutel(STORE_KEY) || {};
  const eigen = aantalSessies(uit);
  LEGACY_KEYS.forEach((k) => {
    const oud = leesSleutel(k);
    if (aantalSessies(oud)) uit = samenvoegen(uit, oud);
  });
  if (aantalSessies(uit) > eigen) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(uit)); } catch {}
  }
  return uit;
}
function saveLog() {
  log.__saved = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(log)); } catch {}
  idbZet(log, STORE_KEY);
  renderLaatstOpgeslagen();
}

/* ----- Tweede back-up in IndexedDB ---------------------------------- *
 *  localStorage kan door de browser worden opgeruimd. Elke opslag gaat
 *  daarom ook naar IndexedDB; bij opstarten halen we terug wat vollediger is.
 * -------------------------------------------------------------------- */
const IDB_NAAM = "bartlopen-runcoach", IDB_STORE = "logs";
function idbOpen() {
  return new Promise((ok, nee) => {
    if (!window.indexedDB) return nee(new Error("geen indexedDB"));
    const r = indexedDB.open(IDB_NAAM, 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains(IDB_STORE)) r.result.createObjectStore(IDB_STORE);
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => nee(r.error);
  });
}
async function idbZet(data, sleutel = STORE_KEY) {
  try {
    const db = await idbOpen();
    await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readwrite");
      t.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(data)), sleutel);
      t.oncomplete = ok; t.onerror = () => nee(t.error);
    });
  } catch {}
}
async function idbHaal(sleutel = STORE_KEY) {
  try {
    const db = await idbOpen();
    return await new Promise((ok, nee) => {
      const t = db.transaction(IDB_STORE, "readonly");
      const q = t.objectStore(IDB_STORE).get(sleutel);
      q.onsuccess = () => ok(q.result || null);
      q.onerror = () => nee(q.error);
    });
  } catch { return null; }
}
function herstelUitBackup() {
  const sleutel = STORE_KEY;
  return idbHaal(sleutel).then((kopie) => {
    if (sleutel !== STORE_KEY) return false;
    if (!kopie) { idbZet(log, sleutel); return false; }
    if (aantalSessies(kopie) > aantalSessies(log)) {
      log = samenvoegen(log, kopie);
      saveLog(); renderAll();
      toast("Je voortgang is teruggehaald 🔄");
      return true;
    }
    idbZet(log);
    return false;
  }).catch(() => false);
}
function renderLaatstOpgeslagen() {
  const el = document.getElementById("lastSaved");
  if (!el) return;
  const t = log.__saved;
  if (!t) { el.textContent = ""; return; }
  const d = new Date(t), pad = (n) => String(n).padStart(2, "0");
  el.textContent = `Laatst opgeslagen: ${d.getDate()}-${pad(d.getMonth() + 1)} om ${pad(d.getHours())}:${pad(d.getMinutes())} · ${aantalSessies(log)} trainingen ingevuld`;
}
let log = loadLog();

const sid = (week, day) => `w${week}-${day}`;
const flatSessions = PLAN.flatMap((w) => w.sessions.map((s) => ({ ...s, week: w.week })));
const totalSessions = flatSessions.length;
const LAST_SESSION = flatSessions[flatSessions.length - 1];
const DAY_OFFSET = { ma: 0, di: 1, wo: 2, do: 3, vr: 4, za: 5, zo: 6, d1: 0, d2: 2, d3: 4, d4: 6 };

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function dateAtDay(dayIndex) {
  const date = new Date(schedStartMs());
  date.setDate(date.getDate() + dayIndex);
  date.setHours(12, 0, 0, 0);
  return date;
}

function sessionDate(week, day) {
  return dateAtDay((week - 1) * 7 + (DAY_OFFSET[day] ?? 0));
}

function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function planningEntries() {
  return Array.isArray(log.__planning) ? log.__planning : [];
}

function planningForWeek(week) {
  const start = isoDate(dateAtDay((week - 1) * 7));
  const end = isoDate(dateAtDay((week - 1) * 7 + 6));
  return planningEntries().filter((entry) => entry.start <= end && (entry.end || entry.start) >= start);
}

function parseTime(str) {
  if (!str) return null;
  const parts = String(str).split(":").map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return null;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] * 60;
}

function durationParts(str) {
  const total = parseTime(str) || 0;
  return { minutes: Math.floor(total / 60), seconds: total % 60 };
}

function durationValue(minutes, seconds) {
  const m = Math.max(0, parseInt(minutes, 10) || 0);
  const s = Math.min(59, Math.max(0, parseInt(seconds, 10) || 0));
  return `${m}:${String(s).padStart(2, "0")}`;
}
function paceSeconds(distance, timeStr) {
  const d = parseFloat(String(distance).replace(",", "."));
  const sec = parseTime(timeStr);
  if (!d || !sec) return null;
  return sec / d;
}
function fmtPace(perKm) {
  if (!perKm) return null;
  const m = Math.floor(perKm / 60);
  const s = Math.round(perKm % 60);
  return `${m}:${String(s).padStart(2, "0")} /km`;
}

/* Afgeleide statistieken uit de log */
function computeStats() {
  let done = 0, km = 0, maxDist = 0, maxTime = 0, bestPace = 0, secs = 0, raceDone = false;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (!e || !e.done) return;
    done++;
    const d = parseFloat(String(e.distance || "").replace(",", ".")) || 0;
    km += d;
    if (d > maxDist) maxDist = d;
    const t = parseTime(e.time) || 0;
    secs += t;
    if (t > maxTime) maxTime = t;
    const p = paceSeconds(e.distance, e.time);
    if (p && (bestPace === 0 || p < bestPace)) bestPace = p;
    if (s.week === LAST_SESSION.week && s.day === LAST_SESSION.day) raceDone = true;
  });
  let streak = 0, run = 0;
  flatSessions.forEach((s) => {
    const e = log[sid(s.week, s.day)];
    if (e && e.done) { run++; streak = Math.max(streak, run); } else run = 0;
  });
  let fullWeeks = 0;
  PLAN.forEach((w) => {
    if (w.sessions.every((s) => log[sid(w.week, s.day)]?.done)) fullWeeks++;
  });
  return { done, total: totalSessions, km, maxDist, maxTime, bestPace, secs, raceDone, streak, fullWeeks };
}

function currentWeek() {
  const diff = Math.floor((Date.now() - schedStartMs()) / (7 * 864e5));
  /* Uit PLAN afleiden, niet uit TOTAL_WEEKS: anders blijft de huidige week
     hangen op de oude laatste week zodra er weken bijkomen. */
  return Math.min(PLAN[PLAN.length - 1].week, Math.max(1, diff + 1));
}

/* ================================================================== *
 *  Rendering
 * ================================================================== */
const $ = (id) => document.getElementById(id);

function animateCount(el, to, suffix = "") {
  const dur = 700, t0 = performance.now();
  const dec = to % 1 !== 0;
  function step(t) {
    const k = Math.min(1, (t - t0) / dur);
    const v = to * (1 - Math.pow(1 - k, 3));
    el.textContent = (dec ? v.toFixed(1).replace(".", ",") : Math.round(v)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderHero(stats) {
  $("runnerName").textContent = wieBenIk() || RUNNER;
  $("goalText").textContent = GOAL;
  const pct = Math.round((stats.done / stats.total) * 100);
  $("ringPct").textContent = `${pct}%`;
  const r = 52, c = 2 * Math.PI * r;
  const fg = $("ringFg");
  fg.style.strokeDasharray = c;
  fg.style.strokeDashoffset = c;
  requestAnimationFrame(() => { fg.style.strokeDashoffset = c * (1 - pct / 100); });
  const mottos = CONFIG.mottos || ["Zet 'm op, strijder!", "Lekker bezig, strijder!", "Je bouwt 'm rustig op, strijder.", "Halverwege, knap volgehouden! ⚡", "Bijna race-klaar, strijder!", "Finisher! Wat een prestatie, strijder. 🏅"];
  $("heroMotto").textContent =
    stats.raceDone ? mottos[5] : pct >= 80 ? mottos[4] : pct >= 50 ? mottos[3] : pct >= 20 ? mottos[2] : pct > 0 ? mottos[1] : mottos[0];
  renderCountdown();
}

function raceInfo() {
  const rw = PLAN.find((w) => w.race) || PLAN.find((w) => w.tuneup) ||
    PLAN.find((w) => w.finish) || PLAN[PLAN.length - 1];
  const rs = rw.sessions[rw.sessions.length - 1];
  const off = DAY_OFFSET[rs.day] ?? 6;
  const date = dateAtDay((rw.week - 1) * 7 + off);
  const days = Math.round((date.setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
  return { days, name: rs.countdown || rs.title.replace(/^[^\p{L}\d]+/u, "").trim() };
}
function renderCountdown() {
  const motto = $("heroMotto");
  if (!motto) return;
  let el = $("raceCountdown");
  if (!el) {
    el = document.createElement("p");
    el.id = "raceCountdown";
    el.className = "hero-countdown";
    motto.after(el);
  }
  const { days, name } = raceInfo();
  const wks = Math.round(days / 7), mon = Math.round(days / 30);
  el.textContent =
    days > 180 ? `🗓️ jouw grote doel: over ~${mon} maanden · ${name}` :
    days > 14 ? `🗓️ nog ${wks} weken tot je ${name}` :
    days > 1 ? `🗓️ nog ${days} dagen tot je ${name}` :
    days === 1 ? `🗓️ morgen is het zover: ${name}!` :
    days === 0 ? `🔥 vandaag is het zover: ${name}!` :
    `🎉 ${name} volbracht, chapeau!`;
}

function renderStats(stats) {
  animateCount($("statDone"), stats.done);
  animateCount($("statKm"), Math.round(stats.km * 10) / 10, " km");
  animateCount($("statStreak"), stats.streak);
  const cw = currentWeek();
  const wk = PLAN.find((w) => w.week === cw);
  const wkDone = wk.sessions.filter((s) => log[sid(cw, s.day)]?.done).length;
  $("statWeek").textContent = `${wkDone}/${wk.sessions.length}`;
}

function renderNextUp() {
  const cw = currentWeek();
  const next =
    flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done) ||
    flatSessions.find((s) => !log[sid(s.week, s.day)]?.done);
  const box = $("nextUp");
  if (!next) {
    box.innerHTML = `<div class="nextup-card done"><span class="nextup-eyebrow">🏅 Schema compleet</span><strong>Alles afgevinkt, chapeau, ${mijnNaam()}!</strong></div>`;
    return;
  }
  const z = zoneByKey[next.zone];
  box.innerHTML = `
    <button class="nextup-card zone-${next.zone}" data-week="${next.week}" data-day="${next.day}">
      <span class="nextup-eyebrow">Volgende training · week ${next.week} · ${next.dayLabel}</span>
      <strong>${next.title}</strong>
      <span class="nextup-meta">${nlNum(next[UNIT])} ${UNIT_LABEL} · ${z.name}</span>
      <span class="nextup-go">Openen ›</span>
    </button>`;
  box.querySelector(".nextup-card").addEventListener("click", () => openDetail(next.week, next.day));
}

const PLANNING_META = {
  race: {
    icon: "🏁", label: "Tussentijdse race",
    advice: "Laat deze race je lange training vervangen. Houd de training ervoor rustig en plan daarna minimaal één hersteldag.",
  },
  vacation: {
    icon: "🌴", label: "Vakantie",
    advice: "Gemiste trainingen hoef je niet in te halen. Pak bij thuiskomst de eerstvolgende rustige training op.",
  },
  rest: {
    icon: "🩹", label: "Rust / blessure",
    advice: "Herstel gaat voor het schema. Hervat pas pijnvrij en bouw de eerste week extra rustig op.",
  },
};

function formatPlanDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });
}

function renderPlanning() {
  const list = $("planningList");
  if (!list) return;
  const entries = [...planningEntries()].sort((a, b) => a.start.localeCompare(b.start));
  if (!entries.length) {
    list.innerHTML = `<div class="planning-empty"><span>🗓️</span><p>Nog niets gepland. Voeg een vakantie of oefenwedstrijd toe zodra je die weet.</p></div>`;
    return;
  }
  list.innerHTML = entries.map((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    const period = entry.end && entry.end !== entry.start
      ? `${formatPlanDate(entry.start)} – ${formatPlanDate(entry.end)}`
      : formatPlanDate(entry.start);
    return `<article class="planning-item plan-${entry.type}">
      <span class="planning-icon">${meta.icon}</span>
      <div class="planning-copy">
        <span class="planning-type">${meta.label} · ${period}</span>
        <strong>${escapeHtml(entry.title)}</strong>
        ${entry.note ? `<p>${escapeHtml(entry.note)}</p>` : ""}
        <p class="planning-advice"><b>Coachadvies:</b> ${meta.advice}</p>
      </div>
      <button class="planning-remove" type="button" data-plan-id="${escapeHtml(entry.id)}" aria-label="${escapeHtml(entry.title)} verwijderen">×</button>
    </article>`;
  }).join("");
  list.querySelectorAll(".planning-remove").forEach((button) => {
    button.addEventListener("click", () => {
      log.__planning = planningEntries().filter((entry) => entry.id !== button.dataset.planId);
      saveLog();
      renderAll();
      toast("Uit je planning verwijderd");
    });
  });
}

function renderZones() {
  $("zonesList").innerHTML = ZONES.map((z) => `
    <div class="zone-row zone-${z.key}">
      <span class="zone-dot"></span>
      <div class="zone-main"><strong>${z.name}</strong><span>${z.info}</span></div>
      <span class="zone-pace">${z.pace}${ZONE_SUFFIX ? `<small>${ZONE_SUFFIX}</small>` : ""}</span>
    </div>`).join("");
}

function renderChart() {
  const volumeSub = document.querySelector("#volumeChart")?.closest(".panel")?.querySelector(".panel-sub");
  if (volumeSub) volumeSub.textContent = `${(typeof UNIT !== "undefined" ? UNIT : "min") === "min" ? "minuten" : "kilometers"} · gepland · gedaan`;
  const cwBar = currentWeek();
  const max = Math.max(...PLAN.map((w) => w.sessions.reduce((n, s) => n + s[UNIT], 0)));
  $("volumeChart").innerHTML = PLAN.map((w) => {
    const planned = w.sessions.reduce((n, s) => n + s[UNIT], 0);
    const doneMin = w.sessions.reduce((n, s) => n + (log[sid(w.week, s.day)]?.done ? s[UNIT] : 0), 0);
    const h = Math.round((planned / max) * 100);
    const fill = planned ? Math.round((doneMin / planned) * 100) : 0;
    const cls = ((w.race || w.tuneup || w.finish) ? "is-race" : w.recovery ? "is-rest" : "") + (w.week === cwBar ? " is-now" : "");
    return `
      <div class="bar ${cls}" title="Week ${w.week}: ${nlNum(Math.round(planned * 10) / 10)} ${UNIT_LABEL} gepland">
        <div class="bar-track" style="height:${h}%">
          <div class="bar-fill" style="height:${fill}%"></div>
        </div>
        <span class="bar-x">${w.week}</span>
      </div>`;
  }).join("");
}

function tagOf(w) {
  if (w.finish) return `<span class="week-tag tag-race">Finale</span>`;
  if (w.race) return `<span class="week-tag tag-race">Raceweek</span>`;
  if (w.tuneup) return `<span class="week-tag tag-tuneup">${w.tuneupTag || "Wedstrijd"}</span>`;
  if (w.recovery) return `<span class="week-tag tag-rest">Herstel</span>`;
  if (w.taper) return `<span class="week-tag tag-taper">Taper</span>`;
  return "";
}

function renderWeeks() {
  const cw = currentWeek();
  const todayIso = isoDate(new Date());
  let html = "", lastPhase = "";
  PLAN.forEach((w, i) => {
    if (w.phase !== lastPhase) { html += `<h4 class="sub-phase reveal">${w.phase}</h4>`; lastPhase = w.phase; }
    const sess = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const z = zoneByKey[s.zone];
      const pace = fmtPace(paceSeconds(e.distance, e.time));
      const bits = [];
      if (e.distance) bits.push(`${e.distance} km`);
      if (pace) bits.push(pace);
      if (e.hr) bits.push(`${e.hr} bpm`);
      const logged = bits.length ? `<span class="session-logged">📊 ${bits.join(" · ")}</span>` : "";
      const lastDay = w.sessions[w.sessions.length - 1].day;
      const isRaceSession = (w.race || w.tuneup || w.finish) && s.day === lastDay;
      const isToday = isoDate(sessionDate(w.week, s.day)) === todayIso;
      const raceKicker = isRaceSession
        ? `<span class="session-race-kicker">${w.raceLabel || (w.race ? "🏅 Doelrace" : w.tuneup ? "🏁 Wedstrijd" : "🏁 Finale")}</span>`
        : "";
      return `
        <button class="session zone-${s.zone} ${isRaceSession ? "is-race-session" : ""} ${e.done ? "is-done" : ""} ${isToday ? "is-today" : ""}" data-week="${w.week}" data-day="${s.day}">
          <span class="session-day">${isRaceSession ? "<small>🏁</small>" : ""}${s.dayLabel.slice(0, 2)}</span>
          <span class="session-body">
            ${raceKicker}
            <span class="session-title">${s.title}${isToday ? ' <span class="today-badge">Vandaag</span>' : ""}</span>
            <span class="session-meta">${nlNum(s[UNIT])} ${UNIT_LABEL} · ${s.kind}</span>
            ${logged}
          </span>
          <span class="session-check">${e.done ? "✓" : ""}</span>
        </button>`;
    }).join("");
    const weekPlans = planningForWeek(w.week);
    const planStrip = weekPlans.length ? `<div class="week-planning">${weekPlans.map((entry) => {
      const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
      return `<span>${meta.icon} ${escapeHtml(entry.title)}</span>`;
    }).join("")}</div>` : "";
    html += `
      <article class="week-card reveal ${w.tuneup ? "is-tuneup-week" : ""} ${w.race ? "is-goal-race-week" : ""} ${w.week === cw ? "is-current" : ""} ${w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? "is-complete" : "is-missed") : ""}" style="--i:${i % 4}">
        <header class="week-head">
          <div><span class="week-no">Week ${w.week}</span><span class="week-dates">${weekDateLabel(w)}</span></div>
          ${w.week === cw ? `<span class="week-tag tag-now">Nu</span>` : w.week < cw ? (w.sessions.every((x) => log[sid(w.week, x.day)]?.done) ? `<span class="week-tag tag-done">✓ af</span>` : `<span class="week-tag tag-missed">gemist</span>`) : tagOf(w)}
        </header>
        ${planStrip}
        ${w.note ? `<p class="week-note">${w.note}</p>` : ""}
        <div class="session-list">${sess}</div>
      </article>`;
  });
  $("weeksList").innerHTML = html;
  /* Koppen altijd kloppend met het schema */
  const schemaKop = [...document.querySelectorAll(".phase-head")].find((e) => /Het schema/.test(e.textContent));
  if (schemaKop) schemaKop.textContent = `Het schema · ${PLAN.length} weken`;
  $("weeksList").querySelectorAll(".session").forEach((b) =>
    b.addEventListener("click", () => openDetail(+b.dataset.week, b.dataset.day)));
  observeReveals();
}

function renderBadges(stats) {
  $("badgeGrid").innerHTML = BADGES.map((b) => {
    const got = b.test(stats);
    return `
      <div class="badge ${got ? "got" : "locked"}" title="${b.desc}">
        <span class="badge-icon">${got ? b.icon : "🔒"}</span>
        <strong>${b.name}</strong>
        <span class="badge-desc">${b.desc}</span>
      </div>`;
  }).join("");
}

function renderInfo() {
  /* Open kaarten blijven open als de lijst opnieuw wordt getekend. */
  const open = new Set([...document.querySelectorAll("#infoList details[open]")].map((d) => d.dataset.i));
  const eerste = !document.querySelector("#infoList details");
  $("infoList").innerHTML = INFO.map((c, i) => `
    <details class="info-card" data-i="${i}" ${(eerste && i === 0) || open.has(String(i)) ? "open" : ""}>
      <summary><span class="info-icon">${c.icon}</span><span class="info-title">${c.title}</span></summary>
      <ul>${c.items.map((t) => `<li>${t}</li>`).join("")}</ul>
    </details>`).join("");
}

/* ----- Snelknop: gelijk naar je trainingen ------------------------------ */
function renderNaarTrainingen() {
  const hero = document.querySelector("#listView .hero");
  if (!hero) return;
  let btn = document.getElementById("naarTrainingen");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "naarTrainingen";
    btn.type = "button";
    btn.className = "naar-trainingen";
    btn.addEventListener("click", naarTrainingen);
    hero.insertAdjacentElement("afterend", btn);
  }
  const cw = currentWeek();
  const laatste = PLAN[PLAN.length - 1].week;
  const volgende = flatSessions.find((s) => s.week >= cw && !log[sid(s.week, s.day)]?.done);
  const sub = volgende
    ? `Week ${cw} van ${laatste} · volgende: ${volgende.title.replace(/^[^\p{L}\d]+/u, "").trim()}`
    : `Week ${cw} van ${laatste} · bekijk je schema`;
  const emoji = (typeof CONFIG !== "undefined" && CONFIG.footEmoji) || "🏃";
  btn.setAttribute("aria-label", `Gelijk naar je trainingen. ${sub}`);
  btn.innerHTML = `<span class="nt-icoon" aria-hidden="true">${emoji}</span>` +
    `<span class="nt-tekst"><strong>Gelijk naar je trainingen</strong><small>${escapeHtml(sub)}</small></span>` +
    `<span class="nt-pijl" aria-hidden="true">↓</span>`;
}
function naarTrainingen() {
  const doel = document.querySelector(".week-card.is-current") || document.querySelector(".weeks");
  if (!doel) return;
  doel.classList.add("in");
  const bar = document.querySelector(".topbar");
  const y = doel.getBoundingClientRect().top + window.scrollY - (bar ? bar.offsetHeight : 0) - 8;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function addJumpButton() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head || document.getElementById("jumpNow")) return;
  const btn = document.createElement("button");
  btn.id = "jumpNow";
  btn.type = "button";
  btn.className = "jump-now";
  btn.textContent = "Naar deze week ↓";
  btn.addEventListener("click", () =>
    document.querySelector(".week-card.is-current")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  head.insertAdjacentElement("afterend", btn);
}

/* ----- Extra's: begroeting, records, consistentie ------------------- */
function greetingWord() {
  const h = new Date().getHours();
  return h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
}
function renderGreeting() {
  const copy = document.querySelector(".hero-copy");
  if (!copy) return;
  let el = document.getElementById("heroGreeting");
  if (!el) {
    el = document.createElement("p");
    el.id = "heroGreeting";
    el.className = "hero-greeting";
    copy.insertBefore(el, copy.firstChild);
  }
  el.textContent = `${greetingWord()}, ${mijnNaam()} 👋`;
}
function renderRecords(stats) {
  const anchor = document.querySelector(".weeks");
  if (!anchor) return;
  let sec = document.getElementById("recordsPanel");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "recordsPanel";
    sec.className = "panel reveal";
    anchor.parentNode.insertBefore(sec, anchor);
  }
  const pace = fmtPace(stats.bestPace);
  const longest = UNIT === "min"
    ? (stats.maxTime ? `${Math.round(stats.maxTime / 60)} min` : "–")
    : (stats.maxDist ? `${nlNum(stats.maxDist)} km` : "–");
  const totaalMin = stats.secs ? `${Math.round(stats.secs / 60)} min` : "–";
  const rows = UNIT === "min"
    ? [
        stats.bestPace ? ["⚡ Snelste tempo", pace] : ["✅ Trainingen gedaan", String(stats.done)],
        ["⏱️ Langste loop", longest],
        ["📊 Totaal gelopen", totaalMin],
        ["🔥 Langste reeks", String(stats.streak)],
      ]
    : [
        ["⚡ Snelste tempo", pace || "–"],
        ["🏔️ Verste loop", longest],
        ["📊 Totaal gelopen", `${nlNum(Math.round(stats.km * 10) / 10)} km`],
        ["🔥 Langste reeks", String(stats.streak)],
      ];
  sec.innerHTML = `<h3 class="panel-head">Jouw records</h3>
    <div class="records">${rows.map(([l, v]) =>
      `<div class="record"><span class="record-val">${v}</span><span class="record-label">${l}</span></div>`).join("")}</div>`;
}
function renderConsistency() {
  const grid = document.querySelector(".stats-grid");
  if (!grid) return;
  let sec = document.getElementById("consistencyStrip");
  if (!sec) {
    sec = document.createElement("section");
    sec.id = "consistencyStrip";
    sec.className = "panel consistency-panel reveal";
    grid.parentNode.insertBefore(sec, grid.nextSibling);
  }
  const todayIso = isoDate(new Date());
  const cw = currentWeek();
  let done = 0, total = 0;
  const cols = PLAN.map((w) => {
    const cells = w.sessions.map((s) => {
      const e = log[sid(w.week, s.day)] || {};
      const dIso = isoDate(sessionDate(w.week, s.day));
      total++;
      if (e.done) done++;
      const cls = e.done ? "is-done" : dIso < todayIso ? "is-missed" : "is-todo";
      return `<span class="ccell ${cls}${dIso === todayIso ? " is-today" : ""}" title="Week ${w.week} \u00b7 ${s.dayLabel}"></span>`;
    }).join("");
    return `<div class="cweek${w.week === cw ? " is-current" : ""}"><div class="ccells">${cells}</div><span class="cweek-no">${w.week}</span></div>`;
  }).join("");
  const pct = total ? Math.round((done / total) * 100) : 0;
  sec.innerHTML = `
    <h3 class="panel-head">Consistentie <span class="panel-sub">elk blokje is een training</span></h3>
    <div class="cweeks">${cols}</div>
    <div class="cons-foot">
      <div class="cons-legend"><span><i class="ck ck-done"></i>afgerond</span><span><i class="ck ck-missed"></i>gemist</span><span><i class="ck ck-todo"></i>komt nog</span></div>
      <span class="cons-score"><strong>${done}/${total}</strong> gedaan \u00b7 ${pct}%</span>
    </div>`;
}

/* ----- Schema opschuiven (drukke week) ------------------------------ */
const NL_MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
function weekOffset() { return (log && log.__weekOffset) || 0; }
function schedStartMs() { return START_DATE.getTime() + weekOffset() * 7 * 864e5; }
function weekDateLabel(w) {
  if (!weekOffset()) return w.dates;
  const mon = dateAtDay((w.week - 1) * 7), sun = dateAtDay((w.week - 1) * 7 + 6);
  return `${mon.getDate()} ${NL_MND[mon.getMonth()]}–${sun.getDate()} ${NL_MND[sun.getMonth()]}`;
}
function renderShiftControl() {
  const head = document.querySelector(".weeks .phase-head");
  if (!head) return;
  let el = document.getElementById("shiftControl");
  if (!el) {
    el = document.createElement("div");
    el.id = "shiftControl";
    el.className = "shift-control reveal";
    head.insertAdjacentElement("afterend", el);
  }
  const off = weekOffset();
  const wk = (n) => `${n} week${n > 1 ? "en" : ""}`;
  el.innerHTML = off > 0
    ? `<div class="shift-copy"><strong>Schema ${wk(off)} opgeschoven</strong><span>Je hele schema loopt nu ${wk(off)} langer. Niks staat op gemist.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Nog een week</button><button id="shiftReset" type="button" class="ghost">Ongedaan maken</button></div>`
    : `<div class="shift-copy"><strong>Drukke week gehad?</strong><span>Schuif je hele schema een week op, dan raak je niks kwijt.</span></div><div class="shift-btns"><button id="shiftMore" type="button">Schuif 1 week op ↦</button></div>`;
  el.querySelector("#shiftMore").addEventListener("click", () => {
    if (!confirm("Je hele schema een week opschuiven?\n\nAlle trainingen schuiven mee. Je kunt dit altijd terugzetten.")) return;
    log.__weekOffset = weekOffset() + 1; saveLog(); renderAll();
    toast("Schema een week opgeschoven 📅");
  });
  const rs = el.querySelector("#shiftReset");
  if (rs) rs.addEventListener("click", () => {
    log.__weekOffset = 0; saveLog(); renderAll();
    toast("Opschuiven ongedaan gemaakt");
  });

  /* Duidelijke melding bovenaan: een per ongeluk verschoven schema moet je
     meteen zien, niet pas als je ver naar beneden scrollt. */
  const hero = document.querySelector(".hero");
  let notice = document.getElementById("shiftNotice");
  if (off > 0 && hero) {
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "shiftNotice";
      notice.className = "shift-notice";
      hero.insertAdjacentElement("afterend", notice);
    }
    notice.innerHTML = `<div class="shift-copy"><strong>\u{1F4C5} Je schema staat ${wk(off)} opgeschoven</strong><span>Daardoor sta je ${wk(off)} eerder in je schema dan de kalender. Klopt dat niet? Zet het gewoon terug.</span></div><div class="shift-btns"><button id="noticeReset" type="button">Zet terug</button></div>`;
    notice.querySelector("#noticeReset").addEventListener("click", () => {
      log.__weekOffset = 0; saveLog(); renderAll();
      toast("Schema teruggezet \u{1F4C5}");
    });
  } else if (notice) {
    notice.remove();
  }
}

function renderAll() {
  const stats = computeStats();
  renderHero(stats);
  renderDuo();
  renderNaarTrainingen();
  renderStats(stats);
  renderGreeting();
  renderConsistency();
  renderNextUp();
  renderPlanning();
  renderChart();
  renderZones();
  renderWeeks();
  addJumpButton();
  renderShiftControl();
  renderBadges(stats);
  renderRecords(stats);
  renderInfo();
  observeReveals();
}

/* ----- Evi of Marit? -------------------------------------------------- */
function renderDuo() {
  const el = $("duoSwitch");
  if (!el) return;
  if (!el.dataset.klaar) {
    el.dataset.klaar = "1";
    el.innerHTML = `<span class="duo-label"></span>` + LOPERS.map(([naam, icoon]) =>
      `<button type="button" class="duo-btn" data-wie="${naam}">${icoon} ${naam}</button>`).join("");
    el.addEventListener("click", (e) => {
      const knop = e.target.closest(".duo-btn");
      if (!knop) return;
      const doel = `evimarit.log.${knop.dataset.wie.toLowerCase()}`;
      /* Eerste keuze: wat al onder "samen" stond, gaat mee naar wie er kiest. */
      if (!wieBenIk()) {
        const samen = leesSleutel(SAMEN_KEY);
        if (aantalSessies(samen) && !aantalSessies(leesSleutel(doel))) {
          try { localStorage.setItem(doel, JSON.stringify(samen)); localStorage.removeItem(SAMEN_KEY); } catch {}
        }
      }
      try { localStorage.setItem(WIE_KEY, knop.dataset.wie); } catch {}
      const vorige = STORE_KEY;
      STORE_KEY = persoonsKey();
      if (STORE_KEY !== vorige) { log = loadLog(); renderAll(); renderLaatstOpgeslagen(); herstelUitBackup(); }
      else renderAll();
      toast(`Hoi ${knop.dataset.wie}! Dit is jouw schema 💙`);
    });
  }
  const wie = wieBenIk();
  if (wie) document.body.dataset.wie = wie; else delete document.body.dataset.wie;
  el.classList.toggle("is-kiezen", !wie);
  el.querySelector(".duo-label").textContent = wie ? "Ik ben" : "Wie ben jij? Tik je naam aan";
  el.querySelectorAll(".duo-btn").forEach((b) => {
    const aan = b.dataset.wie === wie;
    b.classList.toggle("is-on", aan);
    b.setAttribute("aria-pressed", String(aan));
  });
}

/* ----- Detailweergave ------------------------------------------------ */
function openDetail(week, day) {
  const w = PLAN.find((x) => x.week === week);
  const s = w.sessions.find((x) => x.day === day);
  /* Alleen de wedstrijd zelf is een wedstrijd, niet de andere trainingen in die week. */
  const isRaceDetail = (w.race || w.tuneup || w.finish) && s.day === w.sessions[w.sessions.length - 1].day;
  const id = sid(week, day);
  const e = log[id] || {};
  const z = zoneByKey[s.zone];
  const enteredTime = durationParts(e.time);

  $("detailTitle").textContent = `Week ${week} · ${s.dayLabel}`;
  $("detailBody").innerHTML = `
    <div class="detail-hero zone-${s.zone}">
      <span class="detail-kind">${s.kind} · ${nlNum(s[UNIT])} ${UNIT_LABEL}</span>
      <h2>${s.title}</h2>
      <p class="detail-goal">${s.goal}</p>
      <span class="detail-zone">${z.name} · ${z.info}</span>
    </div>

    <div class="coach-bubble">
      <div class="coach-ava">
        <img src="${CONFIG.coachPhoto}" alt="${CONFIG.coachName}" onerror="this.style.display='none'">
        <span>${COACH_INITIAL}</span>
      </div>
      <div class="coach-text">
        <strong>${CONFIG.coachName} <span class="coach-handle">${CONFIG.coachHandle}</span></strong>
        <p>${coachLine(s.zone)}</p>
      </div>
    </div>

    <section class="detail-block why">
      <h4>${isRaceDetail ? (w.finish ? "Waarom deze mijlpaal" : "Waarom deze wedstrijd") : "Waarom deze training"}</h4>
      <p>${s.why || WHY[s.zone] || ""}</p>
    </section>

    <section class="detail-block">
      <h4>Opbouw</h4>
      <ol class="block-list">${s.blocks.map((b) => `<li>${b}</li>`).join("")}</ol>
    </section>

    <section class="detail-block">
      <h4>${isRaceDetail ? (w.finish ? "Invullen na je mijlpaal" : "Invullen na de wedstrijd") : "Invullen na de training"}</h4>
      <div class="form-grid">
        <label>Afstand (km)
          <input id="fDistance" type="text" inputmode="decimal" placeholder="bv. 6,2" value="${escapeHtml(e.distance ?? "")}">
        </label>
        <label>Tijd
          <span class="duration-input">
            <input id="fTimeMinutes" type="number" inputmode="numeric" min="0" max="999" placeholder="36" value="${enteredTime.minutes || ""}" aria-label="Minuten">
            <span>min</span>
            <input id="fTimeSeconds" type="number" inputmode="numeric" min="0" max="59" placeholder="30" value="${enteredTime.seconds || ""}" aria-label="Seconden">
            <span>sec</span>
          </span>
        </label>
        <label class="full">Gemiddeld tempo
          <output id="fPace" class="pace-out">${fmtPace(paceSeconds(e.distance, e.time)) || "–"}</output>
        </label>
        <label>Hartslag (bpm)
          <input id="fHr" type="number" inputmode="numeric" placeholder="bv. 152" value="${escapeHtml(e.hr ?? "")}">
        </label>
        <label>Gevoel / zwaarte
          <select id="fFeel">
            ${["", "1 · heel licht", "2 · licht", "3 · prima", "4 · pittig", "5 · zwaar"]
              .map((o) => `<option value="${o}" ${String(e.feel ?? "") === o ? "selected" : ""}>${o || "Kies…"}</option>`).join("")}
          </select>
        </label>
        <label class="full">Notitie
          <textarea id="fNote" rows="2" placeholder="Hoe ging het?">${escapeHtml(e.note ?? "")}</textarea>
        </label>
      </div>
    </section>

    <div class="detail-actions">
      <button id="toggleDone" class="btn-primary ${e.done ? "is-done" : ""}">${e.done ? "✓ Gedaan" : "Markeer als gedaan"}</button>
      <button id="saveSession" class="btn-ghost">Opslaan</button>
    </div>`;

  const readTime = () => {
    if (!$("fTimeMinutes").value && !$("fTimeSeconds").value) return "";
    return durationValue($("fTimeMinutes").value, $("fTimeSeconds").value);
  };
  const recalc = () => ($("fPace").textContent = fmtPace(paceSeconds($("fDistance").value, readTime())) || "–");
  $("fDistance").addEventListener("input", recalc);
  $("fTimeMinutes").addEventListener("input", recalc);
  $("fTimeSeconds").addEventListener("input", () => {
    if (+$("fTimeSeconds").value > 59) $("fTimeSeconds").value = "59";
    recalc();
  });

  const collect = () => ({
    ...log[id],
    distance: $("fDistance").value.trim(),
    time: readTime(),
    hr: $("fHr").value.trim(),
    feel: $("fFeel").value,
    note: $("fNote").value.trim(),
  });

  $("saveSession").addEventListener("click", () => {
    log[id] = collect(); saveLog();
    toast("Opgeslagen 💾");
    closeDetail();
  });
  $("toggleDone").addEventListener("click", () => {
    const cur = collect();
    cur.done = !cur.done;
    log[id] = cur; saveLog();
    if (cur.done) {
      celebrate();
      toast(!isRaceDetail ? DONE[Math.floor(Math.random() * DONE.length)] : w.race ? `🏅 Kwart marathon gelopen! Wat een prestatie, ${mijnNaam()}!` : w.tuneup ? "🏁 Wedstrijd voltooid, sterk gepacet!" : DONE[Math.floor(Math.random() * DONE.length)]);
    }
    closeDetail();
  });

  showView("detail");
}

function closeDetail() { renderAll(); showView("list"); }

function showView(name) {
  const list = $("listView"), detail = $("detailView"), back = $("backButton");
  if (name === "detail") {
    list.classList.add("hidden");
    detail.classList.remove("hidden");
    requestAnimationFrame(() => detail.classList.add("is-in"));
    back.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    detail.classList.remove("is-in");
    back.classList.add("hidden");
    setTimeout(() => {
      detail.classList.add("hidden");
      list.classList.remove("hidden");
      window.scrollTo(0, 0);
    }, 280);
  }
}

/* ----- Invliegende beelden -------------------------------------------- */
let io, initialRevealDone = false;
function observeReveals() {
  // Na de eerste keer: nieuw getekende blokken meteen tonen (geen her-animatie bij navigeren)
  if (initialRevealDone) {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    return;
  }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

/* ----- Toast ----------------------------------------------------------- */
let toastT;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ----- Confetti --------------------------------------------------------- */
function celebrate() {
  const cv = $("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cs = getComputedStyle(document.documentElement);
  const colors = ["--volt", "--flame", "--pastel-blue", "--violet"]
    .map((v) => cs.getPropertyValue(v).trim()).filter(Boolean).concat("#ffffff");
  const parts = Array.from({ length: 140 }, () => ({
    x: innerWidth / 2, y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14, vy: Math.random() * -16 - 4,
    s: Math.random() * 7 + 4, c: colors[(Math.random() * colors.length) | 0],
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
  }));
  let frame = 0;
  (function loop() {
    frame++;
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach((p) => {
      p.vy += 0.45; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
      ctx.restore();
    });
    if (frame < 120) requestAnimationFrame(loop);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

/* ================================================================== *
 *  Init
 * ================================================================== */
/* Branding uit CONFIG zetten (zodat templaten makkelijk is) */
document.title = `${CONFIG.appName} · ${CONFIG.coachHandle}`;
if ($("appName")) $("appName").textContent = CONFIG.appName;
if ($("brandHandle")) $("brandHandle").textContent = CONFIG.coachHandle;
if ($("footCredit")) {
  $("footCredit").innerHTML =
    `<span class="catch">${CONFIG.catchphrase}</span>` +
    `Coaching door ${CONFIG.coachName} · TikTok <strong>${CONFIG.coachHandle}</strong> ${CONFIG.footEmoji || "🏃\u200d♀️"}`;
}

function setPlanningForm(open) {
  const form = $("planningForm");
  const toggle = $("togglePlanningForm");
  form.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "× Sluiten" : "＋ Toevoegen";
  if (open && !$("planStart").value) $("planStart").value = isoDate(new Date());
}

$("togglePlanningForm").addEventListener("click", () => {
  setPlanningForm($("planningForm").classList.contains("hidden"));
});
$("cancelPlanning").addEventListener("click", () => setPlanningForm(false));
$("planningForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const start = $("planStart").value;
  const end = $("planEnd").value || start;
  if (end < start) {
    toast("De einddatum ligt vóór de startdatum");
    return;
  }
  const entry = {
    id: `plan-${Date.now()}`,
    type: $("planType").value,
    title: $("planTitle").value.trim(),
    start,
    end,
    note: $("planNote").value.trim(),
  };
  log.__planning = [...planningEntries(), entry];
  saveLog();
  $("planningForm").reset();
  setPlanningForm(false);
  renderAll();
  toast("Toegevoegd aan je schema 🗓️");
});

$("backButton").addEventListener("click", closeDetail);
$("resetButton").addEventListener("click", () => {
  if (confirm(`Alle ingevulde voortgang van ${mijnNaam()} wissen?`)) { log = {}; saveLog(); renderAll(); toast("Voortgang gewist"); }
});

/* ----- Back-up: exporteren / importeren ------------------------------- */
function downloadJSON(filename, obj) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function downloadText(filename, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function icsEscape(value) {
  return String(value || "")
    .replaceAll("\\", "\\\\")
    .replaceAll(/\r?\n/g, "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

function icsDay(value) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : value;
  return isoDate(date).replaceAll("-", "");
}

function addDays(value, amount) {
  const date = typeof value === "string" ? new Date(`${value}T12:00:00`) : new Date(value);
  date.setDate(date.getDate() + amount);
  return date;
}

function calendarFile() {
  const stamp = new Date().toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "PRODID:-//bartlopen//Run Coach//NL",
    `X-WR-CALNAME:${icsEscape(CONFIG.appName)} · ${icsEscape(RUNNER)}`,
  ];
  flatSessions.forEach((session) => {
    const date = sessionDate(session.week, session.day);
    const z = zoneByKey[session.zone];
    lines.push(
      "BEGIN:VEVENT",
      `UID:${sid(session.week, session.day)}-${icsDay(date)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(date)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(date, 1))}`,
      `SUMMARY:${icsEscape(`${CONFIG.footEmoji || "🏃\u200d♀️"} ${session.title}`)}`,
      `DESCRIPTION:${icsEscape(`${nlNum(session[UNIT])} ${UNIT_LABEL} · ${z.name}\n${session.goal}\n\n${session.blocks.join("\n")}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  planningEntries().forEach((entry) => {
    const meta = PLANNING_META[entry.type] || PLANNING_META.rest;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsEscape(entry.id)}@bartlopen.nl`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(entry.start)}`,
      `DTEND;VALUE=DATE:${icsDay(addDays(entry.end || entry.start, 1))}`,
      `SUMMARY:${icsEscape(`${meta.icon} ${entry.title}`)}`,
      `DESCRIPTION:${icsEscape(`${entry.note ? `${entry.note}\n\n` : ""}Coachadvies: ${meta.advice}`)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return `${lines.join("\r\n")}\r\n`;
}
$("exportBtn").addEventListener("click", () => {
  downloadJSON(`${CONFIG.appName.replace(/\s+/g, "-")}-voortgang.json`, {
    app: "bartlopen-runcoach", storeKey: STORE_KEY, runner: RUNNER,
    exportedAt: new Date().toISOString(), log,
  });
  toast("Back-up opgeslagen ⬇︎");
});
$("importBtn").addEventListener("click", () => $("importFile").click());
$("importFile").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const incoming = data && data.log ? data.log : data;
      if (!incoming || typeof incoming !== "object") throw new Error("ongeldig");
      log = { ...log, ...incoming };
      saveLog(); renderAll();
      toast("Back-up geladen ⬆︎, welkom terug!");
    } catch {
      toast("Kon dit bestand niet lezen");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

$("calendarBtn").addEventListener("click", () => {
  downloadText(`${CONFIG.appName.replace(/\s+/g, "-")}-schema.ics`, calendarFile(), "text/calendar;charset=utf-8");
  toast("Agenda-bestand staat klaar 🗓️");
});

$("pdfBtn").addEventListener("click", () => {
  document.body.classList.add("print-schema");
  const cleanup = () => document.body.classList.remove("print-schema");
  window.addEventListener("afterprint", cleanup, { once: true });
  window.print();
  setTimeout(cleanup, 1500);
});

/* Alles tekenen */
renderAll();
renderLaatstOpgeslagen();
herstelUitBackup();
/* Na de intro-animatie geen her-fade meer; failsafe die alles zeker toont */
setTimeout(() => { initialRevealDone = true; }, 900);
setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in")), 1600);

/* Intro-splash netjes weg laten faden (tikken slaat 'm over) */
(function () {
  const splash = $("splash");
  if (!splash) return;
  const hide = () => splash.classList.add("gone");
  setTimeout(hide, 1100);
  splash.addEventListener("click", hide);
  setTimeout(() => splash.remove(), 1700);
})();

/* Service worker voor offline gebruik (alleen op http/https, niet via file://) */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  /* Auto-verversen: nieuwe versie neemt over -> pagina herlaadt zichzelf een keer */
  const hadController = !!navigator.serviceWorker.controller;
  let autoReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || autoReloaded) return;
    autoReloaded = true;
    window.location.reload();
  });
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* Vraag de browser om je voortgang echt te bewaren. Zonder dit mag een
   browser opgeslagen gegevens opruimen als er ruimte nodig is, en dan ben
   je je afgevinkte trainingen kwijt. */
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persisted()
    .then((al) => (al ? true : navigator.storage.persist()))
    .catch(() => {});
}
