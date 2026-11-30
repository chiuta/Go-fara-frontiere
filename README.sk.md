# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; revízia z 2026-10-27 zapracovaná (pozri CHANGELOG.md); zjednotený lokálny multiplayer je **plánovaný**, zatiaľ nie je implementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) v jedinom offline súbore HTML: doska 5×5–19×19, štyri sady pravidiel, počítačový súper (MCTS), 12 hrateľných variantov, lekcie, úlohy tsume overené riešiteľom a SGF.

**Živá aplikácia:** https://chiuta.github.io/Go-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Atlas (18 listov: pôvod, pravidlá, aproximácie ⚠, zdroje) a skutočná hra Go proti lokálnemu počítačovému súperovi (Monte Carlo prehľadávanie stromu, nie LLM, nie neurónová sieť). Engine pravidiel je oddelený od rozhrania a testovaný v Node. Žiadne sieťové požiadavky.

## Funkcie (overené v kóde a testoch)

- **Dosky:** 5×5, 7×7, 9×9, 13×13, 19×19; hoši, súradnice, veľké kamene v škálovateľnom SVG; značky: posledný ťah, ko, odhadované územie; náhľad pri prechode myšou.
- **Pravidlá v kóde:** zajatie podľa slobôd reťazca; samovražda zakázaná (japonské, čínske, AGA) alebo povolená (Tromp–Taylor / vlastné); jednoduché ko, pozičné superko (PSK) a situačné superko (SSK).
- **Sady pravidiel:** japonská (územie + zajatci, komi 6,5, ⚠), čínska (plocha, 7,5, ⚠), AGA (plocha; pasové kamene sa počítajú len pre paritu, do skóre plochy sa NEPRIPOČÍTAVAJÚ, 7,5, ⚠), Tromp–Taylor (formálna, automatické bodovanie, bez označovania mŕtvych kameňov, 7,5), vlastná. Komi sa dá upraviť; s handicapom: japonská/TT 0,5, AGA 0,5+(h−1), čínska h.
- **Handicap 2–9** so štandardnými pozíciami na 9×9, 13×13, 19×19.
- **Koniec hry:** dva pasy → označenie mŕtvych kameňov (kliknutím na skupinu) s automatickým návrhom od počítačového súpera (s potvrdením) → podrobné skóre (kamene, územie, zajatci, komi, neutrálne body).
- **Režimy:** proti počítaču (farbu si vyberiete alebo sa vyberie náhodne), dvaja hráči na tej istej obrazovke, Rengo 2 proti 2 (partner a súperi môžu byť počítač), Phantom Go ⚠ proti počítaču.
- **Počítač:** MCTS (UCT + RAVE) s ľahkými playoutmi (zajatia/úniky z atari, vzory 3×3, nevypĺňa vlastné oká, vyhýba sa self-atari), 5 úrovní s nastaviteľným počtom iterácií a časom, tlačidlo „Stop / menej premýšľať“, beží vo Web Workeri (z Blobu) a ak to nie je povolené, v hlavnom vlákne po dávkach približne 20 ms.
- **Hrateľné varianty z atlasu:** Atari-Go (Capture Go / Ponnuki-Go: prvé zajatie; voliteľne cieľ 5 alebo 10 kameňov), Go na malej doske (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi s funkčnými hodinami (základný čas + periódy).
- **Rada** (💡, v hrách s viditeľnými kameňmi): lokálny počítač navrhne ťah (Monte Carlo prehľadávanie, orientačne), zobrazený ako ťah na potvrdenie alebo zrušenie.
- **Automatické ukladanie:** nedokončená hra sa po každom ťahu ukladá lokálne; pri ďalšom otvorení karta „Hrať“ ponúkne „Pokračovať v hre“ alebo „Zmazať uložené“ (overené prehraním; poškodené uložené hry sa odmietnu).
- **Interaktívne lekcie** (6): kamene, slobody, zajatie, ko, dve oká, seki.
- **18 úloh tsume-go**, každá s riešením potvrdeným riešiteľom hrubou silou (pozri „Čo riešiteľ tsume zaručuje“); odozva správne/nesprávne s odpoveďou obrancu; „Ukázať riešenie“ krok za krokom.
- **6 nových úloh tsumego** (teraz 18), všetky overené riešiteľom v aplikácii: riešenie = víťazné ťahy v minimálnej hĺbke, stabilné v hĺbke+2, každý nesprávny ťah vyvrátený (`tests/tsume-verify.test.mjs`, 92 kontrol). Názvy sú RO/EN; ostatné jazyky sú strojové preklady.
- **Úrovne počítača sú skutočné (overené simuláciou)**: `tests/niveluri-sim.test.mjs` hrá 50 partií počítač proti počítaču pre každú dvojicu (9×9, komi 7,5, pravidlá Tromp–Taylor, 2 náhodné otváracie ťahy, striedanie farieb): úroveň 2 (100 iterácií) poráža úroveň 1 (0 iterácií) 50–0 (z=7,07); úroveň 3 (500) poráža úroveň 1 50–0 (z=7,07); úroveň 3 poráža úroveň 2 45–5 (z=5,66). Úrovne 4 a 5 sa nesimulovali (príliš pomalé); výsledok platí len pre 9×9.
- **SGF:** export (s ťahmi, handicapom, komi, výsledkom); import a prehrávanie so striktným parserom (FF[4], iba hlavná vetva, limity: 2 MB, 30 000 uzlov, hĺbka 256; nič sa nevykonáva); „Pokračovať v hre odtiaľto“.
- **Rozhranie:** plné ovládanie klávesnicou (šípky + Enter, P = pas, U = späť), režim „potvrdiť ťah“ (predvolene zapnutý na dotykových obrazovkách), zväčšenie 1×/1,6×/2,2× na mobile, 390 px bez vodorovného posúvania; vrátenie ťahu len proti počítaču alebo s potvrdením; žiadne zvuky.
- **Rozhranie a obsah v 8 jazykoch** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU sú strojovo preložené, neoverené rodenými hovorcami) s automatickým rozpoznaním; dlhé texty (atlas, 6 interaktívnych lekcií, názvy úloh tsume, „O aplikácii“, poznámka ku komi) sú preložené aj do všetkých jazykov. Ponechané tak, ako sú: pole „zdroje“ na listoch atlasu (citácie, vlastné mená) a umelecké meno „Ecoul Stringurilor“. Zhodu kľúčov kontroluje skript. Terminológia Go (napr. hu „felület“ pre bodovanie plochy) si zaslúži revíziu rodeným hráčom.
- **Náhodnosť:** `crypto.getRandomValues` s rejection samplingom (náhodná farba, seedy počítača); možnosť „Seed“ pre reprodukovateľné hry.
- **Prístupnosť:** aria-live, viditeľné zameranie, dotykové plochy ≥ 44 px (merané), kontrast ≥ 4,5:1 (merané), `prefers-reduced-motion`, `<noscript>`, dynamické `lang`.

