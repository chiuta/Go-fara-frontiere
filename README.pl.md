# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna; przegląd z 2026-10-27 uwzględniony (zob. CHANGELOG.md); ujednolicona lokalna gra wieloosobowa jest **planowana**, jeszcze niezaimplementowana · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) w jednym pliku HTML działającym offline: plansza od 5×5 do 19×19, cztery zestawy reguł, przeciwnik AI (MCTS), 12 grywalnych wariantów, lekcje, zadania tsume zweryfikowane przez solver oraz SGF.

**Aplikacja online:** https://chiuta.github.io/Go-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Atlas (18 kart: pochodzenie, reguły, przybliżenia ⚠, źródła) oraz prawdziwa gra w Go przeciwko lokalnemu przeciwnikowi AI (przeszukiwanie drzewa metodą Monte Carlo, nie LLM, nie sieć neuronowa). Silnik reguł jest oddzielony od interfejsu i testowany w Node. Brak żądań sieciowych.

## Funkcje (zweryfikowane w kodzie i testach)

- **Plansze:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, współrzędne, duże kamienie w skalowalnym SVG; znaczniki: ostatni ruch, ko, szacowane terytorium; podgląd po najechaniu kursorem.
- **Reguły w kodzie:** zbicie według oddechów łańcucha; samobójstwo zabronione (japońskie, chińskie, AGA) lub dozwolone (Tromp–Taylor / własne); proste ko, pozycyjne superko (PSK) i sytuacyjne superko (SSK).
- **Zestawy reguł:** japoński (terytorium + jeńcy, komi 6,5, ⚠), chiński (obszar, 7,5, ⚠), AGA (obszar; kamienie za pas liczą się tylko dla parzystości, NIE są dodawane do punktacji obszaru, 7,5, ⚠), Tromp–Taylor (formalny, automatyczna punktacja, bez oznaczania martwych kamieni, 7,5), własny. Komi edytowalne; z handicapem: japoński/TT 0,5, AGA 0,5+(h−1), chiński h.
- **Handicap 2–9** ze standardowymi ustawieniami na 9×9, 13×13, 19×19.
- **Koniec gry:** dwa pasy → oznaczanie martwych kamieni (kliknięcie na grupę) z automatyczną sugestią AI (do potwierdzenia) → szczegółowy wynik (kamienie, terytorium, jeńcy, komi, punkty neutralne).
- **Tryby:** przeciwko AI (wybierasz kolor lub losowo), dwóch graczy na jednym ekranie, Rengo 2 na 2 (partner i przeciwnicy mogą być AI), Phantom Go ⚠ przeciwko AI.
- **AI:** MCTS (UCT + RAVE) z lekkimi playoutami (zbicia/ucieczki z atari, wzorce 3×3, nie wypełnia własnych oczu, unika self-atari), 5 poziomów z konfigurowalną liczbą iteracji i czasem, przycisk „Stop / myśl krócej”, działa w Web Workerze (z Bloba), a jeśli to niedozwolone, w głównym wątku w porcjach po ~20 ms.
- **Grywalne warianty z atlasu:** Atari-Go (Capture Go / Ponnuki-Go: pierwsze zbicie; opcjonalnie cel 5 lub 10 kamieni), Go na małej planszy (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, Byo-yomi z działającym zegarem (czas główny + okresy).
- **Podpowiedź** (💡, w grach z widocznymi kamieniami): lokalne AI proponuje ci ruch (przeszukiwanie Monte Carlo, orientacyjne), wyświetlany jako ruch do potwierdzenia lub anulowania.
- **Autozapis:** niezakończona gra jest zapisywana lokalnie po każdym ruchu; przy następnym otwarciu karta „Graj” oferuje „Kontynuuj grę” lub „Usuń zapis” (zweryfikowane przez odtworzenie; uszkodzone zapisy są odrzucane).
- **Lekcje interaktywne** (6): kamienie, oddechy, zbicie, ko, dwa oczy, seki.
- **18 zadań tsume-go**, każde z rozwiązaniem potwierdzonym przez solver siłowy (zob. „Co gwarantuje solver tsume”); informacja zwrotna poprawnie/błędnie z odpowiedzią obrońcy; „Pokaż rozwiązanie” krok po kroku.
- **6 nowych zadań tsumego** (obecnie 18), wszystkie zweryfikowane wbudowanym solverem: rozwiązanie = zwycięskie ruchy na minimalnej głębokości, stabilne na głębokości+2, każdy błędny ruch obalony (`tests/tsume-verify.test.mjs`, 92 sprawdzenia). Nazwy są w RO/EN; pozostałe języki to tłumaczenia maszynowe.
- **Poziomy AI są prawdziwe (zweryfikowane symulacją)**: `tests/niveluri-sim.test.mjs` rozgrywa 50 partii AI przeciw AI dla każdej pary (9×9, komi 7,5, reguły Tromp–Taylor, 2 losowe ruchy otwarcia, naprzemienne kolory): poziom 2 (100 iteracji) pokonuje poziom 1 (0 iteracji) 50–0 (z=7,07); poziom 3 (500) pokonuje poziom 1 50–0 (z=7,07); poziom 3 pokonuje poziom 2 45–5 (z=5,66). Poziomów 4 i 5 nie symulowano (zbyt wolne); wynik dotyczy tylko 9×9.
- **SGF:** eksport (z ruchami, handicapem, komi, wynikiem); import i odtwarzanie ze ścisłym parserem (FF[4], tylko linia główna, limity: 2 MB, 30 000 węzłów, głębokość 256; nic nie jest wykonywane); „Kontynuuj grę stąd”.
- **Interfejs:** pełna obsługa klawiaturą (strzałki + Enter, P = pas, U = cofnij), tryb „potwierdź ruch” (domyślnie włączony na ekranach dotykowych), powiększenie 1×/1,6×/2,2× na urządzeniach mobilnych, 390 px bez przewijania poziomego; cofanie tylko przeciwko AI lub za potwierdzeniem; bez dźwięków.
- **Interfejs i treść w 8 językach** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU są tłumaczone maszynowo, niezweryfikowane przez native speakerów) z automatycznym wykrywaniem; długie teksty (atlas, 6 lekcji interaktywnych, nazwy zadań tsume, „O aplikacji”, uwaga o komi) są również przetłumaczone na wszystkie języki. Pozostawione bez zmian: pole „źródła” kart atlasu (cytaty, nazwy własne) oraz pseudonim artystyczny „Ecoul Stringurilor”. Zgodność kluczy jest sprawdzana skryptem. Terminologia Go (np. hu „felület” dla punktacji obszarowej) wymaga przeglądu przez rodzimego gracza.
- **Losowość:** `crypto.getRandomValues` z próbkowaniem z odrzucaniem (losowy kolor, ziarna AI); opcja „Seed” dla powtarzalnych gier.
- **Dostępność:** aria-live, widoczny fokus, cele dotykowe ≥ 44 px (zmierzone), kontrast ≥ 4,5:1 (zmierzony), `prefers-reduced-motion`, `<noscript>`, dynamiczny `lang`.

