# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; la reviziado de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka plurludanta ludo estas **planita**, ankoraŭ ne realigita · **Senrete:** plena (neniuj retpetoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) en unu sola senreta HTML-dosiero: tabulo de 5×5 ĝis 19×19, kvar regularoj, kontraŭulo per artefarita inteligenteco (MCTS), 12 ludeblaj variantoj, lecionoj, tsume-problemoj kontrolitaj de solvilo, kaj SGF.

**Aplikaĵo rete:** https://chiuta.github.io/Go-fara-frontiere/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Atlaso (18 folioj: deveno, reguloj, proksimumaĵoj ⚠, fontoj) kaj vera ludo de Go kontraŭ loka kontraŭulo per artefarita inteligenteco (Monte-Carlo-arba serĉo, ne LLM, ne neŭrala reto). La regula motoro estas aparta de la interfaco kaj testita en Node. Neniuj retpetoj.

## Funkcioj (kontrolitaj en la kodo kaj en testoj)

- **Tabuloj:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinatoj, grandaj ŝtonoj en skalebla SVG; markoj: lasta movo, ko, taksita teritorio; antaŭvido ĉe ŝvebo.
- **Reguloj en la kodo:** kapto laŭ la liberecoj de la ĉeno; memmortigo malpermesita (japana, ĉina, AGA) aŭ permesita (Tromp–Taylor / propra); simpla ko, pozicia superko (PSK) kaj situacia superko (SSK).
- **Regularoj:** japana (teritorio + kaptitoj, komi 6.5, ⚠), ĉina (areo, 7.5, ⚠), AGA (areo; la pasaj ŝtonoj kalkuliĝas nur por pareco, ili NE estas aldonataj al la areopoentaro, 7.5, ⚠), Tromp–Taylor (formala, aŭtomata poentado, sen markado de mortaj ŝtonoj, 7.5), propra. Redaktebla komi; kun handikapo: japana/TT 0.5, AGA 0.5+(h−1), ĉina h.
- **Handikapo 2–9** kun standardaj pozicioj sur 9×9, 13×13, 19×19.
- **Fino de la ludo:** du pasoj → markado de mortaj ŝtonoj (alklako sur grupo) kun aŭtomata sugesto de la AI (kun konfirmo) → detala poentaro (ŝtonoj, teritorio, kaptitoj, komi, neŭtralaj punktoj).
- **Reĝimoj:** kontraŭ la AI (vi elektas la koloron, aŭ hazarde), du ludantoj sur la sama ekrano, Rengo 2 kontraŭ 2 (la partnero kaj la kontraŭuloj povas esti AI), Fantoma Go (Phantom Go) ⚠ kontraŭ la AI.
- **AI:** MCTS (UCT + RAVE) kun malpezaj simulaĵoj (playouts) (kaptoj/eskapoj el atari, 3×3-ŝablonoj, ne plenigas siajn proprajn okulojn, evitas memataron), 5 niveloj kun agordeblaj iteracioj kaj tempo, butono „Halti / pensi malpli“, funkcias en Web Worker (el Blob) kaj, se tio ne estas permesita, en la ĉefa fadeno en tranĉaĵoj de ~20 ms.
- **Ludeblaj atlasaj variantoj:** Atari-Go (Capture Go / Ponnuki-Go: la unua kapto; laŭvole celo de 5 aŭ 10 ŝtonoj), Go sur malgranda tabulo (5×5, 7×7), NoGo, Rengo, Fantoma Go (Phantom Go) ⚠, Byo-yomi kun funkcianta horloĝo (ĉefa tempo + periodoj).
- **Sugesto** (💡, en ludoj kun videblaj ŝtonoj): la loka AI proponas movon por vi (Monte-Carlo-serĉo, indikeca), montritan kiel movo konfirmenda aŭ nuligenda.
- **Aŭtomata konservo:** nefinita ludo estas konservata loke post ĉiu movo; ĉe la sekva malfermo, la langeto „Ludi“ proponas „Daŭrigi la ludon“ aŭ „Forigi la konservon“ (kontrolita per reludo; difektitaj konservoj estas rifuzataj).
- **Interagaj lecionoj** (6): ŝtonoj, liberecoj, kapto, ko, du okuloj, seki.
- **18 tsume-go-problemoj**, ĉiu kun solvo konfirmita de brutforta solvilo (vidu „Kion la tsume-solvilo garantias“); ĝusta/malĝusta reago kun la respondo de la defendanto; „Montri la solvon“ paŝo post paŝo.
- **6 novaj tsumego-problemoj** (nun 18), ĉiuj kontrolitaj per la solvilo de la aplikaĵo: solvo = la venkaj movoj je minimuma profundo, stabila je profundo+2, ĉiu malĝusta movo refutita (`tests/tsume-verify.test.mjs`, 92 kontroloj). La nomoj estas en RO/EN; la aliaj lingvoj estas maŝintradukoj.
- **La niveloj de la AI estas realaj (kontrolitaj per simulado)**: `tests/niveluri-sim.test.mjs` ludas 50 ludojn AI-kontraŭ-AI por ĉiu paro (9×9, komi 7.5, reguloj Tromp–Taylor, 2 hazardaj malfermaj movoj, alternantaj koloroj): nivelo 2 (100 iteracioj) venkas nivelon 1 (0 iteracioj) 50–0 (z=7.07); nivelo 3 (500) venkas nivelon 1 50–0 (z=7.07); nivelo 3 venkas nivelon 2 45–5 (z=5.66). Niveloj 4 kaj 5 ne estis simulitaj (tro malrapide); la rezulto validas nur por 9×9.
- **SGF:** eksporto (kun movoj, handikapo, komi, rezulto); importo kaj reludo per strikta analizilo (FF[4], nur la ĉefa linio, limoj: 2 MB, 30,000 nodoj, profundo 256; nenio estas plenumata); „Daŭrigi la ludon de ĉi tie“.
- **Interfaco:** plena klavaro (sagoj + Enter, P = paso, U = malfari), reĝimo „konfirmi movon“ (implicite ŝaltita sur tuŝekranoj), zomo 1×/1.6×/2.2× sur poŝtelefono, 390 px sen horizontala ruliĝo; malfaro nur kontraŭ la AI aŭ kun konfirmo; neniuj sonoj.
- **Interfaco kaj enhavo en 8 lingvoj** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU estas maŝine tradukitaj, ne kontrolitaj de denaskaj parolantoj) kun aŭtomata detekto; la longaj tekstoj (atlaso, 6 interagaj lecionoj, nomoj de tsume-problemoj, „Pri“, komi-noto) estas tradukitaj en ĉiujn lingvojn ankaŭ. Lasitaj kiel estas: la kampo „fontoj“ de la atlasaj folioj (citaĵoj, propraj nomoj) kaj la arta nomo „Ecoul Stringurilor“. La egaleco de ŝlosiloj estas kontrolata de skripto. La Go-terminologio (ekz. hu „felület“ por areopoentado) meritas revizion de denaska ludanto.
- **Hazardo:** `crypto.getRandomValues` kun rifuza specimenado (hazarda koloro, semoj de la AI); opcio „Semo“ (Seed) por reprodukteblaj ludoj.
- **Alirebleco:** aria-live, videbla fokuso, tuŝceloj ≥ 44 px (mezuritaj), kontrasto ≥ 4.5:1 (mezurita), `prefers-reduced-motion`, `<noscript>`, dinamika `lang`.

