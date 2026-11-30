# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní; revize z 27. 10. 2026 zapracována (viz CHANGELOG.md); sjednocená místní hra více hráčů je **plánovaná**, dosud neimplementovaná · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) v jediném offline souboru HTML: hrací deska 5×5–19×19, čtyři sady pravidel, soupeř s umělou inteligencí (MCTS), 12 hratelných variant, lekce, úlohy tsume ověřené řešičem a SGF.

**Živá aplikace:** https://chiuta.github.io/Go-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Atlas (18 listů: původ, pravidla, aproximace ⚠, zdroje) a skutečná hra Go proti místnímu soupeři s umělou inteligencí (prohledávání stromu Monte Carlo, nikoli LLM, nikoli neuronová síť). Pravidlový engine je oddělen od rozhraní a testován v Node. Žádné síťové požadavky.

## Funkce (ověřené v kódu a testech)

- **Desky:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, souřadnice, velké kameny ve škálovatelném SVG; značky: poslední tah, ko, odhadované území; náhled při najetí myší.
- **Pravidla v kódu:** zajetí podle svobod řetězce; sebevražda zakázána (japonská, čínská, AGA) nebo povolena (Tromp–Taylor / vlastní); jednoduché ko, poziční superko (PSK) a situační superko (SSK).
- **Sady pravidel:** japonská (území + zajatci, komi 6,5, ⚠), čínská (plocha, 7,5, ⚠), AGA (plocha; kameny za pas se počítají jen pro paritu, do skóre plochy se NEPŘIČÍTAJÍ, 7,5, ⚠), Tromp–Taylor (formální, automatické bodování, bez označování mrtvých kamenů, 7,5), vlastní. Upravitelné komi; s handicapem: japonská/TT 0,5, AGA 0,5+(h−1), čínská h.
- **Handicap 2–9** se standardními pozicemi na 9×9, 13×13, 19×19.
- **Konec hry:** dva pasy → označení mrtvých kamenů (kliknutím na skupinu) s automatickým návrhem od AI (s potvrzením) → podrobné skóre (kameny, území, zajatci, komi, neutrální body).
- **Režimy:** proti AI (barvu si vyberete, nebo náhodně), dva hráči na jedné obrazovce, Rengo 2 proti 2 (spoluhráč i soupeři mohou být AI), Phantom Go ⚠ proti AI.
- **AI:** MCTS (UCT + RAVE) s lehkými simulacemi (playouty) (zajetí/úniky z atari, vzory 3×3, nezaplňuje vlastní oči, vyhýbá se self-atari), 5 úrovní s nastavitelným počtem iterací a časem, tlačítko „Zastavit / přemýšlet méně“, běží ve Web Workeru (z Blobu) a pokud to není povoleno, v hlavním vlákně po dávkách ~20 ms.
- **Hratelné varianty z atlasu:** Atari-Go (Capture Go / Ponnuki-Go: první zajetí; volitelně cíl 5 nebo 10 kamenů), Go na malé desce (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi s funkčními hodinami (základní čas + periody).
- **Nápověda** (💡, ve hrách s viditelnými kameny): místní AI navrhne tah za vás (prohledávání Monte Carlo, orientační), zobrazený jako tah k potvrzení nebo zrušení.
- **Automatické ukládání:** rozehraná hra se po každém tahu ukládá lokálně; při dalším otevření nabídne karta „Hrát“ možnost „Pokračovat ve hře“ nebo „Smazat uloženou hru“ (ověřeno přehráním; poškozená uložení jsou odmítnuta).
- **Interaktivní lekce** (6): kameny, svobody, zajetí, ko, dvě oči, seki.
- **18 úloh tsume-go**, každá s řešením potvrzeným řešičem hrubou silou (viz „Co řešič zaručuje“); zpětná vazba správně/špatně s odpovědí obránce; „Zobrazit řešení“ krok za krokem.
- **6 nových úloh tsumego** (nyní 18), všechny ověřené řešičem v aplikaci: řešení = vítězné tahy v minimální hloubce, stabilní v hloubce+2, každý chybný tah vyvrácen (`tests/tsume-verify.test.mjs`, 92 kontrol). Názvy jsou RO/EN; ostatní jazyky jsou strojové překlady.
- **Úrovně AI jsou skutečné (ověřeno simulací)**: `tests/niveluri-sim.test.mjs` hraje 50 her AI proti AI pro každou dvojici (9×9, komi 7,5, pravidla Tromp–Taylor, 2 náhodné zahajovací tahy, střídání barev): úroveň 2 (100 iterací) porazí úroveň 1 (0 iterací) 50–0 (z=7,07); úroveň 3 (500) porazí úroveň 1 50–0 (z=7,07); úroveň 3 porazí úroveň 2 45–5 (z=5,66). Úrovně 4 a 5 nebyly simulovány (příliš pomalé); výsledek platí pouze pro 9×9.
- **SGF:** export (s tahy, handicapem, komi, výsledkem); import a přehrávání se striktním parserem (FF[4], pouze hlavní větev, limity: 2 MB, 30 000 uzlů, hloubka 256; nic se nespouští); „Pokračovat ve hře odtud“.
- **Rozhraní:** plná klávesnice (šipky + Enter, P = pas, U = zpět), režim „potvrdit tah“ (výchozí na dotykových obrazovkách), zoom 1×/1,6×/2,2× na mobilu, 390 px bez vodorovného posuvu; vrácení tahu jen proti AI nebo s potvrzením; žádné zvuky.
- **Rozhraní a obsah v 8 jazycích** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU jsou strojově přeložené, nikoli ověřené rodilými mluvčími) s automatickým rozpoznáním; dlouhé texty (atlas, 6 interaktivních lekcí, názvy úloh tsume, „O aplikaci“, poznámka ke komi) jsou rovněž přeloženy do všech jazyků. Ponecháno beze změny: pole „zdroje“ na listech atlasu (citace, vlastní jména) a umělecké jméno „Ecoul Stringurilor“. Shoda klíčů je kontrolována skriptem. Terminologie Go (např. hu „felület“ pro bodování plochy) si zaslouží revizi od rodilého hráče.
- **Náhodnost:** `crypto.getRandomValues` s vzorkováním zamítnutím (náhodná barva, semínka AI); volba „Seed“ pro reprodukovatelné hry.
- **Přístupnost:** aria-live, viditelný fokus, dotykové cíle ≥ 44 px (změřeno), kontrast ≥ 4,5:1 (změřeno), `prefers-reduced-motion`, `<noscript>`, dynamické `lang`.

