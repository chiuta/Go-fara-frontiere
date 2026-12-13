# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm; rishikimi i 2026-10-27 është zbatuar (shih CHANGELOG.md); loja lokale e unifikuar me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) në një skedar të vetëm HTML offline: dërrasë nga 5×5 deri në 19×19, katër sisteme rregullash, kundërshtar me inteligjencë artificiale (MCTS), 12 variante të luajtshme, mësime, probleme tsume të verifikuara nga një zgjidhës dhe SGF.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Go-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një atlas (18 fletë: origjina, rregullat, përafrimet ⚠, burimet) dhe një lojë e vërtetë Go kundër një kundërshtari lokal me inteligjencë artificiale (kërkim Monte-Carlo në pemë, jo LLM, jo rrjet nervor). Motori i rregullave është i ndarë nga ndërfaqja dhe i testuar në Node. Pa kërkesa rrjeti.

## Veçoritë (verifikuar në kod dhe në teste)

- **Dërrasat:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinata, gurë të mëdhenj në SVG të shkallëzueshëm; shënues: lëvizja e fundit, ko, territori i vlerësuar; pamje paraprake kur kalon kursori.
- **Rregullat në kod:** kapja sipas lirive të zinxhirit; vetëvrasja e ndaluar (japoneze, kineze, AGA) ose e lejuar (Tromp–Taylor / e personalizuar); ko e thjeshtë, superko pozicionale (PSK) dhe superko situative (SSK).
- **Sistemet e rregullave:** japoneze (territor + robër, komi 6.5, ⚠), kineze (sipërfaqe, 7.5, ⚠), AGA (sipërfaqe; gurët e kalimit (pass) llogariten vetëm për barazinë, NUK shtohen në rezultatin sipas sipërfaqes, 7.5, ⚠), Tromp–Taylor (formale, pikëzim automatik, pa shënim të gurëve të vdekur, 7.5), e personalizuar. Komi i redaktueshëm; me handikap: japoneze/TT 0.5, AGA 0.5+(h−1), kineze h.
- **Handikap 2–9** me pozicione standarde në 9×9, 13×13, 19×19.
- **Fundi i lojës:** dy kalime (pass) → shënimi i gurëve të vdekur (klikim mbi një grup) me një sugjerim automatik nga IA (me konfirmim) → rezultat i detajuar (gurë, territor, robër, komi, pika neutrale).
- **Mënyrat:** kundër IA-së (ti zgjedh ngjyrën, ose rastësisht), dy lojtarë në të njëjtin ekran, Rengo 2 kundër 2 (partneri dhe kundërshtarët mund të jenë IA), Go Fantazmë (Phantom Go) ⚠ kundër IA-së.
- **IA:** MCTS (UCT + RAVE) me luajtje të lehta (playouts) (kapje/shpëtime nga atari, modele 3×3, nuk mbush sytë e vet, shmang vetë-atarin), 5 nivele me iteracione dhe kohë të konfigurueshme, një buton "Stop / mendo më pak", ekzekutohet në një Web Worker (nga një Blob) dhe, nëse kjo nuk lejohet, në fillin kryesor në copa prej ~20 ms.
- **Variante të luajtshme të atlasit:** Atari-Go (Capture Go / Ponnuki-Go: kapja e parë; opsionalisht një objektiv prej 5 ose 10 gurësh), Go në dërrasë të vogël (5×5, 7×7), NoGo, Rengo, Go Fantazmë (Phantom Go) ⚠, Byo-yomi me orë funksionale (koha kryesore + periudha).
- **Ndihmë** (💡, në lojëra me gurë të dukshëm): IA lokale të propozon një lëvizje (kërkim Monte-Carlo, orientues), e shfaqur si lëvizje për t'u konfirmuar ose anuluar.
- **Ruajtje automatike:** një lojë e papërfunduar ruhet lokalisht pas çdo lëvizjeje; në hapjen tjetër, skeda "Luaj" ofron "Vazhdo lojën" ose "Fshi ruajtjen" (verifikuar me riluajtje; ruajtjet e dëmtuara refuzohen).
- **Mësime interaktive** (6): gurët, liritë, kapja, ko, dy sytë, seki.
- **18 probleme tsume-go**, secili me një zgjidhje të konfirmuar nga një zgjidhës me forcë brutale (shih "Çfarë garanton zgjidhësi i tsume"); reagim i saktë/i gabuar me përgjigjen e mbrojtësit; "Shfaq zgjidhjen" hap pas hapi.
- **6 probleme të reja tsumego** (tani 18), të gjitha të verifikuara me zgjidhësin e brendshëm të aplikacionit: zgjidhja = lëvizjet fituese në thellësinë minimale, e qëndrueshme në thellësi+2, çdo lëvizje e gabuar e hedhur poshtë (`tests/tsume-verify.test.mjs`, 92 kontrolle). Emrat janë në RO/EN; gjuhët e tjera janë përkthime makinerike.
- **Nivelet e IA-së janë reale (verifikuar me simulim)**: `tests/niveluri-sim.test.mjs` luan 50 lojëra IA-kundër-IA për çdo çift (9×9, komi 7.5, rregullat Tromp–Taylor, 2 lëvizje hapëse të rastësishme, ngjyra që alternojnë): niveli 2 (100 iteracione) mund nivelin 1 (0 iteracione) 50–0 (z=7.07); niveli 3 (500) mund nivelin 1 50–0 (z=7.07); niveli 3 mund nivelin 2 45–5 (z=5.66). Nivelet 4 dhe 5 nuk u simuluan (shumë të ngadalta); rezultati vlen vetëm për 9×9.
- **SGF:** eksport (me lëvizje, handikap, komi, rezultat); import dhe riluajtje me një analizues të rreptë (FF[4], vetëm vija kryesore, kufij: 2 MB, 30,000 nyje, thellësi 256; asgjë nuk ekzekutohet); "Vazhdo lojën që nga këtu".
- **Ndërfaqja:** tastierë e plotë (shigjeta + Enter, P = kalim (pass), U = zhbëj), mënyra "konfirmo lëvizjen" (e parazgjedhur në ekranet me prekje), zmadhim 1×/1.6×/2.2× në celular, 390 px pa rrëshqitje horizontale; zhbërja vetëm kundër IA-së ose me konfirmim; pa tinguj.
- **Ndërfaqja dhe përmbajtja në 8 gjuhë** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU janë përkthyer makinerikisht, jo të verifikuara nga folës amtarë) me zbulim automatik; tekstet e gjata (atlasi, 6 mësimet interaktive, emrat e problemeve tsume, "Rreth", shënimi për komi) janë përkthyer gjithashtu në të gjitha gjuhët. Janë lënë siç janë: fusha "burime" e fletëve të atlasit (citime, emra të përveçëm) dhe emri artistik "Ecoul Stringurilor". Barazia e çelësave kontrollohet nga një skript. Terminologjia e Go-s (p.sh. hu "felület" për pikëzimin sipas sipërfaqes) meriton një rishikim nga një lojtar amtar.
- **Rastësia:** `crypto.getRandomValues` me kampionim me refuzim (ngjyra e rastësishme, farat e IA-së); një opsion "Farë" (Seed) për lojëra të riprodhueshme.
- **Aksesueshmëria:** aria-live, fokus i dukshëm, objektiva prekjeje ≥ 44 px (të matura), kontrast ≥ 4.5:1 (i matur), `prefers-reduced-motion`, `<noscript>`, `lang` dinamik.