## Novaj funkcioj (1.1.0)

Ĉiuj malfermiĝas per la butono „Luda tablo“ (duopaj ludoj, analizo, ĉiutaga defio, turniro, alirebleco). Ne ekzistas servilo, kaj neniuj retpetoj estas aldonitaj krom la sube menciitaj.

- **Duludanta ludo per FFF.p2p** (WebRTC, mana signalado per teksto aŭ QR-kodo, sen servilo). La gastiganto estas aŭtoritata; la gasto aplikas nur la numeritajn movojn resendatajn de la gastiganto (lockstep, kun kontrolsumo de la pozicio). Movo, paso, rezigno, markado de mortaj ŝtonoj kaj konfirmo de la poentaro estas sinkronigitaj; remizo/nova ludo estas proponataj kaj akceptataj. Limoj: neniu horloĝo, neniu AI, neniu malfaro de movo en la reta ludo, neniu daŭrigo post reŝargo de la paĝo. La IP-adreso estas videbla al la kontraŭulo; simetria NAT povas postuli STUN/TURN (publika STUN laŭvola, nur kun eksplicita konsento en la dialogo).
- **Loka analizilo**: venkoprobablo kaj poentara takso per MCTS kun fiksa semo (800/500/250 iteracioj laŭ la tabula grandeco), do la sama rezulto por la sama pozicio; „Revizio“ de la nuna ludo kun grafikaĵo kaj la movoj kiuj ŝanĝas la taksadon je ≥ 20 poentoj. Ĝi estas statistika takso, ne profesinivela motoro.
- **Ĉiutaga defio**: 9×9-tabulo kun ŝtonoj metitaj laŭ la kalendara dato (la sama por ĉiuj en la sama tago), plus la tsume-problemo de la tago el la ekzistantaj 18; serio de sinsekvaj tagoj konservita loke. Neniu reto.
- **„Kial mi ne povas movi?“**: ĉiu kontraŭregula movo ricevas klarigon (okupita punkto, ko kun la malpermesita movo, superko kun la movonumero, memmortigo kun la grandeco de la ĉeno, NoGo, ktp.), anoncitan ankaŭ por ekranlegiloj; dediĉita butono kaj la klavo `?`.
- **Klavaro kaj sonaj anoncoj**: kursoro sur la tabulo per la sagoj, Enter/Space por ludi, `W` (stato), `C` (koordinatoj), `L` (lasta movo), `S` (poentaro); aria-live-regiono kaj, laŭvole, voĉo (Web Speech, loka) per la modulo `tts` de la ilaro (kit).
- **Loka Elo-turniro**: vi + AI-kontraŭuloj (Elo 500 + 200·nivelo), ĉiuj kontraŭ ĉiuj hejme kaj eksterhejme, klasifiko rekalkulata el la rezultoj; AI-kontraŭ-AI-ludoj estas simulataj sur 5×5/7×7/9×9 kun reduktitaj iteracioj (Tromp–Taylor); la Elo-rangotabelo estas relativa kaj indikeca.
- **FFF-ilaro (kit)** aplikita: `core, label, bundle, qr, p2p, tts` (la travidebleca fenestro, `app.json`). La CSP restas `default-src 'none'`; nur la haŝoj de la skriptoj estis rekalkulitaj.

