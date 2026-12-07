/**
 * Slovak copy of the main page (README appendix B). Typed against the English
 * dictionary: a missing or extra key fails `tsc` / `astro check`.
 *
 * Tone: tykanie (informal "ty"), like the casual English "you". Sentences are
 * written so they never need a grammatical gender for the reader (no "zabudol
 * si / zabudla si"). Mujø is masculine where a pronoun needs it ("Za Mujø
 * zaplatíš raz … ho zajtra nemusíš kupovať znova"). "Apka / apky / apiek",
 * never "appka". One-letter words and number + unit get a no-break space
 * automatically (slovakTypography in index.ts), so write plain spaces here.
 */
import type { Dict, Eight, Feature, HeadLine, Pair } from './en';

// "My …" + verb phrase in the 1st person plural. Clitics ("sa") follow "My".
const endings: Eight = [
  'robíme parádne apky, čo pomáhajú',
  'navrhujeme, aby to vynikalo',
  'tvoríme úžasné weby',
  'filozofujeme o tom, čo je správne',
  'sme posadnutí zlepšovaním',
  'sa piplieme s detailmi',
  'sa neustále zlepšujeme',
  'sme ľudia',
];

// Heading: "Aikari je štúdio postavené na láske k remeslu a odmietaní
// priemernosti." 愛 sits after the line with "láske" (love for the craft),
// 怒り after "a odmietaní" (the refusal), and the struck word "priemernosti."
// closes the heading on its own line as "average." does in English.
// No line ends with a one-letter word (k, a …): the breaks are set so that
// "k remeslu" and "a odmietaní" start their lines. No comma on purpose: with
// the tight leading, a comma at a line end would touch the accents (É, Á …)
// of the line below at some window ratios.
// Slovak-specific splits and indents (vw), tuned for the same staggered
// rhythm as the English heading — see README ch. 12.
const desktopLines: HeadLine[] = [
  { t: 'Aikari je štúdio', indent: 0 },
  { t: 'postavené na', indent: 22 },
  { t: 'láske k remeslu', indent: 4, ja: '愛 Ai' },
  { t: 'a odmietaní', indent: 23, ja: '怒り Ikari' },
  { t: '', indent: 30, strike: 'priemernosti.' },
];
const mobileLines: HeadLine[] = [
  { t: 'Aikari je', indent: 0 },
  { t: 'štúdio', indent: 14 },
  { t: 'postavené', indent: 3 },
  { t: 'na láske', indent: 17, ja: '愛' },
  { t: 'k remeslu', indent: 4 },
  { t: 'a odmietaní', indent: 12, ja: '怒り' },
  { t: '', indent: 6, strike: 'priemernosti.' },
];