## Veçori të reja (1.1.0)

Të gjitha hapen nga butoni "Tavolina e lojës" (lojëra me dy lojtarë, analizë, sfida e përditshme, turne, aksesueshmëri). Nuk ka server, dhe nuk shtohen kërkesa rrjeti përtej atyre më poshtë.

- **Lojë me dy lojtarë përmes FFF.p2p** (WebRTC, sinjalizim manual përmes tekstit ose kodit QR, pa server). Pritësi është autoritativ; mysafiri zbaton vetëm lëvizjet e numëruara që kthen pritësi (lockstep, me kontroll të shumës së pozicionit). Lëvizja, kalimi (pass), dorëheqja, shënimi i gurëve të vdekur dhe konfirmimi i rezultatit sinkronizohen; barazimi/loja e re propozohen dhe pranohen. Kufizime: pa orë, pa IA, pa zhbërje të lëvizjes në lojën online, pa rifillim pas ringarkimit të faqes. Adresa IP është e dukshme për kundërshtarin; një NAT simetrik mund të kërkojë STUN/TURN (STUN publik opsional, vetëm me pëlqim të shprehur në dialog).
- **Analizues lokal**: probabiliteti i fitores dhe vlerësimi i rezultatit me MCTS me farë fikse (800/500/250 iteracione sipas madhësisë së dërrasës), pra i njëjti rezultat për të njëjtin pozicion; një "Rishikim" i lojës aktuale me një grafik dhe lëvizjet që ndryshojnë vlerësimin me ≥ 20 pikë. Është një vlerësim statistikor, jo një motor i nivelit profesionist.
- **Sfida e përditshme**: një dërrasë 9×9 me gurë të vendosur nga data e kalendarit (e njëjta për të gjithë në të njëjtën ditë), plus problemi tsume i ditës nga 18-ët ekzistues; seri ditësh të njëpasnjëshme e ruajtur lokalisht. Pa rrjet.
- **"Pse nuk mund të luaj?"**: çdo lëvizje e paligjshme merr një shpjegim (pikë e zënë, ko me lëvizjen e ndaluar, superko me numrin e lëvizjes, vetëvrasje me madhësinë e zinxhirit, NoGo, etj.), e shpallur gjithashtu për lexuesit e ekranit; një buton i dedikuar dhe tasti `?`.
- **Tastierë dhe njoftime audio**: kursori në dërrasë me shigjetat, Enter/Space për të luajtur, `W` (gjendja), `C` (koordinatat), `L` (lëvizja e fundit), `S` (rezultati); zonë aria-live dhe, opsionalisht, zë (Web Speech, lokal) përmes modulit `tts` të kit-it.
- **Turne lokal Elo**: ti + kundërshtarë IA (Elo 500 + 200·nivel), round-robin vajtje-ardhje, klasifikim i rillogaritur nga rezultatet; lojërat IA-kundër-IA simulohen në 5×5/7×7/9×9 me iteracione të reduktuara (Tromp–Taylor); renditja Elo është relative dhe orientuese.
- **Kit-i FFF** i zbatuar: `core, label, bundle, qr, p2p, tts` (dritarja e transparencës, `app.json`). CSP mbetet `default-src 'none'`; u rillogaritën vetëm hash-et e skripteve.

