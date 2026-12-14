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
  'robíme dizajn, ktorý vynikne',
  'tvoríme krásne weby',
  'filozofujeme o tom, čo je správne',
  'nevieme prestať vylepšovať',
  'sa pipleme s detailmi',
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
// rhythm as the English heading - see README ch. 12.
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
    body: ['Väčšina apiek na sledovanie času pred obrazovkou minúty pripočítava. Mujø ich odpočítava. Každý deň začína časom, ktorý si nastavíš pre vybrané apky, a sleduješ, ako ubúda. Nekonečné feedy sú navrhnuté tak, aby v nich nebolo kde zastať. Odpočítavanie ti také miesto dá. Keď ukáže nulu, vieš presne, kde je hranica. Čas, ktorý len pribúda, nemá koniec: vždy sa nájde ešte „päť minút“. S odpočítavaním máš jasnú cieľovú čiaru a pri nej sa zastavíš oveľa ľahšie.'],
  },
  {
    title: 'Ktoré apky a weby sa počítajú, rozhoduješ ty',
    body: ['Telefón ti slúži aj ako pracovný nástroj, mapa či banka a ten čas by sa ti do limitu nemal počítať. V Mujø si presne vyberieš, ktoré apky a weby sa majú sledovať: sociálne siete, hry, videá, skrátka čokoľvek, čoho chceš mať menej. Všetko ostatné zostane bokom, takže limit stráži len ten čas pred obrazovkou, ktorý naozaj chceš skrátiť.'],
  },
  {
    title: 'Limit na apky, ktorý ťa nezablokuje',
    body: [
      'Máš rozpísanú dlhú správu kamarátovi a apka sa zrazu zamkne. Kým sa do nej znova dostaneš, správa je preč a nezostane ani ako koncept. Aj my sme si tým prešli a s Mujø sa ti to nestane.',
      'Zamykanie má aj ďalší háčik. Veľa takýchto apiek ti pri limite ponúkne tlačidlo „ešte 15 minút“, a keď naň ťukneš, už ti nič nepripomenie. Výskumníci z Michiganskej univerzity upozorňujú, že práve vtedy ľudia strácajú prehľad o limite a visia na telefóne dlhšie, než chceli.',
      'Mujø nič nezamyká. Keď ti vyprší čas, príde hlásenie, dokončíš, čo máš rozrobené, a odložíš telefón. Treba ešte niečo poslať? Stačí otvoriť apku. Žiadne odomykacie obrazovky, žiadne kódy, nikto ťa nenúti vysvetľovať sa. Nie si dieťa a telefón sa ťa nemá čo vypytovať, prečo chceš otvoriť apku.',
    ],
  },
  {
    title: 'Vlastné pripomienky, koľko len chceš',
    body: [
      'Si práve uprostred výskumu, keď ti blokovač apiek oznámi, že máš už len 5 minút. Na dokončenie to nestačí a prispôsobiť plány už nestihneš, takže nakoniec bojuješ s vlastným telefónom o každú minútu práce.',
      'V Mujø si nastavíš vlastné pripomienky, koľko len chceš: pri 10 % limitu, pri 25 %, pri tretine, v polovici. Nastav ich tak, aby sa ti dobre plánovalo. Vždy budeš včas vedieť, koľko ti zostáva, a veci dokončíš po svojom.',
    ],
  },
  {
    title: 'Widgety: čas uvidíš bez odomknutia',
    body: ['Mnohé apky ti zostávajúci čas ukážu, až keď ich otvoríš. S Mujø ho máš tam, kam sa aj tak pozeráš: widgety na zamknutej obrazovke, widgety na ploche, dokonca odznak na ikone apky so zostávajúcimi minútami. Vidíš, koľko času ti zostáva aj koľko z neho už ubehlo, a to bez odomknutia telefónu.'],
    media: true,
  },
  {
    title: 'Bez účtu. Bez predplatného. Zaplatíš raz.',
    body: [
      'Poznáš to. Stiahneš apku, vytvoríš si účet, preklikáš sa úvodnými obrazovkami a vtom si pýta peniaze. Potom už buď platíš každý mesiac, alebo sa uspokojíš s osekanou verziou zadarmo.',
      'S Mujø nič z toho nezažiješ: žiadna registrácia, žiadny profil, žiadny mesačný poplatok. Predplatné len kvôli času pred obrazovkou? Nie, ďakujeme. Za Mujø zaplatíš raz, menej ako za šálku kávy. Na rozdiel od kávy ho zajtra nemusíš kupovať znova.',
    ],
  },
  {
    title: 'Súkromie od základu: údaje nikdy neopustia tvoj telefón',
    body: ['Údaje o čase pred obrazovkou o tebe veľa prezradia. Preto Mujø beží výhradne na tvojom zariadení a nič neposiela na žiadny server, náš ani cudzí. Mali sme nápady na ďalšie funkcie, ale žiadny z nich nestál za to, aby sme obetovali tvoje súkromie.'],
  },
  {
    title: 'Čas pred obrazovkou na všetkých zariadeniach Apple, a pritom bez účtu',
    body: ['Mujø dokáže sledovať čas pred obrazovkou na všetkých zariadeniach Apple cez tvoj účet Apple, bez ďalšieho profilu a bez serverov tretích strán. Stačí v nastaveniach Času pred obrazovkou zapnúť „Zdieľať medzi zariadeniami“, a to na každom zariadení, ktoré chceš zahrnúť.'],
  },
];

