# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis; recensio die 27 Octobris 2026 applicata (vide CHANGELOG.md); ludus localis multorum lusorum unitus **destinatur**, nondum perfectus est · **Sine rete:** plenum (nullae petitiones ad rete)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) in uno plano HTML sine rete: tabula 5×5–19×19, quattuor systemata regularum, adversarius AI (MCTS), 12 variantes lusibiles, lectiones, problemata tsume a solutore comprobata, et SGF.

**Applicatio viva:** https://chiuta.github.io/Go-fara-frontiere/

![Imago screenshot](screenshot.en.png)

## Quid sit

Atlas (18 paginae: origo, regulae, approximationes ⚠, fontes) et ludus Go verus contra adversarium AI localem (quaestio arboris Monte-Carlo, non LLM, non rete neuralis). Machina regularum ab interfacie separata est et in Node probata. Nullae petitiones ad rete.

## Facultates (in codice et probationibus comprobatae)

- **Tabulae:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, coordinatae, lapides magni in SVG scalabili; signa: ultimus motus, ko, territorium aestimatum; praevisio super cursore.
- **Regulae in codice:** captura per libertates catenae; suicidium vetitum (Iaponicae, Sinicae, AGA) aut permissum (Tromp–Taylor / propriae); ko simplex, superko positionale (PSK) et superko situationale (SSK).
- **Systemata regularum:** Iaponicum (territorium + captivi, komi 6.5, ⚠), Sinicum (area, 7.5, ⚠), AGA (area; lapides passus ad parilitatem tantum numerantur, areae NON adduntur, 7.5, ⚠), Tromp–Taylor (formale, computatio automatica, sine signatione lapidum mortuorum, 7.5), proprium. Komi mutabile; cum handicap: Iaponicum/TT 0.5, AGA 0.5+(h−1), Sinicum h.
- **Handicap 2–9** cum positionibus normalibus in 9×9, 13×13, 19×19.
- **Finis ludi:** duo passus → signatio lapidum mortuorum (clic in coetum) cum suggestione automatica ab AI (cum confirmatione) → computatio particularis (lapides, territorium, captivi, komi, puncta neutra).
- **Modi:** contra AI (colorem eligis, aut fortuitum), duo lusores in eodem schermo, Rengo 2-contra-2 (socius et adversarii possunt esse AI), Phantom Go ⚠ contra AI.
- **AI:** MCTS (UCT + RAVE) cum simulationibus levibus (captiones/effugia ab atari, formae 3×3, oculos suos non implet, vitat self-atari), 5 gradus cum iterationibus et tempore configurabilibus, bottonus «Siste / minus cogita», in Web Worker (ex Blob) currit et, si id non permittitur, in filo principali in frustis ~20 ms.
- **Variantes lusibiles atlantis:** Atari-Go (Capture Go / Ponnuki-Go: prima captura; optione metae 5 aut 10 lapidum), Go in tabula parva (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi cum horologio operante (tempus principale + periodi).
- **Indicium** (💡, in ludis cum lapidibus visibilibus): AI localis motum tibi proponit (quaestio Monte-Carlo, indicativa), ostensum ut motus confirmandus aut recusandus.
- **Salvatio automatica:** ludus imperfectus localiter post quemque motum servatur; in apertura proxima, tabula «Ludere» offert «Continuare ludum» aut «Delere servatum» (per repetitionem comprobatum; servata corrupta reiciuntur).
- **Lectiones interactivae** (6): lapides, libertates, captura, ko, duo oculi, seki.
- **18 problemata tsume-go**, quodque cum solutione a solutore vi bruta confirmata (vide «Quid solutor praestet»); responsio recta/falsa cum responso defensoris; «Ostende solutionem» gradatim.
- **6 problemata tsumego nova** (nunc 18), omnia cum solutore in applicatione comprobata: solutio = motus vincentes in profunditate minima, stabilis in profunditate+2, omnis motus falsus refutatus (`tests/tsume-verify.test.mjs`, 92 probationes). Nomina sunt RO/EN; aliae linguae sunt translationes machinales.
- **Gradus AI veri sunt (simulatione comprobati)**: `tests/niveluri-sim.test.mjs` ludit 50 ludos AI-contra-AI pro quaque comparatione (9×9, komi 7.5, regulae Tromp–Taylor, 2 motus initiales fortuiti, colores alternantes): gradus 2 (100 iterationes) vincit gradum 1 (0 iterationes) 50–0 (z=7.07); gradus 3 (500) vincit gradum 1 50–0 (z=7.07); gradus 3 vincit gradum 2 45–5 (z=5.66). Gradus 4 et 5 non simulati sunt (nimis lenti); eventus ad 9×9 solum pertinet.
- **SGF:** exportatio (cum motibus, handicap, komi, eventu); importatio et repetitio cum analysatore stricto (FF[4], linea principalis tantum, limites: 2 MB, 30,000 nodi, profunditas 256; nihil exsequitur); «Continuare ludum hinc».
- **Interfacies:** tabula clavium tota (sagittae + Enter, P = passus, U = retractatio), modus «confirma motum» (praedefinitus in schermis tactilibus), zoom 1×/1.6×/2.2× in mobili, 390 px sine volutatione horizontali; retractatio tantum contra AI aut cum confirmatione; nulli soni.
- **Interfacies et contenta in 8 linguis** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU machinaliter translata sunt, a locutoribus nativis non comprobata) cum detectione automatica; textus longi (atlas, 6 lectiones interactivae, nomina problematum tsume, «De applicatione», nota de komi) in omnes linguas quoque translati sunt. Immutata relicta: campus «fontes» paginarum atlantis (citationes, nomina propria) et nomen artisticum «Ecoul Stringurilor». Paritas clavium scripto probatur. Terminologia Go (e.g. hu «felület» pro computatione areae) recensionem a lusore nativo meretur.
- **Fortuitas:** `crypto.getRandomValues` cum sampling reiectionis (color fortuitus, semina AI); optio «Seed» pro ludis reproducibilibus.
- **Accessibilitas:** aria-live, focus visibilis, areae tactiles ≥ 44 px (mensurata), contrastus ≥ 4.5:1 (mensuratus), `prefers-reduced-motion`, `<noscript>`, `lang` dynamicum.