## Variantet

| Emri | I luajtshëm? | ⚠ Përafrime |
|---|---|---|
| Go (klasik), 9×9 / 13×13 / 19×19 | po | — |
| Rregullat japoneze (territor) | po | ⚠ seki: sytë brenda një seki nuk zbulohen; ko e thjeshtë (pa "pa rezultat"); pa rregulla gjyqësimi |
| Rregullat kineze (sipërfaqe) | po | ⚠ superko pozicionale në vend të rregullit zyrtar të përsëritjes; komi 7.5 (vlera moderne) |
| Rregullat AGA | po | ⚠ kontrolluar në auditim kundrejt tekstit AGA të vitit 1991; situative e zgjedhur për përsëritjen; pa gjyqësim |
| Tromp–Taylor | po | — (formale; vetëvrasja e lejuar, pikëzim automatik) |
| Go në dërrasë të vogël (5×5, 7×7) | po | — |
| Handikap 2–9 | po | ⚠ pozicione tradicionale vetëm në 19×19; në 9×9/13×13 të ekstrapoluara (kontrolluar në auditim) |
| Atari-Go / Capture Go / Ponnuki-Go (objektiv 1, 5 ose 10) | po | — |
| NoGo | po | — (kush nuk ka më lëvizje të ligjshme humbet) |
| Rengo 2 kundër 2 | po | — (lojtarët e ekipit alternojnë; IA për vendet e lira) |
| Go Fantazmë (Phantom Go) | po | ⚠ IA nuk i njeh gurët e tu të fshehur dhe mund të provojë pika të zëna; pikëzim sipas sipërfaqes; pa eksport SGF gjatë lojës |
| Byo-yomi | po | — (orë me periudha; humb për tejkalim kohe) |
| Pair Go, toroidal, gjashtëkëndësh, me tre lojtarë, Ing, Zelanda e Re | vetëm në atlas | — |

## Çfarë garanton zgjidhësi i tsume

