# Değişiklik Günlüğü (Changelog)

Bu proje [Anlamsal Sürümleme (Semantic Versioning)](https://semver.org/lang/tr/) ilkelerini takip eder.

## [v12.0.0] - 2026-12-09

### Eklenenler
- **Karanlık / Aydınlık Tema:** `prefers-color-scheme` uyumlu tam CSS değişken tabanlı karanlık mod ve `localStorage` kalıcılığı.
- **90° Döndürme:** Her fotoğraf kartına Sola / Sağa 90° döndürme desteği (ekstra tuval belleği ayırmadan doğrudan çizim dönüşümü ile).
- **Önizleme Üzerinde Doğrudan Etkileşim:** Önizleme görseli üzerinde sürükle-konumlandır (drag-to-pan) ve fare tekerleğiyle yakınlaştırma (wheel-to-zoom).
- **Özelleştirilebilir Dosya Ön Eki:** Varsayılan `e-Okul_` ön ekini değiştirme veya kapatma seçeneği.
- **Galeri Arama ve Filtreleme:** Dosya adı / sınıf klasörüne göre anlık arama ve `Tümü / Uyarılar` uyumluluk filtresi.
- **Open Graph & Erişilebilirlik:** `og:*` / `twitter:*` paylaşım etiketleri, SVG favicon, `role="status"` bildirimleri, klavye ile dosya bırakma alanı (`Enter`/`Space`) ve `:focus-visible` odak halkaları.
- **Test ve CI Altyapısı:** Sıfır bağımlılıklı `tests/validate.mjs`, tarayıcı içi `tests/test.html`, `.gitignore`, GitHub Actions CI (`actions/checkout@v6`, `actions/setup-node@v6`, Node 24) ve Dependabot yapılandırması.

### Düzeltilenler ve Güvenlik İyileştirmeleri
- `index.html` içindeki harici AdGuard enjeksiyon etiketleri ve `new Function(...)` (`unsafe-eval`) kullanımı kaldırılarak tam çevrimdışı ve CSP uyumlu yapı sağlandı.
- Dikey konum `0` seçildiğinde `0 || -22` nedeniyle `-22`'ye düşme hatası `parseIntSafe` ile giderildi.
- `sharedCanvas` üzerinde paralel çizim yarış durumunu önlemek için `enqueuePhotoProcess` sıralı kuyruğu eklendi.
- Web Worker hata yedeğinde `ArrayBuffer` nesnelerinin *detached* kalmasını önlemek için transfer yerine güvenli kopya gönderimine geçildi.
- `escapeHtml` tüm `& < > " '` karakterlerini kaçıracak şekilde güçlendirildi.
- `padJpegWithComSegment` çoklu `0xFFFE` COM segmenti ve 4 bayt başlık hesabı ile güncellendi.

## [v11.3.0] - 2026-12-07

- İlk GitHub yayını: Tek dosya HTML5 Canvas + Web Worker PKZIP motoru, e-Okul / biyometrik / vesikalık ölçü profilleri, ikili arama JPEG sıkıştırma ve `COM (0xFFFE)` meta dolgu, sınıf klasörü tanıma ve SVG yüz rehberi.
