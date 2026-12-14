# Aikari Studio - web (handoff)

Tento dokument zhŕňa všetko, na čom sme sa dohodli pri redizajne hlavnej stránky. Slúži na nadviazanie v novej inštancii Claude bez prístupu k pôvodnej konverzácii. Obsahuje len dohodnuté veci. Čo tu nie je, nebolo rozhodnuté.

Používateľ píše po slovensky. Copy webu je v angličtine (hlavná, na `/`), hlavná stránka má aj slovenskú verziu na `/sk/` (kap. 12, príloha B).

---

## 1. Projekt

- **Repo:** `/Users/lopkart/Documents/aikari_web`, statický web na GitHub Pages, postavený v Astro (kap. 10).
- **Doména:** `CNAME` = `aikaristudio.com`.
- **Analytika:** v `<head>` každej stránky je Google Tag Manager (`GTM-MSTT8FK9`).
- **Súčasný stav:** `index.html` je stará jednoduchá stránka (nadpis, odkazy, krátky popis Mujø). Redizajn ju nahradí.
- **Musia ostať na rovnakých URL** (odkazuje na ne App Store):
  - `/privacy/` (Privacy Policy)
  - `/support/` (Support)
  - `/terms/` (Terms of Use)
- **Rozhodnutie 2026-12-06:** súčasné stránky privacy, support a terms boli len prototyp. Neskôr sa prerobia dizajnovo aj obsahovo v štýle nového webu (samostatná úloha). Pevné sú len ich URL. Pri prechode na Astro sa len prenesú bez zmeny obsahu, aby fungovali.

---

## 2. Zdroje

**iCloud:** `/Users/lopkart/Library/Mobile Documents/com~apple~CloudDocs/Documents/work/AikariStudio/`
- `website.pages`: obsah (copy) hlavnej stránky. Celé znenie je v prílohe A.
- `Inspo.pages`: zoznam inšpirácií (kap. 5).
- `Styling.pages`: farby a font (kap. 3).
- `Aikari Studio Identity.pdf`: identita a osobnosť značky.
- `Loga/`: logá (oranžová fľaša so zebrou + nápis „Aikari studio“; varianty s bielym, čiernym a priehľadným pozadím).
- Ostatné (`social_media.pages`, `identity.pages`) sme nepoužívali.

**Poznámka k `.pages`:** sú to ZIP archívy. Text je v `Index/Document.iwa` (Snappy + protobuf) a dá sa vytiahnuť dekompresiou a výberom čitateľných reťazcov. `preview.jpg` je náhľad prvej strany.

**Pracovný priečinok s podkladmi:** `/Users/lopkart/Documents/aikari_design_ref/` (kap. 9).

---

## 3. Značka

### Farby (zo `Styling.pages`, zoradené od najdôležitejšej)

| Názov | Hex |
|---|---|
| Primary | `#FF4E1B` |
| Čierna | `#101010` |
| Biela | `#EAE6E1` |
| Žltá | `#FFB81C` |
| Tyrkysová | `#0FA3B1` |
| Broskyňová | `#FFD9CC` |
| Farba roku 27 (zatiaľ NEpoužívať) | `#85CED1` |

**Mujo farby** (z iOS appky, len pre sekciu Mujo):
- sakurová ružová `#F59EB8`
- tmavé pozadie `#1F121C`
- svetlé pozadie `#FFF7FA`

### Font

- **Brand font:** Acumin Variable Concept, rez *wide extra light*.
- **Na web nedostupný:** Acumin Variable Concept na Adobe Fonts pre web nie je a lokálne nainštalovaný nie je.
- **Najbližší ekvivalent:** Acumin Pro Wide (Extra Light / Light / Regular / Medium). Pokus o vytvorenie Adobe Fonts web kitu zlyhal s chybou `not_entitled`, lebo súčasný plán nestačí a treba Adobe Fonts Standard alebo Pro. Žiadny kit sa nevytvoril.
- **Dočasná náhrada:** Archivo v rozšírenej šírke (expanded), ExtraLight.
- **Aktualizácia 2026-12-06:** Acumin Pro (normálna šírka) je v súčasnom pláne dostupný. Vytvorený Adobe Fonts web kit `hdf7kwh` „Aikari Studio web“ (`https://use.typekit.net/hdf7kwh.css`, CSS family `acumin-pro`, rezy 200/300/400/500/600/700, domény aikaristudio.com, www.aikaristudio.com, localhost). Web používa Acumin Pro. Archivo bolo odstránené, fallback je systémový (Helvetica Neue / Arial). Acumin Pro Wide stále vyžaduje vyšší plán.
- **Nadpisy aj texty** majú mať samostatné CSS premenné, aby sa font dal ľahko vymeniť.
- **Otvorené:** používateľ ešte rozmýšľa nad fontmi. Návrh miestami používa „futuristický“ font a miestami font podobný Acuminu. Kombinácia oboch môže byť zaujímavá. Neskôr je možný aj prechod nadpisov na serif.

### Osobnosť značky (z identity PDF, len to podstatné)

- **Japonský pôvod mena:** Ai (愛) = láska, pokoj, presnosť; Ikari (怒) = energia, surovosť, nespokojnosť s priemernosťou.
- **Vlastnosti:** casual, ingenious, affordable, modern, playful, bold, ethical, transparent.
- **Jadro:** ľudský dotyk a remeslo, kvalita pred rýchlosťou, AI ako nástroj, nie protagonista.

### Štýlová zásada

Žiadny generický vzhľad typický pre AI generované stránky: žiadne bežné mriežky kariet, gradienty ani zaoblený „SaaS“ štýl. Typografia má byť výrazná a ručne zrežírovaná.

---

## 4. Obsah hlavnej stránky (prvá polovica)

Presné znenie je v prílohe A. Štruktúra:

1. **Hero:** „We …“ + rotujúce koncovky (build great apps that help / design to stand out / … / are humans).
2. **Studio:** nadpis „Aikari is a studio…“, pod ním odseky „We make software…“ a odsek o AI („We also know… People help people.“).
   - **Nejednoznačnosť:** používateľ povedal, že nadpis je „Aikari is a studio…“ a pod ním idú odseky „We make software…“. V schválenom návrhu je nadpisom len prvá veta („Aikari is a studio built on love for the craft and a refusal to settle for average.“). Druhá veta toho odseku („Everything we create has a human touch…“) je tučný úvodný text a až po nej idú odseky „We make software…“ a o AI.
   - „More about our philosophy >“ je zatiaľ **neklikateľné**, lebo obsah ešte neexistuje.
3. **Highlights → Mujo:** úvodný blok „A countdown with a clear finish line“ + ďalšie bloky funkcií.
4. **novaJAR** (od 2026-12-08): apka Biblia za rok, ktorú sme robili pre vydavateľstvo novaJAR (kap. 7).
5. **Footer.**

**Odložené, zatiaľ NErobiť:** sekcie Globe, Work with me a text „Funny footer“.

---

## 5. Inšpirácie

**Z `Inspo.pages`:**
- **Webs → Products:** https://www.b-egg.farm/, https://seeingdouble.beer/
- **Webs → Portfolio:** https://www.unbelievablycrap.com/, https://grail-app.com/
- **Styles:** https://www.elegantseagulls.com/, https://kate.fm/
- **Interesting:** https://mistral.ai/research/

**Čo z nich berieme:**
- **grail-app.com (hlavná inšpirácia):**
  - štýl veľkého nadpisu „EVERYONE'S OUT LIVING. YOU'RE WATCHING THEM DO IT ON A SCREEN.“: obrovské verzálky, riadky striedavo odsadené doľava a doprava, tesný riadkový odstup;
  - obrovský odpočítavací časovač „47:05:18“ ako textúra pozadia;
  - mechanika scrollu s pripnutým pozadím a kartou (kap. 6).
- **unbelievablycrap.com:** atmosféra, drobné technické štítky po okrajoch, drzosť a humor.
- **mistral.ai/research:** footer. Tmavý, so stĺpcami odkazov, veľké logo vykúka z vodorovných farebných pruhov a po pruhoch chodí malé animované zvieratko.

---

## 6. Scroll koncept (hlavný bod celého webu)

- **Medzi sekciami** ako reels/TikTok: jedno gesto (koliesko, swipe, klávesa) presunie na ďalšiu celú obrazovku. Nie bežný plynulý scroll dokumentu.
- **Vnútri sekcií** parallax alebo podobné efekty.
- **Pripnuté pozadie a karta** podľa grail-app (rozbor je v `aikari_design_ref/grail_scroll_sheet.jpg`):
  1. pozadie sekcie stojí (napr. časovač a telefón);
  2. zdola naň vyjde **biela karta**;
  3. obsah karty sa posúva **vo vnútri karty**, pozadie sa nehýbe;
  4. na konci karta odíde hore a odkryje pozadie v **zmenenom stave**.
- **Rozdiely oproti grail:** karty NIE sú natočené a karta je na **celú šírku**.

### Náhľad susedných sekcií (2026-12-07)

- **Vždy vidno suseda:** v každej zastávke (mobil aj PC) vykúka zhora spodok predchádzajúcej sekcie, zdola vrch nasledujúcej, alebo oboje. Je to jediný signál, že sa dá scrollovať.
- **Rámec scény** je v `src/styles/global.css`: `--peek` (pás pre suseda, desktop 20 px, mobil 14 px), `--peek-t` / `--peek-b` (pás + safe-area inset hore / dole; `--peek-b` navyše obsahuje miesto spodnej lišty navigácie scén `--snav-space`, pozri Navigácia scén) a `--scene-h` (výška obsahu scény = `100svh − peek-t − peek-b`). Sekcie majú výšku `--scene-h`; prvá (Hero) navyše `--peek-t`, posledná (Footer) navyše `--peek-b`, lebo nad / pod nimi nič nie je.
- **Zastávka** v `src/scripts/reels.ts` dá vrch scény na `peek-t` od horného okraja. Hodnoty JS číta z CSS cez sondu `sceneFrame()` (`src/scripts/scene.ts`: `t`, `b`, `h` a samotný pás `p` = `--peek`), nikdy z `window.innerHeight`.
- **Mobil a safe area:** `viewport-fit=cover`, obsah ide aj za stavový riadok a za spodný panel Safari. Safari tam navyše kreslí susedné sekcie. Výška scén ide podľa `svh`, ktoré sa pri zbalení lišty nemení, takže scény ani náhľady neskáču; pri väčšom okne len viac vykúka sused dole. Bočné okraje (`--pad` v `global.css`, `.card__inner`, progress karty) ostávajú ≥ safe-area inset vľavo / vpravo + 16 px ako poistka; telefón naležato však dnes dostane obrazovku „málo miesta“ (nižšie), ktorá rešpektuje výrez sama.
- **Čo vykúka v pásoch (2026-12-07, po review):** v páse má byť rozpoznateľný kúsok suseda, nie plná plocha ani text odrezaný pod stavovým riadkom.
  - Odchádzajúca scéna stráca text: „WE“ v hero vybledne, text Studio vybledne (`--leave`), keď sa jeho spodok blíži k hornému pásu, a pri odchode Mujø k novaJAR (do 2026-12-08 k footeru) vyblednú nadpis, riadok appky a stavový štítok; rovnako pri odchode novaJAR k footeru jeho nadpis a blok s tlačidlom TestFlight. V hornom páse potom ostane oranžová (Hero), farba Studio, resp. spodný okraj scény Mujø alebo novaJAR.
  - Medzi Hero, Studio, Mujø, novaJAR a kartami je v páse farba suseda (oranžová, `#EAE6E1`, `#1F121C`, `#FFF7FA`, tyrkysová `#0FA3B1`, karta novaJAR `#EAE6E1`), na mobile navyše jeho HUD štítok zdola. Každá sa jasne líši od aktuálnej scény.
  - Scéna Mujø má na spodnom okraji ružovú linku (`.mujo__bg::after`): nad nasledujúcou sekciou (od 2026-12-08 novaJAR, predtým footer) vykúka ona. Scéna novaJAR má rovnako žltú linku `#FFB300` (`.nj__bg::after`) a tá vykúka nad footerom.
  - Nad kartou (zastávka „card“) a pod ňou (koncová zastávka karty) vykúka ružová HUD lišta Mujø s linkou (`.mujo__rail`); pri karte novaJAR tyrkysová lišta s čiernym textom a žltou linkou (`.nj__rail`). Lišty ležia pod pripnutým pozadím, takže inde ich nevidno.
  - Karta končí prázdnym pásom s hornou linkou (`.card__end`) presne v páse náhľadu, spodný padding karty je preč. Nad scénou „timesup“ tak vykúka okraj karty s linkou, nie prázdna plocha `#FFF7FA`.
  - Pripnuté pozadie Mujø je v stope `.mujo__track` (absolútne, končí výšku scény nad koncom sekcie, pozadie visí zo sticky boxu 0 × 0, pozri Lišty Safari 26). Predtým bolo v toku s `margin-bottom: −scene-h`, sticky ho preto nezastavil na konci sekcie a pri zastávke footer ostalo pripnuté pod footerom. V páse nad footerom bola len plná farba sekcie.