Për çdo problem, një kërkim alfa-beta me tabelë transpozimi, në zonën e vogël të shfaqur, konfirmoi që lëvizja e parë e treguar i lejon lojtarit të detyrojë objektivin (grupi objektiv i kapur, ose i gjallë pa kushte sipas algoritmit të Benson-it) në më së shumti D gjysmë-lëvizje kundër ÇDO mbrojtjeje, përfshirë një kalim (pass); bashkësia e lëvizjeve fituese u verifikua gjithashtu në D+2. Nuk garanton: ko, seki ose "i gjallë në seki" nuk llogariten si sukses; vetëm ko e thjeshtë; zona është e izoluar (muret e shënuara me katror janë të përhershme); nuk pretendon unicitet në të gjithë lojën. 12 problemet janë: 6 forma hapësire sysh (3 në rresht, 3 të përkulura, 4 T, 4 katror, 5 të trasha, 5 kryq) për t'u vrarë, 4 për t'u gjallëruar, dhe 2 kapje të vogla të gjetura me kërkim. Një bashkësi më e pasur tesuji (snapback, ladder, net) nuk u përfshi: nuk gjeta probleme që zgjidhësi t'i konfirmojë dhe që të jenë edhe natyrale.

## Udhëzues për përdoruesin

1. Skeda "Luaj": zgjidh variantin, dërrasën, sistemin e rregullave, mënyrën dhe nivelin e IA-së; "Fillo lojën". (Ose nga "Atlasi" → "▶ Luaj" për një paracaktim.)
2. Lëviz me klikim/prekje (në celular e konfirmon lëvizjen) ose me tastierë: shigjetat = kursori, Enter = vendos gurin, P = kalim (pass), U = zhbëj.
3. Butoni "Vlerëso territorin" shfaq një vlerësim statistikor; "Stop / mendo më pak" shkurton mendimin e IA-së.
4. Pas dy kalimeve (pass) shënon gurët e vdekur: kliko mbi një grup (ose "Sugjero automatikisht"), pastaj "Konfirmo rezultatin". Në Tromp–Taylor rezultati është automatik.
5. "Eksporto SGF" shkarkon lojën; skeda "SGF" ngarkon dhe riluan një skedar ose një tekst të ngjitur.
6. "Mësimet" dhe "Problemet" kanë reagim të menjëhershëm; përparimi ruhet lokalisht (nëse e lejon shfletuesi).

## Niveli i IA-së (një përshkrim i ndershëm)

Nuk është LLM dhe nuk ka rrjet nervor. MCTS me luajtje të lehta (playouts): ~7,700 luajtje/s në 9×9 dhe ~1,600/s në 19×19 në Node (makina e testimit); në shfletues ndryshon. Nivelet 1–5 nënkuptojnë 0 / 100 / 500 / 2,500 / 10,000 iteracione (me kufi kohe). Matur në 9×9, komi 7.5, rregulla kineze, ngjyra që alternojnë (`tests/match.js`, `tests/vs_random.js`):

| Ndeshja (9×9, komi 7.5, ngjyra që alternojnë) | Rezultati | Lojëra |
|---|---|---|
| Niveli 1 (heuristik, 0 iteracione) kundër të rastësishmit | 34–6 (85%) | 40 |
| Niveli 2 (100 iteracione) kundër të rastësishmit | 100–0 (100%) | 100 |
| Niveli 3 (500 iteracione) kundër të rastësishmit | 40–0 (100%) | 40 |
| Niveli 2 kundër nivelit 1 | 40–0 | 40 |
| Niveli 3 kundër nivelit 2 | 31–9 (78%) | 40 |
| Niveli 4 (2,500) kundër nivelit 3 | 21–9 (70%) | 30 |
| Niveli 5 (10,000) kundër nivelit 4 | 15–5 (75%) | 20 |

Me 20–40 lojëra, intervali i besimit (95%) është në rendin ±15–20 pikë përqindjeje për rreshtat me ≤ 40 lojëra; dallimet midis niveleve janë reale, por vlerat e sakta jo. Ndeshjet janë IA kundër IA (i njëjti motor), kështu që dallimet e forcës midis niveleve ka të ngjarë të mbivlerësohen në krahasim me njerëzit.