## Nové funkce (1.1.0)

Všechny se otevírají tlačítkem „Herní stůl“ (hry pro dva hráče, analýza, denní výzva, turnaj, přístupnost). Není žádný server a nepřibývají žádné síťové požadavky kromě níže uvedených.

- **Hra dvou hráčů přes FFF.p2p** (WebRTC, ruční signalizace textem nebo QR kódem, bez serveru). Hostitel je autoritativní; host aplikuje pouze číslované tahy vrácené hostitelem (lockstep, s kontrolním součtem pozice). Synchronizují se tah, pas, vzdání se, označení mrtvých kamenů a potvrzení skóre; remíza/nová hra se navrhují a přijímají. Omezení: žádné hodiny, žádná AI, žádné vrácení tahu v online hře, žádné pokračování po obnovení stránky. IP adresa je viditelná soupeři; symetrický NAT může vyžadovat STUN/TURN (veřejný STUN volitelný, pouze s výslovným souhlasem v dialogu).
- **Místní analyzátor**: pravděpodobnost výhry a odhad skóre pomocí MCTS s pevným semínkem (800/500/250 iterací podle velikosti desky), tedy stejný výsledek pro stejnou pozici; „Přehled“ aktuální hry s grafem a tahy, které mění hodnocení o ≥ 20 bodů. Jde o statistický odhad, nikoli o engine profesionální úrovně.
- **Denní výzva**: deska 9×9 s kameny rozmístěnými podle data v kalendáři (stejná pro všechny ve stejný den) plus úloha tsume dne z existujících 18; série po sobě jdoucích dnů uložená lokálně. Bez sítě.
- **„Proč nemohu táhnout?“**: každý nelegální tah dostane vysvětlení (obsazený bod, ko se zakázaným tahem, superko s číslem tahu, sebevražda s velikostí řetězce, NoGo atd.), které je také oznámeno čtečkám obrazovky; vyhrazené tlačítko a klávesa `?`.
- **Klávesnice a zvuková oznámení**: kurzor na desce šipkami, Enter/Space pro zahrání, `W` (stav), `C` (souřadnice), `L` (poslední tah), `S` (skóre); oblast aria-live a volitelně hlas (Web Speech, lokální) prostřednictvím modulu `tts` ze sady kit.
- **Místní turnaj Elo**: vy + soupeři AI (Elo 500 + 200·úroveň), každý s každým doma i venku, tabulka přepočítávaná z výsledků; hry AI proti AI se simulují na 5×5/7×7/9×9 se sníženým počtem iterací (Tromp–Taylor); žebříček Elo je relativní a orientační.
- **Použitá sada FFF kit:** `core, label, bundle, qr, p2p, tts` (okno transparentnosti, `app.json`). CSP zůstává `default-src 'none'`; byly přepočítány pouze hashe skriptů.