## Nové funkcie (1.1.0)

Všetky sa otvárajú z tlačidla „Herný stôl“ (hry pre dvoch hráčov, analýza, denná výzva, turnaj, prístupnosť). Neexistuje žiadny server a okrem nižšie uvedených sa nepridávajú žiadne sieťové požiadavky.

- **Hra pre dvoch hráčov cez FFF.p2p** (WebRTC, manuálna signalizácia textom alebo QR kódom, bez servera). Hostiteľ je autoritatívny; hosť uplatňuje len očíslované ťahy vrátené hostiteľom (lockstep, s kontrolným súčtom pozície). Ťah, pas, vzdanie sa, označenie mŕtvych kameňov a potvrdenie skóre sú synchronizované; remíza/nová hra sa navrhujú a prijímajú. Obmedzenia: žiadne hodiny, žiadny počítač, žiadne vrátenie ťahu v online hre, žiadne pokračovanie po opätovnom načítaní stránky. IP adresa je viditeľná pre súpera; symetrický NAT môže vyžadovať STUN/TURN (verejný STUN voliteľný, len s výslovným súhlasom v dialógu).
- **Lokálny analyzátor**: pravdepodobnosť výhry a odhad skóre pomocou MCTS s pevným seedom (800/500/250 iterácií podľa veľkosti dosky), teda rovnaký výsledok pre tú istú pozíciu; „Rozbor“ aktuálnej hry s grafom a ťahmi, ktoré menia hodnotenie o ≥ 20 bodov. Je to štatistický odhad, nie engine profesionálnej úrovne.
- **Denná výzva**: doska 9×9 s kameňmi rozmiestnenými podľa dátumu v kalendári (rovnaká pre všetkých v ten istý deň) plus úloha tsume dňa z existujúcich 18; séria po sebe idúcich dní uložená lokálne. Žiadna sieť.
- **„Prečo nemôžem ťahať?“**: každý nelegálny ťah dostane vysvetlenie (obsadený bod, ko so zakázaným ťahom, superko s číslom ťahu, samovražda s veľkosťou reťazca, NoGo atď.), ohlásené aj pre čítačky obrazovky; vyhradené tlačidlo a kláves `?`.
- **Klávesnica a zvukové oznamy**: kurzor na doske šípkami, Enter/medzerník na ťah, `W` (stav), `C` (súradnice), `L` (posledný ťah), `S` (skóre); oblasť aria-live a voliteľne hlas (Web Speech, lokálne) cez modul `tts` súpravy.
- **Lokálny turnaj Elo**: vy + počítačoví súperi (Elo 500 + 200·úroveň), každý s každým doma a vonku, tabuľka prepočítaná z výsledkov; partie počítač proti počítaču sa simulujú na 5×5/7×7/9×9 so zníženým počtom iterácií (Tromp–Taylor); poradie Elo je relatívne a orientačné.
- **Súprava FFF** použitá: `core, label, bundle, qr, p2p, tts` (okno transparentnosti, `app.json`). CSP zostáva `default-src 'none'`; prepočítali sa len hashe skriptov.