Rangu NUK është matur (në mjedisin e ndërtimit nuk ka motor të vlerësuar ose lojtarë njerëzorë referencë); çdo ekuivalent kyu do të ishte spekulim, prandaj nuk pretendohet asnjë. Nivelet 1–2 janë për fillestarë absolutë. Në 19×19 është shumë më e dobët dhe më e ngadaltë. IA nuk mashtron: merr vetëm dërrasën, historikun e lëvizjeve dhe rregullat; në Go Fantazmë (Phantom Go) luan vetëm me gurët e vet dhe ato të zbuluarit.

## Testet (raundi 8)

`tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar, `node tests/fff-r8.test.mjs`): 10 seksione, 120 kontrolle, 0 dështime — P2P midis dy faqesh (loopback), analizues deterministik, sfidë e përditshme e përcaktuar nga data, shpjegime për lëvizjet e paligjshme, tastierë, turne Elo, axe-core me 0 shkelje (përfshirë dialogët dhe dritaren e kit-it), 0 `pageerror`/shkelje CSP, pa tejkalim horizontal në 360×740 dhe 1280×800. Aplikacioni ka vetëm temë të errët, ndaj kontrasti kontrollohet në një temë të vetme.

## Testet e mëparshme (jashtë paketës)

Ekzekutohen nga `scratchpad/new/games_work/Go-fara-frontiere/` (jashtë paketës):

- `node tests/run.js` — 158 kontrolle, 0 dështime: konfigurime klasike (ladder dhe snapback të gjetura me kërkim dhe riluajtur me zbatimin e referencës, ko, seki, vetëvrasje, kapje para vetëvrasjes), superko, pikëzim japonez kundrejt kinezit në pozicione me rezultat të llogaritur me dorë (identiteti i rezultatit: diferenca e sipërfaqes minus diferenca e territorit = gurët e vendosur nga i Zi minus gurët e vendosur nga i Bardhi, sipas Sensei's Library), handikap, ora byo-yomi, SGF (rreth e rrotull në 600 lojëra të gjeneruara; refuzim i skedarëve shumë të mëdhenj, shumë të thellë, me vlera të stërmëdha ose të keqformuar).
- Krahasim me një zbatim reference të pavarur (flood-fill me forcë brutale): 100,000 pozicione të rastësishme në 588 lojëra, 602,976 kontrolle ligjshmërie, 0 divergjenca (në `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 lojëra IA-kundër-IA në 9×9 (52,291 lëvizje), çdo lëvizje e validuar nga referenca: 0 lëvizje të paligjshme, 0 invariantë të shkelur. `node tests/fuzz.js 13 100` — 100 lojëra në 13×13 (20,839 lëvizje): 0 të paligjshme. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 të paligjshme.
- `node tests/vs_random.js 100 100` — MCTS me 100 iteracione mund lojtarin e rastësishëm 100–0 në 9×9 (kërkesa ≥ 95%).
- `node tests/tsume_verify.js` — rizgjidh 18 problemet: zgjidhja e ruajtur, thellësia minimale, qëndrueshmëria në D+2, hedhja poshtë e çdo lëvizjeje të gabuar.
- `node tests/i18n-parity.js` — 254 çelësa × 7 gjuhë, vendmbajtës identikë, të gjithë çelësat e përdorur në kod ekzistojnë. `node tests/rng.js` (uniformiteti i `secureInt`, farë e riprodhueshme), `node tests/contrast.js` (≥ 4.5:1), `node tests/stamp_overflow.js` (regresion për një gabim të gjetur në lojëra të gjata: tejmbushje e numëruesit Int32 në flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 kontrolle UI, 0 dështime — tastierë, zhbërje, ndryshim gjuhe, eksport/import SGF, SGF i pavlefshëm i refuzuar, zgjidhja e të 12 problemeve përmes UI, një lojë e plotë 5×5 me shënim dhe pikëzim, të 12 paracaktimet e luajtshme, vlerësim territori, ora byo-yomi, celular 390 px (pa rrëshqitje horizontale, objektiva ≥ 44 px, konfirmim lëvizjeje), `localStorage` i bllokuar, pa Worker (rezervë), 0 kërkesa rrjeti, 0 gabime konsole.

## Privatësia dhe rrjeti

Pa llogari ose telemetri; pa kërkesa rrjeti si parazgjedhje. Vetëm nëse nis shprehimisht "Lojë me dy lojtarë" hapet një lidhje e drejtpërdrejtë WebRTC me kundërshtarin (sinjalizim i kopjuar manualisht; STUN publik vetëm me pëlqim të shprehur). CSP i rreptë (`default-src 'none'`, skripti i lejuar vetëm me hash SHA-256, `worker-src blob:`, pa `connect-src`). `localStorage` (në try/catch) vetëm për gjuhën, cilësimet, problemet e zgjidhura, statistikat lokale dhe ruajtjen automatike të një loje të vetme të papërfunduar (`go-fara-frontiere.save.v1`: cilësimet, lëvizjet, ngjyra jote dhe fara; jo për Go Fantazmë (Phantom Go) ose lojëra me orë; fshihet në fund të lojës ose me "Fshi ruajtjen"). Lidhjet Buy Me a Coffee në fund hapen vetëm me klikim (`rel=noopener`).

## Kufizime dhe paralajmërime

- Rregullat (komi, ko, vetëvrasja, seki, pikëzimi, handikapi) u kontrolluan në auditim kundrejt Wikipedia "Rules of Go"/"Komi", tekstit AGA të vitit 1991 (British Go Association) dhe rregullave japoneze të vitit 1989 (CMU); rezultuan korrigjime (gurët e kalimit AGA, komi në lojërat me handikap). Rregullat zyrtare kineze dhe Nihon Ki-in 2003 nuk u lexuan dot plotësisht (⚠).
- "Seed" (Farë) e riprodhon lojën vetëm nëse IA nuk ndalohet nga kufiri i kohës (iteracionet mund të ndryshojnë me shpejtësinë e makinës).
- Seki: pikat me liri të përbashkëta janë neutrale, por sytë brenda një seki nuk zbulohen; ko e thjeshtë pa "pa rezultat" në rregullat japoneze; kufi sigurie në 4·n² lëvizje (barazim).
- Vlerësimi i territorit dhe sugjerimi i gurëve të vdekur janë statistikorë dhe mund të jenë të gabuar.
- Go Fantazmë (Phantom Go) është i përafruar (IA nuk ka informacion për gurët e tu të fshehur; mund të provojë pika të zëna).
- IA është e dobët në 19×19; nuk është lojtar i nivelit të klubit.
- Variantet "vetëm në atlas" nuk janë të zbatuara.
- Lojë me dy lojtarë: pa orë/IA/zhbërje, pa rifillim pas ringarkimit; SGF dhe kapjet nuk sinkronizohen veçmas. Analizuesi dhe simulimet e turneut përdorin iteracione të reduktuara dhe janë të përafërta.

## Burimet

Sensei's Library (rregullat japoneze, rregullat kineze, rregullat AGA, rregullat Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · rregullat Tromp–Taylor · American Go Association · specifikimi SGF FF[4] · D. B. Benson (1976, jeta pa kushte) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Pjesërisht kontrolluar online në auditim (shih raportin e auditimit).

## Ekzekutimi lokalisht

Shkarko `index.html` dhe hape në një shfletues; funksionon pa internet.

## Historiku / Changelog

### 1.2.9 — 2026-10-23

- Korrigjim: versioni i shfaqur në fund ishte i vjetruar (1.2.6); hash-et CSP u rillogaritën.

### 1.2.8 — 2026-10-23

- Ruajtja: çelësat tani mbajnë parashtesën e aplikacionit (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); të dhënat ekzistuese migrohen automatikisht gjatë nisjes nga çelësat e vjetër (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), dhe kopjet rezervë të vjetra `.fff.json` ende importohen (fff-kit 1.2.0).
- Dialogët: kutitë origjinale `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të aksesueshëm e të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtin sjellje (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600,000 iteracione, mbrojtje kundër clickjacking.

### 1.2.4 — 2026-10-22

zëvendësimi i një loje në vazhdim (nga atlasi, nga një regjistrim SGF, ose kur nis një lojë online) kërkon konfirmim në dialogun inline të kit-it (përkthyer në 8 gjuhë) në vend të `window.confirm()` bllokues; fokus i dukshëm i tastierës; objektiva të kutive të zgjedhjes prej të paktën 24 px; testi `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Lidhja "Kapërce" dhe llojet e dërrasave në atlasin e varianteve (toroidal, gjashtëkëndësh) janë përkthyer; rreshti i burimit të NoGo nuk përzien më rumanishten dhe anglishten; emri dhe përshkrimi në panelin e transparencës (fff-info) dhe në meta përshkrimin tani ndjekin gjuhën e ndërfaqes dhe përditësohen kur ajo ndryshon.

### 1.2.2 — 2026-10-22
- Korrigjim përkthimi: referenca e burimit të Rengo nuk përmban më tekst rumanisht.

### 1.2.1 — 2026-10-19
- Të gjitha tekstet e gjata (Rreth, 6 mësime, 18 emra tsume, tekstet e niveleve, shënimi për komi, fletët e atlasit) u përkthyen në fr, it, es, pt, de, hu; shënimi "tekst në anglisht" nuk shfaqet më. Përkthime makinerike, jo të verifikuara nga folës amtarë.

### 14 tetor 2026 — versioni 1.1.0
- Lojë me dy lojtarë përmes FFF.p2p (lockstep), analizues lokal, sfida e përditshme, "pse nuk mund të luaj?", lojë me tastierë me njoftime audio, turne lokal Elo; gjuha hungareze (e pjesshme); kit-i FFF (`core,label,bundle,qr,p2p,tts`); testet `tests/fff-r8.test.mjs`. Pa regresione të rregullave (motori i lojës i pandryshuar).

### 12 tetor 2026 — versioni 1.0.0
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (kalimi i tretë)
- Shënimi për komi në lojërat me handikap (RO/EN): AGA "h−0.5" dhe "0.5 + (h−1)" janë e njëjta vlerë, tani formuluar kështu (më parë dukej sikur kishte dy formula). CSP: hash i rillogaritur.

### 11 tetor 2026 (kalimi i dytë)
- Ruajtje automatike e lojës në vazhdim me "Vazhdo lojën" (validim i rreptë + riluajtje, tekst i ri në të 7 gjuhët); një buton "Ndihmë" që propozon një lëvizje me motorin lokal MCTS; CSP: hash i rillogaritur.

### 11 tetor 2026
- Aksesueshmëria: shiriti i skedave është mbështjellë në një pikë referimi `<nav>`, miniaplikacioni i mbështetjes ka një rol pike referimi; axe-core raporton 0 shkelje në 1280 dhe 360 px.
- U rregullua HTML-ja: u hoq një `</body></html>` i dyfishtë në fund të skedarit; hash-i CSP i skriptit u rillogarit (verifikuar me CSP aktive, pa anashkalim).
- Licenca: shënimi "licenca e padeklaruar" në aplikacion u zëvendësua me licencën MIT, në përputhje me skedarin `LICENSE`.

## Licenca

MIT — shih skedarin `LICENSE`

## Autori

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Përmbledhje

Go offline në një skedar të vetëm (Baduk/Weiqi/Igo): 5×5–19×19, rregulla japoneze/kineze/AGA/Tromp–Taylor (⚠ përafrime të dokumentuara), handikap 2–9, IA MCTS (5 nivele, Web Worker), dy lojtarë, Rengo 2v2, Atari-Go/Ponnuki-Go, NoGo, Go Fantazmë (Phantom Go) ⚠, orë byo-yomi, 6 mësime interaktive, 12 probleme tsume të konfirmuara nga një zgjidhës me forcë brutale, import/eksport SGF me analizues të rreptë. Ndërfaqja në 8 gjuhë (6 të përkthyera makinerikisht, të paverifikuara), edhe tekstet e gjata të përkthyera. E re në 1.1.0: dy lojtarë përmes WebRTC me sinjalizim manual/QR (pa server, lockstep), analizues lokal MCTS me farë fikse dhe rishikim loje, sfidë e përditshme me farë nga data, shpjegime "pse nuk mund të luaj?", lojë me tastierë me njoftime të folura, turne lokal Elo. Motori u testua kundrejt një reference të pavarur flood-fill në 100,000 pozicione të rastësishme, 500 lojëra IA-kundër-IA në 9×9 dhe 100 në 13×13 pa lëvizje të paligjshme. Pa rrjet, pa telemetri. Licenca: MIT (shih LICENSE).
