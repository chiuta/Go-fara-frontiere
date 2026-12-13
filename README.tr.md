# Go fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; 2026-10-27 incelemesi uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir çevrimdışı HTML dosyasında Go (Baduk, Weiqi, Igo): 5×5–19×19 tahta, dört kural seti, yapay zekâ rakibi (MCTS), oynanabilir 12 varyant, dersler, bir çözücüyle doğrulanmış tsume problemleri ve SGF.

**Canlı uygulama:** https://chiuta.github.io/Go-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Bir atlas (18 sayfa: köken, kurallar, yaklaşımlar ⚠, kaynaklar) ve yerel bir yapay zekâ rakibe (Monte Carlo ağaç araması; LLM değil, sinir ağı değil) karşı gerçek bir Go oyunu. Kural motoru arayüzden ayrıdır ve Node'da test edilmiştir. Ağ isteği yok.

## Özellikler (kodda ve testlerde doğrulanmıştır)

- **Tahtalar:** 5×5, 7×7, 9×9, 13×13, 19×19; hoshi, koordinatlar, ölçeklenebilir SVG'de büyük taşlar; işaretler: son hamle, ko, tahmini bölge; üzerine gelince önizleme.
- **Koddaki kurallar:** zincirin özgürlükleriyle yakalama; intihar yasak (Japon, Çin, AGA) ya da serbest (Tromp–Taylor / özel); basit ko, konumsal süperko (PSK) ve durumsal süperko (SSK).
- **Kural setleri:** Japon (bölge + esirler, komi 6,5, ⚠), Çin (alan, 7,5, ⚠), AGA (alan; pas taşları yalnızca eşlik için sayılır, alan skoruna EKLENMEZ, 7,5, ⚠), Tromp–Taylor (biçimsel, otomatik puanlama, ölü taşların işaretlenmesi yok, 7,5), özel. Düzenlenebilir komi; handikaplı oyunda: Japon/TT 0,5, AGA 0,5+(h−1), Çin h.
- **Handikap 2–9**; 9×9, 13×13, 19×19 üzerinde standart konumlarla.
- **Oyun sonu:** iki pas → yapay zekânın otomatik önerisiyle (onay alınarak) ölü taşların işaretlenmesi (bir gruba tıklayın) → ayrıntılı skor (taşlar, bölge, esirler, komi, nötr noktalar).
- **Modlar:** yapay zekâya karşı (rengi siz seçersiniz ya da rastgele), aynı ekranda iki oyuncu, 2'ye 2 Rengo (ortak ve rakipler yapay zekâ olabilir), yapay zekâya karşı Hayalet Go ⚠.
- **Yapay zekâ:** hafif oynamalarla (atari'den yakalamalar/kaçışlar, 3×3 desenler, kendi gözlerini doldurmaz, kendi kendine atari'den kaçınır) MCTS (UCT + RAVE), ayarlanabilir yineleme ve süreli 5 seviye, bir "Dur / daha az düşün" düğmesi; bir Web Worker'da (Blob'dan) çalışır, buna izin verilmezse ana iş parçacığında ~20 ms'lik dilimlerle çalışır.
- **Oynanabilir atlas varyantları:** Atari-Go (Capture Go / Ponnuki-Go: ilk yakalama; isteğe bağlı olarak 5 ya da 10 taşlık hedef), küçük tahta Go (5×5, 7×7), NoGo, Rengo, Hayalet Go ⚠, çalışan saatli Byo-yomi (ana süre + periyotlar).
- **İpucu** (💡, taşların görünür olduğu oyunlarda): yerel yapay zekâ size bir hamle önerir (Monte Carlo araması, yaklaşık), onaylanacak ya da iptal edilecek bir hamle olarak gösterilir.
- **Otomatik kayıt:** bitmemiş bir oyun her hamleden sonra yerel olarak kaydedilir; bir sonraki açılışta "Oyna" sekmesi "Oyuna devam et" ya da "Kaydı sil" seçeneğini sunar (yeniden oynatmayla doğrulanır; bozuk kayıtlar reddedilir).
- **Etkileşimli dersler** (6): taşlar, özgürlükler, yakalama, ko, iki göz, seki.
- **18 tsume-go problemi**, her birinin çözümü kaba kuvvetli bir çözücüyle doğrulanmıştır ("Çözücünün neyi garanti ettiği" bölümüne bakın); savunanın yanıtıyla doğru/yanlış geri bildirimi; adım adım "Çözümü göster".
- **6 yeni tsumego problemi** (artık 18), hepsi uygulama içi çözücüyle doğrulanmıştır: çözüm = asgari derinlikteki kazandıran hamleler, derinlik+2'de kararlı, her yanlış hamle çürütülmüş (`tests/tsume-verify.test.mjs`, 92 kontrol). Adlar RO/EN'dir; diğer diller makine çevirisidir.
- **Yapay zekâ seviyeleri gerçektir (simülasyonla doğrulanmıştır)**: `tests/niveluri-sim.test.mjs` her eşleşme için 50 yapay zekâ–yapay zekâ oyunu oynar (9×9, komi 7,5, Tromp–Taylor kuralları, 2 rastgele açılış hamlesi, renkler dönüşümlü): 2. seviye (100 yineleme) 1. seviyeyi (0 yineleme) 50–0 yener (z=7,07); 3. seviye (500) 1. seviyeyi 50–0 yener (z=7,07); 3. seviye 2. seviyeyi 45–5 yener (z=5,66). 4. ve 5. seviyeler simüle edilmedi (çok yavaş); sonuç yalnızca 9×9 içindir.
- **SGF:** dışa aktarma (hamleler, handikap, komi, sonuçla); katı bir ayrıştırıcıyla içe aktarma ve yeniden oynatma (FF[4], yalnızca ana hat, sınırlar: 2 MB, 30.000 düğüm, derinlik 256; hiçbir şey çalıştırılmaz); "Oyuna buradan devam et".
- **Arayüz:** tam klavye (oklar + Enter, P = pas, U = geri al), "hamleyi onayla" modu (dokunmatik ekranlarda varsayılan), mobilde 1×/1,6×/2,2× yakınlaştırma, yatay kaydırma olmadan 390 px; geri alma yalnızca yapay zekâya karşı ya da onayla; ses yok.
- **8 dilde arayüz ve içerik** (RO/EN/FR/IT/ES/PT/DE/HU; FR/IT/ES/PT/DE/HU makine çevirisidir, anadili konuşanlarca doğrulanmamıştır) otomatik algılamayla; uzun metinler (atlas, 6 etkileşimli ders, tsume problem adları, "Hakkında", komi notu) de tüm dillere çevrilmiştir. Olduğu gibi bırakılanlar: atlas sayfalarının "kaynaklar" alanı (alıntılar, özel adlar) ve "Ecoul Stringurilor" sanatçı adı. Anahtar eşliği bir betikle denetlenir. Go terminolojisi (örn. alan puanlaması için hu "felület") anadili konuşan bir oyuncu tarafından gözden geçirilmeyi hak eder.
- **Rastgelelik:** ret örneklemesiyle `crypto.getRandomValues` (rastgele renk, yapay zekâ tohumları); yinelenebilir oyunlar için bir "Seed" seçeneği.
- **Erişilebilirlik:** aria-live, görünür odak, dokunma hedefleri ≥ 44 px (ölçülmüş), kontrast ≥ 4,5:1 (ölçülmüş), `prefers-reduced-motion`, `<noscript>`, dinamik `lang`.