## Nowe funkcje (1.1.0)

Wszystkie otwierają się przyciskiem „Stół gry” (gry dla dwóch graczy, analiza, wyzwanie dnia, turniej, dostępność). Nie ma serwera i nie dodano żadnych żądań sieciowych poza wymienionymi poniżej.

- **Gra dla dwóch graczy przez FFF.p2p** (WebRTC, ręczna sygnalizacja przez tekst lub kod QR, bez serwera). Gospodarz jest autorytatywny; gość stosuje tylko ponumerowane ruchy zwrócone przez gospodarza (lockstep, z sumą kontrolną pozycji). Ruch, pas, poddanie, oznaczanie martwych kamieni i potwierdzenie wyniku są synchronizowane; remis/nowa gra są proponowane i akceptowane. Ograniczenia: brak zegara, brak AI, brak cofania ruchu w grze online, brak wznowienia po przeładowaniu strony. Adres IP jest widoczny dla przeciwnika; symetryczny NAT może wymagać STUN/TURN (publiczny STUN opcjonalny, tylko za wyraźną zgodą w oknie dialogowym).
- **Lokalny analizator**: prawdopodobieństwo wygranej i szacunek wyniku metodą MCTS ze stałym ziarnem (800/500/250 iteracji zależnie od rozmiaru planszy), stąd ten sam wynik dla tej samej pozycji; „Przegląd” bieżącej gry z wykresem i ruchami zmieniającymi ocenę o ≥ 20 punktów. To oszacowanie statystyczne, nie silnik na poziomie profesjonalnym.
- **Wyzwanie dnia**: plansza 9×9 z kamieniami ustawionymi na podstawie daty kalendarzowej (taka sama dla wszystkich w tym samym dniu) oraz zadanie tsume dnia spośród istniejących 18; seria kolejnych dni przechowywana lokalnie. Bez sieci.
- **„Dlaczego nie mogę zagrać?”**: każdy nielegalny ruch otrzymuje wyjaśnienie (zajęty punkt, ko z zakazanym ruchem, superko z numerem ruchu, samobójstwo z rozmiarem łańcucha, NoGo itd.), również zapowiadane czytnikom ekranu; dedykowany przycisk i klawisz `?`.
- **Obsługa klawiaturą i komunikaty audio**: kursor na planszy strzałkami, Enter/Spacja do zagrania, `W` (status), `C` (współrzędne), `L` (ostatni ruch), `S` (wynik); region aria-live i opcjonalnie głos (Web Speech, lokalny) przez moduł `tts` zestawu.
- **Lokalny turniej Elo**: ty + przeciwnicy AI (Elo 500 + 200·poziom), każdy z każdym u siebie i na wyjeździe, tabela przeliczana na podstawie wyników; partie AI przeciw AI są symulowane na 5×5/7×7/9×9 ze zmniejszoną liczbą iteracji (Tromp–Taylor); ranking Elo jest względny i orientacyjny.
- **Zestaw FFF** zastosowany: `core, label, bundle, qr, p2p, tts` (okno przejrzystości, `app.json`). CSP pozostaje `default-src 'none'`; przeliczono tylko skróty skryptów.

