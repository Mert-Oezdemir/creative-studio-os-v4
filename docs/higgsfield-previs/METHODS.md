# Teknik eğitim / Methods

Kaynak: [eğitim videosu](https://www.youtube.com/watch?v=OiULPvTJ-0E). Aşağıdaki anlatım özgün bir çalışma kılavuzu, birebir transkript değildir.

## 1 — 3D blocking / Previsualization (01:25–05:16)
Önce düşük detaylı sahnede mekânı, aktörü ve kamera rotasını oluştur. Blender'da sahne ölçeği, fps, başlangıç/bitiş kareleri, kamera lensi ve hedef nesnesi belirle. Konum ve dönüşlere keyframe ekle; Graph Editor'da hız eğrilerini düzelt. Kamera görünümünde animasyonu oynat, çakışmaları kontrol et. Gri taslak videoyu dışa aktar. Modelin desteklediği hareket/video referansı ve görünüm görselleriyle gerçekçi dönüşüm iste.
Örnek ajan komutu: "Build a local-only 5-second corridor blockout, 24 fps, one mannequin walking, rear tracking camera transitioning to side profile. Use simple geometry; no cloud generation. Save a new scene and preview for approval."
Kameranın gerçek Blender hareketi kesin olabilir; generatif sonuç birebir garantili değildir.

## 2 — Çok karakterli mekânsal süreklilik (05:55–09:26)
Masa, sabit oturma düzeni ve karakterleri ayırt eden renkli proxy'ler. Oturma haritası (ID, konum, yön), konuşma sırası, bakış ekseni, 180 derece kuralı, dört kamera kesmesi ve diyalog zaman kodları. Marker'larla kamera kesmeleri, her çekimde kadraj ve devamlılık kontrolü. Tek seferde altı kişilik 30 saniye yerine önce 2 kişilik 5–8 sn çekim test et. Konuşmacı sesi/yüzü, dudak senkronu, el ve bakış tutarlılığı denetlenmeli. Gerekirse ayrı çekim veya seslendirme kullan.

## 3 — Camera choreography (10:14–13:20)
- Orbit: ürün çevresinde hedefe bakan kamera, sabit yarıçap veya yumuşak geçiş.
- Dolly in/out: kamerayı hareket ettir; lens değişimi ile karıştırma.
- Truck/tracking: paralel takip; aktör/kamera hızlarını eşleştir.
- Crane/floor-rise: dikey geçiş, katlar ve geçiş örtüleri; kesintisiz rota önizlemesi.
- Robo-arm: bir eğri boyunca kamera, ayrı hedef nesnesi, hızlanma ve frenleme.
- Handheld: küçük kontrollü konum/dönüş sapmaları; gereksiz titreşim yok.
- Dolly zoom: uzaklık ve odak uzunluğu birlikte değişir; kadrajı ölç.
Blender Curve + Follow Path, Track To/Damped Track, keyframe ve Graph Editor ile yerelde kur. Kamerayı nesnenin içinden geçirme. Lens ve perspektifi kontrol et. Kısa hareketi referans olarak test et; AI sonucun sapabileceğini kabul et.

## 4 — HyperMotion / ürün reklamı (13:20–16:20)
Silindir ambalaj, küre meyve, küp buz. Patlama yerine kontrollü görsel ayrılma, havada durma, birleşme ve final hero shot. Karmaşık sıvıyı Blender simülasyonu yapmadan ayrı AI/yerel çekim olarak ele al; kesin sıvı fiziği garanti değil. Hız rampası: hızlı giriş → kısa duruş → hızlanarak geçiş. Müşteri önce animatiği onaylar, revizyon yerelde yapılır. Referans görseller gerçek ürünün şekli/etiketiyle uyumlu olmalı; logoyu ve sloganı montajda gerçek yazı ile ekle.

## 5 — Reusable previs / style layer (17:22–19:31)
Yapısal katman: sahne, kamera, kesme, hareket, zamanlama. Görsel katman: karakter, kostüm, mekân yüzeyi, aydınlatma ve stil. Aynı animatiği gerçekçi, 2.5D kâğıt kolaj, çizgi roman, anime, oyuncak gibi stillerle yeniden yorumla. Stil değişimlerinin her biri yeni üretim maliyeti doğurabilir. Aynı kesmelerin kare kare eşleşeceği garanti değildir.
Şablonlar: orbit, macro reveal, product rise, exploded view, hero loop, tracking, crane, floor-rise, room reveal, dialogue, parallax, sticker, stop-motion, infinite zoom, portal, match cut, whip pan.

## Eklenti ve referanslar
Scene Builder: düzenlenebilir sahne; 3D Model: mesh; Character Animation: rig/animasyon; Image: görsel; Video: klip; Camera: kamera iş akışları; Asset: kütüphane. Eklenti bulut üretimi ile yerel Blender sahne düzenlemesi ayrı işlemlerdir. Bridge ajan aracıdır; genel MCP varlık üretimidir. Ücretli işlem öncesinde onay.
Seedance 2.5 modelinin desteklenen arayüzünde video/görsel/ses referanslarını ayrı rollerle tarif et; UI'daki gerçek referans etiketlerini kullan, hayali @etiket yazma. Elements ve süre sınırları hesap/arayüz sürümüne göre kontrol edilmeli. Resmi rehber 2.5 için en çok 30 sn, 2.0 için 4–15 sn bildiriyor. Uzun içerikleri çekimlere böl.