## Yeni özellikler (1.1.0)

Hepsi "Oyun masası" düğmesinden açılır (iki oyunculu oyunlar, analiz, günlük meydan okuma, turnuva, erişilebilirlik). Sunucu yoktur ve aşağıdakiler dışında ağ isteği eklenmemiştir.

- **FFF.p2p ile iki oyunculu oyun** (WebRTC, metin ya da QR kodu üzerinden elle sinyalleşme, sunucusuz). Ev sahibi yetkilidir; konuk yalnızca ev sahibinin geri gönderdiği numaralı hamleleri uygular (lockstep, konum sağlama toplamıyla). Hamle, pas, teslim olma, ölü taşların işaretlenmesi ve skor onayı eşitlenir; beraberlik/yeni oyun önerilir ve kabul edilir. Sınırlar: saat yok, yapay zekâ yok, çevrimiçi oyunda hamle geri alma yok, sayfa yeniden yüklendikten sonra devam yok. IP adresi rakibe görünür; simetrik bir NAT için STUN/TURN gerekebilir (genel STUN isteğe bağlıdır, yalnızca iletişim kutusunda açık onayla).
- **Yerel çözümleyici**: sabit tohumlu MCTS ile kazanma olasılığı ve skor tahmini (tahta boyutuna göre 800/500/250 yineleme), dolayısıyla aynı konum için aynı sonuç; geçerli oyunun bir grafik ve değerlendirmeyi ≥ 20 puan değiştiren hamlelerle "Gözden geçirmesi". İstatistiksel bir tahmindir, profesyonel düzeyde bir motor değildir.
- **Günlük meydan okuma**: takvim tarihinden yerleştirilen taşlarla 9×9 bir tahta (aynı gün herkes için aynı), ayrıca mevcut 18 problemden günün tsume problemi; art arda günlerin serisi yerel olarak saklanır. Ağ yok.
- **"Neden oynayamıyorum?"**: her geçersiz hamle için bir açıklama verilir (dolu nokta, yasak hamleyle ko, hamle numarasıyla süperko, zincir boyutuyla intihar, NoGo vb.), ekran okuyucular için de duyurulur; ayrı bir düğme ve `?` tuşu.
- **Klavye ve sesli duyurular**: oklarla tahtada imleç, oynamak için Enter/Space, `W` (durum), `C` (koordinatlar), `L` (son hamle), `S` (skor); aria-live bölgesi ve isteğe bağlı olarak kitin `tts` modülü aracılığıyla ses (Web Speech, yerel).
- **Yerel Elo turnuvası**: siz + yapay zekâ rakipleri (Elo 500 + 200·seviye), iç saha ve deplasmanlı round-robin, puan durumu sonuçlardan yeniden hesaplanır; yapay zekâ–yapay zekâ oyunları 5×5/7×7/9×9 üzerinde azaltılmış yinelemelerle simüle edilir (Tromp–Taylor); Elo sıralaması görecelidir ve yaklaşıktır.
- **FFF kiti** uygulandı: `core, label, bundle, qr, p2p, tts` (şeffaflık penceresi, `app.json`). CSP `default-src 'none'` olarak kalır; yalnızca betik özetleri yeniden hesaplandı.

