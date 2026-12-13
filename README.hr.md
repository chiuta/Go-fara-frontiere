# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna; pregled od 2026-10-27 primijenjen (vidi CHANGELOG.md); objedinjeni lokalni multiplayer je **planiran**, još nije implementiran · **Offline:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) u jednoj offline HTML datoteci: ploča 5×5–19×19, četiri skupa pravila, računalni protivnik (MCTS), 12 igrivih varijanti, lekcije, tsume zadaci provjereni rješavačem i SGF.

**Aplikacija uživo:** https://chiuta.github.io/Go-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

## Što je to

Atlas (18 listova: podrijetlo, pravila, aproksimacije ⚠, izvori) i prava igra Go protiv lokalnog računalnog protivnika (Monte Carlo pretraživanje stabla, nije LLM, nije neuronska mreža). Mehanizam pravila odvojen je od sučelja i testiran u Nodeu. Bez mrežnih zahtjeva.

## Značajke (provjerene u kodu i testovima)

- **Ploče:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinate, veliki kamenovi u skalabilnom SVG-u; oznake: posljednji potez, ko, procijenjeni teritorij; pregled pri prelasku mišem.
- **Pravila u kodu:** zarobljavanje prema slobodama lanca; samoubojstvo zabranjeno (japanska, kineska, AGA) ili dopušteno (Tromp–Taylor / prilagođeno); jednostavni ko, pozicijski superko (PSK) i situacijski superko (SSK).
- **Skupovi pravila:** japanski (teritorij + zarobljenici, komi 6,5, ⚠), kineski (površina, 7,5, ⚠), AGA (površina; pas-kamenovi računaju se samo za paritet, NE dodaju se rezultatu površine, 7,5, ⚠), Tromp–Taylor (formalni, automatsko bodovanje, bez označavanja mrtvih kamenova, 7,5), prilagođeni. Komi se može uređivati; s hendikepom: japanski/TT 0,5, AGA 0,5+(h−1), kineski h.
- **Hendikep 2–9** sa standardnim pozicijama na 9×9, 13×13, 19×19.
- **Kraj igre:** dva pasa → označavanje mrtvih kamenova (klik na skupinu) s automatskim prijedlogom računala (uz potvrdu) → detaljan rezultat (kamenovi, teritorij, zarobljenici, komi, neutralne točke).
- **Načini:** protiv računala (boju birate sami ili nasumično), dva igrača na istom zaslonu, Rengo 2 protiv 2 (partner i protivnici mogu biti računalo), Phantom Go ⚠ protiv računala.
- **Računalo:** MCTS (UCT + RAVE) s laganim playoutima (zarobljavanja/bijegovi iz atarija, uzorci 3×3, ne popunjava vlastita oka, izbjegava self-atari), 5 razina s podesivim brojem iteracija i vremenom, gumb „Stop / manje razmišljaj“, radi u Web Workeru (iz Bloba), a ako to nije dopušteno, u glavnoj niti u odsječcima od ~20 ms.
- **Igrive varijante iz atlasa:** Atari-Go (Capture Go / Ponnuki-Go: prvo zarobljavanje; po želji cilj od 5 ili 10 kamenova), Go na maloj ploči (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi s ispravnim satom (osnovno vrijeme + periode).
- **Savjet** (💡, u igrama s vidljivim kamenovima): lokalno računalo predlaže potez (Monte Carlo pretraživanje, orijentacijski), prikazan kao potez za potvrdu ili otkazivanje.
- **Automatsko spremanje:** nedovršena igra sprema se lokalno nakon svakog poteza; pri sljedećem otvaranju kartica „Igraj“ nudi „Nastavi igru“ ili „Izbriši spremljeno“ (provjereno ponovnim odigravanjem; oštećena spremanja se odbijaju).
- **Interaktivne lekcije** (6): kamenovi, slobode, zarobljavanje, ko, dva oka, seki.
- **18 tsume-go zadataka**, svaki s rješenjem potvrđenim rješavačem grubom silom (vidi „Što rješavač tsumea jamči“); povratna informacija točno/netočno s odgovorom branitelja; „Prikaži rješenje“ korak po korak.
- **6 novih tsumego zadataka** (sada 18), svi provjereni rješavačem u aplikaciji: rješenje = pobjednički potezi na minimalnoj dubini, stabilno na dubini+2, svaki pogrešan potez opovrgnut (`tests/tsume-verify.test.mjs`, 92 provjere). Nazivi su RO/EN; ostali jezici su strojni prijevodi.
- **Razine računala su stvarne (provjereno simulacijom)**: `tests/niveluri-sim.test.mjs` igra 50 partija računalo protiv računala za svaki par (9×9, komi 7,5, pravila Tromp–Taylor, 2 nasumična otvaraća poteza, naizmjenične boje): razina 2 (100 iteracija) pobjeđuje razinu 1 (0 iteracija) 50–0 (z=7,07); razina 3 (500) pobjeđuje razinu 1 50–0 (z=7,07); razina 3 pobjeđuje razinu 2 45–5 (z=5,66). Razine 4 i 5 nisu simulirane (prespore); rezultat vrijedi samo za 9×9.
- **SGF:** izvoz (s potezima, hendikepom, komijem, rezultatom); uvoz i ponovno odigravanje sa strogim parserom (FF[4], samo glavna grana, ograničenja: 2 MB, 30 000 čvorova, dubina 256; ništa se ne izvršava); „Nastavi igru odavde“.
- **Sučelje:** potpuno upravljanje tipkovnicom (strelice + Enter, P = pas, U = poništi), način „potvrdi potez“ (zadano uključen na zaslonima osjetljivima na dodir), povećanje 1×/1,6×/2,2× na mobitelu, 390 px bez vodoravnog pomicanja; poništavanje samo protiv računala ili uz potvrdu; bez zvukova.
- **Sučelje i sadržaj na 8 jezika** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU strojno su prevedeni, nisu provjereni od izvornih govornika) s automatskim prepoznavanjem; dugi tekstovi (atlas, 6 interaktivnih lekcija, nazivi tsume zadataka, „O aplikaciji“, napomena o komiju) prevedeni su također na sve jezike. Ostavljeno kako jest: polje „izvori“ na listovima atlasa (citati, vlastita imena) i umjetničko ime „Ecoul Stringurilor“. Podudarnost ključeva provjerava skripta. Go terminologija (npr. hu „felület“ za bodovanje po površini) zaslužuje pregled izvornog igrača.
- **Slučajnost:** `crypto.getRandomValues` s rejection samplingom (nasumična boja, seedovi računala); opcija „Seed“ za ponovljive igre.
- **Pristupačnost:** aria-live, vidljiv fokus, ciljevi dodira ≥ 44 px (izmjereno), kontrast ≥ 4,5:1 (izmjereno), `prefers-reduced-motion`, `<noscript>`, dinamični `lang`.