## Variantoj

| Nomo | Ludebla? | ⚠ Proksimumaĵoj |
|---|---|---|
| Go (klasika), 9×9 / 13×13 / 19×19 | jes | — |
| Japanaj reguloj (teritorio) | jes | ⚠ seki: okuloj ene de seki ne estas detektataj; simpla ko (sen „neniu rezulto“); neniaj arbitraciaj reguloj |
| Ĉinaj reguloj (areo) | jes | ⚠ pozicia superko anstataŭ la oficiala ripeta regulo; komi 7.5 (la moderna valoro) |
| AGA-reguloj | jes | ⚠ kontrolita en revizio kontraŭ la AGA-teksto de 1991; situacia elektita por ripeto; neniu arbitracio |
| Tromp–Taylor | jes | — (formala; memmortigo permesita, aŭtomata poentado) |
| Go sur malgranda tabulo (5×5, 7×7) | jes | — |
| Handikapo 2–9 | jes | ⚠ tradiciaj pozicioj nur sur 19×19; sur 9×9/13×13 ekstrapolitaj (kontrolitaj en revizio) |
| Atari-Go / Capture Go / Ponnuki-Go (celo 1, 5 aŭ 10) | jes | — |
| NoGo | jes | — (kiu ne plu havas leĝan movon, malvenkas) |
| Rengo 2 kontraŭ 2 | jes | — (la ludantoj de la teamo alternas; AI por liberaj lokoj) |
| Fantoma Go (Phantom Go) | jes | ⚠ la AI ne konas viajn kaŝitajn ŝtonojn kaj povas provi okupitajn punktojn; areopoentado; neniu SGF-eksporto dum la ludo |
| Byo-yomi | jes | — (horloĝo kun periodoj; vi malvenkas pro superiĝo de la tempolimo) |
| Pair Go, toroida, heksagona, triludanta, Ing, Nov-Zelando | nur atlaso | — |

## Kion la tsume-solvilo garantias