## Facultates novae (1.1.0)

Omnes aperiuntur ex bottono «Mensa ludi» (ludi duorum lusorum, analysis, provocatio cotidiana, torneamentum, accessibilitas). Nullus servator est, et nullae petitiones ad rete praeter infra dictas adduntur.

- **Ludus duorum lusorum per FFF.p2p** (WebRTC, signalizatio manualis per textum aut codicem QR, sine servatore). Hospes auctoritativus est; hospes invitatus tantum motus numeratos ab hospite redditos applicat (lockstep, cum checksum positionis). Motus, passus, cessio, signatio lapidum mortuorum et confirmatio computationis synchronizantur; remissio/ludus novus proponuntur et accipiuntur. Limites: nullum horologium, nulla AI, nulla retractatio motus in ludo online, nulla continuatio post paginam recarcatam. Adresse IP adversario visibilis est; NAT symmetricum STUN/TURN requirere potest (STUN publicum optionale, tantum cum consensu explicito in dialogo).
- **Analysator localis**: probabilitas victoriae et aestimatio computationis cum MCTS semine fixo (800/500/250 iterationes pro magnitudine tabulae), ergo idem eventus pro eadem positione; «Recensio» ludi currentis cum graphico et motibus qui aestimationem ≥ 20 punctis mutant. Aestimatio statistica est, non machina gradus professionalis.
- **Provocatio cotidiana**: tabula 9×9 cum lapidibus ex data calendarii positis (eadem omnibus eodem die), plus problema tsume diei ex 18 exstantibus; series dierum continuorum localiter servata. Nullum rete.
- **«Cur non possum movere?»**: omnis motus illicitus explicationem accipit (punctum occupatum, ko cum motu prohibito, superko cum numero motus, suicidium cum magnitudine catenae, NoGo, etc.), etiam lectoribus schermi nuntiatam; bottonus dedicatus et clavis `?`.
- **Nuntii tabulae clavium et soni**: cursor in tabula cum sagittis, Enter/Space ad ludendum, `W` (status), `C` (coordinatae), `L` (ultimus motus), `S` (computatio); regio aria-live et, optione, vox (Web Speech, localis) per modulum `tts` kitii.
- **Torneamentum Elo locale**: tu + adversarii AI (Elo 500 + 200·gradus), round-robin domi et foris, tabula ordinis ex eventibus recomputata; ludi AI-contra-AI simulantur in 5×5/7×7/9×9 cum iterationibus reductis (Tromp–Taylor); ordo Elo relativus et indicativus est.
- **Kit FFF** applicatum: `core, label, bundle, qr, p2p, tts` (fenestra perspicuitatis, `app.json`). CSP manet `default-src 'none'`; tantum hashes scriptorum recomputati sunt.