const features: Feature[] = [
  {
    title: 'Odpočítavanie s jasnou cieľovou čiarou',
    body: ['Väčšina apiek na sledovanie času pred obrazovkou počíta nahor. Mujø odpočítava. Každý deň začína časom, ktorý si nastavíš pre vybrané apky, a ty sleduješ, ako sa zmenšuje. Nekonečné feedy sú navrhnuté bez prirodzeného miesta, kde sa dá zastaviť. Odpočítavanie ti ho dá. Keď dobehne na nulu, vieš presne, kde je hranica. Počítanie nahor nemá koniec: vždy sa nájde priestor na „ešte päť minút“. Odpočítavanie ti dá jasnú cieľovú čiaru a jasnú cieľovú čiaru je oveľa ľahšie rešpektovať.'],
  },
  {
    title: 'Ty rozhoduješ, ktoré apky a weby sa počítajú',
    body: ['Telefón je aj tvoj pracovný nástroj, mapa a banka. Tento čas by sa ti nemal počítať. V Mujø si presne vyberieš, ktoré apky a weby sa sledujú: sociálne siete, hry, videá, čokoľvek, čoho chceš mať menej. Všetko ostatné zostáva mimo, takže sa tvoj limit vzťahuje len na ten čas pred obrazovkou, ktorý naozaj chceš skrátiť.'],
  },
  {
    title: 'Limit na apky, ktorý ťa nezablokuje',
    body: [
      'Máš rozpísanú dlhú správu kamarátovi a apka sa zrazu zamkne. Kým sa do nej znova dostaneš, správa je preč a nezostane ani ako koncept. Aj my sme to zažili a nechceme, aby sa ti to s Mujø niekedy stalo.',
      'Zamykanie má aj ďalší háčik. Veľa apiek na sledovanie času pred obrazovkou ponúka po dosiahnutí limitu tlačidlo „ešte 15 minút“, a keď naň ťukneš, už ti nič nepripomenie. Výskumníci z Michiganskej univerzity upozorňujú, že práve vtedy ľudia strácajú prehľad o limite a zostávajú na telefóne dlhšie, než chceli.',
      'Mujø nič nezamyká. Keď ti vyprší čas, príde hlásenie, dokončíš, čo máš rozrobené, a odložíš telefón. Treba ešte niečo poslať? Stačí otvoriť apku. Žiadne odomykacie obrazovky, žiadne kódy, nikto ťa nenúti vysvetľovať sa. Si dospelá osoba a telefón sa nemá čo vypytovať, prečo chceš otvoriť apku.',
    ],
  },
  {
    title: 'Vlastné pripomienky, koľko len chceš',
    body: [
      'Práve sa naplno venuješ výskumu, keď ti blokovač apiek oznámi, že ti zostáva 5 minút. Na dokončenie to nestačí a na plánovanie je neskoro, takže nakoniec bojuješ s vlastným telefónom o každú minútu práce.',
      'V Mujø si nastavíš vlastné pripomienky, koľko len chceš: pri 10 % limitu, pri 25 %, pri tretine, v polovici. Čokoľvek, čo ti pomôže plánovať. Vždy sa to dozvieš včas a veci dokončíš po svojom.',
    ],
  },
  {
    title: 'Widgety: čas uvidíš bez odomknutia',
    body: ['Pri mnohých apkách na sledovanie času pred obrazovkou zistíš, koľko času ti zostáva, až keď ich otvoríš. Mujø ho ukazuje tam, kam sa aj tak pozeráš: widgety na zamknutej obrazovke, widgety na ploche a odznak na ikone apky so zostávajúcimi minútami. Vidíš, koľko času ti zostáva aj koľko z neho už ubehlo, a to bez odomknutia telefónu.'],
    media: true,
  },
  {
    title: 'Bez účtu. Bez predplatného. Zaplatíš raz.',
    body: [
      'Poznáš to. Stiahneš apku, vytvoríš si účet, preklikáš sa úvodnými obrazovkami a narazíš na paywall. Odtiaľ už buď platíš každý mesiac, alebo si vystačíš s osekanou bezplatnou verziou.',
      'Mujø toto všetko vynecháva: žiadna registrácia, žiadny profil, žiadny mesačný poplatok. Predplatné len na správu času pred obrazovkou? Nie, ďakujeme. Za Mujø zaplatíš raz, menej ako za šálku kávy. Na rozdiel od kávy ho zajtra nemusíš kupovať znova.',
    ],
  },
  {
    title: 'Súkromie od základu: tvoje údaje nikdy neopustia telefón',
    body: ['Údaje o čase pred obrazovkou o tebe veľa prezradia. Preto Mujø beží výhradne na tvojom zariadení a nič neposiela na žiadny server, náš ani cudzí. Mali sme nápady na ďalšie funkcie, ale žiadny z nich nestál za to, aby sme obetovali tvoje súkromie.'],
  },
  {
    title: 'Čas pred obrazovkou na všetkých zariadeniach Apple, stále bez účtu',
    body: ['Mujø dokáže sledovať čas pred obrazovkou na všetkých zariadeniach Apple cez tvoj účet Apple, bez ďalšieho profilu a bez serverov tretích strán. Stačí na každom zariadení, ktoré chceš zahrnúť, zapnúť v nastaveniach Času pred obrazovkou „Zdieľať medzi zariadeniami“.'],
  },
];