// novaJAR: website.pages, section "novaJAR - slovensky" (the user's own
// Slovak copy, verbatim). As in English, the first block is the card's
// heading and lead.
const novajarFeatures: Feature[] = [
  {
    title: 'Apka, ktorú môžeš vyskúšať medzi prvými',
    body: ['Slovenská verzia podcastu Biblia za rok skončila v rebríčku Podcast roka 2026 na skvelom 5. mieste v kategórii Miláčik roka. Mali sme tú česť naprogramovať k nej apku pre iOS aj Android. Zatiaľ si ju môžeš vyskúšať cez TestFlight medzi prvými. Budeme radi, ak nám po vyskúšaní napíšeš, ako sa ti s ňou pracovalo.'],
  },
  {
    title: 'Jar vo farbách',
    body: ['Apku sme navrhli od základov sami a mali sme úplne voľné ruky. Za tú dôveru sme veľmi vďační, lebo dizajnér si viac priať nemôže. Chceli sme vytvoriť niečo ikonické, čo bude patriť k značke. A jar je presne to: svet sa po zime znova rozfarbí, všetko rozkvitá a rastie. Preto sme chceli, aby bola farebná aj apka. Z pohľadu UX je to výzva, pretože priveľa farieb vie používateľa zmiasť.'],
  },
  {
    title: 'Farba s úlohou',
    body: ['Prvá verzia apky spája podcast a čítačku e-kníh. Podcast prerozprávava Bibliu po obdobiach podľa členenia, ktoré vytvoril Jeff Cavins. Aby farby neboli len dekorácia, dali sme im konkrétnu úlohu: každé obdobie má svoju farbu a komponenty apky sa jej prispôsobia, keď sa prehráva príslušná epizóda. Ak teda práve prechádzaš nastavenia alebo počas počúvania čítaš e-knihu od novaJAR, vždy vieš, v akom období sa nachádzaš. Dizajn si môžeš pozrieť v ukážke na mobile priamo na tejto stránke.'],
  },
  {
    title: 'Jednoduché pre každého',
    body: ['Pri všetkej našej práci sa snažíme o čo najjednoduchší dizajn, ktorý zvládnu aj malé deti a seniori. Všetko musí byť jasné a nápadité, preto s testermi opakovane ladíme, kým nie sme presvedčení, že sme urobili všetko, čo bolo v našich silách. Nie je to inak ani pri tomto projekte, a preto budeme veľmi radi, ak nám pomôžeš s testovaním.'],
  },
];