## Variantes

| Nomen | Lusibile? | ⚠ Approximationes |
|---|---|---|
| Go (classicum), 9×9 / 13×13 / 19×19 | ita | — |
| Regulae Iaponicae (territorium) | ita | ⚠ seki: oculi intra seki non detegentur; ko simplex (sine «nullo eventu»); nullae regulae arbitrationis |
| Regulae Sinicae (area) | ita | ⚠ superko positionale loco regulae repetitionis officialis; komi 7.5 (valor modernus) |
| Regulae AGA | ita | ⚠ in audito cum textu AGA anni 1991 comprobatae; situationale electum pro repetitione; nulla arbitratio |
| Tromp–Taylor | ita | — (formale; suicidium permissum, computatio automatica) |
| Go in tabula parva (5×5, 7×7) | ita | — |
| Handicap 2–9 | ita | ⚠ positiones traditionales tantum in 19×19; in 9×9/13×13 extrapolatae (in audito comprobatae) |
| Atari-Go / Capture Go / Ponnuki-Go (meta 1, 5 aut 10) | ita | — |
| NoGo | ita | — (qui nullum motum legitimum amplius habet, perdit) |
| Rengo 2-contra-2 | ita | — (lusores manipuli alternant; AI pro sedibus liberis) |
| Phantom Go | ita | ⚠ AI lapides tuos occultos ignorat et puncta occupata temptare potest; computatio areae; nulla exportatio SGF durante ludo |
| Byo-yomi | ita | — (horologium cum periodis; tempore excesso perdis) |
| Pair Go, toroidale, hexagonale, trium lusorum, Ing, Nova Zelandia | atlas tantum | — |

## Quid solutor tsume praestet

Pro quoque problemate, quaestio alpha-beta cum tabula transpositionis, in area parva ostensa, confirmavit primum motum indicatum lusori permittere metam cogere (coetus propositus captus, aut sine condicione vivus secundum algorithmum Benson) in D semimotibus ad summum contra QUAMLIBET defensionem, passu incluso; copia motuum vincentium etiam in D+2 comprobata est. Non praestat: ko, seki aut «vivus in seki» pro successu non numerantur; tantum ko simplex; area isolata est (muri quadrato signati perpetui sunt); unicitatem in toto ludo non asserit. Duodecim problemata sunt: 6 formae spatii oculorum (3 in linea, 3 flexae, 4 T, 4 quadratum, 5 obesa, 5 crux) ad necandum, 4 ad vivificandum, et 2 captiones parvae quaestione inventae. Copia tesuji ditior (snapback, scala, rete) non inclusa est: problemata quae solutor confirmat et simul naturalia sunt non inveni.

## Manuale usoris

1. Tabula «Ludere»: elige variantem, tabulam, systema regularum, modum et gradum AI; «Incipe ludum». (Aut ex «Atlas» → «▶ Ludere» pro praeparatione.)
2. Move per clic/tactum (in mobili motum confirmas) aut cum tabula clavium: sagittae = cursor, Enter = lapidem pone, P = passus, U = retractatio.
3. Bottonus «Aestima territorium» aestimationem statisticam ostendit; «Siste / minus cogita» cogitationem AI abbreviat.
4. Post duos passus lapides mortuos signas: clic in coetum (aut «Suggere automatice»), deinde «Confirma computationem». In Tromp–Taylor computatio automatica est.
5. «Exporta SGF» ludum deponit; tabula «SGF» fasciculum aut textum insertum onerat et repetit.
6. «Lectiones» et «Problemata» responsum immediatum habent; progressus localiter servatur (si navigatrum permittit).

## Gradus AI (descriptio sincera)

