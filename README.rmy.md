# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ankaltuni neves e anavipeske:** 2026-11-22

**Stare:** zurales; e rivista andar 2026-10-27 si ankaldi (dikh CHANGELOG.md); o jekhutno local multiplayer si **planuimen**, ma na si kerdo · **Offline:** sa (bi kereskere pučimata ando rjaćo)

Čhibă anda interfața: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) ande jekh offline HTML file: tabla katar 5×5 dži ka 19×19, štar seturi anda regule, protivnikos AI (MCTS), 12 variante so šaj ʼkheles, lekcii, probleme tsume verificime katar jekh rezolvator, thaj SGF.

**Aplikația live:** https://chiuta.github.io/Go-fara-frontiere/

![Imaginea anda ekran](screenshot.en.png)

## So si

Jekh atlas (18 foi: ʼgenealogia, regule, aproximații ⚠, surse) thaj jekh čačipnaskeri xelimata ando Go save jekh local protivnikos AI (Monte-Carlo tree search, na LLM, na neuronal rjaćo). O motor anda regule si dujardo katar e interfața thaj si testuimen ando Node. Bi kereskere pučimata ando rjaćo.

## Funkcii (verificime ando kodo thaj ande teste)

- **Tabli:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinate, bare kamene ande SVG so šaj bari-cini; semne: o palutno mișcare, ko, teritoria vazdi; previzualizare kana pașol o mouse.
- **Regule ando kodo:** capture pe liberitaten e lancoski; sinucidere zabranimen (japonezo, čino, AGA) vaj dozvolimen (Tromp–Taylor / personalizat); ko simplu, superko pozițional (PSK) thaj superko situațional (SSK).
- **Seturi anda regule:** japonezo (teritorie + prizonieri, komi 6,5, ⚠), čino (area, 7,5, ⚠), AGA (area; e kamene anda pas si numerime numa ke paritatea, na si ADAUGIME ka scorul anda area, 7,5, ⚠), Tromp–Taylor (formal, scor automat, bi markaripe e mule kamenengo, 7,5), personalizat. Komi so šaj ʼkhelerdol; ko handicap: japonezo/TT 0,5, AGA 0,5+(h−1), čino h.
- **Handicap 2–9** save pozicii standard pe 9×9, 13×13, 19×19.
- **Agor e xelimaskoro:** duj pasuri → markaripe e mule kamenengo (klik pe jekh grupa) save sugestie automată katar AI (save confirmare) → scor detaliat (kamene, teritorie, prizonieri, komi, punkte neutre).
- **Moduri:** contra AI (tu alosares e kolor, vaj ando intâmplare), duj xelimaskere pe jekh ekran, Rengo 2-contra-2 (o partner thaj o protivnikuri šaj aven AI), Phantom Go ⚠ contra AI.
- **AI:** MCTS (UCT + RAVE) save playouts ușoare (capturi/ikaldipe anda atari, modele 3×3, na pherel peske ankhi, na žal korkoro ando atari), 5 niveluri save iterații thaj vrema so šaj ʼkheles, jekh buton "Stop / gândinel maj tikno", bučarel ande jekh Web Worker (anda jekh Blob) thaj, te kada na si dozvolimen, pe o thread principal ande bucăți anda ~20 ms.
- **Variante anda atlas so šaj ʼkheles:** Atari-Go (Capture Go / Ponnuki-Go: o misto capture; opțional jekh scopo anda 5 vaj 10 kamene), Go pe tabla cini (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi save jekh ceas so bučarel (vrema principală + perioade).
- **Indiciu** (💡, ande xelimata save kamene vizibile): o AI local sugerinel tuke jekh mișcare (căutare Monte-Carlo, orientativ), ikalimen sar jekh mișcare te confirmines vaj te anulines.
- **Salvare automată:** jekh xelimos naterminime salvuinel pe local pale vi-save mișcare; ka următoarea putardi, o tab "Xel" del "Continuime o xelimos" vaj "Šuțarde o salvarea" (verificimen prin replay; e salvări stricate si refuzuime).
- **Lekcii interactive** (6): kamene, liberitați, capture, ko, duj ankhi, seki.
- **18 probleme tsume-go**, save fiecare rezolvare confirmimen katar jekh rezolvator brute-force (dikh "So garantuinel o rezolvator"); feedback čačo/bilačo save o răspuns e apărătorosko; "Sikav e rezolvare" pas pe pas.
- **6 probleme tsumego nevi** (akana 18), sa verificime save o rezolvator anda aplikația: rezolvarea = e mișcările câștigătoare pe adâncime minimă, stabile pe adâncime+2, fiecare mișcare greșită refutimen (`tests/tsume-verify.test.mjs`, 92 verificări). E nava si RO/EN; e avre čhiba si traduceri automate.
- **E niveluri e AI si čačipnaskere (verificime prin simulare)**: `tests/niveluri-sim.test.mjs` xelel 50 xelimata AI-contra-AI pe fiecare pereche (9×9, komi 7,5, regule Tromp–Taylor, 2 mișcări de deschidere ando intâmplare, kolori alternative): nivelul 2 (100 iterații) bate nivelul 1 (0 iterații) 50–0 (z=7,07); nivelul 3 (500) bate nivelul 1 50–0 (z=7,07); nivelul 3 bate nivelul 2 45–5 (z=5,66). E niveluri 4 thaj 5 na si simulime (but ćoro); o rezultat si numa anda 9×9.
- **SGF:** export (save mișcări, handicap, komi, rezultat); import thaj replay save jekh parser sever (FF[4], numa linia principală, limite: 2 MB, 30.000 noduri, adâncime 256; ništo na si executuime); "Continuime o xelimos katar kate".
- **Interfața:** tastatura sa (săgeți + Enter, P = pas, U = undo), mod "confirmime e mișcare" (implicit pe ecrane tactile), zoom 1×/1,6×/2,2× pe mobil, 390 px bi derulare orizontală; undo numa contra AI vaj save confirmare; bi zvukuri.
- **Interfața thaj o conținut ande 8 čhiba** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU si traduse automat, na verificime katar vorbitori nativi) save autodetecție; e texturi lungi (atlas, 6 lekcii interactive, e nava anda problemele tsume, "Despre", nota anda komi) si traduse vi ande sa e čhiba. Mukhle sar si: o câmp "surse" anda e foi anda atlas (citări, nava proprii) thaj o nav artistic "Ecoul Stringurilor". E paritatea e cheilor si verificime katar jekh script. E terminologia anda Go (p.e. hu "felület" anda scorul pe area) merită jekh revizuire katar jekh xelimasko nativ.
- **Intâmplare:** `crypto.getRandomValues` save rejection sampling (kolor ando intâmplare, seminte AI); jekh opțiune "Seed" anda xelimata reproductibile.
- **Accesibilitate:** aria-live, focus vizibil, ținte tactile ≥ 44 px (măsurime), contrast ≥ 4,5:1 (măsurime), `prefers-reduced-motion`, `<noscript>`, `lang` dinamic.

