# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit; 2026-10-27 teftişi tatbiq etildi (CHANGELOG.md’ge baqıñız); birleşik yerli çoq oyunçılı rejim **planlaştırılğan**, ama ele de keçirilmegen · **Oflayn:** tam (şebekege hiç bir istek yoq)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Go (Baduk, Weiqi, Igo) bir tek oflayn HTML dosyasında: 5×5–19×19 tahta, dört qaide toplamı, yapay zeka raqibi (MCTS), 12 oynalıp olğan variant, dersler, çözüci tarafından teşkerilgen tsume meseleleri ve SGF.

**Canlı ilova:** https://chiuta.github.io/Go-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Bir atlas (18 varaq: kelip çıqışı, qaideler, yaqınlaştırmalar ⚠, menbalar) ve yerli yapay zeka raqibine qarşı aqiqiy Go oyunı (Monte-Carlo ağaç araştırması; LLM degil, nöral şebeke degil). Qaide motorı arayüzden ayrı ve Node’da sınalğan. Şebekege hiç bir istek yoq.

## Hasiyetler (kodda ve sınavlarda teşkerilgen)

- **Tahtalar:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinatalar, ölçeklenebilir SVG’de büyük taşlar; işaretler: soñki yürüş, ko, taxmin etilgen topraq; üzerine kelgende ögbaqış.
- **Kodda qaideler:** zincirniñ nefes noqtaları boyunca yeñip alıw; intihar yasaq (Yapon, Çin, AGA) yaki izinli (Tromp–Taylor / özel); basit ko, noqta superko’sı (PSK) ve vaziyet superko’sı (SSK).
- **Qaide toplamları:** Yapon (topraq + esirler, komi 6.5, ⚠), Çin (saha, 7.5, ⚠), AGA (saha; pas taşları tek paritet içün sayıla, saha hesabına QOŞULMAY, 7.5, ⚠), Tromp–Taylor (resmiy, avtomatik hesap, ölü taşlarnı işaretlemesiz, 7.5), özel. Deñiştirilebilir komi; fora ile: Yapon/TT 0.5, AGA 0.5+(h−1), Çin h.
- **2–9 fora** 9×9, 13×13, 19×19 tahtalarında standart yerleşimlerle.
- **Oyunnıñ soñu:** eki pas → ölü taşlarnıñ işaretlenüvi (bir gruppağa basıp) yapay zekanıñ avtomatik teklifi ile (tasdıq ile) → tafsilatlı hesap (taşlar, topraq, esirler, komi, bitaraf noqtalar).
- **Rejimler:** yapay zekağa qarşı (rengni özüñiz saylaysıñız yaki tesadüfiy), bir ekranda eki oyunçı, 2-ge-2 Rengo (ortaq ve raqipler yapay zeka ola bilir), yapay zekağa qarşı Phantom Go ⚠.
- **Yapay zeka:** MCTS (UCT + RAVE), yengil oynavlar ile (atari’den yeñip almalar/qaçışlar, 3×3 nümuneler, öz közlerini toldırmay, öz-atari’den qaçınır), sazlanabilir iterasyon ve vaqıt ile 5 daraca, «Toqtat / az oyla» düymesi, Web Worker’de (Blob’tan) çalışa ve ruhset olmasa, esas ipte ~20 ms’lik parçalarda.
- **Atlasnıñ oynalıp olğan variantları:** Atari-Go (Capture Go / Ponnuki-Go: ilk yeñip alış; ihtiyariy olaraq 5 yaki 10 taş maqsadı), kiçik tahtada Go (5×5, 7×7), NoGo, Rengo, Phantom Go ⚠, çalışqan saatli Byo-yomi (esas vaqıt + devirler).
- **İpucı** (💡, taşlar körüngen oyunlarda): yerli yapay zeka sizge yürüş teklif ete (Monte-Carlo araştırması, işaret içün), tasdıqlamaq yaki ret etmek içün yürüş olaraq körsetile.
- **Avtomatik saqlav:** bitmegen oyun er yürüşten soñ yerli saqlana; soñki açılışta «Oyna» sekmesi «Oyunnı devam ettir» yaki «Saqlavnı sil» teklif ete (tekrar oynav ile teşkerilgen; bozuq saqlavlar ret etile).
- **İnteraktiv dersler** (6): taşlar, nefesler, yeñip alıw, ko, eki köz, seki.
- **18 tsume-go meselesi**, er biriniñ çözümi qaba küç çözücisi tarafından tasdıqlanğan («Çözüci neni kafillik bere» baqıñız); doğru/yañlış cevabı, müdafaacınıñ cevabı ile; «Çözümni köster» adım-adım.
- **6 yañı tsumego meselesi** (endi 18), ğayrı-ilova içindeki çözüci ile teşkerilgen: çözüm = eñ az derinlikte yeñüv yürüşleri, derinlik+2’de sabit, er yañlış yürüş reddeldi (`tests/tsume-verify.test.mjs`, 92 teşkerüv). Adlar RO/EN; diger tiller maşina tercümesidir.
- **YZ daracaları aqiqiydir (simülâsiya ile teşkerilgen)**: `tests/niveluri-sim.test.mjs` er jüpke 50 YZ-qarşı-YZ oyunı oyna (9×9, komi 7.5, Tromp–Taylor qaideleri, 2 tesadüfiy açılış yürüşi, almaşqan renkler): 2-nci daraca (100 iterasyon) 1-nci daracanı (0 iterasyon) 50–0 yeñe (z=7.07); 3-nci daraca (500) 1-nci daracanı 50–0 yeñe (z=7.07); 3-nci daraca 2-nci daracanı 45–5 yeñe (z=5.66). 4-nci ve 5-nci daracalar simülâsiya etilmedi (pek yavaş); netice tek 9×9 içün.
- **SGF:** eksport (yürüşler, fora, komi, netice ile); sıqı ayırıcı ile import ve tekrar oynav (FF[4], tek esas çizgi, çeklemeler: 2 MB, 30 000 düğüm, derinlik 256; hiç bir şey icra etilmey); «Oyunnı bu yerden devam ettir».
- **Arayüz:** tam klaviatura (oqlar + Enter, P = pas, U = keri al), «yürüşni tasdıqla» rejimi (sensorlı ekranlarda ög belgilengen), telefonda 1×/1.6×/2.2× yaqınlaştıruv, 390 px’te gorizontal aydırmasız; keri alıw tek yapay zekağa qarşı yaki tasdıq ile; ses yoq.
- **Arayüz ve mezmun 8 tilde** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU maşina ile tercüme etilgen, ana tilli sözcüler tarafından teşkerilmegen) avtomatik añlav ile; uzun metinler (atlas, 6 interaktiv ders, tsume mesele adları, «Aqqında», komi notu) de bütün tillerge tercüme etilgen. Olğan alında qaldı: atlas varaqlarınıñ «menbalar» sahası (citatalar, has adlar) ve «Ecoul Stringurilor» bediiy adı. Açar paritetini bir skript teşkere. Go terminologiyası (meselâ, saha hesabı içün hu «felület») ana tilli oyunçı tarafından körülmege ihtiyaç duya.
- **Tesadüfiyet:** ret etüv nümunesi ile `crypto.getRandomValues` (tesadüfiy renk, YZ tohumları); tekrarlanabilir oyunlar içün «Seed» tarif.
- **Erişilebilirlik:** aria-live, körünür fokus, sensor hedefleri ≥ 44 px (ölçülgen), kontrast ≥ 4.5:1 (ölçülgen), `prefers-reduced-motion`, `<noscript>`, dinamik `lang`.