LLM non est et rete neurali caret. MCTS cum simulationibus levibus: ~7,700 simulationes/s in 9×9 et ~1,600/s in 19×19 in Node (machina probationis); in navigatro variat. Gradus 1–5 significant 0 / 100 / 500 / 2,500 / 10,000 iterationes (cum limite temporis). Mensurata in 9×9, komi 7.5, regulis Sinicis, coloribus alternantibus (`tests/match.js`, `tests/vs_random.js`):

| Certamen (9×9, komi 7.5, colores alternantes) | Eventus | Ludi |
|---|---|---|
| Gradus 1 (heuristicus, 0 iterationes) contra fortuitum | 34–6 (85%) | 40 |
| Gradus 2 (100 iterationes) contra fortuitum | 100–0 (100%) | 100 |
| Gradus 3 (500 iterationes) contra fortuitum | 40–0 (100%) | 40 |
| Gradus 2 contra gradum 1 | 40–0 | 40 |
| Gradus 3 contra gradum 2 | 31–9 (78%) | 40 |
| Gradus 4 (2,500) contra gradum 3 | 21–9 (70%) | 30 |
| Gradus 5 (10,000) contra gradum 4 | 15–5 (75%) | 20 |

Cum 20–40 ludis, intervallum confidentiae (95%) est ordinis ±15–20 punctorum percentualium pro seriebus cum ≤ 40 ludis; differentiae inter gradus veras sunt, sed valores exacti non. Certamina sunt AI contra AI (eadem machina), ergo differentiae virium inter gradus probabiliter supra hominum aestimantur.

Gradus NON mensuratur (in ambitu aedificationis nulla machina aestimata nec lusores humani referentiae sunt); quaevis aequivalentia kyu coniectura esset, ergo nulla asseritur. Gradus 1–2 sunt pro prorsus novicis. In 19×19 multo debilior et lentior est. AI non fallit: tabulam, historiam motuum et regulas tantum accipit; in Phantom Go cum lapidibus suis et revelatis tantum ludit.

## Probationes (circuitus 8)

`tests/fff-r8.test.mjs` (Playwright, rete interclusum, `node tests/fff-r8.test.mjs`): 10 sectiones, 120 probationes, 0 defectus — P2P inter duas paginas (loopback), analysator deterministicus, provocatio cotidiana data determinata, explicationes motuum illicitorum, tabula clavium, torneamentum Elo, axe-core cum 0 violationibus (dialogis et fenestra kitii inclusis), 0 `pageerror`/violationes CSP, nullum superfluxum horizontale in 360×740 et 1280×800. Applicatio tantum thema obscurum habet, ergo contrastus in uno themate probatur.

## Probationes priores (extra fasciculum)

Exsequere ex `scratchpad/new/games_work/Go-fara-frontiere/` (extra fasciculum):