## Warianty

| Nazwa | Grywalny? | ⚠ Przybliżenia |
|---|---|---|
| Go (klasyczne), 9×9 / 13×13 / 19×19 | tak | — |
| Reguły japońskie (terytorium) | tak | ⚠ seki: oczy wewnątrz seki nie są wykrywane; proste ko (bez „braku wyniku”); brak reguł arbitrażowych |
| Reguły chińskie (obszar) | tak | ⚠ pozycyjne superko zamiast oficjalnej reguły powtórzeń; komi 7,5 (wartość współczesna) |
| Reguły AGA | tak | ⚠ sprawdzone w audycie z tekstem AGA z 1991; dla powtórzeń wybrano sytuacyjne; bez arbitrażu |
| Tromp–Taylor | tak | — (formalny; samobójstwo dozwolone, automatyczna punktacja) |
| Go na małej planszy (5×5, 7×7) | tak | — |
| Handicap 2–9 | tak | ⚠ tradycyjne ustawienia tylko na 19×19; na 9×9/13×13 ekstrapolowane (sprawdzone w audycie) |
| Atari-Go / Capture Go / Ponnuki-Go (cel 1, 5 lub 10) | tak | — |
| NoGo | tak | — (kto nie ma już legalnego ruchu, przegrywa) |
| Rengo 2 na 2 | tak | — (gracze drużyny grają na zmianę; AI na wolnych miejscach) |
| Phantom Go | tak | ⚠ AI nie zna twoich ukrytych kamieni i może próbować zajętych punktów; punktacja obszarowa; brak eksportu SGF w trakcie gry |
| Byo-yomi | tak | — (zegar z okresami; przegrywasz na przekroczeniu czasu) |
| Pair Go, toroidalne, heksagonalne, trzyosobowe, Ing, Nowa Zelandia | tylko atlas | — |

## Co gwarantuje solver tsume