## Varianty

| Názov | Hrateľný? | ⚠ Aproximácie |
|---|---|---|
| Go (klasické), 9×9 / 13×13 / 19×19 | áno | — |
| Japonské pravidlá (územie) | áno | ⚠ seki: oká vnútri seki sa nedetegujú; jednoduché ko (bez „bez výsledku“); žiadne rozhodcovské pravidlá |
| Čínske pravidlá (plocha) | áno | ⚠ pozičné superko namiesto oficiálneho pravidla opakovania; komi 7,5 (moderná hodnota) |
| Pravidlá AGA | áno | ⚠ pri audite skontrolované voči textu AGA z roku 1991; na opakovanie zvolené situačné; žiadne rozhodovanie |
| Tromp–Taylor | áno | — (formálne; samovražda povolená, automatické bodovanie) |
| Go na malej doske (5×5, 7×7) | áno | — |
| Handicap 2–9 | áno | ⚠ tradičné pozície len na 19×19; na 9×9/13×13 extrapolované (skontrolované pri audite) |
| Atari-Go / Capture Go / Ponnuki-Go (cieľ 1, 5 alebo 10) | áno | — |
| NoGo | áno | — (kto nemá žiadny legálny ťah, prehráva) |
| Rengo 2 proti 2 | áno | — (hráči tímu sa striedajú; počítač na voľné miesta) |
| Phantom Go | áno | ⚠ počítač nepozná vaše skryté kamene a môže skúšať obsadené body; bodovanie plochy; žiadny export SGF počas hry |
| Byo-yomi | áno | — (hodiny s periódami; pri prekročení času prehráte) |
| Pair Go, toroidálne, hexagonálne, pre troch hráčov, Ing, Nový Zéland | len atlas | — |