## Varyantlar

| Ad | Oynanabilir mi? | ⚠ Yaklaşımlar |
|---|---|---|
| Go (klasik), 9×9 / 13×13 / 19×19 | evet | — |
| Japon kuralları (bölge) | evet | ⚠ seki: seki içindeki gözler algılanmaz; basit ko ("sonuçsuz" yok); hakemlik kuralları yok |
| Çin kuralları (alan) | evet | ⚠ resmî tekrar kuralı yerine konumsal süperko; komi 7,5 (modern değer) |
| AGA kuralları | evet | ⚠ denetimde 1991 AGA metniyle karşılaştırıldı; tekrar için durumsal seçildi; hakemlik yok |
| Tromp–Taylor | evet | — (biçimsel; intihara izin var, otomatik puanlama) |
| Küçük tahta Go (5×5, 7×7) | evet | — |
| Handikap 2–9 | evet | ⚠ geleneksel konumlar yalnızca 19×19'da; 9×9/13×13'te tahmin yoluyla genişletildi (denetimde kontrol edildi) |
| Atari-Go / Capture Go / Ponnuki-Go (hedef 1, 5 ya da 10) | evet | — |
| NoGo | evet | — (yasal hamlesi kalmayan kaybeder) |
| 2'ye 2 Rengo | evet | — (takımın oyuncuları sırayla oynar; boş koltuklar için yapay zekâ) |
| Hayalet Go | evet | ⚠ yapay zekâ gizli taşlarınızı bilmez ve dolu noktaları deneyebilir; alan puanlaması; oyun sırasında SGF dışa aktarma yok |
| Byo-yomi | evet | — (periyotlu saat; süre aşımında kaybedersiniz) |
| Çift Go, toroidal, altıgen, üç oyunculu, Ing, Yeni Zelanda | yalnızca atlas | — |

## Tsume çözücünün neyi garanti ettiği

