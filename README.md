# Aikari Studio – web (handoff)

Tento dokument zhŕňa všetko, na čom sme sa dohodli pri redizajne hlavnej stránky. Slúži na nadviazanie v novej inštancii Claude bez prístupu k pôvodnej konverzácii. Obsahuje len dohodnuté veci. Čo tu nie je, nebolo rozhodnuté.

Používateľ píše po slovensky. Copy webu je v angličtine.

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
4. **Footer.**

**Odložené, zatiaľ NErobiť:** sekcie Globe, novaJAR, Work with me a text „Funny footer“.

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

### Mujo
- **Pozadie (pripnuté):**
  - obrovský **dekoratívny** odpočítavací časovač v Mujo farbách (`#F59EB8`, `#1F121C`, `#FFF7FA`), v štýle grail. Neodpočítava nič konkrétne;
  - **obrys (rysy) iPhonu** s obrazovkou Mujo appky;
  - lietajúce **sakurové lupene**, presne ako na home screene appky (modul `petals-web`, kap. 9).
- **Karta (na celú šírku, nenatočená):** bloky funkcií Mujo z copy.
- **Po karte:** pozadie v zmenenom stave (rámy D5/M5):
  - časovač ukazuje `00:00:00`;
  - lupene sa zastavia ako v appke;
  - na telefóne sa objaví notifikácia.
- Text notifikácie napísala session s návrhom a používateľ ho **zatiaľ neschválil** (kap. 8).

### Footer
- V štýle mistral.ai/research: tmavý, stĺpce odkazov. Musí obsahovať odkazy na Privacy Policy, Support a Terms of Use.
- Veľký prvok loga vykúka z vodorovných farebných pruhov.
- **Animovaná zebra z loga.** Nie orez obrázka, ale ozajstné animované zvieratko (modul `zebra`, kap. 9).

---

## 8. Schválený návrh

- **Design artefakt (súkromný):** https://claude.ai/artifact/G9tpw8ZnycPTM2kBbrRu9t
  - plátno s 12 rámami;
  - desktop: Main/Hero, D2-Studio, D3-Mujo, D4-Mujo-card, D5-Mujo-timesup, D6-Footer;
  - mobil: M1–M6 v rovnakom poradí;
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
- **Ikari (怒り) = hnev**, nie „energia“. Štítky upraviť (napr. „怒り Ikari — anger“).
- **Notifikácia** musí mať text, ktorý reálne používa appka (`Mujo/ActivityMonitor/NotificationDelivery.swift`): pri nule title „Nothing remains.“, body „You've reached the time you chose for today.“
- **App Store odkaz Mujø:** https://apps.apple.com/sk/app/mujø-screen-time-awareness/id6814194183
- **Scroll:** jedno gesto = vždy len jedna sekcia, aj pri silnom ťahu (najmä z karty Mujø hore).
- **Footer pruhy:** bez medzier, postupne od širšieho po užší. Poradie farieb ostáva (posledná je Biela `#EAE6E1`).
- **Zebra:** nikdy sa neprevaľuje na chrbát, nohy vyplnené farbou ako v logu. Správanie podľa kurzora: chodí doľava/doprava ku kurzoru, alebo stojí a pasie sa (žerie trávu).
- Odstránený živý odpočet v hornej lište karty. Nadpisy sa budú upravovať neskôr. Neklikateľné odkazy vo footeri sa sprístupnia postupne.

### Rozhodnutia v návrhu (od session, ktorá ho robila)

- **Hero:**
  - celá plocha oranžová `#FF4E1B` s čiernym textom, lebo biela na oranžovej mala príliš nízky kontrast;
  - vedľa obrovského „WE“ je „valec“ so všetkými 8 koncovkami: aktívna plná, susedné vyblednuté;
  - drobné HUD štítky (01/04, 愛 Ai — calm · 怒り Ikari — energy).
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
1. Text notifikácie „Time's up. Finish what you're doing — nothing is locked.“ a stavové štítky: **zatiaľ placeholder**, v kóde označiť ako neschválený, doladí sa neskôr.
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
- **Lokálne:** `npm install`, potom `npm run dev` (vývoj) alebo `npm run build && npm run preview` (statický výstup v `dist/`). Nasadenie: `.github/workflows/deploy.yml` pri pushi do `main`.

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

## Príloha A: copy hlavnej stránky (z `website.pages`, doslovne)

```
We …
build great apps that help
/ design to stand out
/ create amazing websites
/ philosophise about what is right
/ are obsessed with improvement
/ sweat the details
/ are constantly improving
/ are humans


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
novaJAR      (odložené)
Work with me (odložené)
Funny footer (odložené)
```