export const sk: Dict = {
  meta: {
    title: 'Aikari Studio - softvér, apky a weby',
    description: 'Aikari je štúdio postavené na láske k remeslu a odmietaní priemernosti. Softvér, apky a weby, za ktorými stoja ľudia.',
    ogLocale: 'sk_SK',
    ogImageAlt: 'Aikari Studio: čierna zebra vo fľaši na oranžovom pozadí',
  },
  lang: { label: 'Jazyk' },
  hero: {
    brand: 'Aikari Studio',
    ja: '愛 Ai - láska · 怒り Ikari - hnev',
    we: 'My',
    endings,
  },
  studio: {
    bar: 'Štúdio',
    heading: 'Aikari je štúdio postavené na láske k remeslu a odmietaní priemernosti.',
    desktopLines,
    mobileLines,
    lead: 'Za všetkým, čo vytvárame, sú skutoční ľudia: záleží nám na kvalite a do každej veci dávame kus seba.',
    paragraphs: [
      'Robíme softvér, apky a weby, ktoré ľuďom pomáhajú, a robíme ich s radosťou. Je to naša srdcovka. Každý detail navrhujeme a ladíme s citom, aby bolo na výsledku vidieť aj cítiť, že za ním stoja ľudia a poctivá práca.',
      'Vieme aj to, koľko neistoty dnes panuje na trhu práce, keď umelá inteligencia všetko tak rýchlo mení. Stojíme za ľudskou prácou a pomáhame ľuďom zapojiť umelú inteligenciu do toho, čo robia, pretože kto sa s ňou nenaučí poriadne pracovať, ľahko zaostane. Ľudia pomáhajú ľuďom.',
    ],
    more: 'Viac o našej filozofii >',
    soon: 'Čoskoro',
  },
  mujo: {
    bar: 'Z našej dielne',
    headlineRun: ['Väčšina apiek čas pripočítava.', 'Mujø ho odpočítava.'] as Pair,
    headlineDone: ['Keď ti vyprší čas.', 'Stále máš všetko pod kontrolou.'] as Pair,
    // The app itself is English only: the mock-up keeps its real UI text.
    phone: {
      remaining: 'Remaining',
      notiApp: 'Mujø',
      notiNow: 'now',
      notiTitle: 'Nothing remains.',
      notiBody: 'You\'ve reached the time you chose for today.',
    },
    appIconAlt: 'Ikona apky Mujø',
    appSub: 'Uvedomenie si času pred obrazovkou',
    store: { badge: '/img/app-store-badge-sk.svg', label: 'Stiahnuť na App Store' },
    /** Button to the open source repo, built like the badge (not an Apple asset). */
    github: { pre: 'Zobraziť na', name: 'GitHub', label: 'Zobraziť zdrojový kód Mujø na GitHub' },
    // PLACEHOLDER (README ch. 8, Q1), translated like the English placeholders.
    status: {
      run: 'Jednoduchá. Žiadne blokovania. Žiadne streaky. Žiadne naháňanie skóre.',
      read: 'Čítaš - Jednoduchá. Žiadne blokovania. Žiadne streaky. Žiadne naháňanie skóre.',
      done: 'Čas vypršal. Nič sa nezamkne. Informácia, nie zákaz.',
    },
    features,
    widgetAlt: 'Widget Mujø na ploche ukazuje zostávajúci čas 1:30',
    badgeAlt: 'Ikona apky Mujø s odznakom 90 minút',
    lockAlt: 'Widget Mujø na zamknutej obrazovke ukazuje zostávajúci čas 2:30 pod hodinami',
  },
  novajar: {
    bar: 'Z našej dielne',
    platforms: 'iOS + Android',
    headlineRun: ['novaJAR chce v ľuďoch prebudiť', 'túžbu po niečom novom.'] as Pair,
    headlineDone: ['Nový rozkvet, nový začiatok,', 'nová nádej.'] as Pair,
    appSub: 'Apka Biblia za rok',
    award: '5. podcast roka 2026 na Slovensku',
    testflight: { pre: 'Vyskúšaj cez', name: 'TestFlight', soon: 'Čoskoro' },
    zoom: { open: 'Zväčšiť obrazovky aplikácie', close: 'Zavrieť', prev: 'Predchádzajúca obrazovka', next: 'Ďalšia obrazovka', tap: 'Klikni pre zväčšenie' },
    lead: 'novaJAR je slovenské vydavateľstvo, ktorého cieľom je vytvárať priestor pre knihy, video obsah a slovenskú verziu obľúbeného podcastu Biblia za rok, ktorý preslávil otec Mike Schmitz. Svojou tvorbou chce novaJAR v ľuďoch prebudiť túžbu po niečom novom: po novom rozkvete, novom začiatku a novej nádeji.',
    features: novajarFeatures,
  },
  footer: {
    ja: '愛 láska + 怒り hnev',
    cols: { studio: 'Štúdio', apps: 'Apky', help: 'Pomoc', legal: 'Právne' },
    home: 'Domov',
    philosophy: 'Filozofia · čoskoro',
    support: 'Podpora',
    privacy: 'Ochrana súkromia',
    terms: 'Podmienky používania',
  },
  // Obrazovka „málo miesta“ (NoRoom.astro).
  noRoom: {
    lines: ['Niet tu miesta,', 'tak sa pasieme.'] as Pair,
  },
  nav: {
    label: 'Scény',
    // "Prejsť na scénu <label>": the accessible name keeps the visible label
    // word for word (nominative), so voice control ("klikni Pätička") works.
    // The first entry is an adverb ("Hore" = top), so it reads "Prejsť hore".
    hero: { label: 'Úvod', aria: 'Prejsť hore' },
    studio: { label: 'Štúdio', aria: 'Prejsť na scénu Štúdio' },
    mujo: { label: 'Mujø', aria: 'Prejsť na scénu Mujø' },
    novajar: { label: 'novaJAR', aria: 'Prejsť na scénu novaJAR' },
    footer: { label: 'Pätička', aria: 'Prejsť na scénu Pätička' },
  },
};
