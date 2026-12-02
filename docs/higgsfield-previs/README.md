# Higgsfield + Blender — Production Playbook / Üretim Rehberi

**Durum:** 2 Aralık 2026; araştırmaya dayalı, yerel önizleme öncelikli iş akışı. Bu belge bir çalışan entegrasyon veya ölçülmüş tasarruf iddiası değildir. İlk gerçek render ve A/B testi bekliyor.

## Başlangıç
- [Teknik eğitim ve yöntemler](METHODS.md)
- [Üretim reçeteleri ve promptlar](RECIPES.md)
- [Gerçekçi AI reklamları: storyboard, referans kilidi, oyunculuk ve kredi kontrollü revizyon](REALISTIC_COMMERCIAL.md) — mevcut ajan becerisinin reklama özel uzantısı; yeni bağımlılık veya bulut çağrısı yok.
- [Kredi bütçesi, kalite, deney ve güvenlik](OPERATIONS.md)
- [Örnek sahne planı](shot-plan.example.json)
- [Stüdyo kalite kapıları](../QUALITY_GATES.md)

## Mimari
Brief → sahne listesi → yerel referans üretimi (ComfyUI veya mevcut lisanslı varlıklar) → Blender 3D blocking + kamera → yerel MP4 playblast → görsel ve hareket referansları ayrı → maliyet kontrolü + onay → Higgsfield web Reference-to-Video / Seedance → kalite kontrolü → FFmpeg/Remotion/DaVinci ile montaj, gerçek tipografi ve altyazı → teslim + varlık kataloğu.

| Katman | Araç | Rol |
|---|---|---|
| Yönetmenlik | ChatGPT/Claude/Codex | Brief, shot list, prompt, Python taslağı |
| Sahne | Blender | Geometri, keyframe, lens, kamera, animatik |
| Canlı köprü | Higgsfield Bridge | Yetkili ajanın açık Blender sahnesiyle çalışması |
| Referans | ComfyUI, Asset Forge türü yerel sistem | Taslak, doku, karakter ve ürün referansları |
| AI üretim | Higgsfield Video/Cinema Studio, Seedance | Hareket referansından görsel dönüşüm |
| Görsel | Soul, Nano Banana, GPT Image, Seedream, FLUX (erişime göre) | İnsan, ürün, kompozisyon, düzenleme |
| Montaj | Remotion, FFmpeg, DaVinci Resolve | Yerel yazı, ses, kurgu, teslim formatı |
| Yönetim | Creative Studio OS | Varlık kaydı, haklar, tekrar kullanılabilir sahne ve kalite kapıları |

Blender yerel hesaplama yapar; eklentideki bulut üretimleri kredi tüketebilir. Desteklenen web Unlimited hakları başka yüzeylere otomatik taşınmaz. Önce mevcut paketin haklarını ve Generate düğmesindeki fiyatı kontrol et. Başka API anahtarına dayalı bir sistem mevcut üyeliğin bakiyesini otomatik kullanmaz.

## Kurulum
1. Blender'ın resmi dağıtımını kur (Higgsfield eklentisi için 5.1+, Windows/macOS; güncel uyumluluğu kontrol et).
2. Resmi eklentinin ZIP dosyasını indir, açmadan Blender penceresine sürükle veya Preferences > Add-ons > Install ile kur; giriş yap.
3. İsteğe bağlı uyumlu ajan bağlantısına Higgsfield Bridge adını ve https://bridge.higgsfield.ai/mcp adresini ekle, yetkilendir. Genel üretim MCP endpoint'i ile Blender Bridge'i karıştırma. Bağlantı yoksa yerel Blender Python veya manuel keyframe ile ilerle.
4. Boş test sahnesinde tek silindir, bir kamera, 5 saniye hareket kur. Ajanı kullanırken önce yalnız yerel sahne oluşturmasını iste; AI üretimine açık onay olmadan geçme.
5. 24 fps veya teslim formatına göre 30 fps; çıktı klasörü, oran ve frame aralığını ayarla. Viewport Render Animation / playblast ile referans MP4 çıkar; sürüme göre FFmpeg ile PNG dizisini MP4'e çevir. Önizlemede kamera kesmeleri, nesne boyutları ve hareket hızını kontrol et.
6. Higgsfield web Video ekranında uygun Reference-to-Video modeli seç; hareket videosu ve görsel referans ekle. Süreyi referansla eşleştir, referans rollerini promptta belirt. İlk deneme 4–5 sn; fiyatı ve modunu kontrol et. Sonra gerekirse uzun sekansa geç.
7. Nihai dosyayı indir, yerel montaj ve kalite kontrolünden geçir. Orijinal referansları ve onaylanan promptu sakla.

## Birincil kaynaklar
- [Eğitim videosu: How To Save AI Credits With Higgsfield + Blender](https://www.youtube.com/watch?v=OiULPvTJ-0E) — yöntem örnekleri; iddia edilen sonuçlar bağımsız benchmark değildir. Otomatik transkriptteki eklenti/ajan isimleri hatalı olabilir.
- [Higgsfield Blender eklentisi](https://higgsfield.ai/plugins/blender)
- [Resmi eklenti rehberi](https://higgsfield.ai/blog/higgsfield-blender-plugin)
- [Seedance kullanım rehberi](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-seedance)
- [Resmi entegrasyonlar](https://higgsfield.ai/creator-hub/help-center/integrations/external-integrations-higgsfield)
- [Blender](https://www.blender.org/download/), [Remotion lisans koşulları](https://www.remotion.dev/docs/license), [FFmpeg](https://ffmpeg.org/), [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve).

Bu açık depoya özel proje belgeleri, kişisel fotoğraflar, gerçek müşteri verileri, gizli anahtarlar veya üçüncü taraf eğitim transkriptinin tamamı eklenmez.

## Motion graphics — dört üretim rotası

Genel ve tekrar kullanılabilir [Fable 5.2 vaka uyarlaması](https://github.com/Mert-Oezdemir/video-uretim-atolyesi/blob/main/integrations/motion-design/STAGED-MOTION-WORKFLOW.md) Video Üretim Atölyesi'nde tutulur. 2D explainer, talking-head, kod tabanlı 3D ürün ve launch için varlık/tasarım onayı, düşük/yüksek çözünürlük açı ayrımı, görüntü kilidi, katmanlı revizyon ve kareye senkron ses kuralları uygulanır. `staged_motion.py` yalnız offline plan, bütçe ve kanıt kontrolüdür; sağlayıcıya bağlanmaz. [İlgili PR ve test kaydı](https://github.com/Mert-Oezdemir/video-uretim-atolyesi/pull/4). Gerçek cihaz ve bulut pilotları bu deponun mevcut backlog ve açık onay kapılarına bağlıdır; özel veri burada tutulmaz.