## Funkcii nevi (1.1.0)

Sa putarel pe butonul "Masa anda xelimata" (xelimata anda duj, analiză, provocare zilnică, turneu, accesibilitate). Nane server, thaj na si ʼdauge kereskere pučimata ando rjaćo pe lângă kala tele.

- **Xelimos anda duj prin FFF.p2p** (WebRTC, semnalizare manuală prin text vaj kodo QR, bi server). O gazda si autoritar; o mușafiri ankaldel numa e mișcările numerotime so pale bičhal o gazda (lockstep, save checksum anda pozicia). Mișcare, pas, abandon, markaripe e mule kamenengo thaj confirmarea e scorosqi si sincronizime; remiza/xelimos nevo si propuse thaj acceptuime. Limite: bi ceas, bi AI, bi undo ando xelimos online, bi reluare palal e reîncărcarea e pagina. E adresa IP si vizibila anda protivnikos; jekh NAT simetric šaj mangel STUN/TURN (STUN public opțional, numa save acord explicit ando dialog).
- **Analizator local**: probabilitatea e câștigosqi thaj estimarea e scorosqi save MCTS save seed fix (800/500/250 iterații după mărimea e tabla), deci o isto rezultat anda e isti pozicie; jekh "Recenzie" e xelimaskoro akanutne save jekh grafic thaj e mișcările so ʼkeren e evaluare ≥ 20 punkte. Si jekh estimare statistică, na jekh motor anda nivel profesionist.
- **Provocare zilnică**: jekh tabla 9×9 save kamene pune după e data calendaristică (e isti anda sa ando isto ziua), pe lângă o problema tsume e zilakiri anda e 18 existente; seria anda zile consecutive si ʼkepimen pe local. Bi rjaćo.
- **"Sostar na šaj ʼkhelav?"**: fiecare mișcare ilegală primește jekh explicație (punkt ocupimen, ko save mișcarea zabranimen, superko save numărul e mișcarea, sinucidere save mărimea e lancoski, NoGo etc.), anunțuime vi anda cititori anda ecran; jekh buton dedicat thaj tasta `?`.
- **Tastatura thaj anunțuri audio**: cursor pe tabla save săgeți, Enter/Space te xelel, `W` (stare), `C` (koordinate), `L` (palutno mișcare), `S` (scor); regiune aria-live thaj, opțional, glas (Web Speech, local) prin modulul `tts` e kitoskoro.
- **Turneu Elo local**: tu + protivnikuri AI (Elo 500 + 200·nivel), round-robin acasă thaj ando deplasare, clasamentul si recalculuime anda rezultate; e xelimata AI-contra-AI si simulime pe 5×5/7×7/9×9 save iterații redusă (Tromp–Taylor); clasamentul Elo si relativ thaj orientativ.
- **Kitul FFF** aplicuime: `core, label, bundle, qr, p2p, tts` (fereastra anda transparență, `app.json`). O CSP ačhol `default-src 'none'`; numa e hash-urile anda script si recalculuime.