Her problem için, gösterilen küçük alanda, devşirme tablolu bir alfa-beta araması, belirtilen ilk hamlenin oyuncunun, pas dahil HERHANGİ bir savunmaya karşı en fazla D yarım hamlede hedefi (hedef grup yakalanmış ya da Benson algoritmasına göre koşulsuz canlı) zorla elde etmesine olanak tanıdığını doğruladı; kazandıran hamleler kümesi D+2'de de doğrulandı. Garanti etmedikleri: ko, seki ya da "seki'de canlı" başarı sayılmaz; yalnızca basit ko; alan yalıtılmıştır (kare ile işaretli duvarlar kalıcıdır); tüm oyunda tekliği iddia etmez. 12 problem şunlardır: öldürülecek 6 göz alanı şekli (3 sıralı, 3 bükük, 4 T, 4 kare, 5 hantal, 5 haç), canlandırılacak 4 ve aramayla bulunan 2 küçük yakalama. Daha zengin bir tesuji kümesi (snapback, merdiven, ağ) dahil edilmedi: çözücünün doğruladığı ve aynı zamanda doğal olan problemler bulamadım.

## Kullanım kılavuzu

1. "Oyna" sekmesi: varyantı, tahtayı, kural setini, modu ve yapay zekâ seviyesini seçin; "Oyunu başlat". (Ya da hazır ayar için "Atlas" → "▶ Oyna".)
2. Tıklayarak/dokunarak (mobilde hamleyi onaylarsınız) ya da klavyeyle hamle yapın: oklar = imleç, Enter = taşı koy, P = pas, U = geri al.
3. "Bölgeyi tahmin et" düğmesi istatistiksel bir tahmin gösterir; "Dur / daha az düşün" yapay zekânın düşünmesini kısaltır.
4. İki pastan sonra ölü taşları işaretlersiniz: bir gruba tıklayın (ya da "Otomatik öner"), ardından "Skoru onayla". Tromp–Taylor'da skor otomatiktir.
5. "SGF dışa aktar" oyunu indirir; "SGF" sekmesi bir dosyayı ya da yapıştırılmış bir metni yükler ve yeniden oynatır.
6. "Dersler" ve "Problemler" anında geri bildirim verir; ilerleme yerel olarak tutulur (tarayıcı izin verirse).

## Yapay zekâ seviyesi (dürüst bir açıklama)

LLM değildir ve sinir ağı yoktur. Hafif oynamalı MCTS: Node'da (test makinesi) 9×9'da ~7.700 oynama/sn ve 19×19'da ~1.600/sn; tarayıcıda değişir. 1–5. seviyeler 0 / 100 / 500 / 2.500 / 10.000 yineleme anlamına gelir (zaman sınırıyla). 9×9, komi 7,5, Çin kuralları, dönüşümlü renklerle ölçülmüştür (`tests/match.js`, `tests/vs_random.js`):

| Maç (9×9, komi 7,5, dönüşümlü renkler) | Sonuç | Oyun |
|---|---|---|
| 1. seviye (sezgisel, 0 yineleme) – rastgele | 34–6 (%85) | 40 |
| 2. seviye (100 yineleme) – rastgele | 100–0 (%100) | 100 |
| 3. seviye (500 yineleme) – rastgele | 40–0 (%100) | 40 |
| 2. seviye – 1. seviye | 40–0 | 40 |
| 3. seviye – 2. seviye | 31–9 (%78) | 40 |
| 4. seviye (2.500) – 3. seviye | 21–9 (%70) | 30 |
| 5. seviye (10.000) – 4. seviye | 15–5 (%75) | 20 |

20–40 oyunla, güven aralığı (%95), ≤ 40 oyunlu satırlar için ±15–20 yüzde puan mertebesindedir; seviyeler arasındaki farklar gerçektir, ancak tam değerler değildir. Maçlar yapay zekâ–yapay zekâdır (aynı motor), bu nedenle seviyeler arasındaki güç farkları muhtemelen insanlara göre fazla tahmin edilmiştir.

Rütbe ÖLÇÜLMEMİŞTİR (derleme ortamında dereceli bir motor ya da referans insan oyuncular yoktur); herhangi bir kyu karşılığı spekülasyon olurdu, bu yüzden hiçbiri iddia edilmez. 1–2. seviyeler mutlak yeni başlayanlar içindir. 19×19'da çok daha zayıf ve yavaştır. Yapay zekâ hile yapmaz: yalnızca tahtayı, hamle geçmişini ve kuralları alır; Hayalet Go'da yalnızca kendi taşlarıyla ve açığa çıkanlarla oynar.