## Yañı hasiyetler (1.1.0)

Olarnıñ ekisi «Oyun masası» düymesinden açıla (eki oyunçılı oyunlar, tahlil, kündelik sınav, turnir, erişilebilirlik). Server yoq ve aşağıdakilerden ğayrı şebekege qoşulğan istekler yoq.

- **FFF.p2p vasıtasınen eki oyunçılı oyun** (WebRTC, metin yaki QR kod ile qolnen signal, server yoq). Ev saibi ğaliptir; qonaq tek ev saibi tarafından qaytarılğan nomerli yürüşlerni tatbiq ete (lockstep, vaziyet kontrol cemi ile). Yürüş, pas, teslim olıw, ölü taşlarnıñ işaretlenüvi ve hesapnıñ tasdıqı sinhronlaştırıla; beraberlik/yañı oyun teklif etile ve qabul etile. Çeklemeler: saat yoq, YZ yoq, onlayn oyunda yürüşni keri alıw yoq, sayfa tekrar yüklengenden soñ devam yoq. IP adresi raqipke körüngen; simmetrik NAT STUN/TURN talap etebilir (umumiy STUN ihtiyariy, tek dialogda açıq razılıq ile).
- **Yerli tahlilçi**: sabit tohumlı MCTS ile ğalebe ihtimalı ve hesap taxmini (tahta ölçüsine köre 800/500/250 iterasyon), demek ki aynı vaziyet içün aynı netice; ağımdaki oyunnıñ qıyas ile «Teşkerüvi» (grafik ve baalamanı ≥ 20 puanğa deñiştirgen yürüşler ile). Bu istatistik taxmindir, professional daracadaki motor degil.
- **Kündelik sınav**: taqvim tarihinden yerleştirilgen taşlarlı 9×9 tahta (aynı künde er kes içün aynı), ögünden olğan 18’den künniñ tsume meselesi; saqlanğan ardı-ardına künler seriyası yerli saqlana. Şebeke yoq.
- **«Neden yürüş yapa bilmeym?»**: er qanunsız yürüşke añlatma berile (bandır noqta, yasaqlanğan yürüşli ko, yürüş nomerli superko, zincir ölçülü intihar, NoGo, ve h. b.), ekran oqıycılar içün de ilân etile; ayrı düyme ve `?` tuşı.
- **Klaviatura ve sesli ilânlar**: tahtada oqlar ile imleç, oynamaq içün Enter/Space, `W` (vaziyet), `C` (koordinatalar), `L` (soñki yürüş), `S` (hesap); aria-live saha ve ihtiyariy olaraq, kitniñ `tts` modulı vasıtasınen ses (Web Speech, yerli).
- **Yerli Elo turniri**: siz + YZ raqipleri (Elo 500 + 200·daraca), ev-ve-qonaq dairevi sistema, netice esasında yañıdan esaplanğan cedvel; YZ-qarşı-YZ oyunları 5×5/7×7/9×9’da azaltılğan iterasyonlarnen simülâsiya etile (Tromp–Taylor); Elo sırası nisbiy ve işaret içündir.
- **FFF kiti** tatbiq etildi: `core, label, bundle, qr, p2p, tts` (şeffaflıq penceresi, `app.json`). CSP `default-src 'none'` olaraq qala; tek skript hashleri yañıdan esaplandı.