## Variante

| Nav | Šaj ʼkheles? | ⚠ Aproximații |
|---|---|---|
| Go (clasic), 9×9 / 13×13 / 19×19 | va | — |
| Regule japoneze (teritorie) | va | ⚠ seki: e ankhi andar jekh seki na si detectuime; ko simplu (bi "bi rezultat"); bi regule anda arbitraj |
| Regule čine (area) | va | ⚠ superko pozițional ando than e regula oficială anda repetiție; komi 7,5 (valoarea modernă) |
| Regule AGA | va | ⚠ verificimen ando audit save textul AGA anda 1991; situațional alesimen anda repetiție; bi arbitraj |
| Tromp–Taylor | va | — (formal; sinucidere dozvolimen, scor automat) |
| Go pe tabla cini (5×5, 7×7) | va | — |
| Handicap 2–9 | va | ⚠ pozicii tradiționale numa pe 19×19; pe 9×9/13×13 extrapolime (verificime ando audit) |
| Atari-Go / Capture Go / Ponnuki-Go (scopo 1, 5 vaj 10) | va | — |
| NoGo | va | — (kon na ʼkhel save mișcare legală maj ʼkhelerel) |
| Rengo 2-contra-2 | va | — (e xelimaskere e echipakere alternuinen; AI anda e locuri libere) |
| Phantom Go | va | ⚠ o AI na zanel e kamene tumare ascunse thaj šaj ʼkhelel pe punkte ocupime; scor pe area; bi export SGF ande vrema e xelimaskoro |
| Byo-yomi | va | — (ceas save perioade; xasares pe depășire anda vrema) |
| Pair Go, toroidal, hexagonal, anda trin xelimaskere, Ing, Noua Zeelandă | numa atlas | — |

## So garantuinel o rezolvator tsume