## Varianty

| Název | Hratelné? | ⚠ Aproximace |
|---|---|---|
| Go (klasické), 9×9 / 13×13 / 19×19 | ano | — |
| Japonská pravidla (území) | ano | ⚠ seki: oči uvnitř seki nejsou detekovány; jednoduché ko (bez „bez výsledku“); žádná rozhodcovská pravidla |
| Čínská pravidla (plocha) | ano | ⚠ poziční superko místo oficiálního pravidla opakování; komi 7,5 (moderní hodnota) |
| Pravidla AGA | ano | ⚠ při auditu zkontrolováno podle textu AGA z roku 1991; pro opakování zvoleno situační; bez rozhodcovských pravidel |
| Tromp–Taylor | ano | — (formální; sebevražda povolena, automatické bodování) |
| Go na malé desce (5×5, 7×7) | ano | — |
| Handicap 2–9 | ano | ⚠ tradiční pozice jen na 19×19; na 9×9/13×13 extrapolované (zkontrolováno při auditu) |
| Atari-Go / Capture Go / Ponnuki-Go (cíl 1, 5 nebo 10) | ano | — |
| NoGo | ano | — (kdo nemá žádný legální tah, prohrává) |
| Rengo 2 proti 2 | ano | — (hráči týmu se střídají; AI na volných místech) |
| Phantom Go | ano | ⚠ AI nezná vaše skryté kameny a může zkoušet obsazené body; bodování plochy; žádný export SGF během hry |
| Byo-yomi | ano | — (hodiny s periodami; při překročení času prohrajete) |
| Pair Go, toroidální, hexagonální, pro tři hráče, Ing, Nový Zéland | pouze atlas | — |

## Co řešič tsume zaručuje

U každé úlohy prohledávání alfa-beta s transpoziční tabulkou na malé zobrazené oblasti potvrdilo, že označený první tah umožňuje hráči vynutit cíl (cílová skupina je zajata nebo je bezpodmínečně živá podle Bensonova algoritmu) nejvýše za D půltahů proti JAKÉKOLI obraně, včetně pasu; množina vítězných tahů byla ověřena také v D+2. Nezaručuje: ko, seki ani „živý v seki“ se nepočítají jako úspěch; pouze jednoduché ko; oblast je izolovaná (zdi označené čtvercem jsou trvalé); netvrdí jedinečnost v celé hře. 12 úloh tvoří: 6 tvarů prostoru pro oči (3 v řadě, 3 ohnuté, 4 T, 4 čtverec, 5 objemná, 5 kříž) k zabití, 4 k oživení a 2 malá zajetí nalezená prohledáváním. Bohatší sada tesuji (snapback, ladder, net) nebyla zahrnuta: nenašel jsem úlohy, které řešič potvrzuje a které jsou zároveň přirozené.

## Uživatelská příručka

1. Karta „Hrát“: vyberte variantu, desku, sadu pravidel, režim a úroveň AI; „Zahájit hru“. (Nebo z „Atlas“ → „▶ Hrát“ pro předvolbu.)
2. Táhněte kliknutím/klepnutím (na mobilu tah potvrdíte) nebo klávesnicí: šipky = kurzor, Enter = položení kamene, P = pas, U = zpět.
3. Tlačítko „Odhadnout území“ zobrazí statistický odhad; „Zastavit / přemýšlet méně“ zkrátí přemýšlení AI.
4. Po dvou pasech označíte mrtvé kameny: klikněte na skupinu (nebo „Navrhnout automaticky“), poté „Potvrdit skóre“. V Tromp–Taylor je skóre automatické.
5. „Exportovat SGF“ stáhne hru; karta „SGF“ načte a přehraje soubor nebo vložený text.
6. „Lekce“ a „Úlohy“ mají okamžitou zpětnou vazbu; pokrok se uchovává lokálně (pokud to prohlížeč dovolí).