Por ĉiu problemo, alfa-beta serĉo kun transpona tabelo, sur la malgranda montrata areo, konfirmis ke la unua indikita movo ebligas al la ludanto trudi la celon (la cela grupo kaptita, aŭ senkondiĉe viva laŭ la algoritmo de Benson) en maksimume D duonmovoj kontraŭ ĈIA defendo, inkluzive de paso; la aro de venkaj movoj estis kontrolita ankaŭ je D+2. Ĝi ne garantias: ko, seki aŭ „viva en seki“ ne kalkuliĝas kiel sukceso; nur simpla ko; la areo estas izolita (la muroj markitaj per kvadrato estas daŭraj); ĝi ne asertas unikecon en la tuta ludo. La 12 problemoj estas: 6 formoj de okulspaco (3 en vico, 3 kurbaj, 4 T, 4 kvadrataj, 5 dikaj, 5 kruco) mortigendaj, 4 vivigendaj, kaj 2 malgrandaj kaptoj trovitaj per serĉo. Pli riĉa aro de tesuji (snapback, ladder, net) ne estis inkluzivita: mi ne trovis problemojn kiujn la solvilo konfirmas kaj kiuj estas ankaŭ naturaj.

## Uzogvidilo

1. Langeto „Ludi“: elektu la varianton, la tabulon, la regularon, la reĝimon kaj la nivelon de la AI; „Komenci ludon“. (Aŭ el „Atlaso“ → „▶ Ludi“ por antaŭagordo.)
2. Movu per alklako/tuŝo (sur poŝtelefono vi konfirmas la movon) aŭ per klavaro: sagoj = kursoro, Enter = meti la ŝtonon, P = paso, U = malfari.
3. La butono „Taksi teritorion“ montras statistikan takson; „Halti / pensi malpli“ mallongigas la pensadon de la AI.
4. Post du pasoj vi markas la mortajn ŝtonojn: alklaku grupon (aŭ „Sugesti aŭtomate“), poste „Konfirmi poentaron“. En Tromp–Taylor la poentaro estas aŭtomata.
5. „Eksporti SGF“ elŝutas la ludon; la langeto „SGF“ ŝargas kaj reludas dosieron aŭ algluitan tekston.
6. „Lecionoj“ kaj „Problemoj“ havas tujan reagon; la progreso estas konservata loke (se la retumilo permesas).

## Nivelo de la AI (honesta priskribo)

Ĝi ne estas LLM kaj ne havas neŭralan reton. MCTS kun malpezaj simulaĵoj (playouts): ~7,700 simulaĵoj/s sur 9×9 kaj ~1,600/s sur 19×19 en Node (la testmaŝino); en la retumilo ĝi varias. Niveloj 1–5 signifas 0 / 100 / 500 / 2,500 / 10,000 iteraciojn (kun tempolimo). Mezurite sur 9×9, komi 7.5, ĉinaj reguloj, alternantaj koloroj (`tests/match.js`, `tests/vs_random.js`):

| Matĉo (9×9, komi 7.5, alternantaj koloroj) | Rezulto | Ludoj |
|---|---|---|
| Nivelo 1 (heŭristika, 0 iteracioj) kontraŭ hazarda | 34–6 (85%) | 40 |
| Nivelo 2 (100 iteracioj) kontraŭ hazarda | 100–0 (100%) | 100 |
| Nivelo 3 (500 iteracioj) kontraŭ hazarda | 40–0 (100%) | 40 |
| Nivelo 2 kontraŭ nivelo 1 | 40–0 | 40 |
| Nivelo 3 kontraŭ nivelo 2 | 31–9 (78%) | 40 |
| Nivelo 4 (2,500) kontraŭ nivelo 3 | 21–9 (70%) | 30 |
| Nivelo 5 (10,000) kontraŭ nivelo 4 | 15–5 (75%) | 20 |

Kun 20–40 ludoj, la konfidenca intervalo (95%) estas de la ordo ±15–20 elcentpoentoj por la vicoj kun ≤ 40 ludoj; la diferencoj inter niveloj estas realaj, sed la precizaj valoroj ne. La matĉoj estas AI kontraŭ AI (la sama motoro), do la diferencoj de forto inter niveloj verŝajne estas tro altaj kompare kun homoj.