## Variantlar

| Ad | Oynalamı? | ⚠ Yaqınlaştırmalar |
|---|---|---|
| Go (klassik), 9×9 / 13×13 / 19×19 | ebet | — |
| Yapon qaideleri (topraq) | ebet | ⚠ seki: seki içindeki közler añılmay; basit ko («netice yoq» yoq); hakem qaideleri yoq |
| Çin qaideleri (saha) | ebet | ⚠ resmiy tekrarlav qaidesi yerine noqta superko’sı; komi 7.5 (zamanaviy qıymet) |
| AGA qaideleri | ebet | ⚠ audit vaqtında 1991 AGA metni ile teşkerilgen; tekrarlav içün vaziyet saylanğan; hakem yoq |
| Tromp–Taylor | ebet | — (resmiy; intihar izinli, avtomatik hesap) |
| Kiçik tahtada Go (5×5, 7×7) | ebet | — |
| Fora 2–9 | ebet | ⚠ an’anaviy yerleşimler tek 19×19’da; 9×9/13×13’te ekstrapolâsiya etilgen (audit vaqtında teşkerilgen) |
| Atari-Go / Capture Go / Ponnuki-Go (maqsad 1, 5 yaki 10) | ebet | — |
| NoGo | ebet | — (qanunlı yürüşi qalmağan yeñile) |
| 2-ge-2 Rengo | ebet | — (komandanıñ oyunçıları almaşa; boş yerler içün YZ) |
| Phantom Go | ebet | ⚠ YZ gizli taşlarıñıznı bilmey ve bandır noqtalarnı denemege bile; saha hesabı; oyun devamında SGF eksportı yoq |
| Byo-yomi | ebet | — (devirli saat; vaqıt aşqanda yeñilesiñiz) |
| Pair Go, toroidal, altıburçlı, üç oyunçılı, Ing, Yañı Zelandiya | tek atlas | — |

## Tsume çözücisi neni kafillik bere