## Úroveň AI (upřímný popis)

Není to LLM a nemá neuronovou síť. MCTS s lehkými simulacemi (playouty): ~7 700 playoutů/s na 9×9 a ~1 600/s na 19×19 v Node (testovací stroj); v prohlížeči se liší. Úrovně 1–5 znamenají 0 / 100 / 500 / 2 500 / 10 000 iterací (s časovým limitem). Změřeno na 9×9, komi 7,5, čínská pravidla, střídání barev (`tests/match.js`, `tests/vs_random.js`):

| Zápas (9×9, komi 7,5, střídání barev) | Výsledek | Hry |
|---|---|---|
| Úroveň 1 (heuristika, 0 iterací) proti náhodnému | 34–6 (85 %) | 40 |
| Úroveň 2 (100 iterací) proti náhodnému | 100–0 (100 %) | 100 |
| Úroveň 3 (500 iterací) proti náhodnému | 40–0 (100 %) | 40 |
| Úroveň 2 proti úrovni 1 | 40–0 | 40 |
| Úroveň 3 proti úrovni 2 | 31–9 (78 %) | 40 |
| Úroveň 4 (2 500) proti úrovni 3 | 21–9 (70 %) | 30 |
| Úroveň 5 (10 000) proti úrovni 4 | 15–5 (75 %) | 20 |

Při 20–40 hrách je interval spolehlivosti (95 %) řádově ±15–20 procentních bodů pro řádky s ≤ 40 hrami; rozdíly mezi úrovněmi jsou skutečné, ale přesné hodnoty nikoli. Zápasy jsou AI proti AI (stejný engine), takže rozdíly v síle mezi úrovněmi jsou pravděpodobně oproti lidem nadhodnocené.

Hodnost NENÍ změřena (v prostředí sestavení není hodnocený engine ani referenční lidští hráči); jakýkoli ekvivalent v kyu by byl spekulací, proto se žádný netvrdí. Úrovně 1–2 jsou pro naprosté začátečníky. Na 19×19 je mnohem slabší a pomalejší. AI nepodvádí: dostává pouze desku, historii tahů a pravidla; v Phantom Go hraje jen s vlastními a odhalenými kameny.

## Testy (kolo 8)

`tests/fff-r8.test.mjs` (Playwright, síť blokována, `node tests/fff-r8.test.mjs`): 10 sekcí, 120 kontrol, 0 selhání — P2P mezi dvěma stránkami (loopback), deterministický analyzátor, denní výzva určená datem, vysvětlení nelegálních tahů, klávesnice, turnaj Elo, axe-core s 0 porušeními (včetně dialogů a okna sady kit), 0 `pageerror`/porušení CSP, žádné vodorovné přetečení při 360×740 a 1280×800. Aplikace má pouze tmavý motiv, takže kontrast se kontroluje v jediném motivu.

## Dřívější testy (mimo balíček)

Spouštějí se z `scratchpad/new/games_work/Go-fara-frontiere/` (mimo balíček):