## Nove značajke (1.1.0)

Sve se otvaraju iz gumba „Igraći stol“ (igre za dva igrača, analiza, dnevni izazov, turnir, pristupačnost). Nema poslužitelja i ne dodaju se mrežni zahtjevi osim niže navedenih.

- **Igra za dva igrača putem FFF.p2p** (WebRTC, ručna signalizacija tekstom ili QR kodom, bez poslužitelja). Domaćin je mjerodavan; gost primjenjuje samo numerirane poteze koje vrati domaćin (lockstep, s kontrolnim zbrojem pozicije). Potez, pas, predaja, označavanje mrtvih kamenova i potvrda rezultata sinkroniziraju se; neriješeno/nova igra predlažu se i prihvaćaju. Ograničenja: bez sata, bez računala, bez poništavanja poteza u online igri, bez nastavka nakon ponovnog učitavanja stranice. IP adresa vidljiva je protivniku; simetrični NAT može zahtijevati STUN/TURN (javni STUN neobavezan, samo uz izričit pristanak u dijalogu).
- **Lokalni analizator**: vjerojatnost pobjede i procjena rezultata MCTS-om s fiksnim seedom (800/500/250 iteracija ovisno o veličini ploče), dakle isti rezultat za istu poziciju; „Pregled“ trenutačne igre s grafom i potezima koji mijenjaju procjenu za ≥ 20 bodova. To je statistička procjena, a ne mehanizam profesionalne razine.
- **Dnevni izazov**: ploča 9×9 s kamenovima postavljenima prema datumu u kalendaru (ista za sve istog dana), plus tsume zadatak dana iz postojećih 18; niz uzastopnih dana pohranjen lokalno. Bez mreže.
- **„Zašto ne mogu odigrati?“**: svaki nelegalan potez dobiva objašnjenje (zauzeta točka, ko sa zabranjenim potezom, superko s brojem poteza, samoubojstvo s veličinom lanca, NoGo itd.), također najavljeno čitačima zaslona; namjenski gumb i tipka `?`.
- **Tipkovnica i zvučne obavijesti**: kursor na ploči strelicama, Enter/razmaknica za potez, `W` (status), `C` (koordinate), `L` (posljednji potez), `S` (rezultat); aria-live područje i, po želji, glas (Web Speech, lokalno) preko modula `tts` kompleta.
- **Lokalni Elo turnir**: vi + računalni protivnici (Elo 500 + 200·razina), svatko sa svakim kod kuće i u gostima, ljestvica preračunata iz rezultata; partije računalo protiv računala simuliraju se na 5×5/7×7/9×9 sa smanjenim brojem iteracija (Tromp–Taylor); Elo poredak je relativan i orijentacijski.
- **FFF komplet** primijenjen: `core, label, bundle, qr, p2p, tts` (prozor transparentnosti, `app.json`). CSP ostaje `default-src 'none'`; preračunati su samo hashevi skripti.