Er mesele içün, transpozisiya cedveli ile alfa-beta araştırması, körsetilgen kiçik sahada, körsetilgen ilk yürüşniñ oyunçığa maqsadnı (maqsad gruppa yeñip alınğan yaki Benson algoritmine köre şartsız tirik) er HER bir müdafaağa, pas da dahil, qarşı en çoq D yarım yürüşte mecburlamağa imkân berdigini tasdıqladı; yeñüv yürüşleriniñ toplamı da D+2’de teşkerildi. Kafillik bermey: ko, seki yaki «sekide tirik» muvafaqiyet sayılmay; tek basit ko; saha izolâ etilgen (kvadrat ile işaretlengen divarlar daimiydir); bütün oyunda biriciklik davası yoq. 12 mesele şunlardır: öldürmek içün 6 köz-saha şekili (sırada 3, egri 3, T 4, kvadrat 4, iri 5, haç 5), tiriltmek içün 4 ve araştırma ile tapılğan 2 kiçik yeñip alış. Tesuji’niñ zenginrek toplamı (snapback, ladder, net) kirsetilmedi: çözüci tasdıqlağan ve aynı zamanda tabiiy meseleler tapmadım.

## Qullanıcı qılavuzı

1. «Oyna» sekmesi: variantnı, tahtanı, qaide toplamını, rejimni ve YZ daracasını saylañız; «Oyunnı başla». (Yaki «Atlas» → «▶ Oyna» ile hazır sazlama içün.)
2. Tıqlav/dokunuv ile yürüşiñiz (telefonda yürüşni tasdıqlaysıñız) yaki klaviatura ile: oqlar = imleç, Enter = taşnı qoy, P = pas, U = keri al.
3. «Topraqnı taxmin et» düymesi istatistik taxmin köstere; «Toqtat / az oyla» YZ’niñ oylavını qısqartır.
4. Eki pastan soñ ölü taşlarnı işaretlersiñiz: gruppağa tıqlañız (yaki «Avtomatik teklif et»), soñra «Hesapnı tasdıqla». Tromp–Taylor’da hesap avtomatik.
5. «SGF eksport» oyunnı yükley; «SGF» sekmesi dosyanı yaki yapıştırılğan metinni yükley ve tekrar oynay.
6. «Dersler» ve «Meseleler» derhal cevap bere; ilerleme yerli saqlana (brauzer izin berse).

## YZ daracası (dürüst tasvir)

LLM degil ve nöral şebekesi yoq. Yengil oynavlı MCTS: 9×9’da ~7 700 oynav/san. ve 19×19’da ~1 600/san. Node’da (sınav makinası); brauzerde deñişe. 1–5 daracalar 0 / 100 / 500 / 2 500 / 10 000 iterasyon demek (vaqıt çeklemesi ile). 9×9’da, komi 7.5, Çin qaideleri, almaşqan renklerle ölçülgen (`tests/match.js`, `tests/vs_random.js`):

| Oyun (9×9, komi 7.5, almaşqan renkler) | Netice | Oyunlar |
|---|---|---|
| 1-nci daraca (evristik, 0 iterasyon) qarşı tesadüfiy | 34–6 (85%) | 40 |
| 2-nci daraca (100 iterasyon) qarşı tesadüfiy | 100–0 (100%) | 100 |
| 3-nci daraca (500 iterasyon) qarşı tesadüfiy | 40–0 (100%) | 40 |
| 2-nci daraca qarşı 1-nci daraca | 40–0 | 40 |
| 3-nci daraca qarşı 2-nci daraca | 31–9 (78%) | 40 |
| 4-nci daraca (2 500) qarşı 3-nci daraca | 21–9 (70%) | 30 |
| 5-nci daraca (10 000) qarşı 4-nci daraca | 15–5 (75%) | 20 |

20–40 oyunda, ≤ 40 oyunlı satırlar içün ışançlıq aralığı (95%) ±15–20 yüzde puanı mertebesindedir; daracalar arasındaki farqlar aqiqiy, ama aniq qıymetler degil. Oyunlar YZ qarşı YZ’dir (aynı motor), onıñ içün daracalar arasındaki küç farqları, belki, insanlarğa nisbeten fazla baalanğan.

Derece ÖLÇÜLMEDİ (qurulış muhitinde baalanğan motor yaki mevzu insan oyunçılar yoq); er hangi kyu muqabili taxmin olur, onıñ içün hiç biri da'va etilmey. 1–2 daracalar mutlaq yañı başlağanlar içündir. 19×19’da çoq zayıf ve yavaş. YZ aldatmay: tek tahtanı, yürüş tarihını ve qaidelerni ala; Phantom Go’da tek öz taşları ve aşikâr olğanlarnen oyna.