## Čo riešiteľ tsume zaručuje

Pre každú úlohu vyhľadávanie alfa-beta s transpozičnou tabuľkou na malej zobrazenej oblasti potvrdilo, že uvedený prvý ťah umožňuje hráčovi vynútiť si cieľ (zajatie cieľovej skupiny alebo bezpodmienečne živá podľa Bensonovho algoritmu) najviac v D polťahoch proti AKEJKOĽVEK obrane, vrátane pasu; množina víťazných ťahov bola overená aj v D+2. Nezaručuje: ko, seki alebo „živá v seki“ sa nepočítajú ako úspech; len jednoduché ko; oblasť je izolovaná (steny označené štvorčekom sú trvalé); netvrdí jedinečnosť v celej hre. 12 úloh je: 6 tvarov očného priestoru (3 v rade, 3 ohnuté, 4 T, 4 štvorec, 5 objemný, 5 kríž) na zabitie, 4 na oživenie a 2 malé zajatia nájdené vyhľadávaním. Bohatšia sada tesuji (snapback, rebrík, sieť) nebola zahrnutá: nenašiel som úlohy, ktoré riešiteľ potvrdzuje a ktoré sú zároveň prirodzené.

## Návod na použitie

1. Karta „Hrať“: vyberte variant, dosku, sadu pravidiel, režim a úroveň počítača; „Začať hru“. (Alebo z „Atlas“ → „▶ Hrať“ pre predvolené nastavenie.)
2. Ťahajte kliknutím/ťuknutím (na mobile ťah potvrdíte) alebo klávesnicou: šípky = kurzor, Enter = položiť kameň, P = pas, U = späť.
3. Tlačidlo „Odhadnúť územie“ zobrazí štatistický odhad; „Stop / menej premýšľať“ skracuje premýšľanie počítača.
4. Po dvoch pasoch označíte mŕtve kamene: kliknite na skupinu (alebo „Navrhnúť automaticky“), potom „Potvrdiť skóre“. V Tromp–Taylor je skóre automatické.
5. „Exportovať SGF“ stiahne hru; karta „SGF“ načíta a prehrá súbor alebo vložený text.
6. „Lekcie“ a „Úlohy“ majú okamžitú odozvu; pokrok sa uchováva lokálne (ak to prehliadač dovolí).

## Úroveň počítača (úprimný popis)

Nie je to LLM a nemá neurónovú sieť. MCTS s ľahkými playoutmi: ~7 700 playoutov/s na 9×9 a ~1 600/s na 19×19 v Node (testovací stroj); v prehliadači sa líši. Úrovne 1–5 znamenajú 0 / 100 / 500 / 2 500 / 10 000 iterácií (s časovým limitom). Merané na 9×9, komi 7,5, čínske pravidlá, striedanie farieb (`tests/match.js`, `tests/vs_random.js`):

| Zápas (9×9, komi 7,5, striedanie farieb) | Výsledok | Partie |
|---|---|---|
| Úroveň 1 (heuristika, 0 iterácií) proti náhodnému | 34–6 (85 %) | 40 |
| Úroveň 2 (100 iterácií) proti náhodnému | 100–0 (100 %) | 100 |
| Úroveň 3 (500 iterácií) proti náhodnému | 40–0 (100 %) | 40 |
| Úroveň 2 proti úrovni 1 | 40–0 | 40 |
| Úroveň 3 proti úrovni 2 | 31–9 (78 %) | 40 |
| Úroveň 4 (2 500) proti úrovni 3 | 21–9 (70 %) | 30 |
| Úroveň 5 (10 000) proti úrovni 4 | 15–5 (75 %) | 20 |