La rango NE estas mezurita (en la konstrumedio ne ekzistas taksita motoro nek referencaj homaj ludantoj); ĉia kjuo-ekvivalento estus konjekto, do neniu estas aserata. Niveloj 1–2 estas por absolutaj komencantoj. Sur 19×19 ĝi estas multe pli malforta kaj malrapida. La AI ne trompas: ĝi ricevas nur la tabulon, la historion de movoj kaj la regulojn; en Fantoma Go (Phantom Go) ĝi ludas nur per siaj propraj kaj la malkaŝitaj ŝtonoj.

## Testoj (rondo 8)

`tests/fff-r8.test.mjs` (Playwright, reto blokita, `node tests/fff-r8.test.mjs`): 10 sekcioj, 120 kontroloj, 0 malsukcesoj — P2P inter du paĝoj (loopback), determinisma analizilo, dato-determinita ĉiutaga defio, klarigoj por kontraŭregulaj movoj, klavaro, Elo-turniro, axe-core kun 0 malobservoj (inkluzive de dialogoj kaj la fenestro de la ilaro), 0 `pageerror`/CSP-malobservoj, neniu horizontala superfluo je 360×740 kaj 1280×800. La aplikaĵo havas nur malhelan temon, do la kontrasto estas kontrolata en unu sola temo.

## Pli fruaj testoj (ekster la pakaĵo)

Rulitaj el `scratchpad/new/games_work/Go-fara-frontiere/` (ekster la pakaĵo):