- **Lišty Safari 26 a prilepené prvky (oprava 2026-12-07):** stránka sa má na mobile vždy kresliť aj za stavovým riadkom a za spodným panelom Safari. Lišty preto nesmú dostať plnú farbu.
  - **Ako Safari 26 farbí lišty.** Zo zdrojového kódu WebKitu (vetva main, `LocalFrameView::fixedContainerEdges` a `WKWebView _updateFixedColorExtensionViews`):
    - WebKit hit-testuje stred horného a dolného okraja okna, 4 px dnu, a prejde predkov zasiahnutého prvku;
    - prvý `fixed` alebo `sticky` prvok, ktorý má na šírku ≥ 90 % okna, na výšku najviac 105 % okna a nie je skrytý ani priehľadný, berie ako lištu stránky. **Sticky platí, aj keď práve nie je prilepený;**
    - jeho `background-color` Safari natrie nepriehľadne do celej plochy pod stavovým riadkom, resp. pod spodným panelom. Bez takého prvku je lišta priehľadná a vidno pod ňou stránku;
    - komunitné zdroje (napr. 1ar.io, domfly.com, merané na iPhone a v simulátore) dopĺňajú, že Safari 26 ignoruje `theme-color` a pri scrolle 0 ukazuje za stavovým riadkom pozadie koreňa (`html`, `body`), nie obsah. Apple tieto pravidlá nedokumentuje.
  - **Príčina chyby z iPhonu:** pripnuté pozadie Mujø (`.mujo__bg`) bolo sticky na celú šírku s farbou `#1F121C`.
    - Pri zastávke Studio siahalo k dolnému okraju. Safari natrel spodný panel na `#1F121C`, takže sakura bola odrezaná na hranici panelu.
    - Pri zastávke footer siahalo k hornému okraju a stavový riadok bol `#1F121C`.
    - Port WebKit logiky v Playwright WebKit to potvrdzuje pre obe zastávky. Že bol `#1F121C` po scrolle aj stavový riadok pri zastávke Studio, táto logika nevysvetľuje. Pravdepodobne ide o ten istý prvok (je to jediný fixed/sticky prvok s touto farbou), ale nie je to overené.
  - **Oprava:**
    - Sticky je teraz prázdny box `.mujo__pin` s rozmermi 0 × 0 a pozadie z neho visí (`position: absolute`, šírka `100cqw`, výška `--scene-h`).
    - Stopa `.mujo__track` končí výšku scény nad koncom sekcie, takže pozadie sa zastaví presne ako predtým. Polohy pozadia sú zhodné so stavom pred opravou vo všetkých zastávkach, pri reduced motion aj naležato.
    - Box 0 × 0 nikdy nie je kandidát na lištu.
  - **Hero pri scrolle 0:** kým je hero hore (`scrollY` < pol okna), má `html` triedu `at-top` a pozadie koreňa (`--page-bg` v `global.css`) je oranžové. Za stavovým riadkom je tak farba hera namiesto `#101010`. Ďalej je pozadie koreňa opäť `#101010` (overscroll pod footerom).
  - **Pravidlo do budúcna:** žiadny `fixed` ani `sticky` prvok so šírkou ≥ 90 % okna sa nesmie dotknúť horného ani dolného okraja (ani mimo prilepenia). Celoplošné pripnuté pozadia sa pripínajú cez sticky box 0 × 0. Úzke alebo odsadené prvky (progress karty, navigácia scén) nevadia. Lišta karty Mujø preto nie je sticky.
    - Box musí byť naozaj 0 × 0, **aj `width: 0` je nutné**: box so šírkou 100 % a výškou 0 by bol opäť kandidát a lišta by dostala farbu pozadia, ktoré z neho visí (WebKit meria border box, nie obsah).
    - Kandidátom je podľa kódu WebKitu aj úzky `fixed`/`sticky` prvok s výškou ≥ 90 % okna (sidebar) a úzky sticky prvok, ktorý susedný obsah podobnej farby doplní na 90 % šírky.
    - WebKit si posledný nájdený prvok pamätá aj po odscrollovaní (`Page::updateFixedContainerEdges`), kým je viditeľný. Chyba sa preto môže prejaviť aj na zastávke, kde sa prvok okraja práve nedotýka.
    - Fallback bez `cqw` je v `@supports not (width: 1cqw)`. Dvojitú deklaráciu `width` minifier pri builde zahodí.
  - **`theme-color`** ostáva `#101010` (farba footera), nie oranžová. Chrome na Androide by inak natrel lištu na oranžovo nad každou sekciou a oranžový pás hera by v nej splynul. Safari 26 ho podľa komunitných zdrojov ignoruje, Safari 15 až 18 ho používal.
  - **Overené iba v emulácii** (Playwright WebKit, safe area 59 / 34 px, port WebKit logiky). Na reálnom iPhone (iOS 26 aj 17 / 18) to treba overiť.
- **Žiadne malé kroky:** každé gesto posunie o zmysluplnú časť obrazovky a mimo safe area vždy vidno suseda. Podľa presahu obsahu scény (`reels.ts`, `measure()`):
  - presah ≤ polovica `--peek` (mobil 7 px, PC 10 px): jedna zastávka, posunutá o presah. Sused hore si nechá aspoň polovicu pásu. Predtým až 48 px, takže na 390×844 v SK zmizol Hero pod stavovým riadkom;
  - presah do jednej výšky scény: dve zastávky (začiatok a `…-end`), každá časť scény je vidieť aspoň v jednej. Sú od seba aspoň 40 % výšky scény. Keď by boli bližšie, scéna dostane vyšší `min-height` (prázdne miesto dole), aby gesto neposúvalo len o pár desiatok px. Platí len pre scény s atribútom `data-stop-stretch` (teraz Studio). Natiahnutá scéna dostane od `reels.ts` atribút `data-reels-stretch` a obsah má vtedy hore v boxe (Studio vtedy vypne zvislé centrovanie, kap. 7);
  - väčší presah: voľná zóna s klasickým scrollom. Karta (atribút `data-stop-free`, teraz Mujø a novaJAR) je voľná zóna vždy, keď presahuje, bez ohľadu na veľkosť presahu (pozri Karty na celú obrazovku).
- **Studio sa zmestí na jednu obrazovku:** na PC vďaka typografii viazanej na výšku (1280×600 … 1920×1080). Na telefóne na výšku skript v `Studio.astro` nastaví `--fit` (0 … 1) len na toľko, koľko treba, aby sa posledný riadok („More about our philosophy“) zmestil. Pri `--fit` 0 sú rozmery zo schváleného dizajnu. Pri 1 je nadpis 25 px, lead 16 px, text 13,5 px a menšie medzery. Overené v EN aj SK so safe area 59 / 34 px: 375×667, 390×664, 393×713, 393×737, 375×812, 390×844, 430×932 = jedna zastávka. Nižšie telefóny (360×640, 320×568) dostanú dve zastávky; tam `--fit` ostáva 0. Telefóny naležato dostanú obrazovku „málo miesta“.
- **Výška footera:** na PC bez minima (výška scény + pás, pri najnižšom povolenom okne 540 px teda 520 px, obsah sa zmestí). Predtým mal aj na PC minimum 560 px, takže v oknách 540-579 px bol vyšší ako scéna a dostal druhú zastávku len 5-40 px pod prvou. Na telefóne (≤ 760 px) minimum 560 px ostáva (stĺpce v dvoch radoch).
- **Otvorené:** na veľmi malých telefónoch na výšku (320×568) je footer (min. 560 px) vyšší ako scéna. Dostane koncovú zastávku len ~110 px pod začiatkom a v nej nevidno suseda. Na zoznamovaných zariadeniach (od 360×640) sa to nedeje.
- **Obrazovka „málo miesta“ (rozhodnutie používateľa 2026-12-07):** keď je okno príliš malé, nezobrazí sa nič z bežného obsahu, len animovaná zebra, ktorá sa pasie (tá istá ako vo footeri, modul `public/vendor/zebra`), a jeden nadpis: EN „Not enough room, so we graze.“, SK „Niet tu miesta, tak sa pasieme.“ (`noRoom.lines` v `src/i18n`). Žiadne logo, HUD, prepínač jazyka ani tlačidlá. Komponent `src/components/NoRoom.astro`, vložený v `Home.astro` ako prvý v `<body>` (platí pre `/` aj `/sk/`; privacy / support / terms sú statické súbory bez hlavného layoutu, netýka sa ich).
  - **Kedy:** naležato (šírka > výška) a výška < **540 px**, alebo šírka < **320 px** v akejkoľvek orientácii. Na výšku sa podľa výšky nikdy neprepína (telefón aj úzke vysoké okno na PC majú mobilný layout ako doteraz).
  - **Prečo 540 px (merané v Playwright, 800 … 1920 px na šírku, EN aj SK):** je to spodná hranica, na ktorú je layout postavený: Hero má minimum 520 px + pás 20 px. Pod 540 px Hero aj footer prerastú scénu a dostanú druhú zastávku len 10-60 px pod prvou (presne to, čo pravidlo „žiadne malé kroky“ zakazuje), Studio potrebuje dve zastávky aj pri 1280 px a pozadie Mujø (nadpis, telefón 64 svh, riadok appky) sa tlačí cez seba. Od 540 px sa všetko zobrazí ako doteraz (1024×600, 1280×650, 1440×900 overené). Každý telefón naležato je nižší (≤ ~440 px), iPad naležato vyšší (≥ 744 px), takže telefón sa prepne vždy a iPad nikdy, bez detekcie dotyku.
  - **Prečo 320 px:** najužšia overená šírka layoutu. Pri 300-310 px narazí logo „Aikari studio“ vo footeri do stĺpca odkazov, štítky v hornom HUD hera sa tlačia a pri 280 px (napr. vonkajší displej starších Galaxy Fold) pretečie aj preškrtnuté slovo v Studio.
  - **Živé prepínanie bez blikania:** inline skript v `NoRoom.astro` beží pred vykreslením (žiadny záblesk obsahu pri načítaní naležato) a pri každom `resize` (aj pri otočení). Je to prvý `resize` listener na stránke, takže obsah je skrytý / zobrazený skôr, než sa komponenty premerajú. Hysteréza 8 px: späť na web až pri výške ≥ 548 px, takže okno ťahané okolo hranice neskáče tam a späť. Spätná väzba, ktorá by blikanie spôsobila, neexistuje (obrazovka výšku okna nemení, na výšku sa podľa výšky neprepína, takže zbalenie lišty Safari nič nepreklopí).
  - **Zachovanie stavu:** skript pošle na `window` udalosť `noroom:enter` (pred skrytím stránky) a `noroom:leave` (po zobrazení). `Home.astro` vtedy zavolá `reels.suspend()` / `reels.resume()`: reels si pamätá scénu (alebo časť karty Mujø v percentách), kým je obrazovka zobrazená, ignoruje všetky vstupy (koliesko, klávesy, dotyk), resize aj zarovnávanie a potom sa vráti na to isté miesto v novom layoute. Miesto sa berie z posledného scrollu, nie z okamihu prepnutia: v udalosti `resize` už prehliadač scroll posunul. Pri reduced motion (bez reels) si `Home.astro` pamätá scénu a pomer prečítanej časti sám.
  - **Kým je zobrazená:** `main`, footer a navigácia scén majú `display: none` a `inert` (skryté aj pre čítačky). Odpočet a lupene Mujø stoja, valec fráz hera tiež; zebra footera stojí sama (IntersectionObserver).
  - **Dizajn:** pozadie `#101010`, nadpis `#EAE6E1` (kontrast ≈ 15 : 1) v štýle nadpisov webu (`.display`, Acumin 200, verzálky, druhý riadok odsadený ako v Studio), oranžová zebra s tyrkysovou trávou. Zebra stojí na účiarí druhého riadku a je zhruba taká vysoká ako dvojriadkový nadpis. Hostiteľ zebry je široký len ~1,55 zebry, takže sa nikam nepresúva a len sa pasie (občas zdvihne hlavu): `zebra.js` chodí, až keď má ≥ 1,4 šírky miesta. Pri reduced motion stojí v statickej póze ako vo footeri. Padding je safe-area inset + 16 px zo všetkých strán (výrez kamery naľavo aj napravo). Na úzkych oknách (< 320 px) ide zebra pod nadpis.
  - **Lišty Safari 26:** obrazovka je `position: fixed` na celé okno v jednej farbe `#101010` a pozadie koreňa je vtedy tiež `#101010` (`:root.no-room` prebije oranžové `html.at-top`). Podľa pravidiel vyššie Safari natrie lištu farbou fixed prvku pri okraji, teda `#101010`, a bez neho by ukázal pozadie koreňa, tiež `#101010`. Celá obrazovka je tak jednofarebná. Overené portom WebKit logiky v Playwright WebKit (844×390, 932×430, 667×375, EN aj SK, prepnuté z hera, Studio aj footera): horný okraj zasiahne `.noroom`, `#101010`; dolný tiež `#101010`. Na reálnom iPhone neoverené.
  - **Upratané:** landscape pravidlá pre telefóny (`max-height: 500px` v Hero, footeri a Mujø: Hero bez minima, footer s tenšími pruhmi a stĺpcami v riadku, jednoriadkový odpočet Mujø) a minimum footera 560 px na PC. Ostáva logika dvoch zastávok (používa ju aj SK Studio pri 1024×600 a telefóny 360×640, 320×568) a pravidlo Studio pre úzke okná naležato (≤ 760 px, ≥ 540 px vysoké okná na PC).