## Sınavlar (8-nci devir)

`tests/fff-r8.test.mjs` (Playwright, şebeke bloklanğan, `node tests/fff-r8.test.mjs`): 10 bölük, 120 teşkerüv, 0 hata — eki sayfa arasında P2P (loopback), deterministik tahlilçi, tarih ile belgilengen kündelik sınav, qanunsız yürüşler içün añlatmalar, klaviatura, Elo turniri, 0 ihlâl ile axe-core (dialoglar ve kit penceresi dahil), 0 `pageerror`/CSP ihlâli, 360×740 ve 1280×800’de gorizontal taşuv yoq. Ilova tek qara temalıdır, onıñ içün kontrast bir temada teşkerile.

## Evelki sınavlar (paket dışında)

`scratchpad/new/games_work/Go-fara-frontiere/` içinden (paket dışında) çalıştırılır:

- `node tests/run.js` — 158 teşkerüv, 0 hata: klassik yapılar (ladder ve snapback araştırma ile tapılıp referans tatbiqatı ile tekrar oynalğan, ko, seki, intihar, intihardan evel yeñip alıw), superko, qolnen esaplanğan netice ile vaziyetlerde Yapon qarşı Çin hesabı (hesap eşitligi: saha farqı eksi topraq farqı = Qara tarafından qoyulğan taşlar eksi Aq tarafından qoyulğan taşlar, Sensei’s Library’ge köre), fora, byo-yomi saati, SGF (600 oluşturılğan oyunda round-trip; pek büyük, pek derin yuvalı, pek büyük qıymetli yaki bozuq dosyalarnıñ ret etilüvi).
- Müstaqil referans tatbiqatı (qaba küç flood-fill) ile qıyas: 588 oyunda 100 000 tesadüfiy vaziyet, 602 976 qanunlıq teşkerüvi, 0 ayrılıq (`tests/run.js` içinde).
- `node tests/fuzz.js 9 500` — 9×9’da 500 YZ-qarşı-YZ oyunı (52 291 yürüş), er yürüş referans ile teşkerildi: 0 qanunsız yürüş, 0 invariant ihlâli. `node tests/fuzz.js 13 100` — 13×13’te 100 oyun (20 839 yürüş): 0 qanunsız. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 qanunsız.
- `node tests/vs_random.js 100 100` — 100 iterasyonlı MCTS tesadüfiy oyunçını 9×9’da 100–0 yeñe (talap ≥ 95%).
- `node tests/tsume_verify.js` — 18 meseleni tekrar çöze: saqlanğan çözüm, eñ az derinlik, D+2’de sabitlik, er yañlış yürüşniñ ret etilüvi.
- `node tests/i18n-parity.js` — 254 açar × 7 til, aynı yer tutuvcılar, kodda qullanılğan bütün açarlar mevcut. `node tests/rng.js` (`secureInt` birörnekligi, tekrarlanabilir tohum), `node tests/contrast.js` (≥ 4.5:1), `node tests/stamp_overflow.js` (uzun oyunlarda tapılğan hata içün regressiya: flood-fill’de Int32 sayğıcınıñ toşuvı).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 UI teşkerüvi, 0 hata — klaviatura, keri alıw, til deñiştirüvi, SGF eksport/import, yañlış SGF ret etildi, UI vasıtasınen bütün 12 meselení çözüv, işaretlenüv ve hesap ile tam 5×5 oyun, bütün 12 oynalıp olğan hazır sazlama, topraq taxmini, byo-yomi saati, telefon 390 px (gorizontal aydırma yoq, hedefler ≥ 44 px, yürüş tasdıqı), bloklanğan `localStorage`, Worker yoq (fallback), 0 şebeke isteği, 0 konsol hatası.

## Gizlilik ve şebeke