- `node tests/run.js` — 158 kontroloj, 0 malsukcesoj: klasikaj konfiguroj (ladder kaj snapback trovitaj per serĉo kaj reludataj per la referenca realigo, ko, seki, memmortigo, kapto antaŭ memmortigo), superko, japana kontraŭ ĉina poentado sur pozicioj kun mane kalkulita rezulto (identeco de la poentaro: areodiferenco minus teritoriodiferenco = ŝtonoj metitaj de Nigro minus ŝtonoj metitaj de Blanko, laŭ Sensei's Library), handikapo, byo-yomi-horloĝo, SGF (rondvojaĝo sur 600 generitaj ludoj; rifuzo de dosieroj tro grandaj, tro profunde nestitaj, kun grandegaj valoroj aŭ misformitaj).
- Komparo kun sendependa referenca realigo (brutforta flood-fill): 100,000 hazardaj pozicioj en 588 ludoj, 602,976 kontroloj de leĝeco, 0 diverĝoj (en `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 AI-kontraŭ-AI-ludoj sur 9×9 (52,291 movoj), ĉiu movo validigita de la referenco: 0 kontraŭregulaj movoj, 0 malobservitaj invariantoj. `node tests/fuzz.js 13 100` — 100 ludoj sur 13×13 (20,839 movoj): 0 kontraŭregulaj. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 kontraŭregulaj.
- `node tests/vs_random.js 100 100` — MCTS kun 100 iteracioj venkas la hazardan ludanton 100–0 sur 9×9 (postulo ≥ 95%).
- `node tests/tsume_verify.js` — resolvas la 18 problemojn: la konservita solvo, la minimuma profundo, stabileco je D+2, refuto de ĉiu malĝusta movo.
- `node tests/i18n-parity.js` — 254 ŝlosiloj × 7 lingvoj, identaj lokokupiloj, ĉiuj en la kodo uzataj ŝlosiloj ekzistas. `node tests/rng.js` (unuformeco de `secureInt`, reproduktebla semo), `node tests/contrast.js` (≥ 4.5:1), `node tests/stamp_overflow.js` (regresio por eraro trovita en longaj ludoj: superfluo de la Int32-nombrilo en la flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 UI-kontroloj, 0 malsukcesoj — klavaro, malfaro, lingvoŝanĝo, SGF-eksporto/importo, nevalida SGF rifuzita, solvo de ĉiuj 12 problemoj per la UI, kompleta 5×5-ludo tra markado kaj poentado, ĉiuj 12 ludeblaj antaŭagordoj, teritoria takso, byo-yomi-horloĝo, poŝtelefono 390 px (neniu horizontala ruliĝo, celoj ≥ 44 px, movokonfirmo), blokita `localStorage`, neniu Worker (rezerva), 0 retpetoj, 0 konsolaj eraroj.

## Privateco kaj reto

Neniu konto aŭ telemetrio; neniuj retpetoj implicite. Nur se vi eksplicite komencas „Duludantan ludon“ estas malfermata rekta WebRTC-konekto al la kontraŭulo (signalado mane kopiata; publika STUN nur kun eksplicita konsento). Strikta CSP (`default-src 'none'`, skripto permesita nur per SHA-256-haŝo, `worker-src blob:`, neniu `connect-src`). `localStorage` (en try/catch) nur por la lingvo, agordoj, solvitaj problemoj, lokaj statistikoj kaj la aŭtomata konservo de unu sola nefinita ludo (`go-fara-frontiere.save.v1`: la agordoj, la movoj, via koloro kaj la semo; ne por Fantoma Go (Phantom Go) aŭ ludoj kun horloĝo; forigita ĉe la fino de la ludo aŭ per „Forigi la konservon“). La ligiloj Buy Me a Coffee en la piedlinio malfermiĝas nur per alklako (`rel=noopener`).

## Limoj kaj avertoj

- La reguloj (komi, ko, memmortigo, seki, poentado, handikapo) estis kontrolitaj en revizio kontraŭ Vikipedio „Rules of Go“/„Komi“, la AGA-teksto de 1991 (British Go Association) kaj la japanaj reguloj de 1989 (CMU); korektoj rezultis (AGA-pasaj ŝtonoj, komi en handikapaj ludoj). La oficialaj ĉinaj reguloj kaj Nihon Ki-in 2003 ne povis esti legitaj plene (⚠).
- „Seed“ (Semo) reproduktas la ludon nur se la AI ne estas haltigita de la tempolimo (iteracioj povas varii laŭ la rapideco de la maŝino).
- Seki: punktoj kun komunaj liberecoj estas neŭtralaj, sed okuloj ene de seki ne estas detektataj; simpla ko sen „neniu rezulto“ en japanaj reguloj; sekureca limo je 4·n² movoj (remizo).
- La teritoria takso kaj la sugesto pri mortaj ŝtonoj estas statistikaj kaj povas erari.
- Fantoma Go (Phantom Go) estas proksimuma (la AI ne havas informojn pri viaj kaŝitaj ŝtonoj; ĝi povas provi okupitajn punktojn).
- La AI estas malforta sur 19×19; ĝi ne estas klublevela ludanto.
- La variantoj „nur atlaso“ ne estas realigitaj.
- Duludanta ludo: neniu horloĝo/AI/malfaro, neniu daŭrigo post reŝargo; la SGF kaj la kaptoj ne estas aparte sinkronigitaj. La analizilo kaj la turniraj simuladoj uzas reduktitajn iteraciojn kaj estas proksimumaj.

## Fontoj

Sensei's Library (japanaj reguloj, ĉinaj reguloj, AGA-reguloj, Tromp–Taylor-reguloj, Ko, Superko, Komi, Handicap, Seki, Scoring) · la Tromp–Taylor-reguloj · American Go Association · la specifo SGF FF[4] · D. B. Benson (1976, senkondiĉa vivo) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Parte kontrolita rete en revizio (vidu la revizian raporton).

## Loka rulado

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## Historio / Changelog

### 1.2.9 — 2026-10-23

- Riparo: la versio montrata en la piedlinio estis malaktuala (1.2.6); CSP-haŝoj rekalkulitaj.

### 1.2.8 — 2026-10-23

- Stokado: ŝlosiloj nun portas la prefikson de la aplikaĵo (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); ekzistantaj datumoj estas aŭtomate migrataj ĉe starto el la malnovaj ŝlosiloj (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), kaj pli malnovaj rezervkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).
- Dialogoj: la denaskaj skatoloj `alert`/`confirm`/`prompt` estis anstataŭitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokusa kaptilo, Escape) kun sama konduto (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco. Tuŝceloj/teksto riparitaj en la aplikaĵo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600,000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.4 — 2026-10-22

anstataŭigo de ludo en progreso (el la atlaso, el SGF-registraĵo, aŭ kiam oni komencas retan ludon) petas konfirmon en la enlinia dialogo de la ilaro (tradukita en 8 lingvojn) anstataŭ la blokanta `window.confirm()`; videbla klavara fokuso; celoj de markobutonoj de almenaŭ 24 px; testo `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- La ligilo „Salti“ kaj la tabulaj tipoj en la atlaso de variantoj (toroida, heksagona) estas tradukitaj; la fontlinio de NoGo ne plu miksas la rumanan kaj la anglan; la nomo kaj priskribo en la travidebleca panelo (fff-info) kaj en la meta-priskribo nun sekvas la interfacan lingvon kaj ĝisdatiĝas kiam ĝi ŝanĝiĝas.

### 1.2.2 — 2026-10-22
- Tradukriparo: la fonta referenco de Rengo ne plu enhavas rumanan tekston.

### 1.2.1 — 2026-10-19
- Ĉiuj longaj tekstoj (Pri, 6 lecionoj, 18 tsume-nomoj, nivelaj tekstoj, komi-noto, la atlasaj folioj) estas tradukitaj en fr, it, es, pt, de, hu; la noto „teksto en la angla“ ne plu aperas. Maŝintradukoj, ne kontrolitaj de denaskaj parolantoj.

### 14 oktobro 2026 — versio 1.1.0
- Duludanta ludo per FFF.p2p (lockstep), loka analizilo, ĉiutaga defio, „kial mi ne povas movi?“, klavara ludo kun sonaj anoncoj, loka Elo-turniro; hungara lingvo (parta); FFF-ilaro (`core,label,bundle,qr,p2p,tts`); testoj `tests/fff-r8.test.mjs`. Neniuj regresioj de reguloj (la luda motoro neŝanĝita).

### 12 oktobro 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026 (tria trairo)
- La noto pri komi en handikapaj ludoj (RO/EN): AGA „h−0.5“ kaj „0.5 + (h−1)“ estas la sama valoro, nun tiel formulitaj (antaŭe ŝajnis ke ekzistas du formuloj). CSP: haŝo rekalkulita.

### 11 oktobro 2026 (dua trairo)
- Aŭtomata konservo de la ludo en progreso kun „Daŭrigi la ludon“ (strikta validigo + reludo, nova teksto en ĉiuj 7 lingvoj); butono „Sugesto“ kiu proponas movon per la loka MCTS-motoro; CSP: haŝo rekalkulita.

### 11 oktobro 2026
- Alirebleco: la langetostrio estas envolvita en orientpunkton `<nav>`, la subtena fenestraĵo havas orientpunktan rolon; axe-core raportas 0 malobservojn je 1280 kaj 360 px.
- Riparita la HTML: forigita duobla `</body></html>` ĉe la fino de la dosiero; la CSP-haŝo de la skripto rekalkulita (kontrolita kun aktiva CSP, sen preterpaso).
- Licenco: la noto „licenco ne deklarita“ en la aplikaĵo estis anstataŭita per la licenco MIT, laŭ la dosiero `LICENSE`.

## Licenco

MIT — vidu la dosieron `LICENSE`

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Resumo

Senreta unudosiera Go (Baduk/Weiqi/Igo): 5×5–19×19, reguloj japanaj/ĉinaj/AGA/Tromp–Taylor (⚠ dokumentitaj proksimumaĵoj), handikapo 2–9, MCTS-AI (5 niveloj, Web Worker), duludanta, Rengo 2v2, Atari-Go/Ponnuki-Go, NoGo, Fantoma Go (Phantom Go) ⚠, byo-yomi-horloĝo, 6 interagaj lecionoj, 12 tsume-problemoj ĉiu konfirmita de brutforta solvilo, SGF-importo/eksporto kun strikta analizilo. UI en 8 lingvoj (6 maŝine tradukitaj, nekontrolitaj), ankaŭ longaj tekstoj tradukitaj. Nova en 1.1.0: dulude per WebRTC kun mana/QR-signalado (sen servilo, lockstep), loka MCTS-analizilo kun fiksa semo kaj ludrevizio, dato-semita ĉiutaga defio, klarigoj „kial mi ne povas movi?“, klavara ludo kun parolitaj anoncoj, loka Elo-turniro. Motoro testita kontraŭ sendependa flood-fill-referenco sur 100,000 hazardaj pozicioj, 500 AI-kontraŭ-AI-ludoj sur 9×9 kaj 100 sur 13×13 sen kontraŭregulaj movoj. Neniu reto, neniu telemetrio. Licenco: MIT (vidu LICENSE).