- **Žiadny scroll hint:** texty ako „Scroll ↓“, „Scrolluj“ alebo „One flick = one scene“ sa nepoužívajú (náhľady susedov to ukazujú samy). 
- **Žiadne číslovanie:** nikde sa nepoužívajú poradové čísla typu „01 / 04“, „Ending 02 / 08“, „01 Hero“ ani čísla riadkov v karte Mujø. HUD lišty nesú len názov sekcie.

### Navigácia scén (2026-12-07)

- **Len hlavné sekcie:** Top / Studio / Mujø / novaJAR / Footer (SK Úvod / Štúdio / Mujø / novaJAR / Pätička; v pilulke je namiesto prvého a posledného slova šípka hore / dole, pozri nižšie). Časť novaJAR (scéna `novajar`, karta `novajar-card`, stav po karte `novajar-after`) je jedna položka rovnako ako Mujø (`SECTION` v `Home.astro`). Farby pilulky: scéna novaJAR `#0FA3B1` s čiernym textom (aktívny čip čierny s tyrkysovým), karta novaJAR `#EAE6E1` s čiernym (aktívny čip čierny). Šírka pilulky s piatimi položkami: pozri **Šípky namiesto štítkov** nižšie (od 2026-12-08 pri 320 px 73 % okna v EN aj SK, predtým EN 81 %, SK 85 %). Celá časť Mujø (scéna, karta, „time's up“) je jedna položka; podpoložky „- card“ / „- time's up“ (SK „- karta“ / „- koniec“) a ich i18n kľúče `nav.card`, `nav.timesup` sú preč. Klik na Mujø ide na začiatok sekcie (zastávka `mujo`), aj z karty. Položka je aktívna (`aria-current="true"`) kdekoľvek v časti Mujø, aj v strede karty. Zastávky `…-end` patria svojej scéne. Mapovanie je v `Home.astro` (`SECTION`, `markNav()`).
- **Šípky namiesto štítkov len v pilulke (2026-12-08, požiadavka používateľa):** v pilulke (úzke a dotykové obrazovky) má prvá položka (sekcia Hero, „Top“ / „Úvod“) šípku hore a posledná (footer, „Footer“ / „Pätička“) šípku dole, v oboch jazykoch rovnako. Na desktopovej lište (od 1260 px) ostávajú slová.
  - Šípka nie je emoji ani znak z fontu, ale vlastné inline SVG 12 × 12 px v `SceneNav.astro` (driek a hrot 90°, `stroke="currentColor"`, hrúbka 1,5 px ≈ driek 11 px HUD písma v reze 500, zaoblené konce a spoje). Farbu teda dedí zo štítku: tón lišty, farby pilulky podľa scény aj obrátený aktívny čip. SVG má `aria-hidden="true"` a `focusable="false"`.
  - Prístupný názov ostáva pôvodný (EN „Go to top“, „Go to Footer“, SK „Prejsť hore“, „Prejsť na scénu Pätička“) v oboch rozloženiach. V pilulke sa slovo nezobrazuje, na desktopovej lište áno; slovníky `nav.hero` a `nav.footer` majú `label` aj `aria` ako predtým.
  - **Pilulka:** šípka je v okrúhlom čipe 30 × 30 px (výška textových čipov), aktívny stav je teda kruh. Tlačidlo má 32 × 44 px (dotyková plocha ≥ 44 px výšky, ≥ 24 px šírky).
  - **Desktopová lišta:** bez šípok, ostáva pôvodný vzhľad so slovami „Top“ / „Úvod“ a „Footer“ / „Pätička“ (používateľ šípky na veľkých displejoch nechce). Obe varianty sú v DOM, CSS (`@media (max-width: 1259px), (pointer: coarse)`) ukáže slovo alebo šípku; prístupný názov je v oboch rovnaký (aria-label zo slovníka, pôvodné znenia „Go to Footer“, „Prejsť na scénu Pätička“).
  - **Šírka pilulky pred / po** (Chromium aj WebKit zhodne, `left` od ľavého okraja okna):

    | okno | pred EN | pred SK | po EN aj SK |
    |---|---|---|---|
    | 320 px | left 46, šírka 258 px, 80,6 % | left 32, 272 px, 85,0 % | left 71,3, 232,7 px, 72,7 % |
    | 360 px | left 56, 288 px, 80,0 % | left 42, 302 px, 83,9 % | left 93,3, 250,7 px, 69,6 % |
    | 390 px | left 86, 288 px, 73,8 % | left 72, 302 px, 77,4 % | left 123,3, 250,7 px, 64,3 % |

    Pilulka je o 25-51 px užšia, SK je rovnako široká ako EN, a HUD štítok suseda vľavo v spodnom páse zakrýva menej.
- **Komponent** `src/components/SceneNav.astro`, tlačidlá s `data-go` = názov zastávky (`data-stop`). Atribút `data-scene` (skutočná zastávka pod navigáciou, karta je `card`) a `data-tone` nastavuje `Home.astro`.
- **Desktop (≥ 1260 px a jemný ukazovateľ):** HUD lišta vpravo v strede ako doteraz, aktívna položka má plný štítok a dlhšiu čiarku. Text tmavý na svetlých scénach (hero, Studio, karta Mujø), inak svetlý.
- **Úzke a dotykové obrazovky (`max-width: 1259px` alebo `pointer: coarse`, tá istá podmienka, ktorou sa desktopová lišta skrývala):** kompaktná vodorovná lišta (pilulka) dole vpravo, nad safe-area insetom + 8 px (`--snav-gap`). Výška 44 px = dotyková plocha každej položky (`--snav-h`). Dole, lebo je na dosah palca a hore je HUD hera s prepínačom EN / SK a HUD štítky sekcií. Vpravo (`right: var(--pad)`), aby HUD štítok nasledujúcej sekcie, ktorý vykúka v spodnom páse vľavo, ostal čitateľný vedľa nej (pri 390 px áno; pri úzkych SK štítkoch typu „Z NAŠEJ DIELNE“ na 320-375 px ho pilulka môže čiastočne prekryť).
  - **Zmena počas scrollu (2026-12-08, požiadavka používateľa):** pilulka sa neprepína až po dobehnutí na zastávku. `Home.astro` pri každom scrolle (rAF, len keď platí podmienka pilulky) vezme najbližšiu zastávku (`reels.current()`, to isté pravidlo ako `onChange`) a nastaví `data-scene` a `aria-current`, takže sa vybraná položka aj farby prepnú v polovici prechodu medzi dvoma zastávkami (PageDown, koleso, swipe, klávesy). Farby (`background-color`, `color`, okraj `box-shadow`, aktívny čip) prechádzajú cez CSS transition 420 ms `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out), čip na starej položke zhasne a na novej sa rozsvieti. Pri návrate scrollu sa stav vráti tým istým pravidlom (žiadna hysteréza, žiadny zaseknutý stav), v pokoji vždy zodpovedá zastávke. Klik na vzdialenú položku neprebehne cez všetky scény po ceste: pilulka sa prepne raz, v polovici cesty zo scény, z ktorej skok vyšiel, na cieľ. Voľné zóny (karta Mujø, karta novaJAR) sa nemenia, položka v nich ostáva. Pri `prefers-reduced-motion` je zmena okamžitá (bez transition). Desktopová lišta (≥ 1260 px s myšou) sa prepína ako doteraz, po dobehnutí.
  - **Farby podľa scény pod ňou** (`data-scene`): hero oranžová s čiernym textom, Studio `#EAE6E1` s čiernym, scéna Mujø a „time's up“ `#1F121C` s `#FFF7FA`, karta `#FFF7FA` s `#1F121C`, footer `#101010` s `#EAE6E1`. Okraj 1 px vo farbe textu (22 %). Aktívna položka je obrátený čip (hero čierny s oranžovým textom, Studio čierny, Mujø vždy ružový `#F59EB8` s `#1F121C`, footer `#EAE6E1`). Neaktívne štítky sú v plnej sile (kontrast ≥ 4,5 : 1), nie vyblednuté.
  - **Miesto pre lištu:** `global.css` v tej istej podmienke nastaví `--snav-h: 44px`, `--snav-gap: 8px` a `--peek-b` = pás + `--snav-space` (52 px) + inset. Obsah scény teda končí nad lištou a sused vykúka nad ňou, vedľa nej aj pod ňou. `reels.ts` to číta cez `sceneFrame()` bez zmeny. Hero má minimum `520px − --snav-space`, inak by na nízkych oknách (1259×548, 320×568) dostal druhú zastávku 18-44 px pod prvou.
  - **Lišty Safari 26:** pilulka je užšia ako 90 % okna (so šípkami 64-73 % pri 390-320 px v EN aj SK, merané 2026-12-08) a nedotýka sa spodného okraja, takže nikdy nie je kandidát na farbu lišty (kap. 6). Overené: bod 4 px nad stredom spodného okraja nikdy nezasiahne navigáciu.
  - **Dôsledok rezervy (porovnanie zastávok s lištou a bez nej, Chromium):** zhodné pri 375×667, 390×664, 393×713, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1180×820, 1280×650, 1440×900 a EN 360×640, 320×568. Studio dostane dve zastávky navyše v EN 1024×600, SK 360×640 a v 1259×548 (EN aj SK); SK Studio pri 1024×600 ich malo aj predtým. Studio na telefóne pri 375×667 ostáva jedna zastávka, len s vyšším `--fit`.
- **Reduced motion:** navigácia je viditeľná aj bez reels (predtým skrytá). Klik skočí bez animácie na vrch sekcie v hornom páse rámca, aktívna je sekcia, ktorej scéna pretína stred obsahovej plochy (scroll listener v `Home.astro`).
- **Prístupnosť:** `<nav aria-label="Scenes" / "Scény">`, natívne tlačidlá (Tab, Enter, medzerník), `aria-current="true"` na aktívnej položke, viditeľný fokus (obrys vo farbe textu, na lište vnútri pilulky).
- **Obrazovka „málo miesta“:** navigácia je skrytá (`display: none`, `inert`) ako zvyšok stránky.
- **Overené** v Playwright (Chromium, WebKit) pri 390×844, 375×667, 768×1024, 1440×900 (+ 320×568, 1024×600), `/` aj `/sk/`: prechod všetkými zastávkami, klik / tap / Enter na každú položku (cieľ = zastávka, `aria-current` sedí), klik na Mujø zo stredu karty, PageDown cez celú stránku, reduced motion. **Šípky (2026-12-08):** Chromium aj WebKit pri 1440×900, 1280×720, 390×844, 360×740, 320×640, `/` aj `/sk/`: prechod všetkými scénami (hero, studio, mujo, card, timesup, novajar, novajar-card, novajar-after, footer), klik / tap na každú položku (cieľ a `aria-current` sedia), farba šípky = farba štítku na každej scéne, kontrast štítkov aj šípok v pilulke ≥ 5,8 : 1 (aktívny čip aj neaktívne položky), reduced motion (klik na šípky), žiadne chyby ani varovania v konzole. Na reálnom iPhone (plávajúca lišta Safari 26) neoverené.

### Karty na celú obrazovku

- Karta (Mujø, novaJAR, do budúcna ďalšie) je voľná zóna: v nej sa scrolluje ako na bežnej stránke, susedia vykúkajú len na jej začiatku (zhora) a konci (zdola). Jedno gesto z okraja karty = jedna sekcia. Kartu označuje atribút `data-stop-free` na prvku s `data-stop` (`src/scripts/reels.ts`, `measure()`).
- **Vstup v karte (PC, 2026-12-07):**
  - **trackpad:** gesto v pixeloch, ktoré začne malou deltou (< 50 px) alebo deltou, ktorá nie je okrúhla (nie je násobkom 100 ani 120 ± 0,5 px), sa aplikuje 1:1 hneď, vrátane dobehu (momentum) z OS. Nič sa nepridáva ani nevyhladzuje, takže to pôsobí natívne. Ak gesto začalo okrúhlou deltou a vyzeralo ako koliesko, prepne sa na 1:1 pri prvej neokrúhlej delte alebo keď prídu 3 udalosti za sebou s odstupom < 25 ms (prúd trackpadu ~60-120 Hz); rozbehnutý dobeh zárezu sa vtedy dokončí naraz, takže sa nestratí žiadna delta;
  - **koliesko myši:** gesto v riadkoch / stránkach (`deltaMode` 1 / 2, Firefox) alebo s veľkou okrúhlou deltou (≥ 50 px, násobok 100 / 120: Chrome, Edge, Safari) posúva o deltu zárezu (riadok = 100 / 3 px, teda 3 riadky = 100 px) s krátkym dobehom 0,28 s. Rýchle točenie sa sčíta;
  - **klávesy:** šípky po 48 px, PageDown / PageUp / medzerník (Shift = hore) o 87,5 % okna, ako Chrome, s dobehom 0,3 s. Home / End idú na prvú / poslednú sekciu;
  - **okraje:** zárez alebo kláves, ktorý by skončil bližšie k okraju ako polovica svojho kroku, dôjde na okraj (jeden zárez teda nikdy nepresunie viac ako 1,5 zárezu). Trackpad po skončení gesta dôjde na okraj, ak zastal bližšie ako `settleDist()` (max(48 px, 8 % okna)); rovnako dobeh po swipe na mobile;
  - **prechod na suseda:** gesto, ktoré v karte scrollovalo, nikdy nezmení sekciu, ani keď jeho dobeh narazí na okraj karty (zvyšok dobehu sa zahodí). Sekciu zmení až nové gesto (po 200 ms bez wheel udalostí, alebo nový švih po doznení dobehu), ktoré začne na okraji a smeruje von. Kláves držaný dole (auto-repeat) na okraji nepreskočí. Na mobile platí to isté pre swipe. Druhé stlačenie klávesu (alebo nový zárez po > 200 ms) počas dobehu prvého k okraju počíta od cieľa dobehu, nie od aktuálnej polohy, takže hneď prejde na suseda.
- **Prečo to predtým skákalo (oprava 2026-12-07):** voľnú zónu dostala karta len vtedy, keď jej presah bol väčší ako jedna výška scény. Na veľkom okne (2560×1440, alebo pri oddialenom prehliadači) bola karta kratšia a dostala len dve zastávky (`card`, `card-end`), takže jeden zárez skočil hneď na jej koniec ako medzi sekciami. Navyše každý wheel event v karte spúšťal 0,55 s tween (trackpad mal oneskorenie a „plával“), šípky skákali o 140 px a na konci zóny sa doskakovalo až z 8 % okna. Teraz je karta zónou vždy a vstup je podľa zoznamu vyššie. Overené v Playwright (Chromium, Firefox, WebKit) simuláciou zárezov, trackpadu s dobehom a kláves; reálny Safari / Mac trackpad zatiaľ nie.
- **Oprava po review (2026-12-07):**
  - Rýchly švih trackpadu s prvou deltou ≥ 50 px sa bral ako koliesko: každá udalosť dobehu spustila 0,28 s tween a na 1280×650 zaostával scroll až o 214 px. Teraz rozhoduje okrúhlosť delty a rýchlosť udalostí (vyššie). Zaostávanie pri švihu s prvou deltou 83 px je ≤ 1 px; pri švihu, ktorý začne presne 100 px, len pri prvej udalosti, od druhej ≤ 1 px.
  - Rýchle druhé stlačenie pri okraji karty sa zhltlo: 70 px pred koncom 2× ArrowDown (120 ms) alebo 2× PageDown (150 ms). Prvé stlačenie dobiehalo na okraj, druhé padlo do `step()` so starým `scrollY`, snaplo na ten istý `card-end` a až tretie prešlo ďalej. `step()` teraz berie `freeTarget ?? scrollY`.
  - Overené v Chromium, Firefoxe aj WebKite pri 1440×900 a 1280×650: švih 1:1, zárez 100 px plynulo cez 0,28 s, 2 zárezy po 120 ms v jednom geste ostanú na `card-end` (pravidlo jedného gesta), 2 zárezy po 250 ms prejdú na `timesup`, dobeh trackpadu do okraja sekciu nezmení, ďalšie gesto áno.
- **Progress v karte:** komponent `src/components/CardProgress.astro` (+ `src/scripts/card-progress.ts`). Tenký zvislý pás pri ľavom okraji v okraji karty (text karty je ≥ inset + 24 px od okraja, pás na inset + 7 / 10 px), zvislo v strede (nedotýka sa okrajov obrazovky), viditeľný len kým karta pokrýva obrazovku: 0 na začiatku karty, 1 na jej konci. Použitie: `<CardProgress />` dovnútra karty s atribútom `data-card-host`; farby cez `--cp-track` a `--cp-fill` na karte (Mujø: stopa `#1F121C` 10 %, výplň `#F59EB8`). Dekoratívny (`aria-hidden`), funguje aj pri reduced motion (natívny scroll).

---

## 7. Sekcie detailne

### Hero
- „We …“ s rotujúcimi frázami.
- Frázy majú bežať ako **plynulá nekonečná slučka**. Nesmie byť vidieť skok z poslednej frázy späť na prvú.

### Studio
- Nadpis presne v štýle grail „EVERYONE'S OUT LIVING…“ (veľké verzálky, striedavé odsadenie).
- **Ponechať** z návrhu: preškrtnuté slovo „average“ a japonské znaky.
- Pod nadpisom odseky z copy. „More about our philosophy >“ je viditeľné, ale neklikateľné.
- Rozdelenie nadpisu a odsekov nie je jednoznačné, pozri kap. 4. Návrh používa ako nadpis prvú vetu a druhú ako tučný úvodný text.
- **Zvislé centrovanie (2026-12-07):** HUD „Studio“ ostáva hore v rohu, obsahový blok (od vrchu verzálok nadpisu po spodok riadka „More about our philosophy“) je zvislo v strede **celej viditeľnej karty**: od jej horného okraja po spodok viditeľnej scény (vrch scény + `--scene-h`; pás `--peek-b` s navigáciou scén a vykúkajúci sused sa nerátajú). HUD sa do centrovania nepočíta, lebo je to malý štítok a oko meria voči okrajom karty (predchádzajúca verzia centrovala medzi HUD a spodok, blok pôsobil nízko: 930×925 EN 173 px od vrchu karty po verzálky vs. 129 px pod textom). **Optický posun:** stred bloku je 2 % viditeľnej výšky nad geometrickým stredom (`LIFT = 0.02`). **Mechanizmus:** jeden posun `--center-top` (margin nad nadpisom), ktorý počíta `center()` v `Studio.astro` (po `fit()`, pri resize / load / fonts): pri `--center-top: 0px` zmeria vrch verzálok (cez `measureText`) a spodok posledného riadka a posunie blok dole na cieľ. Nikdy nie hore (margin HUD je minimálna medzera medzi HUD a nadpisom, nezrazia sa) a najviac o voľné miesto (box nikdy nenarastie). Bez skriptu centrujú auto marginy pod HUD. Keď sa obsah do scény nezmestí, voľné miesto je 0 a obsah začína hneď pod HUD ako predtým (dve zastávky, resp. `--fit` na telefóne). Pri natiahnutej scéne (`data-reels-stretch`, kap. 6) ostáva obsah hore. Výsledok, medzera od vrchu karty po verzálky / od textu po spodok viditeľnej scény (Chromium aj WebKit): 930×925 EN 134 / 168, SK 114 / 148; 726×930 EN 94 / 123, SK 95 / 125; 1440×900 EN 100 / 101, SK 106 / 80 a 1280×800 EN 93 / 78, SK 99 / 60 (obmedzené minimálnou medzerou pod HUD, obsah začína hneď pod ním); 390×844 EN 86 / 40, SK 83 / 20 a 375×667 EN 50 / 18, SK 46 / 31 (bez voľného miesta, resp. s `--fit`).

### Mujo
- **Pozadie (pripnuté):**
  - obrovský **dekoratívny** odpočítavací časovač v Mujo farbách (`#F59EB8`, `#1F121C`, `#FFF7FA`), v štýle grail. Neodpočítava nič konkrétne;
  - **rozloženie (2026-12-07):** od 761 px jeden riadok `HH:MM:SS` vodorovne v strede za telefónom. Do 760 px (tá istá hranica ako zvyšok mobilného layoutu v `global.css` a `mobile()` v skripte Mujø) tri riadky HH / MM / SS, každá dvojica číslic **spolu v strede obrazovky** za telefónom, ktorý zakryje ich stred (poradie vrstiev: číslice, lupene, telefón). Predtým sa dvojice roztiahli na 94vw (jedna číslica pri každom okraji vedľa telefónu) a pôsobili ako dva voľné stĺpce. Veľkosť číslic aj telefónu ostáva odvodená od pásu medzi nadpisom a riadkom appky (`--cf`, `--cy`), takže sú zvislo vyvážené a nezasahujú do spodnej lišty navigácie scén (tá je mimo `--scene-h`);
  - **obrys (rysy) iPhonu** s obrazovkou Mujo appky;
  - lietajúce **sakurové lupene**, presne ako na home screene appky (modul `petals-web`, kap. 9);
  - **Tlačidlo GitHub (2026-12-14):** nad badge App Store je vlastné tlačidlo na repo Mujø (`GITHUB` v `Mujo.astro`, `https://github.com/schwarda/mujo`), tvarom aj veľkosťou ako badge (44 px, 132 px široké, čierne `#101010`, tenký svetlý okraj, logo vľavo, malý riadok nad veľkým): EN „View on / GitHub“, SK „Zobraziť na / GitHub“ (`mujo.github` v i18n). Logo je Octicons `mark-github` ako inline SVG (`currentColor`). Je to vlastné tlačidlo, nie asset Apple. Pod kartou je nedostupné (inert) spolu s badge (`[data-link]`). Na mobile je rezerva pod scénou `--bb` (198 px) o 58 px väčšia kvôli druhému tlačidlu, aby sa nedotýkalo telefónu.
  - **vľavo dole (2026-12-07):** hore badge „Download on the App Store“, pod ním riadok appky (ikona, „Mujø“, podtitul). Poradie v DOM je rovnaké (aj pre Tab a čítačky). Stavový štítok vpravo je v úrovni riadku appky: jeho spodok je na spodku podtitulu a ďalšie riadky rastú nahor. Šírka je voľné miesto vpravo od riadku appky (mínus 16 px medzera), na desktope najviac 40 %. Keď je to miesto užšie ako 110 px, štítok ide vyššie vedľa badge App Store (spodok na spodku badge, šírka = miesto vpravo od badge). Polohu a šírku meria `layoutStatus()` v `Mujo.astro` z vykreslených boxov (pri resize, load, fonts, `noroom:leave`) a nastaví `--st-bottom` / `--st-max`; CSS hodnoty sú len záloha pred skriptom. Merané (Chromium aj WebKit): voľné miesto vpravo od riadku appky 375 px EN 117 px, SK 21 px; 390 px EN 132 px, SK 36 px. SK podtitul je na telefóne pridlhý, takže SK do 760 px ide vedľa badge (375 px: 195 px, 390 px: 210 px), EN zostáva pri riadku appky. Pod 360 px je štítok skrytý (EN 63 px vedľa riadku appky, vedľa badge 140 px by mal až päť riadkov a siahal by do číslic odpočtu). **Zalamovanie po vetách:** text sa delí na vety (za „. “), každá je `span.mujo__st` ako inline-block, takže riadok sa láme len medzi vetami a viac viet sa zmestí na jeden riadok. Vetu, ktorá je širšia ako celý štítok, zalomí vnútri (záloha proti pretečeniu): dnes len 375 px EN „No scores to chase.“ (129 px vs. 117 px) a na telefóne EN „Just awareness, not restriction.“ (218 px). Rovnakú štruktúru vytvára skript pri zmene kroku (`setStatus`). Štítok je `aria-hidden` ako predtým. Ikona v riadku appky aj v notifikácii je ten istý obrázok `mujo-icon.webp` (nie textový glyf), „ø“ je v ňom vycentrované (merané v Playwright, odchýlka ≤ 0,2 px).
- **Karta (na celú šírku, nenatočená):** bloky funkcií Mujo z copy.
  - Medzera nad nadpisom „Mujø“ je padding `.card__inner` (rovnaká plynulá hodnota ako bočný okraj, `clamp(40px, 5.5vw, 80px)`), nie margin nadpisu. Margin `.card__head` predtým prepadol (margin collapse) cez `.card__inner` aj `.card` nad kartu, takže nadpis sa lepil na horný okraj karty a nad kartou bol pás pozadia.
  - **Hlavička karty na mobile (do 760 px, 2026-12-08):** ikona je nad nadpisom, nie vedľa neho, a nadpis má `font-size: min(54px, 14vw)` (+ poistka `min-width: 0`, `overflow-wrap: break-word`). Vedľa ikony sa najdlhšie slovo SK nadpisu („Uvedomenie“, 316 px pri 54 px) nezmestilo a roztiahlo celú stránku do strán (`scrollWidth` 408 px pri 390 / 360 / 320 px SK, 360 px pri 320 px EN). Po úprave je `scrollWidth` = šírka okna pri 320, 360, 390 aj 760 px v EN aj SK (Chromium, WebKit); text nadpisu končí pri 320 px na 286 px (SK) a 275 px (EN), okraj obsahu je 296 px. Od 761 px sa nemení nič (snímky hlavičky pri 1440×900 a 1280×720 pixel po pixeli zhodné).
- **Po karte:** pozadie v zmenenom stave (rámy D5/M5):
  - časovač ukazuje `00:00:00`;
  - časovač **v obrazovke telefónu** ukazuje len jedno „ø“ (bez dvojbodky, vycentrované na mieste časovača, ako skutočná appka po vypršaní času), na všetkých šírkach, lebo je to obsah appky. Pri scrolle späť hore sa vráti bežný časovač (napr. 1:24). Veľké číslice za telefónom ostávajú `00`. Glyf „ø“ je v Nunito (latin subset z Google Fonts). Telefón je `aria-hidden`, pre čítačky sa nič nemení;
  - lupene sa zastavia ako v appke;
  - na telefóne sa objaví notifikácia.
- Text notifikácie napísala session s návrhom a používateľ ho **zatiaľ neschválil** (kap. 8).

### novaJAR (2026-12-08)

Apka Biblia za rok (slovenská verzia podcastu Bible in a Year), ktorú sme navrhli a naprogramovali pre vydavateľstvo novaJAR, pre iOS aj Android. Komponent `src/components/NovaJar.astro`, v `Home.astro` hneď za Mujø a pred footerom. Mechanika je rovnaká ako pri Mujø (kap. 6): pripnuté pozadie, karta na celú šírku, stav po karte. Mujø sa nemenilo: jeho štýly a skript sú viazané na jeho prvky, preto obrys telefónu a karta majú v `NovaJar.astro` vlastnú kópiu s rovnakou geometriou (triedy `nj-…`). Spoločné sú `reels.ts`, `scene.ts`, `CardProgress` a tokeny v `global.css`. Zastávky: `novajar`, `novajar-card` (+ `novajar-card-end`), `novajar-after`.

- **Farby:** scéna je brand Tyrkysová `#0FA3B1`, texty brand Čierna `#101010` (kontrast ≈ 6,2 : 1), karta brand Biela `#EAE6E1`, akcent žltá z loga novaJAR `#FFB300` (token `--nj-yellow` v `global.css`, len pre túto sekciu; v `logo.svg` aj `novajar_logo.svg` je jediná farba). Tyrkysová sa jasne líši od susedov (Mujø `#1F121C` nad ňou, footer `#101010` pod ňou), takže v pásoch náhľadu je sused vždy rozpoznateľný.
- **Pozadie (pripnuté):** rovnaká štruktúra ako Mujø (stopa, sticky box 0 × 0, pozadie z neho visí, žltá linka na spodnom okraji vykúka nad footerom, lišty `nj__rail` so žltou linkou nad a pod kartou). Pri odchode k footeru vyblednú nadpis a blok s tlačidlom (rovnaký výpočet `leave` ako v Mujø).
  - **Veľké logo za telefónom** (namiesto odpočtu): na širokých oknách (naležato, > 760 px) wordmark `novajar_logo.svg` v strede za telefónom, široký ako riadok odpočtu Mujø (`min(84vw, 2,2 × výška telefónu)`). Na výšku (telefóny, tablety na výšku, úzke okná) a do 760 px samotná značka slnka `logo.svg`, lebo telefón by z wordmarku zakryl väčšinu slova; lúče slnka vykúkajú spoza telefónu na oboch stranách. Logo aj telefón sú zvislo v strede toho istého pásu ako v Mujø (na mobile medzi nadpisom a blokom s tlačidlom, `--bt`, `--band`, `--cy`).
  - Logo sa kreslí cez CSS masku (tvary aj jemné prechody lúčov zo súboru loga), aby mohlo meniť farbu. Súbory sú v `public/img/novajar/` (`novajar-wordmark.svg`, `novajar-mark.svg`).
  - **Nadpis** (dvojriadkový, frázy z copy): EN „novaJAR wants to spark / a longing for something new.“, SK „novaJAR chce v ľuďoch prebudiť / túžbu po niečom novom.“.
  - **Telefón:** obrys iPhonu z Mujø (čiernou linkou), v obrazovke sa striedajú všetky screeny apky, 25 kusov (`resources/novaJAR/app`, IMG_4827 až IMG_4852 v poradí názvov; IMG_4842 v podkladoch nie je). Skonvertované na webp 600 × 1305 px (q 78, spolu ≈ 0,96 MB) v `public/img/novajar/screen-01 … 25.webp`; surové PNG (15 MB) sa na web nedávajú, ostávajú len v `resources/`. Pomer screenu 0,460 vs. plocha obrazovky obrysu 0,466: `object-fit: cover` oreže ≈ 1 % hore a dole. Dynamic Island kreslí obrys cez screen.
  - **Prezentácia:** každý screen ostane 2,8 s, ďalší sa prelne cez aktuálny (opacity 0,8 s) a zároveň dosadne z jemného priblíženia a posunu nahor (1,3 s), predchádzajúci pod ním mierne cúvne. Bez prebliknutia do čiernej. Beží len vtedy, keď je zo scény vidieť aspoň 25 % (IntersectionObserver), nie pod kartou, nie v skrytej karte prehliadača a nie pri obrazovke „málo miesta“. Načítanie: prvý screen je `loading="lazy"`, ostatné majú `data-src` a načítajú sa vždy o krok vopred (druhý už obrazovku pred príchodom sekcie) a zobrazia sa až po dekódovaní. Pri reduced motion stojí prvý screen, nič sa nestriedá ani nenačítava navyše.
  - **Vľavo dole:** tlačidlo TestFlight, pod ním riadok appky (značka novaJAR v čiernom štvorci so zaoblením, „novaJAR“, podtitul EN „Bible in a Year app“, SK „Apka Biblia za rok“). Telefón je `aria-hidden` ako v Mujø, logo tiež; obsah appky opisuje karta.
  - **Vpravo dole (2026-12-12, požiadavka používateľa):** text o ocenení, EN „5th podcast of the year 2026 in Slovakia“, SK „5. podcast roka 2026 na Slovensku“ (kľúč `novajar.award`, HUD štýl, zarovnaný vpravo, `.nj__award`, v `data-nj-dim`, takže pri odchode scény vybledne spolu s ostatným textom). Overené pri 320×640 (SK), 390×844 a 1440×900: nekoliduje s blokom vľavo dole.
  - **HUD lišta:** vľavo „Our work“ / „Z našej dielne“ (ako Mujø), vpravo „iOS + Android“.
- **Karta:** nadpis „novaJAR“ so značkou, pod ním úvodný odsek (blok „novaJAR“ z copy) v stĺpci textu a štyri bloky ako v Mujø (nadpis vľavo, text vpravo; do 760 px pod sebou). V bloku „An early-bird app, ready to test“ je pod textom druhé tlačidlo TestFlight. Progress karty (`CardProgress`): stopa čierna 10 %, výplň tyrkysová.
- **Po karte (zmenený stav):** logo „rozkvitne“: pred kartou je v tmavom odtieni tyrkysovej (čierna 22 %, „zima“), po karte prejde do žltej novaJAR a mierne sa zväčší (1,1 s). Nadpis sa zmení na EN „A fresh bloom, a fresh start, / fresh hope.“, SK „Nový rozkvet, nový začiatok, / nová nádej.“ (z copy „a fresh bloom, a fresh start, fresh hope“; „spring is when the world returns in new colors after winter“). Pri scrolle späť sa vráti pôvodný stav. Prezentácia v telefóne beží ďalej.
- **Tlačidlo TestFlight:** Apple **nemá** oficiálny TestFlight badge (Marketing Resources and Identity Guidelines majú len App Store badge a ten sa nesmie upravovať; otázky na fórach Apple Developer o TestFlight logu nemajú oficiálnu odpoveď). Preto je to vlastné tlačidlo tvarom a veľkosťou zladené s badge App Store v Mujø (44 px, čierne `#101010`, tenký svetlý okraj, malý riadok nad veľkým): EN „Try it on / TestFlight“, SK „Vyskúšaj cez / TestFlight“. Bez loga Apple aj bez ikony TestFlight (žiadna imitácia oficiálneho badge).
  - **Link (2026-12-12):** `https://testflight.apple.com/join/QGDJTD3Z`, nastavený v `TESTFLIGHT_URL`. Obe tlačidlá sú aktívne odkazy v plnej sile, štítok „Soon“ / „Čoskoro“ sa nezobrazuje. Pri prázdnej konštante sa tlačidlo vráti do neklikateľného stavu: `span` s `aria-disabled="true"`, vyblednuté (55 %), kurzor `not-allowed`, vedľa žltý štítok.
  - **Kde sa link mení:** jediná konštanta `TESTFLIGHT_URL` na začiatku `src/components/NovaJar.astro`. Keď nie je prázdna, obe tlačidlá (pozadie aj karta) sa vykreslia ako `<a href target="_blank" rel="noopener">`, a tlačidlo v pozadí je nedostupné (inert), kým ho zakrýva karta (ako badge App Store v Mujø).
  - **TODO Android:** tlačidlo Google Play sa pridá, až keď bude apka v Google Play a bude link. Použije sa oficiálny badge „Get it on Google Play“ (Google Play badge guidelines), nie vlastné tlačidlo.
- **Obrazovka „málo miesta“:** sekcia je v `main`, takže sa skryje ako zvyšok stránky; prezentácia sa zastaví a po návrate pokračuje (udalosti `noroom:enter` / `noroom:leave`).
- **Reduced motion:** bez reels (natívny scroll), bez prechodov loga a bez striedania screenov; zmena stavu po karte (farba loga, nadpis) funguje okamžite.
- **Overené (2026-12-08, Playwright, Chromium aj WebKit):** `npm run build` (astro check 0 chýb). Zastávky pri 1440×900, 1280×720, 390×844, 360×740, 320×640, EN aj SK: Mujø → `novajar` → `novajar-card` (voľná zóna) → `novajar-card-end` → `novajar-after` → footer, navigácia (aktívna položka novaJAR v celej časti, farby pilulky), žiadne chyby v konzole. Prezentácia: striedanie každé ~3 s, prelínanie bez prebliknutia, pauza pod kartou, pri footeri, pri obrazovke „málo miesta“ (a pokračovanie po návrate), pred príchodom sekcie sa načítajú len 2 screeny, potom vždy jeden dopredu. Reduced motion: statický prvý screen, klik v navigácii na novaJAR, stav po karte. Obrazovka „málo miesta“ v strede karty novaJAR (390×844 → 844×390 → späť): rovnaká poloha. Koliesko a PageDown cez scénu a kartu (jedno gesto = jedna scéna, v karte voľný scroll). Mujø porovnané pixel po pixeli so stavom pred zmenou (číslice, lupene a stavový štítok skryté): líši sa len navigácia scén (nová položka) a sused v spodnom páse pri „timesup“. Šírka pilulky s piatimi položkami (bez emulácie mobilného viewportu): 320 px EN 81 %, SK 85 %; 360 px 80 / 84 %; 390 px 74 / 77 % (pod 86vw aj pod hranicou Safari 90 %; od 2026-12-08 so šípkami 73 / 70 / 64 % v oboch jazykoch, kap. 6). Na reálnom iPhone neoverené.
- **Otvorené:** SK copy karty je od používateľa z `.pages`; SK texty pozadia, tlačidla a navigácie (príloha B) napísal Claude a čakajú na nezávislú jazykovú kontrolu. Nadpis bloku a veta o TestFlighte mali mužský rod čitateľa („ako prvý“, „ako jeden z prvých“); od 2026-12-08 sú neutrálne „Apka, ktorú môžeš vyskúšať medzi prvými“ a „… cez TestFlight medzi prvými“ (pravidlo prílohy B, rozhodnutie používateľa). WCAG 2.2.2: prezentácia beží bez tlačidla pauzy (zastaví sa mimo obrazovky a pri reduced motion), rovnako ako lupene Mujø a valec hera.

### Footer
- V štýle mistral.ai/research: tmavý, stĺpce odkazov. Musí obsahovať odkazy na Privacy Policy, Support a Terms of Use.
- Veľký prvok loga vykúka z vodorovných farebných pruhov.
- **Animovaná zebra z loga.** Nie orez obrázka, ale ozajstné animované zvieratko (modul `zebra`, kap. 9).
- **Výška:** scéna + spodný pás; minimum 560 px len na telefóne (kap. 6, Výška footera). Rovnaká zebra sa pasie aj na obrazovke „málo miesta“ (kap. 6).

---

## 8. Schválený návrh

- **Design artefakt (súkromný):** https://claude.ai/artifact/G9tpw8ZnycPTM2kBbrRu9t
  - plátno s 12 rámami;
  - desktop: Main/Hero, D2-Studio, D3-Mujo, D4-Mujo-card, D5-Mujo-timesup, D6-Footer;
  - mobil: M1-M6 v rovnakom poradí;
  - každý rám je živý prototyp scrollu.
- **Čo sa používateľovi páči:**
  - scrollovanie, „presne tak som si to predstavoval“;
  - japonské znaky;
  - preškrtnuté „average“.
- **Požadované zmeny:**
  - hero frázy ako plynulá nekonečná slučka;
  - karta v Mujo na celú šírku;
  - mobilný layout zatiaľ nie je dokonalý a doladí sa pri implementácii.
- **Otvorené:** fonty (kap. 3).

### Spätná väzba k implementácii (2026-12-06)

- **Názov appky je „Mujø“** (s ø) všade na webe, aj keď copy v prílohe A píše „Mujo“.
- **Ikari (怒り) = hnev**, nie „energia“. Štítky upraviť (napr. „怒り Ikari - anger“).
- **Notifikácia** musí mať text, ktorý reálne používa appka (`Mujo/ActivityMonitor/NotificationDelivery.swift`): pri nule title „Nothing remains.“, body „You've reached the time you chose for today.“
- **App Store odkaz Mujø:** https://apps.apple.com/sk/app/mujø-screen-time-awareness/id6814194183
- **Scroll:** jedno gesto = vždy len jedna sekcia, aj pri silnom ťahu (najmä z karty Mujø hore).

### Spätná väzba z mobilu (2026-12-07, iPhone Safari)

- Páči sa mu, že vidno susedné sekcie aj za stavovým riadkom a spodným panelom Safari. Má to tak byť **vždy**, na mobile aj PC (kap. 6, Náhľad susedných sekcií).
- **Chyba:** zo Studio nadol prvé gesto posunulo stránku len o pár px a pri návrate hore Studio skončilo posunuté pod stavový riadok, horný a spodný okraj boli svetlé pruhy bez susedov. Príčina: JS počítal s `innerHeight`, CSS s `svh`; v Safari sa líšia, takže Studio dostalo koncovú zarážku 40-60 px pod začiatkom. Svetlé pruhy mali farbu karty Mujø (`#FFF7FA`); najpravdepodobnejšie ich spôsobila jej lišta prilepená k hornému okraju (Safari 26 farbí svoje lišty podľa fixed / sticky prvkov pri okraji). Na reálnom iPhone to zatiaľ overené nie je. Opravené rámcom scény, pravidlom bez malých zarážok a bez prvkov prilepených k okraju (kap. 6).
- Odstránené scroll hinty (aj i18n kľúče `hero.hint`, `hero.scroll`; zo stavového štítku Mujø vypadlo „· scroll to read“ / „· čítaj ďalej“).
- Karta Mujø má decentný progress scrollovania vo farbách Mujø (kap. 6, Karty na celú obrazovku).
- **Footer pruhy:** bez medzier, postupne od širšieho po užší. Poradie farieb ostáva (posledná je Biela `#EAE6E1`).
- **Zebra:** nikdy sa neprevaľuje na chrbát, nohy vyplnené farbou ako v logu. Správanie podľa kurzora: chodí doľava/doprava ku kurzoru, alebo stojí a pasie sa (žerie trávu).
- Odstránený živý odpočet v hornej lište karty. Nadpisy sa budú upravovať neskôr. Neklikateľné odkazy vo footeri sa sprístupnia postupne.

### Rozhodnutia v návrhu (od session, ktorá ho robila)

- **Hero:**
  - celá plocha oranžová `#FF4E1B` s čiernym textom, lebo biela na oranžovej mala príliš nízky kontrast;
  - vedľa obrovského „WE“ je „valec“ so všetkými 8 koncovkami: aktívna plná, susedné vyblednuté;
  - drobné HUD štítky (bez číslovania, 愛 Ai - love · 怒り Ikari - anger).
- **Studio:**
  - pri vstupe riadky zájdu na miesto a oranžová čiara preškrtne „AVERAGE.“;
  - „More about our philosophy >“ je sivé, neklikateľné, so žltým štítkom SOON.
- **Mujo:**
  - tmavé pripnuté pozadie, obrovský ružový odpočet, obrys iPhonu nakreslený linkou, lupene cez celú sekciu;
  - nadpis z copy: „Most screen time apps count up. / Mujo counts down.“;
  - rovná karta s 8 bodmi doslovne z copy, widget a badge pri bode 05;
  - počas čítania karty sa čas zmenšuje;
  - po karte `00:00:00`, lupene sa zastavia ako v appke a na telefóne sa objaví notifikácia.
- **Footer:**
  - tmavý, stĺpce Studio / Apps / Help / Legal (Privacy Policy, Support, Terms of Use zostávajú);
  - veľká fľaša vykúka spoza 5 farebných pruhov;
  - zebra stojí na hornom pruhu a miesto pre animáciu označuje prerušovaný rámček.
- **Scroll:**
  - sekcie sa prichytávajú, jedno gesto = jedna scéna;
  - karta Mujo je vyššia ako obrazovka, preto sa v nej dá voľne scrollovať.
- **Kód prototypu** je v Design artefakte. Dá sa prečítať nástrojom na claude.ai artefakty, ak je dostupný, a môže slúžiť ako referencia pri implementácii.

**Otázky z návrhu, odpovede používateľa (2026-12-06):**
1. Text notifikácie „Time's up. Finish what you're doing - nothing is locked.“ a stavové štítky: **zatiaľ placeholder**, v kóde označiť ako neschválený, doladí sa neskôr.
2. Farba karty: farby sa berú **výhradne zo `Styling.pages`** a pre Mujo z Mujo projektu. Karta v Mujo je teda `#FFF7FA` (Mujo svetlé pozadie), nie `#FFFFFF`.
3. Zebra: **stojaca a chodí** (súčasný stav), občas sa prevalí ako v logu.
4. Odkazy vo footeri: môžu tam byť, ale zatiaľ **neklikateľné**. Adresy sa doplnia neskôr.
5. Fonty: zatiaľ **Archivo** (expanded ExtraLight), výmena neskôr cez CSS premenné.
6. Studio: rozdelenie **ako v návrhu** (nadpis = prvá veta, druhá veta tučný úvod, potom odseky „We make software…“ a o AI).

---

## 9. Hotové moduly a podklady (`/Users/lopkart/Documents/aikari_design_ref/`)

### `zebra/`: animovaná zebra (do footera)
- **Súbory:** `zebra.js`, `zebra.css`, `zebra.svg` (rig z oddelených častí), `demo.html`, `screenshots/`.
- **Bez závislostí.** Každý element s `data-zebra` dostane animovanú zebru. Zebra chodí, zastavuje sa a občas sa prevalí na chrbát ako v logu.
- **Vloženie:**
  ```html
  <link rel="stylesheet" href="zebra.css">
  <div data-zebra style="--zebra-size:120px; --zebra-color:#FF4E1B"></div>
  <script src="zebra.js" defer></script>
  ```
- **Atribúty:**
  - `data-zebra="static"` = statická póza;
  - `data-zebra-speed="0.8"` = rýchlosť chôdze.
- **JS:** `el.zebra.flop()`, `el.zebra.pause()`, `el.zebra.play()`; `AikariZebra.init(root?)` pre neskôr pridaný obsah.
- **Overenie:** chôdza, prevalenie a stavy boli kontrolované po snímkach a simuláciou. Plynulosť v reálnom čase v prehliadači overená **nebola**.

### `petals-web/`: sakurové lupene (do sekcie Mujo)
- **Súbory:** `petals.js`, `petals/petal_1..11.png` (optimalizované), `demo.html`.
- **Pôvod:** port `SakuraPetalField.swift` z iOS appky Mujo. Originál je v `/Users/lopkart/Documents/screen_time/Mujo/Shared/SakuraPetalField.swift`, kópia v `aikari_design_ref/mujo/`.
- **Technika:** bez závislostí, kreslí do `<canvas>`. Funguje ako klasický `<script>` (`window.createPetalField`) aj ako ES modul.
- **API:**
  ```js
  const field = createPetalField(el, { startsFilled: true, wind: 0, imagePath: 'petals/', sizeScale: 1 });
  field.setWind(0..1); field.setEmitting(bool); field.pause(); field.resume(); field.destroy();
  ```
- **Overenie:** prešla len kontrola syntaxe. Vizuálne v prehliadači overené **nebolo**. Pri otvorení `demo.html` priamo z disku sa obrázky nemusia načítať, preto spúšťať cez lokálny server.

### Ostatné podklady
- `website_content.txt`: copy hlavnej stránky (= príloha A).
- `grail_scroll_sheet.jpg`: 16 snímok z nahrávky scrollu grail-app (cieľová mechanika).
- `logo/`: logo (čierne a priehľadné pozadie) a `zebra_crop.png` (zväčšená zebra z loga).
- `mujo/`: `AppIcon_dark.png`, `AppIcon_light-2.png`, `Badge_light@2x.png`, `HomeScreenWidget_light@2x.png`, `HomeScreenWidget_dark@2x.png`, `app_countdown_frames.jpg` (ružový odpočet + lupene z App Store videa), `SakuraPetalField.swift`.
- `petals/`: originálne PNG lupeňov z appky.

---

## 10. Technické rozhodnutie

- **Rozhodnutie používateľa (2026-12-06): Astro + GSAP**, nie čisté HTML + GSAP.
- **Dôvody:**
  - Do budúcna je plánovaný blog a prezentácie ďalších appiek a webov (Mujo, Globe, novaJAR a ďalšie). Pri čistom HTML by mala každá stránka vlastnú kópiu hlavičky, footera a GTM.
  - Blog v Markdowne (zoznam článkov, tagy, RSS, SEO). Prezentácie appiek = jedna šablóna naplnená rôznymi údajmi.
  - Astro vyrába čisto statické súbory, GitHub Pages aj doména ostávajú. **Nasadenie cez GitHub Actions.** Používateľ musí v nastaveniach repa prepnúť zdroj Pages na „GitHub Actions“ (upozorniť ho pred prvým pushom).
  - GSAP sa nemení, animácie sa len zabalia do komponentov.
  - Štruktúru postaviť správne hneď, nie prerábať neskôr.
- **Moduly** zebra a lupene sú bez závislostí a vkladajú sa ako statické súbory.
- Stránky privacy, support a terms sa pri prechode len prenesú (kap. 1).
- **Lokálne:** `npm install`, potom `npm run dev` (vývoj) alebo `npm run build && npm run preview` (statický výstup v `dist/`). `npm run build` = `astro check && astro build`: typová chyba zastaví build. Nasadenie: `.github/workflows/deploy.yml` pri pushi do `main`.

---

## 11. Ďalší krok a spôsob práce

### Ďalší krok

- Implementácia schváleného návrhu v tomto repe, so zapracovanými požadovanými zmenami (kap. 8).

### Commity a nasadenie

- **Žiadne samostatné vetvy.** Po každej dokončenej úlohe sa commituje priamo do `main`.
- **Pozor:** push `main` nasadí živý web aikaristudio.com cez GitHub Pages.
  - Commity do `main` sa robia lokálne po každej úlohe.
  - **Push až po schválení používateľom.**
- **Bez atribúcie:** v commit správach ani PR žiadny `Co-Authored-By` ani iná zmienka o Claude.

### Spôsob práce

- Hlavný chat len plánuje, zadáva úlohy, kontroluje výsledky a komunikuje s používateľom. Samotnú prácu robia subagenti.
- Väčšie samostatné úlohy sa delia do samostatných sub-chatov (sessions), nielen na subagentov, aby mal používateľ lepší prehľad.
- Každý sub-chat dostane model a effort podľa náročnosti úlohy:
  - dizajnovo náročné → najsilnejší model, vyšší effort;
  - mechanické → lacnejší model, nižší effort.
- Výsledky subagentov a sub-chatov hlavný chat overí a iteruje, kým nie je spokojný. Ich report nie je dôkaz.
- **Review (od 2026-12-06):** po každom kole implementácie beží **samostatný review sub-chat**, ktorý kód nepísal. Postup:
  1. plán a zadanie (hlavný chat);
  2. implementácia (sub-chat), commit do `main` bez pushu;
  3. review (nový sub-chat): prečíta zmeny voči README (dohody, farby, copy, Mujø, neklikateľné odkazy), hľadá chyby, mobil, prístupnosť, a pohyb (scroll, animácie) testuje v prehliadači naživo;
  4. hlavný chat zistenia overí, drobnosti opraví sám, väčšie vráti na implementáciu;
  5. až potom výsledok používateľovi na schválenie.
- Používateľ píše po slovensky.

---

## 12. Lokalizácia (i18n)

**Rozhodnutie 2026-12-07:** hlavná stránka má slovenskú verziu. Stránky privacy, support a terms sú zatiaľ len anglické (samostatná úloha).

- **Routing:** vstavané Astro i18n v `astro.config.mjs` (`locales: ['en', 'sk']`, `defaultLocale: 'en'`, `prefixDefaultLocale: false`). Angličtina je na `/`, slovenčina na `/sk/`. `/privacy/`, `/support/`, `/terms/` sú statické súbory v `public/` a ich URL sa nemenia (odkazy z App Store).
- **Kde sú texty:** všetky viditeľné texty hlavnej stránky (aj aria-labely, sr-only texty, alt texty, HUD štítky, stavové texty Mujø a meta title/description) sú v `src/i18n/en.ts` a `src/i18n/sk.ts`. Komponenty texty nemajú, dostávajú prop `lang` a berú si slovník cez `getDict(lang)` zo `src/i18n/index.ts`.
- **Typová kontrola:** `sk.ts` je typovaný ako `Dict` (= tvar `en.ts`). Chýbajúci alebo nadbytočný kľúč neprejde cez `astro check`, ktorý beží v `npm run build` (devDependencies `@astrojs/check` + `typescript`). Hero má presne 8 koncoviek (typ `Eight`), dvojriadkové titulky Mujø (`headlineRun`, `headlineDone`) sú dvojice (typ `Pair`).
- **Stránka:** obsah je v `src/components/Home.astro` (sekcie + skript reels). `src/pages/index.astro` a `src/pages/sk/index.astro` ho len vykreslia s `lang="en"` / `lang="sk"`.
- **Hlavička (`Base.astro`):** `<html lang>`, `og:locale` (`en_US` / `sk_SK`) + `og:locale:alternate`, canonical pre každý jazyk a `<link rel="alternate" hreflang="en|sk|x-default">` na oboch verziách (zapne ich prop `path`).
- **Zdieľanie a SEO (2026-12-08):** `og:image` (`public/img/og.png`, 1200×630, oranžové pozadie s písmenom A) + `og:image:width/height/alt`, `og:site_name`, `twitter:card=summary_large_image`, JSON-LD `Organization` (len stránky s `path`), `site.webmanifest` (ikony `icon-192.png`, `icon-512.png`), `robots.txt` a sitemap z `@astrojs/sitemap` (statické `/privacy`, `/support`, `/terms` sú v `customPages` v `astro.config.mjs`). Statické stránky v `public/` majú tie isté tagy zapísané ručne. `<title>` má podtitul (`meta.title` v slovníkoch).
- **Prepínač EN / SK** (`src/components/LangSwitch.astro`): v hornej HUD lište hera vpravo, a vo footeri vedľa „© 2026 Aikari Studio“ (na mobile ≤ 760 px na výšku na vlastnom riadku pod ním, aby nezasahoval do fľaše). Odkazuje na tú istú stránku v druhom jazyku. Farby len dedí (`currentColor`), obe skratky sú v plnej sile (na oranžovom hero kontrast ≈ 5,8 : 1); aktuálny jazyk je podčiarknutý, druhý pri hoveri bodkovane. Dotyková plocha každej skratky je ≥ 24 × 24 px (27 × 31 px). Prístupný názov obsahuje viditeľný text: „EN - English“, „SK - Slovenčina“.
- **Angličtina je vždy predvolená.** Do SK sa prechádza len ručne prepínačom: žiadne automatické presmerovanie ani detekcia jazyka prehliadača. `hreflang` ostáva (informuje len vyhľadávače).
- **Japonské značky:** `lang="ja"` majú len samotné znaky 愛 / 怒り (helper `jaParts()` v `src/i18n/index.ts`), nie celé štítky („愛 Ai - love …“), v hero, Studio aj footeri, v EN aj SK.
- **Navigácia scén:** prístupný názov tlačidla obsahuje viditeľný štítok slovo za slovom (WCAG 2.5.3): EN „Go to Studio“, „Go to Footer“ …, SK „Prejsť na scénu Štúdio“, „Prejsť na scénu Pätička“ … (štítok v 1. páde); prvá položka je v SK príslovka, „Prejsť hore“. V pilulke (úzke a dotykové obrazovky) majú prvá a posledná položka namiesto slova šípku (SVG, kap. 6), názov ostáva rovnaký (`aria-label`).
- **Slovenská typografia (automaticky):** `getDict('sk')` prejde všetky reťazce slovníka (rekurzívne, raz pri builde) funkciou `slovakTypography()` v `src/i18n/index.ts`. Za jednopísmenové slová (a, i, k, o, s, u, v, z, aj veľké) a medzi číslo a jednotku / slovo („10 %“, „15 minút“, „90 minút“) vloží nezlomiteľnú medzeru U+00A0, takže jednopísmenové slovo nikdy nezostane na konci riadku. V `sk.ts` sa preto píšu obyčajné medzery. Funkcia je idempotentná a písmeno na úplnom konci reťazca (ručne zalomené riadky nadpisu) nemení. Angličtina sa nespracúva, rovnako ako `meta` (title, description, og), kde by U+00A0 nemal zmysel.
- **novaJAR (2026-12-08):** kľúče `novajar` (+ `nav.novajar`). Karta je v oboch jazykoch doslovne z `website.pages` (EN „novaJAR - English“, SK „novaJAR - slovensky“, ktorú napísal používateľ; SK verzia nemá vetu o význame slova „jar“, lebo je pre slovenského čitateľa zbytočná). SK nadpisy pozadia, podtitul, tlačidlo a navigáciu napísal Claude, idú na nezávislú jazykovú kontrolu (kap. 7, novaJAR). Screeny apky v telefóne sú slovenské v oboch jazykoch (apka je slovenská) a telefón je `aria-hidden`.
- **Telefón v sekcii Mujø** ukazuje skutočné UI appky. Appka je len anglická, preto „REMAINING“, „now“ a text notifikácie ostávajú po anglicky aj v SK verzii.

### Pridanie ďalšieho jazyka

1. Skopírovať `src/i18n/sk.ts` na `src/i18n/<lang>.ts`, preložiť a typovať ako `Dict`.
2. V `src/i18n/index.ts` doplniť jazyk do `Lang`, `LANGS`, `LANG_NAMES` a `dicts`.
3. Doplniť jazyk do `locales` v `astro.config.mjs`.
4. Vytvoriť `src/pages/<lang>/index.astro` s `<Home lang="<lang>" />`.
5. Ručne nastaviť zalomenie nadpisu Studio (nižšie) a otestovať hero frázy na 360 px.

### Ladenie nadpisu Studio v slovenčine

- Riadky a odsadenia (vw) sú v slovníku zvlášť pre desktop (`desktopLines`) a mobil (`mobileLines`). Každý riadok: `t` text, `indent` odsadenie vo vw, voliteľne `ja` (japonská značka za riadkom) a `strike` (preškrtnuté slovo na konci riadku).
- **Text (2026-12-07):** „Aikari je štúdio postavené na láske k remeslu a odmietaní ~~priemernosti.~~“ Preškrtnuté je „priemernosti.“ (slovo z identity značky: Ikari = nespokojnosť s priemernosťou). 愛 Ai je pri riadku so slovom „láske“, 怒り Ikari pri „a odmietaní“. Rovnako znie aj `meta.description`.
- **Žiadny riadok nekončí jednopísmenovým slovom** (k, a, v, s, z, o, u, i): zlomy sú tak, že „k remeslu“ a „a odmietaní“ riadok začínajú.
- **Bez čiarky schválne:** pri tesnom riadkovaní by čiarka na konci riadku pri niektorých pomeroch okna narazila do dĺžňov riadku pod ňou (napr. „ŠTÚDIO,“ nad „KTORÉ“).
- **Desktop (5 riadkov ako EN):** „Aikari je štúdio“ 0 / „postavené na“ 22 / „láske k remeslu“ + 愛 4 / „a odmietaní“ + 怒り 23 / „~~priemernosti.~~“ 30 vw. Krátke párne riadky sú odsadené viac ako v EN (14,6 / 11,8 vw), aby ich pravé okraje striedavo siahali ďaleko vpravo ako v angličtine. Pravý okraj textu nepresahuje anglický (pri 1440 × 900: SK 1157 px, EN 1167 px; značka 怒り končí na 1046 px, navigácia scén začína na 1305 px).
- **Mobil (7 riadkov ako EN):** „Aikari je“ 0 / „štúdio“ 14 / „postavené“ 3 / „na láske“ + 愛 17 / „k remeslu“ 4 / „a odmietaní“ + 怒り 12 / „~~priemernosti.~~“ 6 vw. Overené na 320, 360 a 390 px: najširší prvok (značka 怒り) končí pri 320 px na 293 px (okraj obsahu 304 px).
- **Zastávky scrollu** sú v SK rovnaké ako v EN na všetkých testovaných veľkostiach (1440×900, 1280×720, 1024×768, 390×844, 360×740: jedna zastávka Studio; 320×640: Studio + koniec Studio, ako v EN; 844×390 už dostane obrazovku „málo miesta“, kap. 6).
- **Riadkovanie:** slovenské verzálky s diakritikou (É, Í, Á, Š …) siahajú do 0,91 em, pri anglickom 0,84 by sa dotýkali riadku nad sebou. SK má preto `line-height: 1` (desktop) a `1.02` (mobil, pravidlá `:lang(sk)` v `Studio.astro`). Vyšší riadok vyvažuje SK výškový limit písma 0,9× (`9svh`, `14.4svh − 41.47px` namiesto `10svh`, `16svh − 46.08px`), takže blok nadpisu je vysoký zhruba ako anglický a scéna sa na bežných notebookoch (1280×720 … 1536×864) zmestí na jednu obrazovku. Anglické pravidlá sa nezmenili.
- **Hero:** koncovka 1 je „robíme parádne apky, čo pomáhajú“ (prídavné meno predáva nadšenie ako „great“ v EN). V plnom reze je najširšia zo SK koncoviek, no od navigácie scén ostáva rovnako ďaleko ako najdlhšia anglická (1280×720: SK 30 px, EN 28 px; 1440×900: SK 43 px, EN 40 px). Na mobile sa frázy môžu zalomiť na 2 riadky (pri 360 px koncovky 1, 2 a 4, pri 320 px 1, 2, 4 a 5; výška riadka valca 60 px to unesie, rovnako ako v EN).
- **Hero, koncovka 2 (2026-12-07):** dlhšie „navrhujeme tak, aby naša práca vynikla“ sa na desktope nezmestilo vedľa navigácie scén (valec má `white-space: nowrap`, `overflow: hidden`). Používateľ vybral „robíme dizajn, ktorý vynikne“. Štítok navigácie „- čas vypršal“ bol skrátený na „- koniec“, aby SK navigácia nebola širšia ako EN; od 2026-12-07 navigácia podpoložky Mujø vôbec nemá (kap. 6, Navigácia scén).
- **Kontrola koncov riadkov:** detektor v prehliadači (každé slovo cez `Range.getClientRects()`, koniec riadku = ďalšie slovo v tom istom bloku je nižšie alebo blok končí) nenašiel v SK žiadny riadok končiaci jednopísmenovým slovom pri 1440×900, 1280×720, 1024×768, 390×844, 360×740, 320×640 ani 844×390, vo všetkých zastávkach (844×390 bolo merané pred zavedením obrazovky „málo miesta“).

### Otvorené

- **Font a diakritika:** Adobe Fonts kit `hdf7kwh` používa predvolenú (default) podmnožinu znakov, ktorá **nemá** č ď ĺ ľ ň ŕ š ť ž (á é í ó ú ý ô ä má). Tieto znaky sa v SK verzii vykresľujú záložným fontom (Helvetica Neue / Arial), čo je vidieť najmä na veľkom „Š“ v nadpise Studio. Oprava: v Adobe Fonts → Web Projects → „Aikari Studio web“ prepnúť znakovú sadu na „All characters“ (alebo jazykovú podmnožinu so strednou Európou) a uložiť. Kód sa meniť nemusí (URL kitu ostáva).

---

## Príloha A: copy hlavnej stránky (z `website.pages`, doslovne)

```
We …
build great apps that help
design to stand out
create amazing websites
philosophise about what is right
are obsessed with improvement
sweat the details
are constantly improving
are humans


Aikari is a studio built on love for the craft and a refusal to settle for average. Everything we create has a human touch, because we care about quality and put a piece of ourselves into it.

We make software, apps and websites that help people, and we love making them. It's our passion. We design and build every detail with care, so you can see and feel the human touch and effort behind it.
We also know how much uncertainty the job market is currently causing, as artificial intelligence is changing everything so quickly. We support human effort and help people integrate artificial intelligence into their work, because those who don't learn to work with it properly risk falling behind. People help people.

More about our philosophy >


Highlights

Mujo

A countdown with a clear finish line
Most screen time apps count up. Mujo counts down. Each day starts with the time you've set for the apps you choose, and you watch it shrink. Endless feeds are built with no natural place to stop. A countdown gives you one. When it hits zero, you know exactly where the line is. Counting up has no end: there's always room for "just five more minutes”. A countdown gives you a clear finish line, and a clear finish line is much easier to respect.

You choose which apps and websites count
Your phone is also your work tool, your map and your bank, and that time shouldn't count against you. With Mujo, you pick exactly which apps and websites are tracked: social media, games, video, whatever you want to cut back on. Everything else stays out of the count, so your limit covers only the screen time you actually want to reduce.

An app limit that doesn't lock you out
You're halfway through a long message to a friend when the app locks. By the time you get back in, the message is gone, not even saved as a draft. We've been there, and we never want Mujo to do that to you.
Lockouts have another catch. Many screen time apps offer a "15 more minutes" button when you hit your limit, and once you tap it, nothing reminds you again. Researchers at the University of Michigan point out that this is exactly when people lose track of the limit and stay on their phones longer than they meant to.
Mujo doesn't lock anything. When your time is up, you get a notification, finish what you were doing, and put the phone down. Forgot to send something? Just open the app. No unlock screens, no passcodes, no being asked to explain yourself. You're an adult, and your phone has no business asking why you want to open an app.

Custom screen time reminders, as many as you want
You're deep in research when your app blocker announces you have 5 minutes left. That's not enough to finish and too late to plan around, so you end up fighting your own phone just to keep working.
In Mujo, you set your own reminders, as many as you like: at 10% of your limit, 25%, a third, halfway. Whatever helps you plan. You'll always hear about it in time to wrap up on your own terms.

Screen time widgets: see your time without unlocking
Many screen time apps make you open them just to check how much time is left. Mujo shows it where you already look: Lock Screen widgets, Home Screen widgets, and a badge on the app icon with the minutes remaining. You can see how much time you have left, and how much you've already used, without even unlocking your phone.

No account. No subscription. Pay once.
You know the drill. You download an app, create an account, sit through onboarding, and then hit a paywall. From there you either pay every month or put up with a stripped-down free version.
Mujo skips all of it: no sign-up, no profile, no monthly fee. A subscription just to manage your screen time? No thanks. You pay once, less than a cup of coffee, and unlike coffee, you won't have to buy it again tomorrow.

Private by design: your data never leaves your phone
Your screen time data says a lot about you. That's why we built Mujo to run entirely on your device and send nothing to any server, ours or anyone else's. We had ideas for more features, but none of them were worth trading away your privacy.

Screen Time across all your Apple devices, still no account
Mujo can track screen time across all your Apple devices through your Apple ID, with no extra profile and no third-party servers. Just turn on Share Across Devices in Screen Time settings on each device you want included.


Globe        (odložené)


novaJAR
novaJAR is a Slovak publishing house that makes room for books, video and the Slovak version of Bible in a Year, the podcast made famous by Fr. Mike Schmitz. Through everything it publishes, novaJAR wants to spark a longing for something new: a fresh bloom, a fresh start, fresh hope. That is where the name comes from. "Jar" is Slovak for spring, so novaJAR means "new spring".
An early-bird app, ready to test
The Slovak edition of Bible in a Year (Biblia za rok) took 5th place in the Podcast of the Year 2026 ranking, in the Favorite of the Year category. We had the privilege of building its app, which will be released for both iOS and Android. For now you can try it on TestFlight as an early bird. If you do, we'd love to hear how it went.
Spring in colors
We designed the app from scratch and had complete creative freedom, for which we're very grateful. A designer couldn't ask for more. We wanted to create something iconic that's tied to the brand. Spring is when the world returns in new colors after winter: everything blooms, grows and turns vivid. So the app had to be colorful too. From a UX point of view that's a challenge, because too many colors can easily confuse people.
Color with a purpose
The first version of the app combines the podcast with an e-book reader. The podcast retells the Bible period by period, following the Bible Timeline created by Jeff Cavins. To keep the colors from being mere decoration, we gave them a job: each period has its own color, and the app's components switch to that color while you play an episode. Whether you're in the settings or reading a novaJAR e-book while listening, you always know which period you're in. You can see the design in the phone demo on this page.
Simple enough for everyone
In all our work we aim for the simplest design possible, one that children and seniors can use too. Everything has to be obvious and clever, so we iterate with testers until we're convinced we've done everything we can. This project is no exception, and your feedback would mean a lot to us.


Work with me (odložené)
Funny footer (odložené)
```

**Poznámka (2026-12-08):** sekcia novaJAR bola doplnená z `website.pages` (sekcia „novaJAR - English“, doslovne, `src/i18n/en.ts`, `novajar`). V aktuálnom `website.pages` sa nadpis „Highlights“ volá „Our work“ (HUD štítok webu už je „Our work“). Na webe navyše (nie z `.pages`): HUD „iOS + Android“, podtitul „Bible in a Year app“, nadpisy pozadia „novaJAR wants to spark / a longing for something new.“ a „A fresh bloom, a fresh start, / fresh hope.“ (frázy z copy) a tlačidlo „Try it on / TestFlight“ so štítkom „Soon“.

**Mimo `website.pages`** (rozhodnutie používateľa 2026-12-07, `src/i18n/en.ts`): obrazovka „málo miesta“ (kap. 6): „Not enough room, / so we graze.“

---

## Príloha B: slovenská copy hlavnej stránky (`/sk/`)

Zdroj pravdy je `src/i18n/sk.ts`. Tón: hravý, sebavedomý, ľudský; tykanie. Vety sú napísané tak, aby nepotrebovali rod čitateľa (žiadne „zabudol si / zabudla si“). Mujø je mužského rodu tam, kde veta potrebuje zámeno („Za Mujø zaplatíš raz … ho zajtra nemusíš kupovať znova“). Píše sa „apka / apky / apiek / apkách“, nikdy „appka“. Za jednopísmenovými slovami a medzi číslom a jednotkou je nezlomiteľná medzera, ktorú vkladá kód (kap. 12), nie text. Názvy Aikari Studio a Mujø sa neprekladajú, japonské znaky ostávajú.

```
My …
robíme parádne apky, čo pomáhajú
robíme dizajn, ktorý vynikne
tvoríme skvelé weby
filozofujeme o tom, čo je správne
nevieme prestať vylepšovať
sa pipleme s detailmi
sa neustále zlepšujeme
sme ľudia

HUD: 愛 Ai - láska · 怒り Ikari - hnev


Aikari je štúdio postavené na láske k remeslu a odmietaní ~~priemernosti~~. Za všetkým, čo vytvárame, sú skutoční ľudia: záleží nám na kvalite a do každej veci dávame kus seba.

Robíme softvér, apky a weby, ktoré ľuďom pomáhajú, a robíme ich s radosťou. Je to naša srdcovka. Každý detail navrhujeme a ladíme s citom, aby bolo na výsledku vidieť aj cítiť, že za ním stoja ľudia a poctivá práca.
Vieme aj to, koľko neistoty dnes panuje na trhu práce, keď umelá inteligencia všetko tak rýchlo mení. Stojíme za ľudskou prácou a pomáhame ľuďom zapojiť umelú inteligenciu do toho, čo robia, pretože kto sa s ňou nenaučí poriadne pracovať, ľahko zaostane. Ľudia pomáhajú ľuďom.

Viac o našej filozofii >   [Čoskoro]


Z našej dielne

Mujø

Väčšina apiek čas pripočítava. / Mujø ho odpočítava.
(po karte) Keď ukáže nulu, vieš / presne, kde je hranica.

Odpočítavanie s jasnou cieľovou čiarou
Väčšina apiek na sledovanie času pred obrazovkou minúty pripočítava. Mujø ich odpočítava. Každý deň začína časom, ktorý si nastavíš pre vybrané apky, a sleduješ, ako ubúda. Nekonečné feedy sú navrhnuté tak, aby v nich nebolo kde zastať. Odpočítavanie ti také miesto dá. Keď ukáže nulu, vieš presne, kde je hranica. Čas, ktorý len pribúda, nemá koniec: vždy sa nájde ešte „päť minút“. S odpočítavaním máš jasnú cieľovú čiaru a pri nej sa zastavíš oveľa ľahšie.

Ktoré apky a weby sa počítajú, rozhoduješ ty
Telefón ti slúži aj ako pracovný nástroj, mapa či banka a ten čas by sa ti do limitu nemal počítať. V Mujø si presne vyberieš, ktoré apky a weby sa majú sledovať: sociálne siete, hry, videá, skrátka čokoľvek, čoho chceš mať menej. Všetko ostatné zostane bokom, takže limit stráži len ten čas pred obrazovkou, ktorý naozaj chceš skrátiť.

Limit na apky, ktorý ťa nezablokuje
Máš rozpísanú dlhú správu kamarátovi a apka sa zrazu zamkne. Kým sa do nej znova dostaneš, správa je preč a nezostane ani ako koncept. Aj my sme si tým prešli a s Mujø sa ti to nestane.
Zamykanie má aj ďalší háčik. Veľa takýchto apiek ti pri limite ponúkne tlačidlo „ešte 15 minút“, a keď naň ťukneš, už ti nič nepripomenie. Výskumníci z Michiganskej univerzity upozorňujú, že práve vtedy ľudia strácajú prehľad o limite a visia na telefóne dlhšie, než chceli.
Mujø nič nezamyká. Keď ti vyprší čas, príde hlásenie, dokončíš, čo máš rozrobené, a odložíš telefón. Treba ešte niečo poslať? Stačí otvoriť apku. Žiadne odomykacie obrazovky, žiadne kódy, nikto ťa nenúti vysvetľovať sa. Nie si dieťa a telefón sa ťa nemá čo vypytovať, prečo chceš otvoriť apku.

Vlastné pripomienky, koľko len chceš
Si práve uprostred výskumu, keď ti blokovač apiek oznámi, že máš už len 5 minút. Na dokončenie to nestačí a prispôsobiť plány už nestihneš, takže nakoniec bojuješ s vlastným telefónom o každú minútu práce.
V Mujø si nastavíš vlastné pripomienky, koľko len chceš: pri 10 % limitu, pri 25 %, pri tretine, v polovici. Nastav ich tak, aby sa ti dobre plánovalo. Vždy budeš včas vedieť, koľko ti zostáva, a veci dokončíš po svojom.

Widgety: čas uvidíš bez odomknutia
Mnohé apky ti zostávajúci čas ukážu, až keď ich otvoríš. S Mujø ho máš tam, kam sa aj tak pozeráš: widgety na zamknutej obrazovke, widgety na ploche, dokonca odznak na ikone apky so zostávajúcimi minútami. Vidíš, koľko času ti zostáva aj koľko z neho už ubehlo, a to bez odomknutia telefónu.

Bez účtu. Bez predplatného. Zaplatíš raz.
Poznáš to. Stiahneš apku, vytvoríš si účet, preklikáš sa úvodnými obrazovkami a vtom si pýta peniaze. Potom už buď platíš každý mesiac, alebo sa uspokojíš s osekanou verziou zadarmo.
S Mujø nič z toho nezažiješ: žiadna registrácia, žiadny profil, žiadny mesačný poplatok. Predplatné len kvôli času pred obrazovkou? Nie, ďakujeme. Za Mujø zaplatíš raz, menej ako za šálku kávy. Na rozdiel od kávy ho zajtra nemusíš kupovať znova.

Súkromie od základu: údaje nikdy neopustia tvoj telefón
Údaje o čase pred obrazovkou o tebe veľa prezradia. Preto Mujø beží výhradne na tvojom zariadení a nič neposiela na žiadny server, náš ani cudzí. Mali sme nápady na ďalšie funkcie, ale žiadny z nich nestál za to, aby sme obetovali tvoje súkromie.

Čas pred obrazovkou na všetkých zariadeniach Apple, a pritom bez účtu
Mujø dokáže sledovať čas pred obrazovkou na všetkých zariadeniach Apple cez tvoj účet Apple, bez ďalšieho profilu a bez serverov tretích strán. Stačí v nastaveniach Času pred obrazovkou zapnúť „Zdieľať medzi zariadeniami“, a to na každom zariadení, ktoré chceš zahrnúť.

Pozadie Mujø: Z dielne · iPhone / App Store badge „Stiahnuť v / App Store“
Stavové štítky (PLACEHOLDER, neschválené ako v EN): Jednoduchá. Žiadne blokovania. Žiadne streaky. Žiadne naháňanie skóre. / Čítaš - Jednoduchá. Žiadne blokovania. Žiadne streaky. / Čas vypršal. Nič sa nezamkne. Informácia, nie zákaz.
Telefón (UI apky, len anglicky): REMAINING / Mujø · now / Nothing remains. / You've reached the time you chose for today.


Footer: Aikari studio · 愛 láska + 怒り hnev
Štúdio: Domov, Filozofia · čoskoro / Apky: Mujø / Pomoc: Podpora / Právne: Ochrana súkromia, Podmienky používania / © 2026 Aikari Studio · EN / SK

Navigácia scén: Úvod / Štúdio / Mujø / novaJAR / Pätička (v pilulke namiesto Úvod a Pätička šípky hore / dole, SVG)
  (aria: Prejsť hore / Prejsť na scénu Štúdio / … Mujø / … novaJAR / … Pätička)
Alt texty: Ikona apky Mujø / Ikona apky Mujø s odznakom 90 minút / Widget Mujø na ploche ukazuje zostávajúci čas 1:30
Meta description: Aikari je štúdio postavené na láske k remeslu a odmietaní priemernosti. Softvér, apky a weby, za ktorými stoja ľudia.

Obrazovka „málo miesta“ (kap. 6): Niet tu miesta, / tak sa pasieme.


novaJAR (karta: z website.pages, sekcia „novaJAR - slovensky“, doslovne; napísal ju používateľ)
novaJAR
novaJAR je slovenské vydavateľstvo, ktorého cieľom je vytvárať priestor pre knihy, video obsah a slovenskú verziu obľúbeného podcastu Biblia za rok, ktorý preslávil otec Mike Schmitz. Svojou tvorbou chce novaJAR v ľuďoch prebudiť túžbu po niečom novom: po novom rozkvete, novom začiatku a novej nádeji.
Apka, ktorú môžeš vyskúšať medzi prvými
Slovenská verzia podcastu Biblia za rok skončila v rebríčku Podcast roka 2026 na skvelom 5. mieste v kategórii Miláčik roka. Mali sme tú česť naprogramovať k nej apku pre iOS aj Android. Zatiaľ si ju môžeš vyskúšať cez TestFlight medzi prvými. Budeme radi, ak nám po vyskúšaní napíšeš, ako sa ti s ňou pracovalo.
Jar vo farbách
Apku sme navrhli od základov sami a mali sme úplne voľné ruky. Za tú dôveru sme veľmi vďační, lebo dizajnér si viac priať nemôže. Chceli sme vytvoriť niečo ikonické, čo bude patriť k značke. A jar je presne to: svet sa po zime znova rozfarbí, všetko rozkvitá a rastie. Preto sme chceli, aby bola farebná aj apka. Z pohľadu UX je to výzva, pretože priveľa farieb vie používateľa zmiasť.
Farba s úlohou
Prvá verzia apky spája podcast a čítačku e-kníh. Podcast prerozprávava Bibliu po obdobiach podľa členenia, ktoré vytvoril Jeff Cavins. Aby farby neboli len dekorácia, dali sme im konkrétnu úlohu: každé obdobie má svoju farbu a komponenty apky sa jej prispôsobia, keď sa prehráva príslušná epizóda. Ak teda práve prechádzaš nastavenia alebo počas počúvania čítaš e-knihu od novaJAR, vždy vieš, v akom období sa nachádzaš. Dizajn si môžeš pozrieť v ukážke na mobile priamo na tejto stránke.
Jednoduché pre každého
Pri všetkej našej práci sa snažíme o čo najjednoduchší dizajn, ktorý zvládnu aj malé deti a seniori. Všetko musí byť jasné a nápadité, preto s testermi opakovane ladíme, kým nie sme presvedčení, že sme urobili všetko, čo bolo v našich silách. Nie je to inak ani pri tomto projekte, a preto budeme veľmi radi, ak nám pomôžeš s testovaním.

novaJAR (pozadie, napísal Claude, čaká na nezávislú jazykovú kontrolu)
HUD: Z našej dielne · iOS + Android
Nadpis: novaJAR chce v ľuďoch prebudiť / túžbu po niečom novom.
(po karte) Nový rozkvet, nový začiatok, / nová nádej.
Riadok apky: novaJAR · Apka Biblia za rok
Tlačidlo: Vyskúšaj cez / TestFlight  [Čoskoro]
Navigácia: novaJAR (aria: Prejsť na scénu novaJAR)
```