Pri 20–40 partiách je interval spoľahlivosti (95 %) rádovo ±15–20 percentuálnych bodov pre riadky s ≤ 40 partiami; rozdiely medzi úrovňami sú skutočné, ale presné hodnoty nie. Zápasy sú počítač proti počítaču (ten istý engine), takže rozdiely v sile medzi úrovňami sú voči ľuďom pravdepodobne nadhodnotené.

Rank NIE JE meraný (v zostavovacom prostredí nie je k dispozícii hodnotený engine ani referenční ľudskí hráči); akýkoľvek ekvivalent v kyu by bol špekuláciou, preto sa žiadny netvrdí. Úrovne 1–2 sú pre úplných začiatočníkov. Na 19×19 je oveľa slabší a pomalší. Počítač nepodvádza: dostáva iba dosku, históriu ťahov a pravidlá; vo Phantom Go hrá len so svojimi kameňmi a odhalenými.

## Testy (kolo 8)

`tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná, `node tests/fff-r8.test.mjs`): 10 sekcií, 120 kontrol, 0 zlyhaní — P2P medzi dvoma stránkami (loopback), deterministický analyzátor, denná výzva určená dátumom, vysvetlenia nelegálnych ťahov, klávesnica, turnaj Elo, axe-core s 0 porušeniami (vrátane dialógov a okna súpravy), 0 `pageerror`/porušení CSP, žiadne vodorovné pretečenie pri 360×740 a 1280×800. Aplikácia má iba tmavú tému, takže kontrast sa kontroluje v jedinej téme.

## Skoršie testy (mimo balíka)

Spúšťajú sa z `scratchpad/new/games_work/Go-fara-frontiere/` (mimo balíka):

- `node tests/run.js` — 158 kontrol, 0 zlyhaní: klasické konfigurácie (rebrík a snapback nájdené vyhľadávaním a prehrané referenčnou implementáciou, ko, seki, samovražda, zajatie pred samovraždou), superko, japonské vs. čínske bodovanie na pozíciách s ručne vypočítaným výsledkom (identita skóre: rozdiel plôch mínus rozdiel území = kamene položené čiernym mínus kamene položené bielym, podľa Sensei's Library), handicap, hodiny byo-yomi, SGF (okružná cesta na 600 vygenerovaných hrách; odmietnutie príliš veľkých, príliš hlboko vnorených súborov, s obrovskými hodnotami alebo chybne formovaných).
- Porovnanie s nezávislou referenčnou implementáciou (flood-fill hrubou silou): 100 000 náhodných pozícií v 588 hrách, 602 976 kontrol legality, 0 odchýlok (v `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 partií počítač proti počítaču na 9×9 (52 291 ťahov), každý ťah overený referenciou: 0 nelegálnych ťahov, 0 porušených invariantov. `node tests/fuzz.js 13 100` — 100 partií na 13×13 (20 839 ťahov): 0 nelegálnych. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 nelegálnych.
- `node tests/vs_random.js 100 100` — MCTS so 100 iteráciami poráža náhodného hráča 100–0 na 9×9 (požiadavka ≥ 95 %).
- `node tests/tsume_verify.js` — znovu rieši 18 úloh: uložené riešenie, minimálnu hĺbku, stabilitu v D+2, vyvrátenie každého nesprávneho ťahu.
- `node tests/i18n-parity.js` — 254 kľúčov × 7 jazykov, identické zástupné znaky, všetky kľúče použité v kóde existujú. `node tests/rng.js` (rovnomernosť `secureInt`, reprodukovateľný seed), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (regresia chyby nájdenej v dlhých hrách: pretečenie Int32 počítadla vo flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 kontrol UI, 0 zlyhaní — klávesnica, vrátenie ťahu, zmena jazyka, export/import SGF, neplatné SGF odmietnuté, vyriešenie všetkých 12 úloh cez UI, kompletná hra 5×5 cez označovanie a bodovanie, všetkých 12 hrateľných predvolieb, odhad územia, hodiny byo-yomi, mobil 390 px (bez vodorovného posúvania, plochy ≥ 44 px, potvrdenie ťahu), zablokované `localStorage`, žiadny Worker (náhradné riešenie), 0 sieťových požiadaviek, 0 chýb konzoly.

## Súkromie a sieť

Žiadny účet ani telemetria; predvolene žiadne sieťové požiadavky. Iba ak výslovne spustíte „Hru pre dvoch hráčov“, otvorí sa priame spojenie WebRTC so súperom (signalizácia kopírovaná ručne; verejný STUN len s výslovným súhlasom). Prísne CSP (`default-src 'none'`, skript povolený len podľa hashu SHA-256, `worker-src blob:`, bez `connect-src`). `localStorage` (v try/catch) len pre jazyk, nastavenia, vyriešené úlohy, lokálne štatistiky a automatické uloženie jedinej nedokončenej hry (`go-fara-frontiere.save.v1`: nastavenia, ťahy, vaša farba a seed; nie pre Phantom Go ani hry s hodinami; zmazané na konci hry alebo cez „Zmazať uložené“). Odkazy Buy Me a Coffee v päte sa otvoria len po kliknutí (`rel=noopener`).

## Obmedzenia a upozornenia

- Pravidlá (komi, ko, samovražda, seki, bodovanie, handicap) boli pri audite skontrolované voči Wikipédii „Rules of Go“/„Komi“, textu AGA z roku 1991 (British Go Association) a japonským pravidlám z roku 1989 (CMU); vyplynuli z toho opravy (pasové kamene AGA, komi v hrách s handicapom). Oficiálne čínske pravidlá a Nihon Ki-in 2003 sa nepodarilo prečítať celé (⚠).
- „Seed“ reprodukuje hru len vtedy, ak počítač nie je zastavený časovým limitom (iterácie sa môžu líšiť podľa rýchlosti stroja).
- Seki: body so spoločnými slobodami sú neutrálne, ale oká vnútri seki sa nedetegujú; jednoduché ko bez „bez výsledku“ v japonských pravidlách; bezpečnostný limit pri 4·n² ťahoch (remíza).
- Odhad územia a návrh mŕtvych kameňov sú štatistické a môžu byť nesprávne.
- Phantom Go je aproximovaný (počítač nemá informácie o vašich skrytých kameňoch; môže skúšať obsadené body).
- Počítač je na 19×19 slabý; nie je to hráč klubovej úrovne.
- Varianty „len atlas“ nie sú implementované.
- Hra pre dvoch hráčov: žiadne hodiny/počítač/vrátenie ťahu, žiadne pokračovanie po opätovnom načítaní; SGF a zajatia sa nesynchronizujú samostatne. Analyzátor a simulácie turnaja používajú znížený počet iterácií a sú približné.

## Zdroje

Sensei's Library (japonské pravidlá, čínske pravidlá, pravidlá AGA, pravidlá Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · pravidlá Tromp–Taylor · American Go Association · špecifikácia SGF FF[4] · D. B. Benson (1976, bezpodmienečný život) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Čiastočne skontrolované online pri audite (pozri správu o audite).

## Spustenie lokálne

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## História / Changelog

### 1.2.9 — 2026-10-23

- Oprava: verzia zobrazená v pätičke bola zastaraná (1.2.6); hashe CSP prepočítané.

### 1.2.8 — 2026-10-23

- Úložisko: kľúče teraz nesú prefix aplikácie (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); existujúce údaje sa pri spustení automaticky migrujú zo starých kľúčov (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).
- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, zachytenie fokusu, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22

nahradenie rozohranej hry (z atlasu, zo záznamu SGF alebo pri spustení online hry) žiada o potvrdenie v inline dialógu súpravy (preloženom do 8 jazykov) namiesto blokujúceho `window.confirm()`; viditeľné zameranie klávesnicou; plochy zaškrtávacích políčok aspoň 24 px; test `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Odkaz „Preskočiť“ a typy dosiek v atlase variantov (toroidálna, hexagonálna) sú preložené; riadok zdroja NoGo už nemieša rumunčinu a angličtinu; názov a popis v paneli transparentnosti (fff-info) a v meta description teraz nasledujú jazyk rozhrania a pri jeho zmene sa aktualizujú.

### 1.2.2 — 2026-10-22
- Oprava prekladu: odkaz na zdroj Rengo už neobsahuje rumunský text.

### 1.2.1 — 2026-10-19
- Všetky dlhé texty (O aplikácii, 6 lekcií, 18 názvov tsume, texty úrovní, poznámka ku komi, listy atlasu) sú preložené do fr, it, es, pt, de, hu; poznámka „text v angličtine“ sa už nezobrazuje. Strojové preklady, neoverené rodenými hovorcami.

### 14. október 2026 — verzia 1.1.0
- Hra pre dvoch hráčov cez FFF.p2p (lockstep), lokálny analyzátor, denná výzva, „prečo nemôžem ťahať?“, hra z klávesnice so zvukovými oznamami, lokálny turnaj Elo; maďarský jazyk (čiastočný); súprava FFF (`core,label,bundle,qr,p2p,tts`); testy `tests/fff-r8.test.mjs`. Žiadne regresie pravidiel (herný engine nezmenený).

### 12. október 2026 — verzia 1.0.0
- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. október 2026 (tretí prechod)
- Poznámka o komi v hrách s handicapom (RO/EN): AGA „h−0,5“ a „0,5 + (h−1)“ sú tá istá hodnota, teraz formulovaná ako taká (predtým sa zdalo, že existujú dva vzorce). CSP: hash prepočítaný.

### 11. október 2026 (druhý prechod)
- Automatické ukladanie rozohranej hry s „Pokračovať v hre“ (striktná validácia + prehranie, nový text vo všetkých 7 jazykoch); tlačidlo „Rada“, ktoré navrhuje ťah lokálnym enginom MCTS; CSP: hash prepočítaný.

### 11. október 2026
- Prístupnosť: lišta kariet je zabalená do orientačného bodu `<nav>`, widget podpory má rolu orientačného bodu; axe-core hlási 0 porušení pri 1280 a 360 px.
- Opravené HTML: odstránený duplicitný `</body></html>` na konci súboru; hash CSP skriptu prepočítaný (overené s aktívnym CSP, bez obchádzania).
- Licencia: poznámka „licencia nie je deklarovaná“ v aplikácii bola nahradená licenciou MIT v súlade so súborom `LICENSE`.

## Licencia

MIT — pozri súbor `LICENSE`

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Zhrnutie

Offline Go (Baduk/Weiqi/Igo) v jedinom súbore: 5×5–19×19, pravidlá japonské/čínske/AGA/Tromp–Taylor (⚠ aproximácie zdokumentované), handicap 2–9, počítač MCTS (5 úrovní, Web Worker), hra pre dvoch hráčov, Rengo 2 proti 2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, hodiny byo-yomi, 6 interaktívnych lekcií, 12 úloh tsume potvrdených riešiteľom hrubou silou, import/export SGF so striktným parserom. Rozhranie v 8 jazykoch (6 strojovo preložených, neoverených), preložené aj dlhé texty. Novinky v 1.1.0: hra pre dvoch cez WebRTC s manuálnou/QR signalizáciou (bez servera, lockstep), lokálny analyzátor MCTS s pevným seedom a rozbor hry, denná výzva podľa dátumu, vysvetlenia „prečo nemôžem ťahať?“, hra z klávesnice s hovorenými oznamami, lokálny turnaj Elo. Engine testovaný voči nezávislej referencii flood-fill na 100 000 náhodných pozíciách, 500 partiách počítač proti počítaču na 9×9 a 100 na 13×13 bez nelegálnych ťahov. Žiadna sieť, žiadna telemetria. Licencia: MIT (pozri LICENSE).