export const sk: Dict = {
  meta: {
    title: 'Aikari Studio',
    description: 'Aikari je štúdio postavené na láske k remeslu a odmietaní priemernosti. Softvér, apky a weby s ľudským dotykom.',
    ogLocale: 'sk_SK',
  },
  lang: { label: 'Jazyk' },
  hero: {
    brand: 'Aikari Studio',
    ja: '愛 Ai — pokoj · 怒り Ikari — hnev',
    count: '01 / 04',
    we: 'My',
    endings,
    endingLabel: 'Veta',
  },
  studio: {
    bar: 'Štúdio',
    count: '02 / 04',
    heading: 'Aikari je štúdio postavené na láske k remeslu a odmietaní priemernosti.',
    desktopLines,
    mobileLines,
    lead: 'Všetko, čo vytvárame, má ľudský dotyk, pretože nám záleží na kvalite a dávame do toho kus seba.',
    paragraphs: [
      'Robíme softvér, apky a weby, ktoré pomáhajú ľuďom, a robíme ich radi. Je to naša vášeň. Každý detail navrhujeme a staviame s citom, aby bolo vidieť aj cítiť ľudský dotyk a úsilie, ktoré za tým stoja.',
      'Vieme aj to, koľko neistoty dnes prináša trh práce, keďže umelá inteligencia všetko tak rýchlo mení. Podporujeme ľudské úsilie a pomáhame ľuďom začleniť umelú inteligenciu do ich práce, pretože kto sa s ňou nenaučí poriadne pracovať, riskuje, že zaostane. Ľudia pomáhajú ľuďom.',
    ],
    more: 'Viac o našej filozofii >',
    soon: 'Čoskoro',
  },
  mujo: {
    bar: 'Z našej dielne',
    count: '03 / 04',
    headlineRun: ['Väčšina apiek čas pripočítava.', 'Mujø ho odpočítava.'] as Pair,
    headlineDone: ['Keď dobehne na nulu, vieš', 'presne, kde je hranica.'] as Pair,
    // The app itself is English only: the mock-up keeps its real UI text.
    phone: {
      remaining: 'REMAINING',
      notiApp: 'Mujø',
      notiNow: 'now',
      notiTitle: 'Nothing remains.',
      notiBody: 'You\'ve reached the time you chose for today.',
    },
    appIconAlt: 'Ikona apky Mujø',
    appSub: 'Z dielne · iPhone',
    store: { badge: '/img/app-store-badge-sk.svg', label: 'Stiahnuť na App Store' },
    // PLACEHOLDER (README ch. 8, Q1), translated like the English placeholders.
    status: {
      run: 'Odpočítavanie beží',
      read: 'Čítaš — času ubúda',
      done: 'Čas vypršal · nič sa nezamklo · odlož telefón',
    },
    cardBar: 'Z našej dielne — Mujø',
    features,
    widgetAlt: 'Widget Mujø na ploche ukazuje zostávajúci čas 1:30',
    badgeAlt: 'Ikona apky Mujø s odznakom 90 minút',
  },
  footer: {
    ja: '愛 pokoj + 怒り hnev',
    cols: { studio: 'Štúdio', apps: 'Apky', help: 'Pomoc', legal: 'Právne' },
    home: 'Domov',
    philosophy: 'Filozofia · čoskoro',
    support: 'Podpora',
    privacy: 'Ochrana súkromia',
    terms: 'Podmienky používania',
  },
  nav: {
    label: 'Scény',
    // "Prejsť na scénu <label>": the accessible name keeps the visible label
    // word for word (nominative), so voice control ("klikni Pätička") works.
    hero: { label: '01 Úvod', aria: 'Prejsť na scénu Úvod' },
    studio: { label: '02 Štúdio', aria: 'Prejsť na scénu Štúdio' },
    mujo: { label: '03 Mujø', aria: 'Prejsť na scénu Mujø' },
    card: { label: '— karta', aria: 'Prejsť na scénu karta' },
    timesup: { label: '— čas vypršal', aria: 'Prejsť na scénu čas vypršal' },
    footer: { label: '04 Pätička', aria: 'Prejsť na scénu Pätička' },
  },
};