## Varijante

| Naziv | Igrivo? | ⚠ Aproksimacije |
|---|---|---|
| Go (klasični), 9×9 / 13×13 / 19×19 | da | — |
| Japanska pravila (teritorij) | da | ⚠ seki: oka unutar sekija se ne otkrivaju; jednostavni ko (bez „bez rezultata“); bez arbitražnih pravila |
| Kineska pravila (površina) | da | ⚠ pozicijski superko umjesto službenog pravila ponavljanja; komi 7,5 (moderna vrijednost) |
| AGA pravila | da | ⚠ provjereno pri reviziji prema tekstu AGA iz 1991.; za ponavljanje odabran situacijski; bez arbitraže |
| Tromp–Taylor | da | — (formalno; samoubojstvo dopušteno, automatsko bodovanje) |
| Go na maloj ploči (5×5, 7×7) | da | — |
| Hendikep 2–9 | da | ⚠ tradicionalne pozicije samo na 19×19; na 9×9/13×13 ekstrapolirane (provjereno pri reviziji) |
| Atari-Go / Capture Go / Ponnuki-Go (cilj 1, 5 ili 10) | da | — |
| NoGo | da | — (tko nema nijedan legalan potez, gubi) |
| Rengo 2 protiv 2 | da | — (igrači tima se izmjenjuju; računalo za slobodna mjesta) |
| Phantom Go | da | ⚠ računalo ne zna vaše skrivene kamenove i može pokušati zauzete točke; bodovanje po površini; bez SGF izvoza tijekom igre |
| Byo-yomi | da | — (sat s periodama; gubite zbog prekoračenja vremena) |
| Pair Go, toroidalni, heksagonalni, za tri igrača, Ing, Novi Zeland | samo atlas | — |

## Što rješavač tsumea jamči