- `node tests/run.js` — 158 probationes, 0 defectus: dispositiones classicae (scala et snapback quaestione inventa et cum exsecutione referentiae repetita, ko, seki, suicidium, captura ante suicidium), superko, computatio Iaponica contra Sinicam in positionibus cum eventu manu computato (identitas computationis: differentia areae minus differentia territorii = lapides a Nigro positi minus lapides ab Albo positi, secundum Sensei's Library), handicap, horologium byo-yomi, SGF (circuitus in 600 ludis generatis; reiectio fasciculorum nimis magnorum, nimis profunde nidatorum, cum valoribus ingentibus aut malformatorum).
- Comparatio cum exsecutione referentiae independenti (flood-fill vi bruta): 100,000 positiones fortuitae in 588 ludis, 602,976 probationes legitimitatis, 0 divergentiae (in `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 ludi AI-contra-AI in 9×9 (52,291 motus), quisque motus a referentia validatus: 0 motus illicitus, 0 invariantes violatae. `node tests/fuzz.js 13 100` — 100 ludi in 13×13 (20,839 motus): 0 illicitus. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 illicitus.
- `node tests/vs_random.js 100 100` — MCTS cum 100 iterationibus lusorem fortuitum vincit 100–0 in 9×9 (requisitum ≥ 95%).
- `node tests/tsume_verify.js` — 18 problemata iterum solvit: solutio servata, profunditas minima, stabilitas in D+2, refutatio omnis motus falsi.
- `node tests/i18n-parity.js` — 254 claves × 7 linguae, loca tenentia identica, omnes claves in codice usae exstant. `node tests/rng.js` (uniformitas `secureInt`, semen reproducibile), `node tests/contrast.js` (≥ 4.5:1), `node tests/stamp_overflow.js` (regressio pro errore in ludis longis invento: superfluxus numeratoris Int32 in flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 probationes UI, 0 defectus — tabula clavium, retractatio, mutatio linguae, exportatio/importatio SGF, SGF invalidum reiectum, omnium 12 problematum per UI solutio, ludus 5×5 completus per signationem et computationem, omnes 12 praeparationes lusibiles, aestimatio territorii, horologium byo-yomi, mobile 390 px (nulla volutatio horizontalis, areae ≥ 44 px, confirmatio motus), `localStorage` interclusum, nullus Worker (fallback), 0 petitiones ad rete, 0 errores consolae.

## Secretum et rete

Nullus ratio nec telemetria; nullae petitiones ad rete praedefinite. Tantum si «Ludum duorum lusorum» explicite incipis, nexus WebRTC directus cum adversario aperitur (signalizatio manu transcripta; STUN publicum tantum cum consensu explicito). CSP stricta (`default-src 'none'`, scriptum tantum per hash SHA-256 permissum, `worker-src blob:`, nullum `connect-src`). `localStorage` (in try/catch) tantum pro lingua, optionibus, problematibus solutis, statisticis localibus et salvatione automatica unius ludi imperfecti (`go-fara-frontiere.save.v1`: optiones, motus, color tuus et semen; non pro Phantom Go nec ludis cum horologio; delentur in fine ludi aut cum «Delere servatum»). Nexus Buy Me a Coffee in pede paginae tantum in clic aperiuntur (`rel=noopener`).

## Limites et monita

- Regulae (komi, ko, suicidium, seki, computatio, handicap) in audito cum Wikipedia «Rules of Go»/«Komi», textu AGA anni 1991 (British Go Association) et regulis Iaponicis anni 1989 (CMU) comprobatae sunt; correctiones secutae sunt (lapides passus AGA, komi in ludis handicap). Regulae Sinicae officiales et Nihon Ki-in 2003 totae legi non potuerunt (⚠).
- «Seed» ludum reproducit tantum si AI limite temporis non sistitur (iterationes cum celeritate machinae variare possunt).
- Seki: puncta cum libertatibus communibus neutra sunt, sed oculi intra seki non detegentur; ko simplex sine «nullo eventu» in regulis Iaponicis; limes securitatis in 4·n² motibus (remissio).
- Aestimatio territorii et suggestio lapidum mortuorum statisticae sunt et errare possunt.
- Phantom Go approximatum est (AI nullam notitiam de lapidibus tuis occultis habet; puncta occupata temptare potest).
- AI in 19×19 debilis est; lusor gradus clubii non est.
- Variantes «atlas tantum» non perfectae sunt.
- Ludus duorum lusorum: nullum horologium/AI/retractatio, nulla continuatio post recarcationem; SGF et captiones separatim non synchronizantur. Analysator et simulationes torneamenti iterationibus reductis utuntur et approximatae sunt.

## Fontes

Sensei's Library (Iaponicae regulae, Sinicae regulae, regulae AGA, regulae Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · regulae Tromp–Taylor · American Go Association · specificatio SGF FF[4] · D. B. Benson (1976, vita sine condicione) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Partim in audito online comprobata (vide relationem auditus).

## Localiter exsequi

Depone `index.html` et in navigatro aperi; sine interrete operatur.

## Historia / Changelog

### 1.2.9 — 2026-10-23

- Correctio: versio in pede ostensa obsoleta erat (1.2.6); hashes CSP recomputati.

### 1.2.8 — 2026-10-23

- Repositorium: claves nunc praefixum applicationis gerunt (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); data exstantia in initio automatice ex clavi/clavibus veteribus migrantur (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), et exemplaria `.fff.json` antiquiora adhuc importantur (fff-kit 1.2.0).
- Dialogi: capsae nativae `alert`/`confirm`/`prompt` dialogis `FFF.dialog` accessibilibus, translatis (tabula clavium, captura foci, Escape) cum eodem comportamento substitutae sunt (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: areae tactiles et magnitudo textus minima. Areae tactiles/textus in applicatione correcti.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600,000 iterationibus, protectio contra clickjacking.

### 1.2.4 — 2026-10-22

substitutio ludi in cursu (ex atlante, ex tabulario SGF, aut cum ludus online incipitur) confirmationem petit in dialogo inline kitii (in 8 linguas translato) loco `window.confirm()` impedientis; focus tabulae clavium visibilis; areae checkbox saltem 24 px; probatio `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Nexus «Transili» et genera tabularum in atlante variantium (toroidale, hexagonale) translata sunt; linea fontis NoGo non iam Romanice et Anglice miscet; nomen et descriptio in tabula perspicuitatis (fff-info) et in meta descriptione nunc linguam interfaciei sequuntur et cum ea mutatur.

### 1.2.2 — 2026-10-22
- Correctio translationis: referentia fontis Rengo non iam textum Romanicum continet.

### 1.2.1 — 2026-10-19
- Omnes textus longi (De applicatione, 6 lectiones, 18 nomina tsume, textus graduum, nota komi, paginae atlantis) in fr, it, es, pt, de, hu translati sunt; nota «textus Anglice» non iam apparet. Translationes machinales, a locutoribus nativis non comprobatae.

### 14 Octobris 2026 — versio 1.1.0
- Ludus duorum lusorum per FFF.p2p (lockstep), analysator localis, provocatio cotidiana, «cur non possum movere?», ludus cum tabula clavium et nuntiis sonoris, torneamentum Elo locale; lingua Hungarica (partialis); kit FFF (`core,label,bundle,qr,p2p,tts`); probationes `tests/fff-r8.test.mjs`. Nullae regressiones regularum (machina ludi immutata).

### 12 Octobris 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertius transitus)
- Nota de komi in ludis handicap (RO/EN): AGA «h−0.5» et «0.5 + (h−1)» idem valor sunt, nunc ita expressi (antea videbatur duas formulas esse). CSP: hash recomputatus.

### 11 Octobris 2026 (secundus transitus)
- Salvatio automatica ludi in cursu cum «Continuare ludum» (validatio stricta + repetitio, textus novus in omnibus 7 linguis); bottonus «Indicium» qui motum cum machina MCTS locali proponit; CSP: hash recomputatus.

### 11 Octobris 2026
- Accessibilitas: tabula tabularum in `<nav>` landmark involuta est, widget auxilii partem landmark habet; axe-core 0 violationes in 1280 et 360 px refert.
- HTML correctum: `</body></html>` duplicatum in fine fasciculi remotum; hash CSP scripti recomputatus (cum CSP activa comprobatum, nulla praetermissio).
- Licentia: nota «licentia non declarata» in applicatione licentia MIT substituta est, conformiter fasciculo `LICENSE`.

## Licentia

MIT — vide fasciculum `LICENSE`

## Auctor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Summarium

Go (Baduk/Weiqi/Igo) in uno plano sine rete: 5×5–19×19, regulae Iaponicae/Sinicae/AGA/Tromp–Taylor (⚠ approximationes documentatae), handicap 2–9, AI MCTS (5 gradus, Web Worker), duo lusores, Rengo 2v2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, horologium byo-yomi, 6 lectiones interactivae, 12 problemata tsume a solutore vi bruta confirmata, importatio/exportatio SGF cum analysatore stricto. UI in 8 linguis (6 machinaliter translatae, non comprobatae), textus longi quoque translati. Novum in 1.1.0: ludus duorum lusorum per WebRTC cum signalizatione manuali/QR (sine servatore, lockstep), analysator MCTS localis semine fixo et recensio ludi, provocatio cotidiana ex data seminata, explicationes «cur non possum movere?», ludus cum tabula clavium et nuntiis dictis, torneamentum Elo locale. Machina cum exsecutione referentiae independenti flood-fill in 100,000 positionibus fortuitis probata, 500 ludi AI-contra-AI in 9×9 et 100 in 13×13 sine motibus illicitis. Nullum rete, nulla telemetria. Licentia: MIT (vide LICENSE).