Dla każdego zadania przeszukiwanie alfa-beta z tablicą transpozycji, na małym wyświetlanym obszarze, potwierdziło, że wskazany pierwszy ruch pozwala graczowi wymusić cel (zbicie grupy docelowej lub bezwarunkowe życie według algorytmu Bensona) w co najwyżej D półruchach przeciwko DOWOLNEJ obronie, łącznie z pasem; zbiór ruchów zwycięskich zweryfikowano także dla D+2. Nie gwarantuje: ko, seki ani „żywy w seki” nie liczą się jako sukces; tylko proste ko; obszar jest wyizolowany (ściany oznaczone kwadratem są trwałe); nie twierdzi, że rozwiązanie jest jedyne w całej grze. 12 zadań to: 6 kształtów przestrzeni oczu (3 w rzędzie, 3 zgięte, 4 T, 4 kwadrat, 5 gruby, 5 krzyż) do zabicia, 4 do uczynienia żywymi i 2 małe zbicia znalezione przez przeszukiwanie. Bogatszy zestaw tesuji (snapback, drabina, siatka) nie został uwzględniony: nie znalazłem zadań, które solver potwierdza i które są zarazem naturalne.

## Instrukcja użytkownika

1. Karta „Graj”: wybierz wariant, planszę, zestaw reguł, tryb i poziom AI; „Rozpocznij grę”. (Lub z „Atlas” → „▶ Graj” dla gotowego ustawienia.)
2. Ruch kliknięciem/dotknięciem (na urządzeniu mobilnym potwierdzasz ruch) lub klawiaturą: strzałki = kursor, Enter = położenie kamienia, P = pas, U = cofnij.
3. Przycisk „Oszacuj terytorium” wyświetla oszacowanie statystyczne; „Stop / myśl krócej” skraca namysł AI.
4. Po dwóch pasach oznaczasz martwe kamienie: kliknij na grupę (lub „Zasugeruj automatycznie”), następnie „Potwierdź wynik”. W Tromp–Taylor wynik jest automatyczny.
5. „Eksportuj SGF” pobiera partię; karta „SGF” wczytuje i odtwarza plik lub wklejony tekst.
6. „Lekcje” i „Zadania” dają natychmiastową informację zwrotną; postępy są przechowywane lokalnie (jeśli przeglądarka na to pozwala).

## Poziom AI (uczciwy opis)

To nie jest LLM i nie ma sieci neuronowej. MCTS z lekkimi playoutami: ~7 700 playoutów/s na 9×9 i ~1 600/s na 19×19 w Node (maszyna testowa); w przeglądarce to się różni. Poziomy 1–5 oznaczają 0 / 100 / 500 / 2 500 / 10 000 iteracji (z limitem czasu). Zmierzone na 9×9, komi 7,5, reguły chińskie, naprzemienne kolory (`tests/match.js`, `tests/vs_random.js`):

| Mecz (9×9, komi 7,5, naprzemienne kolory) | Wynik | Partie |
|---|---|---|
| Poziom 1 (heurystyka, 0 iteracji) vs losowy | 34–6 (85%) | 40 |
| Poziom 2 (100 iteracji) vs losowy | 100–0 (100%) | 100 |
| Poziom 3 (500 iteracji) vs losowy | 40–0 (100%) | 40 |
| Poziom 2 vs poziom 1 | 40–0 | 40 |
| Poziom 3 vs poziom 2 | 31–9 (78%) | 40 |
| Poziom 4 (2 500) vs poziom 3 | 21–9 (70%) | 30 |
| Poziom 5 (10 000) vs poziom 4 | 15–5 (75%) | 20 |

Przy 20–40 partiach przedział ufności (95%) wynosi rzędu ±15–20 punktów procentowych dla wierszy z ≤ 40 partiami; różnice między poziomami są rzeczywiste, ale dokładne wartości nie. Mecze są AI przeciw AI (ten sam silnik), więc różnice siły między poziomami są prawdopodobnie przeszacowane względem ludzi.