- `node tests/run.js` — 158 kontrol, 0 selhání: klasické konfigurace (ladder a snapback nalezené prohledáváním a přehrané referenční implementací, ko, seki, sebevražda, zajetí před sebevraždou), superko, japonské vs. čínské bodování na pozicích s ručně spočteným výsledkem (identita skóre: rozdíl ploch minus rozdíl území = kameny položené černým minus kameny položené bílým, podle Sensei's Library), handicap, hodiny byo-yomi, SGF (round-trip na 600 generovaných hrách; odmítnutí souborů, které jsou příliš velké, příliš hluboce vnořené, s obrovskými hodnotami nebo poškozené).
- Porovnání s nezávislou referenční implementací (flood-fill hrubou silou): 100 000 náhodných pozic v 588 hrách, 602 976 kontrol legality, 0 odchylek (v `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 her AI proti AI na 9×9 (52 291 tahů), každý tah ověřen referencí: 0 nelegálních tahů, 0 porušených invariantů. `node tests/fuzz.js 13 100` — 100 her na 13×13 (20 839 tahů): 0 nelegálních. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 nelegálních.
- `node tests/vs_random.js 100 100` — MCTS se 100 iteracemi porazí náhodného hráče 100–0 na 9×9 (požadavek ≥ 95 %).
- `node tests/tsume_verify.js` — znovu řeší 18 úloh: uložené řešení, minimální hloubka, stabilita v D+2, vyvrácení každého chybného tahu.
- `node tests/i18n-parity.js` — 254 klíčů × 7 jazyků, shodné zástupné symboly, všechny klíče použité v kódu existují. `node tests/rng.js` (rovnoměrnost `secureInt`, reprodukovatelné semínko), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (regresní test chyby nalezené v dlouhých hrách: přetečení čítače Int32 ve flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 kontrol UI, 0 selhání — klávesnice, vrácení tahu, změna jazyka, export/import SGF, odmítnutí neplatného SGF, vyřešení všech 12 úloh přes rozhraní, kompletní hra 5×5 včetně označení a bodování, všech 12 hratelných předvoleb, odhad území, hodiny byo-yomi, mobil 390 px (bez vodorovného posuvu, cíle ≥ 44 px, potvrzení tahu), blokované `localStorage`, bez Workeru (záložní řešení), 0 síťových požadavků, 0 chyb konzole.

## Soukromí a síť

Žádný účet ani telemetrie; ve výchozím stavu žádné síťové požadavky. Pouze pokud výslovně spustíte „Hru dvou hráčů“, otevře se přímé spojení WebRTC se soupeřem (signalizace se kopíruje ručně; veřejný STUN pouze s výslovným souhlasem). Přísné CSP (`default-src 'none'`, skript povolen pouze podle hashe SHA-256, `worker-src blob:`, žádné `connect-src`). `localStorage` (v try/catch) pouze pro jazyk, nastavení, vyřešené úlohy, místní statistiky a automatické uložení jediné rozehrané hry (`go-fara-frontiere.save.v1`: nastavení, tahy, vaše barva a semínko; ne pro Phantom Go ani hry s hodinami; smaže se na konci hry nebo pomocí „Smazat uloženou hru“). Odkazy Buy Me a Coffee v zápatí se otevírají jen po kliknutí (`rel=noopener`).

## Omezení a upozornění

- Pravidla (komi, ko, sebevražda, seki, bodování, handicap) byla při auditu zkontrolována podle Wikipedie „Rules of Go“/„Komi“, textu AGA z roku 1991 (British Go Association) a japonských pravidel z roku 1989 (CMU); vyplynuly z toho opravy (kameny za pas v AGA, komi ve hrách s handicapem). Oficiální čínská pravidla a pravidla Nihon Ki-in 2003 nebylo možné přečíst celá (⚠).
- „Seed“ reprodukuje hru pouze tehdy, pokud AI není zastavena časovým limitem (počet iterací se může lišit podle rychlosti stroje).
- Seki: body se sdílenými svobodami jsou neutrální, ale oči uvnitř seki nejsou detekovány; jednoduché ko bez „bez výsledku“ v japonských pravidlech; bezpečnostní limit 4·n² tahů (remíza).
- Odhad území a návrh mrtvých kamenů jsou statistické a mohou být chybné.
- Phantom Go je aproximované (AI nemá informace o vašich skrytých kamenech; může zkoušet obsazené body).
- AI je na 19×19 slabá; není to hráč klubové úrovně.
- Varianty „pouze atlas“ nejsou implementovány.
- Hra dvou hráčů: žádné hodiny/AI/vrácení tahu, žádné pokračování po obnovení; SGF a zajetí se nesynchronizují zvlášť. Analyzátor a simulace turnaje používají snížený počet iterací a jsou přibližné.

## Zdroje

Sensei's Library (japonská pravidla, čínská pravidla, pravidla AGA, pravidla Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · pravidla Tromp–Taylor · American Go Association · specifikace SGF FF[4] · D. B. Benson (1976, bezpodmínečný život) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Částečně ověřeno online při auditu (viz zpráva z auditu).

## Spuštění lokálně

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Historie / Changelog

### 1.2.9 — 2026-10-23

- Oprava: verze zobrazená v zápatí byla zastaralá (1.2.6); hashe CSP přepočítány.

### 1.2.8 — 2026-10-23

- Úložiště: klíče nyní nesou předponu aplikace (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); stávající data se při spuštění automaticky migrují ze starých klíčů (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`) a starší zálohy `.fff.json` lze stále importovat (fff-kit 1.2.0).
- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, past na fokus, Escape) se stejným chováním (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22

nahrazení rozehrané hry (z atlasu, ze záznamu SGF nebo při zahájení online hry) žádá o potvrzení ve vloženém dialogu sady kit (přeloženo do 8 jazyků) namísto blokujícího `window.confirm()`; viditelný fokus klávesnice; cíle zaškrtávacích políček alespoň 24 px; test `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Odkaz „Přeskočit“ a typy desek v atlasu variant (toroidální, hexagonální) jsou přeloženy; zdrojový řádek NoGo již nemíchá rumunštinu a angličtinu; název a popis v panelu transparentnosti (fff-info) a v meta popisu nyní sledují jazyk rozhraní a při jeho změně se aktualizují.

### 1.2.2 — 2026-10-22
- Oprava překladu: zdrojový odkaz Renga již neobsahuje rumunský text.

### 1.2.1 — 2026-10-19
- Všechny dlouhé texty (O aplikaci, 6 lekcí, 18 názvů tsume, texty úrovní, poznámka ke komi, listy atlasu) jsou přeloženy do fr, it, es, pt, de, hu; poznámka „text v angličtině“ se již nezobrazuje. Strojové překlady, neověřené rodilými mluvčími.

### 14. října 2026 — verze 1.1.0
- Hra dvou hráčů přes FFF.p2p (lockstep), místní analyzátor, denní výzva, „proč nemohu táhnout?“, hra klávesnicí se zvukovými oznámeními, místní turnaj Elo; maďarština (částečně); sada FFF kit (`core,label,bundle,qr,p2p,tts`); testy `tests/fff-r8.test.mjs`. Žádné regrese pravidel (herní engine beze změny).

### 12. října 2026 — verze 1.0.0
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí průchod)
- Poznámka ke komi ve hrách s handicapem (RO/EN): AGA „h−0,5“ a „0,5 + (h−1)“ jsou stejná hodnota, nyní tak formulované (dříve to vypadalo, že existují dva vzorce). CSP: hash přepočítán.

### 11. října 2026 (druhý průchod)
- Automatické ukládání rozehrané hry s „Pokračovat ve hře“ (striktní validace + přehrání, nový text ve všech 7 jazycích); tlačítko „Nápověda“, které navrhne tah pomocí místního enginu MCTS; CSP: hash přepočítán.

### 11. října 2026
- Přístupnost: lišta karet je obalena landmarkem `<nav>`, widget podpory má roli landmarku; axe-core hlásí 0 porušení při 1280 a 360 px.
- Opraveno HTML: odstraněn duplicitní `</body></html>` na konci souboru; hash CSP skriptu přepočítán (ověřeno s aktivním CSP, bez obejití).
- Licence: poznámka „licence neuvedena“ v aplikaci byla nahrazena licencí MIT v souladu se souborem `LICENSE`.

## Licence

MIT — viz soubor `LICENSE`

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Shrnutí

Offline Go (Baduk/Weiqi/Igo) v jediném souboru: 5×5–19×19, pravidla japonská/čínská/AGA/Tromp–Taylor (⚠ zdokumentované aproximace), handicap 2–9, AI MCTS (5 úrovní, Web Worker), hra dvou hráčů, Rengo 2v2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, hodiny byo-yomi, 6 interaktivních lekcí, 12 úloh tsume, každá potvrzená řešičem hrubou silou, import/export SGF se striktním parserem. Rozhraní v 8 jazycích (6 strojově přeložených, neověřených), přeloženy i dlouhé texty. Nové v 1.1.0: hra dvou hráčů přes WebRTC s ruční/QR signalizací (bez serveru, lockstep), místní analyzátor MCTS s pevným semínkem a přehled hry, denní výzva se semínkem podle data, vysvětlení „proč nemohu táhnout?“, hra klávesnicí s mluvenými oznámeními, místní turnaj Elo. Engine testován proti nezávislé referenci flood-fill na 100 000 náhodných pozicích, 500 hrách AI proti AI na 9×9 a 100 na 13×13 bez nelegálních tahů. Žádná síť, žádná telemetrie. Licence: MIT (viz LICENSE).