## Testler (8. tur)

`tests/fff-r8.test.mjs` (Playwright, ağ engelli, `node tests/fff-r8.test.mjs`): 10 bölüm, 120 kontrol, 0 başarısızlık — iki sayfa arasında P2P (loopback), deterministik çözümleyici, tarihle belirlenen günlük meydan okuma, geçersiz hamle açıklamaları, klavye, Elo turnuvası, 0 ihlalli axe-core (iletişim kutuları ve kit penceresi dahil), 0 `pageerror`/CSP ihlali, 360×740 ve 1280×800'de yatay taşma yok. Uygulama yalnızca koyu temalıdır, bu nedenle kontrast tek bir temada denetlenir.

## Önceki testler (paket dışında)

`scratchpad/new/games_work/Go-fara-frontiere/` dizininden (paket dışında) çalıştırın:

- `node tests/run.js` — 158 kontrol, 0 başarısızlık: klasik konfigürasyonlar (aramayla bulunup referans uygulamayla yeniden oynatılan merdiven ve snapback, ko, seki, intihar, intihardan önce yakalama), süperko, elle hesaplanmış sonuçlu konumlarda Japon ve Çin puanlaması (skor özdeşliği: alan farkı eksi bölge farkı = Siyahın koyduğu taşlar eksi Beyazın koyduğu taşlar, Sensei's Library'ye göre), handikap, byo-yomi saati, SGF (üretilmiş 600 oyunda gidiş-dönüş; çok büyük, çok derin iç içe geçmiş, çok büyük değerli ya da bozuk dosyaların reddi).
- Bağımsız bir referans uygulamayla (kaba kuvvetli flood-fill) karşılaştırma: 588 oyunda 100.000 rastgele konum, 602.976 yasallık denetimi, 0 sapma (`tests/run.js` içinde).
- `node tests/fuzz.js 9 500` — 9×9'da 500 yapay zekâ–yapay zekâ oyunu (52.291 hamle), her hamle referansla doğrulandı: 0 geçersiz hamle, 0 değişmez ihlal edildi. `node tests/fuzz.js 13 100` — 13×13'te 100 oyun (20.839 hamle): 0 geçersiz. `node tests/fuzz.js var 120` — NoGo / Capture-Go: 0 geçersiz.
- `node tests/vs_random.js 100 100` — 100 yinelemeli MCTS, 9×9'da rastgele oyuncuyu 100–0 yener (gereksinim ≥ %95).
- `node tests/tsume_verify.js` — 18 problemi yeniden çözer: saklanan çözüm, asgari derinlik, D+2'de kararlılık, her yanlış hamlenin çürütülmesi.
- `node tests/i18n-parity.js` — 254 anahtar × 7 dil, özdeş yer tutucular, kodda kullanılan tüm anahtarlar mevcut. `node tests/rng.js` (`secureInt` düzgünlüğü, yinelenebilir tohum), `node tests/contrast.js` (≥ 4,5:1), `node tests/stamp_overflow.js` (uzun oyunlarda bulunan bir hata için gerileme testi: flood-fill'de Int32 sayacı taşması).
- Playwright (`pw/ui.js`, `pw/ui2.js`, `pw/ui3.js`): 84 arayüz kontrolü, 0 başarısızlık — klavye, geri alma, dil değişimi, SGF dışa/içe aktarma, geçersiz SGF reddi, arayüz üzerinden tüm 12 problemin çözümü, işaretleme ve puanlamaya kadar eksiksiz bir 5×5 oyunu, oynanabilir 12 hazır ayarın tümü, bölge tahmini, byo-yomi saati, mobil 390 px (yatay kaydırma yok, hedefler ≥ 44 px, hamle onayı), engellenmiş `localStorage`, Worker yok (yedek), 0 ağ isteği, 0 konsol hatası.

## Gizlilik ve ağ

Hesap ya da telemetri yok; varsayılan olarak ağ isteği yok. Yalnızca "İki oyunculu oyun"u açıkça başlatırsanız rakibe doğrudan bir WebRTC bağlantısı açılır (sinyalleşme elle kopyalanır; genel STUN yalnızca açık onayla). Katı CSP (`default-src 'none'`, betik yalnızca SHA-256 özetiyle izinli, `worker-src blob:`, `connect-src` yok). `localStorage` (try/catch içinde) yalnızca dil, ayarlar, çözülen problemler, yerel istatistikler ve tek bir bitmemiş oyunun otomatik kaydı için (`go-fara-frontiere.save.v1`: ayarlar, hamleler, renginiz ve tohum; Hayalet Go ya da saatli oyunlar için değil; oyun sonunda ya da "Kaydı sil" ile silinir). Alt bilgideki Buy Me a Coffee bağlantıları yalnızca tıklamayla açılır (`rel=noopener`).

## Sınırlar ve uyarılar

- Kurallar (komi, ko, intihar, seki, puanlama, handikap) denetimde Wikipedia "Rules of Go"/"Komi", 1991 AGA metni (British Go Association) ve 1989 Japon kuralları (CMU) ile karşılaştırıldı; düzeltmeler çıktı (AGA pas taşları, handikaplı oyunlarda komi). Resmî Çin kuralları ve Nihon Ki-in 2003 tam olarak okunamadı (⚠).
- "Seed" oyunu yalnızca yapay zekâ zaman sınırıyla durdurulmazsa yeniden üretir (yinelemeler makinenin hızına göre değişebilir).
- Seki: ortak özgürlüklü noktalar nötrdür, ancak seki içindeki gözler algılanmaz; Japon kurallarında "sonuçsuz" olmayan basit ko; 4·n² hamlede güvenlik sınırı (beraberlik).
- Bölge tahmini ve ölü taş önerisi istatistikseldir ve yanlış olabilir.
- Hayalet Go yaklaşıktır (yapay zekânın gizli taşlarınız hakkında bilgisi yoktur; dolu noktaları deneyebilir).
- Yapay zekâ 19×19'da zayıftır; kulüp düzeyinde bir oyuncu değildir.
- "Yalnızca atlas" varyantları uygulanmamıştır.
- İki oyunculu oyun: saat/yapay zekâ/geri alma yok, yeniden yüklemeden sonra devam yok; SGF ve yakalamalar ayrıca eşitlenmez. Çözümleyici ve turnuva simülasyonları azaltılmış yinelemeler kullanır ve yaklaşıktır.

## Kaynaklar

Sensei's Library (Japon kuralları, Çin kuralları, AGA kuralları, Tromp–Taylor kuralları, Ko, Superko, Komi, Handicap, Seki, Scoring) · Tromp–Taylor kuralları · American Go Association · SGF FF[4] belirtimi · D. B. Benson (1976, koşulsuz canlılık) · Kocsis & Szepesvári (2006, UCT) · Gelly & Silver (2007, RAVE). Denetimde kısmen çevrimiçi kontrol edildi (denetim raporuna bakın).

## Yerel çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## Geçmiş / Değişiklik günlüğü

### 1.2.9 — 2026-10-23

- Düzeltme: alt bilgide gösterilen sürüm eskiydi (1.2.6); CSP özetleri yeniden hesaplandı.

### 1.2.8 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini taşıyor (`go-fara-frontiere.prefs.v1`, `go-fara-frontiere.save.v1`, `go-fara-frontiere.r8.*`); mevcut veriler açılışta eski anahtarlardan (`gff.prefs.v1`, `gff.save.v1`, `gff_r8_*`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).
- İletişim kutuları: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışla erişilebilir, çevrilmiş `FFF.dialog` iletişim kutularıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama kaçırma (clickjacking) koruması.

### 1.2.4 — 2026-10-22

devam eden bir oyunun değiştirilmesi (atlastan, bir SGF kaydından ya da çevrimiçi oyun başlatırken) engelleyici `window.confirm()` yerine kitin satır içi iletişim kutusunda (8 dile çevrilmiş) onay ister; görünür klavye odağı; en az 24 px'lik onay kutusu hedefleri; `tests/r9-confirm.test.mjs` testi.

### 1.2.3 — 2026-10-22
- "Atla" bağlantısı ve varyant atlasındaki tahta türleri (toroidal, altıgen) çevrildi; NoGo kaynak satırı artık Rumence ile İngilizceyi karıştırmıyor; şeffaflık panelindeki (fff-info) ad ve açıklama ile meta açıklaması artık arayüz diline uyuyor ve dil değiştiğinde güncelleniyor.

### 1.2.2 — 2026-10-22
- Çeviri düzeltmesi: Rengo kaynak göndermesi artık Rumence metin içermiyor.

### 1.2.1 — 2026-10-19
- Tüm uzun metinler (Hakkında, 6 ders, 18 tsume adı, seviye metinleri, komi notu, atlas sayfaları) fr, it, es, pt, de, hu dillerine çevrildi; "metin İngilizce" notu artık görünmüyor. Makine çevirileri, anadili konuşanlarca doğrulanmamıştır.

### 14 Ekim 2026 — sürüm 1.1.0
- FFF.p2p ile iki oyunculu oyun (lockstep), yerel çözümleyici, günlük meydan okuma, "neden oynayamıyorum?", sesli duyurularla klavyeyle oyun, yerel Elo turnuvası; Macarca dili (kısmi); FFF kiti (`core,label,bundle,qr,p2p,tts`); `tests/fff-r8.test.mjs` testleri. Kural gerilemesi yok (oyun motoru değişmedi).

### 12 Ekim 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü geçiş)
- Handikaplı oyunlarda komi notu (RO/EN): AGA "h−0,5" ve "0,5 + (h−1)" aynı değerdir, artık öyle ifade ediliyor (öncesinde iki formül varmış gibi görünüyordu). CSP: özet yeniden hesaplandı.

### 11 Ekim 2026 (ikinci geçiş)
- Devam eden oyunun "Oyuna devam et" ile otomatik kaydı (katı doğrulama + yeniden oynatma, 7 dilin hepsinde yeni metin); yerel MCTS motoruyla hamle öneren bir "İpucu" düğmesi; CSP: özet yeniden hesaplandı.

### 11 Ekim 2026
- Erişilebilirlik: sekme çubuğu bir `<nav>` işaret noktasına sarıldı, destek bileşeni bir işaret noktası rolüne sahip; axe-core 1280 ve 360 px'te 0 ihlal bildiriyor.
- HTML düzeltildi: dosya sonundaki yinelenen `</body></html>` kaldırıldı; betiğin CSP özeti yeniden hesaplandı (CSP etkinken doğrulandı, atlatma yok).
- Lisans: uygulamadaki "lisans bildirilmemiş" notu, `LICENSE` dosyasına uygun olarak MIT lisansıyla değiştirildi.

## Lisans

MIT — `LICENSE` dosyasına bakın

## Yazar

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Özet

Tek dosyalı çevrimdışı Go (Baduk/Weiqi/Igo): 5×5–19×19, Japon/Çin/AGA/Tromp–Taylor kuralları (⚠ belgelenmiş yaklaşımlar), handikap 2–9, MCTS yapay zekâ (5 seviye, Web Worker), iki oyunculu, 2'ye 2 Rengo, Atari-Go/Ponnuki-Go, NoGo, Hayalet Go ⚠, byo-yomi saati, 6 etkileşimli ders, her biri kaba kuvvetli bir çözücüyle doğrulanmış 12 tsume problemi, katı ayrıştırıcıyla SGF içe/dışa aktarma. 8 dilde arayüz (6'sı makine çevirisi, doğrulanmamış), uzun metinler de çevrilmiş. 1.1.0'daki yenilikler: elle/QR sinyalleşmeli WebRTC üzerinden iki oyunculu mod (sunucusuz, lockstep), yerel sabit tohumlu MCTS çözümleyici ve oyun incelemesi, tarih tohumlu günlük meydan okuma, "neden oynayamıyorum?" açıklamaları, sesli duyurularla klavyeyle oyun, yerel Elo turnuvası. Motor, 100.000 rastgele konumda bağımsız bir flood-fill referansıyla, 9×9'da 500 ve 13×13'te 100 yapay zekâ–yapay zekâ oyununda geçersiz hamle olmadan test edildi. Ağ yok, telemetri yok. Lisans: MIT (bkz. LICENSE).