Ranga NIE jest zmierzona (w środowisku budowania nie ma silnika z rankingiem ani wzorcowych graczy-ludzi); każdy odpowiednik w kyu byłby spekulacją, więc żadnego nie podajemy. Poziomy 1–2 są dla absolutnych początkujących. Na 19×19 jest znacznie słabsze i wolniejsze. AI nie oszukuje: otrzymuje tylko planszę, historię ruchów i reguły; w Phantom Go gra wyłącznie własnymi i ujawnionymi kamieniami.

## Testy (runda 8)

`tests/fff-r8.test.mjs` (Playwright, sieć zablokowana, `node tests/fff-r8.test.mjs`): 10 sekcji, 120 sprawdzeń, 0 niepowodzeń — P2P między dwiema stronami (loopback), deterministyczny analizator, wyzwanie dnia zależne od daty, wyjaśnienia nielegalnych ruchów, klawiatura, turniej Elo, axe-core z 0 naruszeń (włącznie z oknami dialogowymi i oknem zestawu), 0 `pageerror`/naruszeń CSP, brak poziomego przepełnienia przy 360×740 i 1280×800. Aplikacja ma tylko ciemny motyw, więc kontrast sprawdzono w jednym motywie.

## Wcześniejsze testy (poza paczką)

Uruchamiane z `scratchpad/new/games_work/Go-fara-frontiere/` (poza paczką):