Za svaki zadatak alfa-beta pretraživanje s transpozicijskom tablicom, na maloj prikazanoj površini, potvrdilo je da navedeni prvi potez omogućuje igraču da iznudi cilj (zarobljena ciljna skupina ili bezuvjetno živa prema Bensonovu algoritmu) u najviše D polupoteza protiv BILO KOJE obrane, uključujući pas; skup pobjedničkih poteza provjeren je i na D+2. Ne jamči: ko, seki ili „živ u sekiju“ ne računaju se kao uspjeh; samo jednostavni ko; područje je izolirano (zidovi označeni kvadratićem su trajni); ne tvrdi jedinstvenost u cijeloj igri. 12 zadataka su: 6 oblika prostora za oči (3 u nizu, 3 savijena, 4 T, 4 kvadrat, 5 glomazan, 5 križ) za ubijanje, 4 za oživljavanje i 2 mala zarobljavanja pronađena pretraživanjem. Bogatiji skup tesujija (snapback, ljestve, mreža) nije uključen: nisam našao zadatke koje rješavač potvrđuje, a koji su ujedno prirodni.

## Korisnički priručnik

1. Kartica „Igraj“: odaberite varijantu, ploču, skup pravila, način i razinu računala; „Započni igru“. (Ili iz „Atlas“ → „▶ Igraj“ za unaprijed postavljene postavke.)
2. Igrajte klikom/dodirom (na mobitelu potez potvrđujete) ili tipkovnicom: strelice = kursor, Enter = postavi kamen, P = pas, U = poništi.
3. Gumb „Procijeni teritorij“ prikazuje statističku procjenu; „Stop / manje razmišljaj“ skraćuje razmišljanje računala.
4. Nakon dva pasa označavate mrtve kamenove: kliknite na skupinu (ili „Predloži automatski“), zatim „Potvrdi rezultat“. U Tromp–Taylor rezultat je automatski.
5. „Izvezi SGF“ preuzima igru; kartica „SGF“ učitava i ponovno odigrava datoteku ili zalijepljeni tekst.
6. „Lekcije“ i „Zadaci“ imaju trenutnu povratnu informaciju; napredak se čuva lokalno (ako preglednik dopušta).

## Razina računala (iskren opis)

Nije LLM i nema neuronsku mrežu. MCTS s laganim playoutima: ~7 700 playouta/s na 9×9 i ~1 600/s na 19×19 u Nodeu (testno računalo); u pregledniku varira. Razine 1–5 znače 0 / 100 / 500 / 2 500 / 10 000 iteracija (uz vremensko ograničenje). Izmjereno na 9×9, komi 7,5, kineska pravila, naizmjenične boje (`tests/match.js`, `tests/vs_random.js`):

| Susret (9×9, komi 7,5, naizmjenične boje) | Rezultat | Partije |
|---|---|---|
| Razina 1 (heuristika, 0 iteracija) protiv nasumičnog | 34–6 (85 %) | 40 |
| Razina 2 (100 iteracija) protiv nasumičnog | 100–0 (100 %) | 100 |
| Razina 3 (500 iteracija) protiv nasumičnog | 40–0 (100 %) | 40 |
| Razina 2 protiv razine 1 | 40–0 | 40 |
| Razina 3 protiv razine 2 | 31–9 (78 %) | 40 |
| Razina 4 (2 500) protiv razine 3 | 21–9 (70 %) | 30 |
| Razina 5 (10 000) protiv razine 4 | 15–5 (75 %) | 20 |

Uz 20–40 partija interval pouzdanosti (95 %) reda je veličine ±15–20 postotnih bodova za retke s ≤ 40 partija; razlike među razinama su stvarne, ali točne vrijednosti nisu. Susreti su računalo protiv računala (isti mehanizam), pa su razlike u snazi među razinama vjerojatno precijenjene u odnosu na ljude.