Hesap ve telemetriya yoq; ög belgilengen olaraq şebeke istekleri yoq. Tek «Eki oyunçılı oyun»nı açıq başlatqanıñızda raqipke doğrudan WebRTC bağlantısı açıla (signal qolnen kopiyalanğan; umumiy STUN tek açıq razılıq ile). Qatı CSP (`default-src 'none'`, skript tek SHA-256 hash ile ruhset etilgen, `worker-src blob:`, `connect-src` yoq). `localStorage` (try/catch içinde) tek til, sazlamalar, çözülgen meseleler, yerli istatistika ve tek bitmegen oyunnıñ avtomatik saqlavı içün (`go-fara-frontiere.save.v1`: sazlamalar, yürüşler, renkiñiz ve tohum; Phantom Go yaki saatli oyunlar içün degil; oyun soñunda yaki «Saqlavnı sil» ile silinir). Altbilgideki Buy Me a Coffee bağlantıları tek tıqlağanda açıla (`rel=noopener`).

## Çeklemeler ve ihtarlar

- Qaideler (komi, ko, intihar, seki, hesap, fora) audit vaqtında Wikipedia «Rules of Go»/«Komi», 1991 AGA metni (British Go Association) ve 1989 Yapon qaideleri (CMU) ile teşkerildi; tüzetmeler çıqtı (AGA pas taşları, fora oyunlarında komi). Resmiy Çin qaideleri ve Nihon Ki-in 2003 tamamen oqulamadı (⚠).
- «Seed» oyunnı tek YZ vaqıt çeklemesinden toqtatılmağanda tekrarlay (iterasyonlar makina tezligine köre deñişebile).
- Seki: ortaq nefesli noqtalar bitaraftır, ama seki içindeki közler añılmay; Yapon qaidelerinde «netice yoq» olmağan basit ko; 4·n² yürüşte emniyet çeklemesi (beraberlik).
- Topraq taxmini ve ölü taş teklifi istatistikdir ve yañlış ola bile.
- Phantom Go yaqınlaştırılğan (YZ'niñ gizli taşlarıñız aqqında malümatı yoq; bandır noqtalarnı denemege bile).
- YZ 19×19’da zayıf; klub daracasındaki oyunçı degil.
- «Tek atlas» variantlar tatbiq etilmegen.
- Eki oyunçılı oyun: saat/YZ/keri alıw yoq, tekrar yüklengenden soñ devam yoq; SGF ve yeñip alınğan taşlar ayrıca sinhronlaştırılmay. Tahlilçi ve turnir simülâsiyaları azaltılğan iterasyonlarnı qullana ve yaqınlaştırılğandır.

## Menbalar

Sensei’s Library (Yapon qaideleri, Çin qaideleri, AGA qaideleri, Tromp–Taylor qaideleri, Ko, Superko, Komi, Handicap, Seki, Scoring) · Tromp–Taylor qaideleri · American Go Association · SGF FF[4] spesifikasiyası · D. B. Benson (1976, şartsız ömür) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Qısmen audit vaqtında onlaynda teşkerildi (audit raportına baqıñız).

## Yerlide çalıştırmaq

`index.html` dosyasını yükleñiz ve brauzerde açıñız; internetsiz çalışa.

## Tarih / Deñişiklikler jurnalı

### 1.2.9 — 2026-10-23

- Tüzetme: altbilgide köstergen versiya eski edi (1.2.6); CSP hashleri yañıdan esaplandı.

### 1.2.8 — 2026-10-23

- Saqlav: açarlar endi ilova ög ekini taşıy (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); mevcut malümat başlanğanda eski açar(lar)dan (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`) avtomatik köçürile ve eski `.fff.json` yedekleri de import etile (fff-kit 1.2.0).
- Dialoglar: yerli `alert`/`confirm`/`prompt` pencereleri aynı davranışnen erişilebilir, tercüme etilgen `FFF.dialog` dialoglarına (klaviatura, fokus tuzağı, Escape) deñiştirildi (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: sensor hedefleri ve eñ kiçik metin ölçüsi. Sensor hedefleri/metin ilovada tüzetildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600 000 iterasyonlı PBKDF2, clickjacking’ge qarşı qorçalav.

### 1.2.4 — 2026-10-22

Devam etken oyunnı deñiştirmek (atlastan, SGF yazısından yaki onlayn oyun başlağanda) bloklayıcı `window.confirm()` yerine kitniñ satır içi dialoginde (8 tilge tercüme etilgen) tasdıq soray; körünür klaviatura fokusı; en az 24 px checkbox hedefleri; `tests/r9-confirm.test.mjs` sınavı.

### 1.2.3 — 2026-10-22
- «Atla» bağlantısı ve variantlar atlasındaki tahta türleri (toroidal, altıburçlı) tercüme etildi; NoGo menba satırı endi Romen ve İngliz tillerini qarıştırmay; şeffaflıq panelindeki (fff-info) ad ve tasvir ve meta tasvir endi arayüz tilini taqip ete ve o deñişkende yañıla.

### 1.2.2 — 2026-10-22
- Tercüme tüzetmesi: Rengo menba işaretinde endi Romen metin yoq.

### 1.2.1 — 2026-10-19
- Bütün uzun metinler (Aqqında, 6 ders, 18 tsume adı, daraca metinleri, komi notu, atlas varaqları) fr, it, es, pt, de, hu tillerine tercüme etildi; «İngiliz tilinde metin» notı endi çıqmay. Maşina tercümeleri, ana tilli sözcüler tarafından teşkerilmegen.

### 2026 senesi 14 oktyabr — 1.1.0 versiyası
- FFF.p2p vasıtasınen eki oyunçılı oyun (lockstep), yerli tahlilçi, kündelik sınav, «neden yürüş yapa bilmeym?», sesli ilânlarnen klaviatura ile oyun, yerli Elo turniri; Macar tili (qısmen); FFF kiti (`core,label,bundle,qr,p2p,tts`); `tests/fff-r8.test.mjs` sınavları. Qaidelerde regressiya yoq (oyun motorı deñişmedi).

### 2026 senesi 12 oktyabr — 1.0.0 versiyası
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilovada körsetile

### 2026 senesi 11 oktyabr (üçünci keçiş)
- Fora oyunlarında komi aqqında not (RO/EN): AGA «h−0.5» ve «0.5 + (h−1)» aynı qıymettir, endi şu şekilde ifade etildi (evelden eki formula olğan kibi körüne edi). CSP: hash yañıdan esaplandı.

### 2026 senesi 11 oktyabr (ekinci keçiş)
- Devam etken oyunnıñ «Oyunnı devam ettir» ile avtomatik saqlavı (qatı teşkerüv + tekrar oynav, 7 tilde yañı metin); yerli MCTS motorı ile yürüş teklif etken «İpucı» düymesi; CSP: hash yañıdan esaplandı.

### 2026 senesi 11 oktyabr
- Erişilebilirlik: sekme çubuğı `<nav>` landmark içine alındı, desteklev vidjeti landmark rolüne saip; axe-core 1280 ve 360 px’te 0 ihlâl bildire.
- HTML tüzetildi: dosya soñundaki ikilengen `</body></html>` çıqarıldı; skriptniñ CSP hashi yañıdan esaplandı (CSP faal, aylanıp keçüv yoq ekeni teşkerildi).
- Lisenziya: ilovadaki «lisenziya bildirilmegen» notı `LICENSE` dosyasına uyğun olaraq MIT lisenziyası ile deñiştirildi.

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız

## Müellif

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Hulâsa

Bir tek oflayn dosyada Go (Baduk/Weiqi/Igo): 5×5–19×19, Yapon/Çin/AGA/Tromp–Taylor qaideleri (⚠ yaqınlaştırmalar hüjjetlenmiş), fora 2–9, MCTS YZ (5 daraca, Web Worker), eki oyunçılı, 2-ge-2 Rengo, Atari-Go/Ponnuki-Go, NoGo, Phantom Go ⚠, byo-yomi saati, 6 interaktiv ders, er biri qaba küç çözücisi tarafından tasdıqlanğan 12 tsume meselesi, sıqı ayırıcı ile SGF import/eksport. Arayüz 8 tilde (6’sı maşina tercümesi, teşkerilmegen), uzun metinler de tercüme etilgen. 1.1.0’da yañılıq: qol/QR signalı ile WebRTC üstünden eki oyunçılı oyun (server yoq, lockstep), yerli sabit tohumlı MCTS tahlilçi ve oyun teşkerüvi, tarihten tohumlanğan kündelik sınav, «neden yürüş yapa bilmeym?» añlatmaları, sesli ilânlarnen klaviatura ile oyun, yerli Elo turniri. Motor müstaqil flood-fill referansına qarşı 100 000 tesadüfiy vaziyette, 9×9’da 500 ve 13×13’te 100 YZ-qarşı-YZ oyununda qanunsız yürüşsiz sınaldı. Şebeke yoq, telemetriya yoq. Lisenziya: MIT (LICENSE’ge baqıñız).