Anda fiecare problema, jekh căutare alpha-beta save tabelă anda transpoziții, pe e zona cini ikalime, confirmisardas ke o prvo mișcare indicime dela e xelimaskere šajipe te forținel o scopo (e grupa-ținta capturime, vaj necondiționat džuvdi după algoritmul Benson) ando maj but D jumătăți-de-mișcări contra ORI SO apărare, inclusiv jekh pas; o set anda mișcările câștigătoare vi verificime pe D+2. Na garantuinel: ko, seki vaj "džuvdi ando seki" na si numerime sar succes; numa ko simplu; e zona si izolime (e zidurile markime save pătrat si permanente); na pretendinel unicitate ando sa xelimos. E 12 probleme si: 6 forme anda spațiu anda ankhi (3 ando rând, 3 îndoite, 4 T, 4 pătrat, 5 voluminos, 5 cruce) te mudaren, 4 te ʼkeren džuvde, thaj 2 capturi cine aflime prin căutare. Jekh set maj bogat anda tesuji (snapback, scara, plasa) na si inclus: na arakhlem probleme so o rezolvator confirmuinel thaj so si vi naturale.

## Ghid anda xelimaskere

1. Tab "Xel": alos e varianta, e tabla, e set anda regule, e mod thaj e nivel e AI; "Ƈhuvel o xelimos". (Vaj anda "Atlas" → "▶ Xel" anda jekh preset.)
2. Mișcare prin klik/atingere (pe mobil confirmines e mișcare) vaj save tastatura: săgeți = cursor, Enter = pune e kamen, P = pas, U = undo.
3. O buton "Estimuin e teritoria" sikavel jekh estimare statistică; "Stop / gândinel maj tikno" skurtuinel e gândirea e AI.
4. Palal duj pasuri markines e mule kamene: klik pe jekh grupa (vaj "Sugerinel automat"), pale "Confirmuin o scor". Ando Tromp–Taylor o scor si automat.
5. "Exportuin SGF" descărcuinel o xelimos; o tab "SGF" încărcuinel thaj reluinel jekh file vaj jekh text lipit.
6. "Lekcii" thaj "Probleme" si save feedback imediat; o progres ačhol pe local (te dozvolinel o browser).

## Nivelul e AI (jekh descriere sincera)

Na si LLM thaj nane neuronal rjaćo. MCTS save playouts ușoare: ~7.700 playouts/s pe 9×9 thaj ~1.600/s pe 19×19 ando Node (e mașina anda test); ando browser variazuinel. E niveluri 1–5 ʼkeren 0 / 100 / 500 / 2.500 / 10.000 iterații (save limita anda vrema). Măsurime pe 9×9, komi 7,5, regule čine, kolori alternative (`tests/match.js`, `tests/vs_random.js`):

| Meci (9×9, komi 7,5, kolori alternative) | Rezultat | Xelimata |
|---|---|---|
| Nivel 1 (euristic, 0 iterații) contra ando intâmplare | 34–6 (85%) | 40 |
| Nivel 2 (100 iterații) contra ando intâmplare | 100–0 (100%) | 100 |
| Nivel 3 (500 iterații) contra ando intâmplare | 40–0 (100%) | 40 |
| Nivel 2 contra nivel 1 | 40–0 | 40 |
| Nivel 3 contra nivel 2 | 31–9 (78%) | 40 |
| Nivel 4 (2.500) contra nivel 3 | 21–9 (70%) | 30 |
| Nivel 5 (10.000) contra nivel 4 | 15–5 (75%) | 20 |

Save 20–40 xelimata, o interval anda încredere (95%) si anda ordinul ±15–20 punkte procentuale anda e rânduri save ≤ 40 xelimata; e diferențe maškar e niveluri si čačipnaskere, ali e valori exacte na. E meciuri si AI contra AI (o isto motor), deci e diferențe anda forța maškar e niveluri si probabil supraestimime fața de e manuša.