- `node tests/run.js` — 158 sprawdzeń, 0 niepowodzeń: klasyczne konfiguracje (drabina i snapback znalezione przeszukiwaniem i odtworzone implementacją referencyjną, ko, seki, samobójstwo, zbicie przed samobójstwem), superko, punktacja japońska vs chińska na pozycjach z wynikiem policzonym ręcznie (tożsamość wyniku: różnica obszarów minus różnica terytoriów = kamienie położone przez Czarnego minus kamienie położone przez Białego, według Sensei's Library), handicap, zegar byo-yomi, SGF (round-trip na 600 wygenerowanych partiach; odrzucanie plików zbyt dużych, zbyt głęboko zagnieżdżonych, z ogromnymi wartościami lub źle sformowanych).
- Porównanie z niezależną implementacją referencyjną (flood-fill siłowy): 100 000 losowych pozycji w 588 partiach, 602 976 sprawdzeń legalności, 0 rozbieżności (w `tests/run.js`).
- `node tests/fuzz.js 9 500` — 500 partii AI przeciw AI na 9×9 (52 291 ruchów), każdy ruch zwalidowany przez implementację referencyjną: 0 nielegalnych ruchów, 0 naruszonych niezmienników. `node tests/fuzz.js 13 100` — 100 partii na 13×13 (20 839 ruchów): 0 nielegalnych. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 nielegalnych.
- `node tests/vs_random.js 100 100` — MCTS ze 100 iteracjami pokonuje gracza losowego 100–0 na 9×9 (wymaganie ≥ 95%).
- `node tests/tsume_verify.js` — ponownie rozwiązuje 18 zadań: zapisane rozwiązanie, minimalna głębokość, stabilność na D+2, obalenie każdego błędnego ruchu.
- `node tests/i18n-parity.js` — 254 klucze × 7 języków, identyczne symbole zastępcze, wszystkie klucze użyte w kodzie istnieją. `node tests/rng.js` (jednorodność `secureInt`, powtarzalne ziarno), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (regresja dla błędu znalezionego w długich partiach: przepełnienie licznika Int32 we flood-fill).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 sprawdzenia UI, 0 niepowodzeń — klawiatura, cofanie, zmiana języka, eksport/import SGF, odrzucenie nieprawidłowego SGF, rozwiązanie wszystkich 12 zadań przez UI, pełna partia 5×5 z oznaczaniem i punktacją, wszystkie 12 grywalnych ustawień wstępnych, oszacowanie terytorium, zegar byo-yomi, urządzenia mobilne 390 px (bez przewijania poziomego, cele ≥ 44 px, potwierdzanie ruchu), zablokowany `localStorage`, brak Workera (tryb awaryjny), 0 żądań sieciowych, 0 błędów konsoli.

## Prywatność i sieć

Bez konta i telemetrii; domyślnie brak żądań sieciowych. Tylko jeśli wyraźnie uruchomisz „Grę dla dwóch graczy”, otwierane jest bezpośrednie połączenie WebRTC z przeciwnikiem (sygnalizacja kopiowana ręcznie; publiczny STUN tylko za wyraźną zgodą). Ścisłe CSP (`default-src 'none'`, skrypt dozwolony tylko przez skrót SHA-256, `worker-src blob:`, brak `connect-src`). `localStorage` (w try/catch) tylko dla języka, ustawień, rozwiązanych zadań, lokalnych statystyk i autozapisu jednej niezakończonej gry (`go-fara-frontiere.save.v1`: ustawienia, ruchy, twój kolor i ziarno; nie dla Phantom Go ani gier z zegarem; usuwany po zakończeniu gry lub przez „Usuń zapis”). Linki Buy Me a Coffee w stopce otwierają się tylko po kliknięciu (`rel=noopener`).

## Ograniczenia i ostrzeżenia

- Reguły (komi, ko, samobójstwo, seki, punktacja, handicap) sprawdzono w audycie z Wikipedią „Rules of Go”/„Komi”, tekstem AGA z 1991 (British Go Association) i regułami japońskimi z 1989 (CMU); wynikły z tego poprawki (kamienie za pas w AGA, komi w grach z handicapem). Oficjalnych reguł chińskich i Nihon Ki-in 2003 nie udało się przeczytać w całości (⚠).
- „Seed” odtwarza grę tylko wtedy, gdy AI nie jest zatrzymane limitem czasu (liczba iteracji może się zmieniać wraz z szybkością maszyny).
- Seki: punkty ze wspólnymi oddechami są neutralne, ale oczy wewnątrz seki nie są wykrywane; proste ko bez „braku wyniku” w regułach japońskich; limit bezpieczeństwa przy 4·n² ruchach (remis).
- Oszacowanie terytorium i sugestia martwych kamieni są statystyczne i mogą być błędne.
- Phantom Go jest przybliżone (AI nie ma informacji o twoich ukrytych kamieniach; może próbować zajętych punktów).
- AI jest słabe na 19×19; nie jest graczem klubowym.
- Warianty „tylko atlas” nie są zaimplementowane.
- Gra dla dwóch graczy: brak zegara/AI/cofania, brak wznowienia po przeładowaniu; SGF i zbicia nie są synchronizowane osobno. Analizator i symulacje turnieju używają zmniejszonej liczby iteracji i są przybliżone.

## Źródła

Sensei's Library (reguły japońskie, reguły chińskie, reguły AGA, reguły Tromp–Taylor, Ko, Superko, Komi, Handicap, Seki, Scoring) · reguły Tromp–Taylor · American Go Association · specyfikacja SGF FF[4] · D. B. Benson (1976, życie bezwarunkowe) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Częściowo sprawdzone online w audycie (zob. raport z audytu).

## Uruchamianie lokalne

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Historia / Changelog

### 1.2.9 — 2026-10-23

- Poprawka: wersja wyświetlana w stopce była nieaktualna (1.2.6); przeliczono skróty CSP.

### 1.2.8 — 2026-10-23

- Pamięć: klucze mają teraz prefiks aplikacji (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); istniejące dane są automatycznie migrowane przy starcie ze starych kluczy (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`), a starsze kopie zapasowe `.fff.json` nadal się importują (fff-kit 1.2.0).
- Okna dialogowe: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi oknami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym działaniu (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.4 — 2026-10-22

zastąpienie trwającej gry (z atlasu, z zapisu SGF lub przy rozpoczynaniu gry online) wymaga potwierdzenia w wbudowanym oknie dialogowym zestawu (przetłumaczonym na 8 języków) zamiast blokującego `window.confirm()`; widoczny fokus klawiatury; cele pól wyboru co najmniej 24 px; test `tests/r9-confirm.test.mjs`.

### 1.2.3 — 2026-10-22
- Link „Pomiń” oraz typy plansz w atlasie wariantów (toroidalna, heksagonalna) są przetłumaczone; wiersz źródła NoGo nie miesza już rumuńskiego i angielskiego; nazwa i opis w panelu przejrzystości (fff-info) oraz w meta description podążają teraz za językiem interfejsu i aktualizują się przy jego zmianie.

### 1.2.2 — 2026-10-22
- Poprawka tłumaczenia: odniesienie do źródła Rengo nie zawiera już tekstu rumuńskiego.

### 1.2.1 — 2026-10-19
- Wszystkie długie teksty (O aplikacji, 6 lekcji, 18 nazw tsume, teksty poziomów, uwaga o komi, karty atlasu) są przetłumaczone na fr, it, es, pt, de, hu; uwaga „tekst po angielsku” już się nie pojawia. Tłumaczenia maszynowe, niezweryfikowane przez native speakerów.

### 14 października 2026 — wersja 1.1.0
- Gra dla dwóch graczy przez FFF.p2p (lockstep), lokalny analizator, wyzwanie dnia, „dlaczego nie mogę zagrać?”, gra klawiaturą z komunikatami audio, lokalny turniej Elo; język węgierski (częściowo); zestaw FFF (`core,label,bundle,qr,p2p,tts`); testy `tests/fff-r8.test.mjs`. Brak regresji reguł (silnik gry bez zmian).

### 12 października 2026 — wersja 1.0.0
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026 (trzeci przebieg)
- Uwaga o komi w grach z handicapem (RO/EN): AGA „h−0,5” i „0,5 + (h−1)” to ta sama wartość, teraz sformułowana jako taka (wcześniej wyglądało, jakby były dwa wzory). CSP: skrót przeliczony.

### 11 października 2026 (drugi przebieg)
- Autozapis trwającej gry z „Kontynuuj grę” (ścisła walidacja + odtworzenie, nowy tekst we wszystkich 7 językach); przycisk „Podpowiedź” proponujący ruch lokalnym silnikiem MCTS; CSP: skrót przeliczony.

### 11 października 2026
- Dostępność: pasek kart ujęto w punkt orientacyjny `<nav>`, widżet wsparcia ma rolę punktu orientacyjnego; axe-core zgłasza 0 naruszeń przy 1280 i 360 px.
- Poprawiono HTML: usunięto zduplikowane `</body></html>` na końcu pliku; skrót CSP skryptu został przeliczony (zweryfikowano przy aktywnym CSP, bez obejścia).
- Licencja: uwagę „licencja nie została zadeklarowana” w aplikacji zastąpiono licencją MIT, zgodnie z plikiem `LICENSE`.

## Licencja

MIT — zob. plik `LICENSE`

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Podsumowanie

Jednoplikowe Go (Baduk/Weiqi/Igo) offline: 5×5–19×19, reguły japońskie/chińskie/AGA/Tromp–Taylor (udokumentowane przybliżenia ⚠), handicap 2–9, AI MCTS (5 poziomów, Web Worker), gra dla dwóch graczy, Rengo 2 na 2, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, zegar byo-yomi, 6 lekcji interaktywnych, 12 zadań tsume, każde potwierdzone przez solver siłowy, import/eksport SGF ze ścisłym parserem. Interfejs w 8 językach (6 tłumaczonych maszynowo, niezweryfikowanych), długie teksty również przetłumaczone. Nowe w 1.1.0: gra dla dwóch graczy przez WebRTC z sygnalizacją ręczną/QR (bez serwera, lockstep), lokalny analizator MCTS ze stałym ziarnem i przegląd partii, wyzwanie dnia ustalane datą, wyjaśnienia „dlaczego nie mogę zagrać?”, gra klawiaturą z komunikatami głosowymi, lokalny turniej Elo. Silnik przetestowany względem niezależnego wzorca flood-fill na 100 000 losowych pozycji, 500 partiach AI przeciw AI na 9×9 i 100 na 13×13 bez nielegalnych ruchów. Bez sieci, bez telemetrii. Licencja: MIT (zob. LICENSE).
