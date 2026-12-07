<img width="1499" height="1098" alt="Untitled" src="https://github.com/user-attachments/assets/39e342cd-f3f6-47c3-bf82-0655d0016a7c" />

# e-Okul ve Vesikalık Toplu Fotoğraf Düzenleyici

**%100 tarayıcı içi** ve **tam çevrimdışı** çalışan, **KVKK uyumlu** toplu fotoğraf boyutlandırma, kadrajlama ve arşivleme aracı. Harici bir sunucuya veya CDN'e ihtiyaç duymadan tüm görüntü işleme ve ZIP paketleme işlemlerini doğrudan kullanıcının tarayıcısında gerçekleştirir.

> **Geliştirici / Derleyen:** Timur SEÇER ([GitHub: @TimuRSCR](https://github.com/TimuRSCR))

## Öne Çıkan Özellikler

- **Tam Çevrimdışı ve KVKK Uyumlu:** Tek bir `.html` dosyasından oluşur. Fotoğraflar hiçbir sunucuya gönderilmez; tüm işlemler HTML5 Canvas ve Web Worker ile yerel cihazda yapılır.
- **Hazır ve Özel Ölçü Profilleri:** e-Okul, biyometrik, standart vesikalık veya özel piksel değerleriyle tek tıkla yeniden boyutlandırma.
- **Akıllı KB Optimizasyonu (İkili Arama + Meta Dolgu):**
  - Üst sınırı aşan fotoğraflar, ikili arama (binary search) yöntemiyle en uygun JPEG kalitesine sıkıştırılır.
  - Alt sınırın altında kalan sade görsellerin pikselleri bozulmadan, güvenli JPEG `COM (0xFFFE)` meta segmenti ile hedef KB seviyesine tamamlanır.
- **Dinamik Yüz & Göz Hizası Rehberi:** Her kartta seçilen en-boy oranına göre dinamik ölçeklenen SVG yüz ovali ve göz hizası çizgisi bulunur.
- **Toplu ve Tekil Kadraj İnce Ayarı:** Tüm fotoğraflara varsayılan baş payı (dikey konum) ve yakınlaştırma (zoom) uygulanabilir; ayrıca her fotoğraf kartı üzerinde ayrı ayrı yakınlaştırma (`1.0x – 2.4x`), dikey ve yatay konum (`-50 / +50`) ayarı yapılabilir.
- **Sınıf Klasörlerini Tanıma ve Koruma:** Sürükle-bırak veya klasör seçimiyle alt klasörler (`9-A`, `10-B` vb.) otomatik algılanır. Tüm dosya adlarına otomatik `e-Okul_` ön eki eklenir (ör. `1045.png` → `e-Okul_1045.jpg`).
- **Web Worker Tabanlı PKZIP Motoru:** Arayüzü dondurmadan arka planda CRC32 hesaplayarak tüm fotoğrafları `sınıf/e-Okul_dosya.jpg` yapısında `e-Okul_Fotograflar.zip` olarak indirir.

## Desteklenen Ölçü ve Boyut Modları

| Kategori | Seçenek | Değer / Açıklama |
| :--- | :--- | :--- |
| **Fotoğraf Ölçüsü** | e-Okul Standart | `133 × 171 px` |
| **Fotoğraf Ölçüsü** | e-Okul Yüksek Oran | `266 × 342 px` |
| **Fotoğraf Ölçüsü** | Biyometrik / Pasaport | `591 × 709 px` (`50 × 60 mm`) |
| **Fotoğraf Ölçüsü** | Standart Vesikalık | `531 × 709 px` (`45 × 60 mm`) |
| **Fotoğraf Ölçüsü** | Özel Ölçü | `30 – 4000 px` arası özel genişlik ve yükseklik |
| **Dosya Boyutu (KB)** | e-Okul Standart | `15 KB – 150 KB` |
| **Dosya Boyutu (KB)** | 20 KB Altı Sıkı Mod | `< 20 KB` |
| **Dosya Boyutu (KB)** | Özel Boyut Aralığı | Kullanıcı tanımlı Min / Max KB |

- **Desteklenen Giriş Formatları:** `JPG / JPEG`, `PNG`, `WEBP`, `BMP`
- **Çıkış Formatı:** `JPEG (.jpg)`

## Kullanım

1. `E-Okul ve Vesikalık Toplu Fotoğraf Düzenleyici.html` dosyasını bilgisayarınıza indirin ve modern bir tarayıcıda (Chrome, Edge, Firefox vb.) açın.
2. Sol paneldeki **Ölçü ve Kalite Ayarları** bölümünden hedef piksel ölçüsünü ve KB aralığını seçin.
3. Sağ alandaki yükleme kutusuna fotoğrafları veya sınıf klasörlerini sürükleyip bırakın (alternatif olarak **Fotoğrafları Seç** veya **Klasör Seç** butonlarını kullanın).
4. Gerekirse kartlar üzerinden dosya adını, sınıf etiketini veya kadraj ayarlarını düzenleyin.
5. Sağ üstteki **Tümünü ZIP Olarak İndir** butonuna tıklayarak arşivi indirin (dilerseniz kartlardan tekil indirme de yapabilirsiniz).

## Teknik Mimari

- **Ön Yüz:** Saf HTML5, CSS3 (değişken tabanlı tasarım sistemi) ve Vanilla JavaScript (sıfır harici bağımlılık).
- **Bellek Yönetimi:** Yüksek adetli toplu işlemlerde bellek yükünü azaltmak için tek bir paylaşımlı `<canvas>` havuzu ve `createImageBitmap` kullanılır.
- **Dosya Sistemi Erişimi:** Modern tarayıcılarda `showDirectoryPicker` ve `getAsFileSystemHandle` API'leri, diğer tarayıcılarda ise `webkitGetAsEntry` yedeği ile özyinelemeli klasör taraması yapılır.
- **Arşivleme:** Inline Blob URL üzerinden çalışan yerleşik Web Worker PKZIP motoru; Worker desteklenmeyen ortamlarda otomatik olarak yerel akış tabanlı yedek moda geçer.