O rangul NA si măsurime (nane motor cotat vaj xelimaskere umane anda referință ando mediul anda construcție); orice echivalent kyu avela speculație, deci nijek na si pretenduime. E niveluri 1–2 si anda începători absoluți. Pe 19×19 si but maj slab thaj maj ćoro. O AI na înșelinel: priminel numa e tabla, istoricul e mișcărilengo thaj e regule; ando Phantom Go ʼkhelel numa save e kamene peskere thaj e dezvăluite.

## Teste (runda 8)

`tests/fff-r8.test.mjs` (Playwright, rjaćo blocuime, `node tests/fff-r8.test.mjs`): 10 secțiuni, 120 verificări, 0 eșecuri — P2P maškar duj pagini (loopback), analizator determinist, provocare zilnică determinime anda data, explicații anda mișcările ilegale, tastatura, turneu Elo, axe-core save 0 violări (inclusiv dialogurile thaj fereastra e kitoskoro), 0 `pageerror`/violări CSP, bi depășire orizontală pe 360×740 thaj 1280×800. E aplikația si numa save temă închisă, deci o contrast si verificime ande jekh singura temă.

## Teste maj purane (ʼar anda pachet)

Rulinen anda `scratchpad/new/games_work/Go-fara-frontiere/` (ʼar anda pachet):

