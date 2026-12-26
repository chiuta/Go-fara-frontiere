# Jurnal de modificări

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.5 — 2026-12-13

- Reparație: după relicențiere, hash-ul CSP al scriptului principal nu mai corespundea și aplicația nu pornea; hash-urile CSP și `fff-info` au fost recalculate
- Design: la 320 px etichetele filelor (Play, Atlas, Lessons, Problems…) erau strivite și se suprapuneau; filele nu mai se micșorează, bara derulează orizontal
- SEO: `<title>` și descrierea mutate la începutul `<head>`, descriere scurtată la sub 160 de caractere; adăugate `canonical`, Open Graph/Twitter cu imagine, JSON-LD `WebApplication`, `robots.txt` și `sitemap.xml`

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.1 — 2026-11-03

Stratul comun de jocuri (TBL) vine acum dintr-o singură sursă din hub, nu mai e lipit de mână

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27 (anterior: v2.1.0)

Recenzie 2 (2026-10-27).

### Implementat
- 6 probleme tsumego noi (de la 12 la 18), fiecare verificată cu solverul din aplicație (forță brută): soluția stocată = mutările câștigătoare la adâncimea minimă, aceeași mulțime la adâncimea+2, toate mutările greșite refutate, variația principală legală. Nume în RO/EN; traduceri automate în fr/it/es/pt/de/hu (marcate ca atare). Generate/verificate cu `tests/tsume-build.mjs`.
- Test nou `tests/tsume-verify.test.mjs` (92 verificări, 0 eșecuri) care re-rezolvă toate cele 18 probleme.
- Test nou `tests/niveluri-sim.test.mjs`: simulare AI-vs-AI, N=50 pe pereche, 9×9, komi 7,5. Nivel 2 vs 1: 50–0 (z=7,07); nivel 3 vs 1: 50–0 (z=7,07); nivel 3 vs 2: 45–5 (z=5,66). Nivelurile 4–5 nesimulate (prea lente); doar 9×9.
- Problemele noi apar automat și în «Provocarea zilei» (se alege din toate cele 18).

### Neimplementat și de ce
- Estimarea de scor în timpul partidei: există deja (butonul «Estimează teritoriul», estimare prin playout-uri, etichetată ca propunere); nu am adăugat un al doilea număr simplu, deoarece ar fi mai puțin fiabil decât cel existent.
- Statistici comune între jocuri / multiplayer unificat: rămân neimplementate (aplicații separate, izolate).
- Nivelurile AI existau deja (5 niveluri = 0/100/500/2500/10000 iterații); aici s-au adăugat doar verificări prin simulare.

## 2.1.0 — 2026-10-27 (anterior: v2.0.0)

Recenzie 2026-10-27.

### Implementat
- Buton «Începător»: tablă 9×9, AI ușor, reguli chinezești, fără handicap (preset `beginner`), cu notă explicativă, în 8 limbi.
- Remediere: versiunea afișată în subsol era fixată în cod (v 2.0.0); acum 2.1.0.
- Test nou `tests/incepator.test.mjs` (7 verificări).

### Neimplementat și de ce
- Probleme (tsumego) noi: nu au fost adăugate, deoarece fiecare ar trebui verificată de solver (există deja un set verificat).
- Estimare de scor în timpul partidei: neimplementat în această rundă (analizatorul de teritoriu existent rămâne neschimbat).
- AI cu niveluri de dificultate: neimplementat în această rundă (necesită calibrare și teste dedicate pe motorul jocului).
- Statistici comune între jocuri: neimplementat (ar cere un spațiu de stocare partajat între aplicații separate, contrar izolării actuale).
- Mod multiplayer local unificat între jocuri: **planificat**, NU acum; jocurile rămân separate.