Rang NIJE izmjeren (u okruženju izgradnje nema ocijenjenog mehanizma ni referentnih ljudskih igrača); svaki ekvivalent u kyu bio bi nagađanje, pa se nijedan ne tvrdi. Razine 1–2 namijenjene su apsolutnim početnicima. Na 19×19 mnogo je slabije i sporije. Računalo ne vara: prima samo ploču, povijest poteza i pravila; u Phantom Gou igra samo sa svojim i otkrivenim kamenovima.

## Testovi (krug 8)

`tests/fff-r8.test.mjs` (Playwright, mreža blokirana, `node tests/fff-r8.test.mjs`): 10 odjeljaka, 120 provjera, 0 neuspjeha — P2P između dvije stranice (loopback), deterministički analizator, dnevni izazov određen datumom, objašnjenja nelegalnih poteza, tipkovnica, Elo turnir, axe-core s 0 povreda (uključujući dijaloge i prozor kompleta), 0 `pageerror`/povreda CSP-a, bez vodoravnog preljeva pri 360×740 i 1280×800. Aplikacija ima samo tamnu temu, pa se kontrast provjerava u jednoj temi.

## Raniji testovi (izvan paketa)

Pokreću se iz `scratchpad/new/games_work/Go-fara-frontiere/` (izvan paketa):