- `node tests/run.js` — 158 verificări, 0 eșecuri: configurații clasice (scara thaj snapback aflime prin căutare thaj reluime save implementarea de referință, ko, seki, sinucidere, capture anglal sinucidere), superko, scor japonezo contra čino pe pozicii save rezultat calculuime manual (identitatea e scorosqi: diferența anda area minus diferența anda teritorie = kamene pune katar o Kalo minus kamene pune katar o Parno, după Sensei's Library), handicap, ceas byo-yomi, SGF (round-trip pe 600 xelimata generime; refuzul e file prea mari, prea adânc îmbricate, save valori uriașe vaj malformime).
- Comparație save jekh implementare de referință independentă (brute-force flood-fill): 100.000 pozicii ando intâmplare ande 588 xelimata, 602.976 verificări anda legalitate, 0 divergențe (ando `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 xelimata AI-contra-AI pe 9×9 (52.291 mișcări), fiecare mișcare validuime katar referință: 0 mișcări ilegale, 0 invarianți violați. `node tests/fuzz.js 13 100` — 100 xelimata pe 13×13 (20.839 mișcări): 0 ilegale. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 ilegale.
- `node tests/vs_random.js 100 100` — MCTS save 100 iterații bate o xelimasko ando intâmplare 100–0 pe 9×9 (cerința ≥ 95%).
- `node tests/tsume_verify.js` — rezolvinel pale e 18 probleme: e rezolvarea ʼkepimen, adâncimea minimă, stabilitatea pe D+2, refutarea fiecare mișcare greșită.
- `node tests/i18n-parity.js` — 254 chei × 7 čhiba, placeholdere identice, sa e cheile folosime ando kodo si. `node tests/rng.js` (uniformitatea anda `secureInt`, seed reproductibil), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (regresie anda jekh bug aflime ande xelimata lungi: overflow e contorosko Int32 ando flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 verificări UI, 0 eșecuri — tastatura, undo, schimbarea e čhibako, export/import SGF, SGF invalid refuzuime, rezolvarea anda sa e 12 probleme prin UI, jekh xelimos complet 5×5 prin markaripe thaj scor, sa e 12 preset-uri so šaj ʼkheles, estimarea e teritoriasqi, ceasul byo-yomi, mobil 390 px (bi derulare orizontală, ținte ≥ 44 px, confirmarea e mișcarea), `localStorage` blocuime, bi Worker (fallback), 0 kereskere pučimata ando rjaćo, 0 erori ando consolă.

## Privatitate thaj rjaćo

Nane kont vaj telemetrie; bi kereskere pučimata ando rjaćo implicit. Numa te ʼčhuves explicit "Xelimos anda duj" si putardi jekh conexiune WebRTC directă ka protivnikos (semnalizarea si copiuime manual; STUN public numa save acord explicit). CSP sever (`default-src 'none'`, scriptul dozvolimen numa prin hash SHA-256, `worker-src blob:`, bi `connect-src`). `localStorage` (ando try/catch) numa anda čhib, setări, probleme rezolvime, statistici locale thaj salvarea automată anda jekh singur xelimos naterminime (`go-fara-frontiere.save.v1`: e setări, e mișcări, o kolor tumaro thaj o seed; na anda Phantom Go vaj xelimata save ceas; šuțardo ando agor e xelimaskoro vaj save "Šuțarde o salvarea"). E linkuri Buy Me a Coffee anda subsol si putarde numa pe klik (`rel=noopener`).

## Limite thaj avertismente

- E regule (komi, ko, sinucidere, seki, scor, handicap) si verificime ando audit contra Wikipedia "Rules of Go"/"Komi", textul AGA anda 1991 (British Go Association) thaj e regule japoneze anda 1989 (CMU); si rezultime corecturi (kamene anda pas ando AGA, komi ande xelimata save handicap). E regule čine oficiale thaj Nihon Ki-in 2003 na šaj si citime ande sa (⚠).
- "Seed" reproduce o xelimos numa te o AI na si oprit katar limita anda vrema (e iterațiile šaj variazuinel după viteza e mașinako).
- Seki: e punkte save liberități comune si neutre, ali e ankhi andar jekh seki na si detectuime; ko simplu bi "bi rezultat" ande regule japoneze; limită anda siguranță la 4·n² mișcări (remiză).
- Estimarea e teritoriasqi thaj sugestia anda e mule kamene si statistice thaj šaj si greșite.
- Phantom Go si aproximuime (o AI nane informație pe e kamene tumare ascunse; šaj ʼkhelel pe punkte ocupime).
- O AI si slab pe 19×19; na si jekh xelimasko anda nivel anda club.
- E variante "numa atlas" na si implementuime.
- Xelimos anda duj: bi ceas/AI/undo, bi reluare palal e reîncărcare; e SGF thaj e capturile na si sincronizime separat. O analizator thaj e simulările anda turneu folosinen iterații redusă thaj si aproximative.

## Surse

Sensei's Library (regule japoneze, regule čine, regule AGA, regule Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · e regule Tromp–Taylor · American Go Association · specificația SGF FF[4] · D. B. Benson (1976, viață necondiționată) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Parțial verificime online ando audit (dikh raportul anda audit).

## Rulime pe local

Descărcuin `index.html` thaj putar les ande jekh browser; bučarel bi internet.

## Istoria / Changelog

### 1.2.9 — 2026-10-23

- Corectura: e versia ikalimen ando subsol sas veche (1.2.6); e hash-urile CSP si recalculuime.

### 1.2.8 — 2026-10-23

- Stocare: e chei si akana save prefixul e aplikația (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); e date existente si migrime automat ka pornire anda e chei vechi (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), thaj e backup-uri `.fff.json` maj purane si importuime ʼkaj (fff-kit 1.2.0).
- Dialoguri: e casete native `alert`/`confirm`/`prompt` si înlocuime save dialoguri `FFF.dialog` accesibile, traduse (tastatura, capcană anda focus, Escape) save o isto comportament (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: ținte tactile thaj mărime minimă e textosqi. Ținte tactile/text corectime ando aplikația.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 save 600.000 iterații, protecție anti-clickjacking.

### 1.2.4 — 2026-10-22

înlocuirea jekh xelimaskoro ande desfășurare (anda atlas, anda jekh înregistrare SGF, vaj kana ʼčhuves jekh xelimos online) cere confirmare ando dialogul inline e kitoskoro (traduime ande 8 čhiba) ando than e `window.confirm()` blocant; focus vizibil e tastaturaqoro; ținte anda checkbox anda minim 24 px; testul `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- O link "Skip" thaj e tipurile anda tabla ando atlasul e varianten (toroidal, hexagonal) si traduse; e rândul anda sursa NoGo na maj amestecă romana thaj engleza; o nav thaj e descrierea ando panoul anda transparență (fff-info) thaj ando meta description acanak urmărinen e čhib e interfața thaj si actualizime kana ʼšimbinel.

### 1.2.2 — 2026-10-22
- Corectura anda traducere: e referința anda sursa Rengo na maj conține text ande romana.

### 1.2.1 — 2026-10-19
- Sa e texturi lungi (Despre, 6 lekcii, 18 nava tsume, texturi anda niveluri, nota anda komi, e foi anda atlas) si traduse ande fr, it, es, pt, de, hu; nota "text ande engleza" na maj ikalel. Traduceri automate, na verificime katar vorbitori nativi.

### 14 octombrie 2026 — versia 1.1.0
- Xelimos anda duj prin FFF.p2p (lockstep), analizator local, provocare zilnică, "sostar na šaj ʼkhelav?", xelimos save tastatura thaj anunțuri audio, turneu Elo local; čhib ungrică (parțială); kitul FFF (`core,label,bundle,qr,p2p,tts`); teste `tests/fff-r8.test.mjs`. Bi regresii anda regule (o motor e xelimaskoro bi ʼšimbimen).

### 12 octombrie 2026 — versia 1.0.0
- 1.0.0 — 2026-10-12: e versia thaj e data e palutne actualizare si sikade ando aplikația

### 11 octombrie 2026 (o trito parcurs)
- Nota anda komi ande xelimata save handicap (RO/EN): AGA "h−0,5" thaj "0,5 + (h−1)" si e isti valoare, akana formulime sar kada (maj anglal si dikhlas ke si duj formule). CSP: hash recalculuime.

### 11 octombrie 2026 (o duto parcurs)
- Salvare automată e xelimaskoro ande desfășurare save "Continuime o xelimos" (validare severă + replay, text nevo ande sa e 7 čhiba); jekh buton "Indiciu" so sugerinel jekh mișcare save motorul MCTS local; CSP: hash recalculuime.

### 11 octombrie 2026
- Accesibilitate: e bara anda taburi si înfășurime ande jekh reper `<nav>`, widgetul anda suport ʼkerel rol anda reper; axe-core raportinel 0 violări pe 1280 thaj 360 px.
- HTML corectuime: ʼšuțardo jekh `</body></html>` duplicat ando agor e file; hash-ul CSP e scriptosko recalculuime (verificime save CSP activă, bi ocolire).
- Licența: nota "licența na si declarime" ando aplikația si înlocuime save licența MIT, conform file-ske `LICENSE`.

## Licența

MIT — dikh o file `LICENSE`

## Autoros

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Rezumat

Go offline ande jekh singur file (Baduk/Weiqi/Igo): 5×5–19×19, regule japoneze/čine/AGA/Tromp–Taylor (⚠ aproximații documentuime), handicap 2–9, AI MCTS (5 niveluri, Web Worker), anda duj xelimaskere, Rengo 2-contra-2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, ceas byo-yomi, 6 lekcii interactive, 12 probleme tsume fiecare confirmime katar jekh rezolvator brute-force, import/export SGF save parser sever. UI ande 8 čhiba (6 traduse automat, neverificime), texturi lungi traduse vi len. Nevo ande 1.1.0: xelimos anda duj prin WebRTC save semnalizare manuală/QR (bi server, lockstep), analizator MCTS local save seed fix thaj recenzie e xelimaskoro, provocare zilnică save seed anda data, explicații "sostar na šaj ʼkhelav?", xelimos save tastatura thaj anunțuri vorbite, turneu Elo local. Motorul testuime contra jekh referință independentă flood-fill pe 100.000 pozicii ando intâmplare, 500 xelimata AI-contra-AI pe 9×9 thaj 100 pe 13×13 bi mișcări ilegale. Bi rjaćo, bi telemetrie. Licența: MIT (dikh LICENSE).