- `node tests/run.js` — 158 provjera, 0 neuspjeha: klasične konfiguracije (ljestve i snapback pronađeni pretraživanjem i ponovno odigrani referentnom implementacijom, ko, seki, samoubojstvo, zarobljavanje prije samoubojstva), superko, japansko naspram kineskog bodovanja na pozicijama s ručno izračunatim rezultatom (identitet rezultata: razlika površina minus razlika teritorija = kamenovi koje je postavio crni minus kamenovi koje je postavio bijeli, prema Sensei's Library), hendikep, sat byo-yomi, SGF (kružni prolaz na 600 generiranih igara; odbijanje datoteka koje su prevelike, preduboko ugniježđene, s golemim vrijednostima ili neispravne).
- Usporedba s neovisnom referentnom implementacijom (flood-fill grubom silom): 100 000 nasumičnih pozicija u 588 igara, 602 976 provjera legalnosti, 0 odstupanja (u `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 partija računalo protiv računala na 9×9 (52 291 potez), svaki potez potvrđen referencom: 0 nelegalnih poteza, 0 narušenih invarijanti. `node tests/fuzz.js 13 100` — 100 partija na 13×13 (20 839 poteza): 0 nelegalnih. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 nelegalnih.
- `node tests/vs_random.js 100 100` — MCTS sa 100 iteracija pobjeđuje nasumičnog igrača 100–0 na 9×9 (zahtjev ≥ 95 %).
- `node tests/tsume_verify.js` — ponovno rješava 18 zadataka: pohranjeno rješenje, minimalnu dubinu, stabilnost na D+2, opovrgavanje svakog pogrešnog poteza.
- `node tests/i18n-parity.js` — 254 ključa × 7 jezika, identični rezervirani znakovi, svi ključevi korišteni u kodu postoje. `node tests/rng.js` (ujednačenost `secureInt`, ponovljiv seed), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (regresija za pogrešku pronađenu u dugim igrama: prekoračenje Int32 brojača u flood-fillu).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 provjere sučelja, 0 neuspjeha — tipkovnica, poništavanje, promjena jezika, SGF izvoz/uvoz, neispravan SGF odbijen, rješavanje svih 12 zadataka kroz sučelje, cijela igra 5×5 kroz označavanje i bodovanje, svih 12 igrivih predložaka, procjena teritorija, sat byo-yomi, mobitel 390 px (bez vodoravnog pomicanja, ciljevi ≥ 44 px, potvrda poteza), blokiran `localStorage`, bez Workera (rezervno rješenje), 0 mrežnih zahtjeva, 0 pogrešaka u konzoli.

## Privatnost i mreža

Bez računa i telemetrije; zadano bez mrežnih zahtjeva. Samo ako izričito pokrenete „Igru za dva igrača“, otvara se izravna WebRTC veza s protivnikom (signalizacija se kopira ručno; javni STUN samo uz izričit pristanak). Strogi CSP (`default-src 'none'`, skripta dopuštena samo SHA-256 hashem, `worker-src blob:`, bez `connect-src`). `localStorage` (u try/catch) samo za jezik, postavke, riješene zadatke, lokalnu statistiku i automatsko spremanje jedne nedovršene igre (`go-fara-frontiere.save.v1`: postavke, potezi, vaša boja i seed; ne za Phantom Go ni igre sa satom; briše se na kraju igre ili s „Izbriši spremljeno“). Poveznice Buy Me a Coffee u podnožju otvaraju se samo klikom (`rel=noopener`).

## Ograničenja i upozorenja

- Pravila (komi, ko, samoubojstvo, seki, bodovanje, hendikep) provjerena su pri reviziji prema Wikipediji „Rules of Go“/„Komi“, tekstu AGA iz 1991. (British Go Association) i japanskim pravilima iz 1989. (CMU); iz toga su proizašli ispravci (AGA pas-kamenovi, komi u igrama s hendikepom). Službena kineska pravila i Nihon Ki-in 2003 nije bilo moguće pročitati u cijelosti (⚠).
- „Seed“ reproducira igru samo ako računalo nije zaustavljeno vremenskim ograničenjem (iteracije mogu varirati ovisno o brzini računala).
- Seki: točke sa zajedničkim slobodama su neutralne, ali oka unutar sekija se ne otkrivaju; jednostavni ko bez „bez rezultata“ u japanskim pravilima; sigurnosno ograničenje na 4·n² poteza (neriješeno).
- Procjena teritorija i prijedlog mrtvih kamenova statistički su i mogu biti pogrešni.
- Phantom Go je aproksimiran (računalo nema podataka o vašim skrivenim kamenovima; može pokušati zauzete točke).
- Računalo je slabo na 19×19; nije igrač klupske razine.
- Varijante „samo atlas“ nisu implementirane.
- Igra za dva igrača: bez sata/računala/poništavanja, bez nastavka nakon ponovnog učitavanja; SGF i zarobljavanja ne sinkroniziraju se zasebno. Analizator i simulacije turnira koriste smanjen broj iteracija i približni su.

## Izvori

Sensei's Library (japanska pravila, kineska pravila, AGA pravila, Tromp–Taylor pravila, Ko, Superko, Komi, Handicap, Seki, Scoring) · Tromp–Taylor pravila · American Go Association · specifikacija SGF FF[4] · D. B. Benson (1976, bezuvjetni život) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Djelomično provjereno na internetu pri reviziji (vidi izvješće o reviziji).

## Pokretanje lokalno

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Povijest / Changelog

### 1.2.9 — 2026-10-23

- Ispravak: verzija prikazana u podnožju bila je zastarjela (1.2.6); CSP hashevi preračunati.

### 1.2.8 — 2026-10-23

- Pohrana: ključevi sada nose prefiks aplikacije (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); postojeći podaci automatski se migriraju pri pokretanju sa starih ključeva (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), a starije sigurnosne kopije `.fff.json` i dalje se uvoze (fff-kit 1.2.0).
- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, zarobljavanje fokusa, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta. Ciljevi dodira/tekst popravljeni u aplikaciji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.4 — 2026-10-22

zamjena igre u tijeku (iz atlasa, iz SGF zapisa ili pri pokretanju online igre) traži potvrdu u ugrađenom dijalogu kompleta (preveden na 8 jezika) umjesto blokirajućeg `window.confirm()`; vidljiv fokus tipkovnice; ciljevi potvrdnih okvira od najmanje 24 px; test `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Poveznica „Preskoči“ i vrste ploča u atlasu varijanti (toroidalna, heksagonalna) prevedene su; redak izvora za NoGo više ne miješa rumunjski i engleski; naziv i opis u ploči transparentnosti (fff-info) i u meta opisu sada prate jezik sučelja i ažuriraju se pri njegovoj promjeni.

### 1.2.2 — 2026-10-22
- Ispravak prijevoda: izvor za Rengo više ne sadrži rumunjski tekst.

### 1.2.1 — 2026-10-19
- Svi dugi tekstovi (O aplikaciji, 6 lekcija, 18 naziva tsumea, tekstovi razina, napomena o komiju, listovi atlasa) prevedeni su na fr, it, es, pt, de, hu; napomena „tekst na engleskom“ više se ne pojavljuje. Strojni prijevodi, nisu provjereni od izvornih govornika.

### 14. listopada 2026. — verzija 1.1.0
- Igra za dva igrača putem FFF.p2p (lockstep), lokalni analizator, dnevni izazov, „zašto ne mogu odigrati?“, igra tipkovnicom sa zvučnim obavijestima, lokalni Elo turnir; mađarski jezik (djelomičan); FFF komplet (`core,label,bundle,qr,p2p,tts`); testovi `tests/fff-r8.test.mjs`. Bez regresija pravila (mehanizam igre nepromijenjen).

### 12. listopada 2026. — verzija 1.0.0
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći prolaz)
- Napomena o komiju u igrama s hendikepom (RO/EN): AGA „h−0,5“ i „0,5 + (h−1)“ ista su vrijednost, sada tako i formulirana (prije se činilo da postoje dvije formule). CSP: hash preračunat.

### 11. listopada 2026. (drugi prolaz)
- Automatsko spremanje igre u tijeku s „Nastavi igru“ (stroga validacija + ponovno odigravanje, novi tekst na svih 7 jezika); gumb „Savjet“ koji predlaže potez lokalnim MCTS mehanizmom; CSP: hash preračunat.

### 11. listopada 2026.
- Pristupačnost: traka kartica omotana je u orijentir `<nav>`, widget za podršku ima ulogu orijentira; axe-core javlja 0 povreda pri 1280 i 360 px.
- Ispravljen HTML: uklonjen duplicirani `</body></html>` na kraju datoteke; CSP hash skripte preračunat (provjereno uz aktivan CSP, bez zaobilaženja).
- Licencija: napomena „licencija nije deklarirana“ u aplikaciji zamijenjena je licencijom MIT, u skladu s datotekom `LICENSE`.

## Licencija

MIT — vidi datoteku `LICENSE`

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Sažetak

Offline Go (Baduk/Weiqi/Igo) u jednoj datoteci: 5×5–19×19, pravila japanska/kineska/AGA/Tromp–Taylor (⚠ aproksimacije dokumentirane), hendikep 2–9, MCTS računalo (5 razina, Web Worker), igra za dva igrača, Rengo 2 protiv 2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, sat byo-yomi, 6 interaktivnih lekcija, 12 tsume zadataka od kojih je svaki potvrđen rješavačem grubom silom, SGF uvoz/izvoz sa strogim parserom. Sučelje na 8 jezika (6 strojno prevedenih, neprovjerenih), prevedeni su i dugi tekstovi. Novo u 1.1.0: igra za dva igrača preko WebRTC-a s ručnom/QR signalizacijom (bez poslužitelja, lockstep), lokalni MCTS analizator s fiksnim seedom i pregled igre, dnevni izazov prema datumu, objašnjenja „zašto ne mogu odigrati?“, igra tipkovnicom s izgovorenim obavijestima, lokalni Elo turnir. Mehanizam testiran prema neovisnoj flood-fill referenci na 100 000 nasumičnih pozicija, 500 partija računalo protiv računala na 9×9 i 100 na 13×13 bez nelegalnih poteza. Bez mreže, bez telemetrije. Licencija: MIT (vidi LICENSE).
