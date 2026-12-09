<img width="1499" height="1098" alt="e-Okul ve Vesikalık Toplu Fotoğraf Düzenleyici" src="https://github.com/user-attachments/assets/39e342cd-f3f6-47c3-bf82-0655d0016a7c" />

# e-Okul ve Vesikalık Toplu Fotoğraf Düzenleyici

[![Uygulamayı Tarayıcıda Aç](https://img.shields.io/badge/Uygulamay%C4%B1_Taray%C4%B1c%C4%B1da_A%C3%A7-timurscr.github.io%2FeOkul-059669?style=for-the-badge)](https://timurscr.github.io/eOkul/)

[![Lisans: CC BY-NC-SA 4.0](https://img.shields.io/badge/Lisans-CC%20BY--NC--SA%204.0-blue.svg)](LICENSE)
[![CI](https://github.com/TimuRSCR/eOkul/actions/workflows/ci.yml/badge.svg)](https://github.com/TimuRSCR/eOkul/actions/workflows/ci.yml)
![Çevrimdışı](https://img.shields.io/badge/%C3%87evrimd%C4%B1%C5%9F%C4%B1-%25100%20Yerel-10b981.svg)
![Bağımlılık](https://img.shields.io/badge/Ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-S%C4%B1f%C4%B1r%20(Vanilla%20JS)-0b3b8c.svg)
![Teknoloji](https://img.shields.io/badge/Motor-HTML5%20Canvas%20%2B%20Web%20Worker-d48817.svg)

**%100 tarayıcı içi** ve **tam çevrimdışı** çalışan, **KVKK uyumlu** toplu fotoğraf boyutlandırma, kadrajlama ve arşivleme aracı. Harici bir sunucuya, CDN'e veya üçüncü parti kütüphaneye ihtiyaç duymadan tüm görüntü işleme ve ZIP paketleme işlemlerini doğrudan kullanıcının tarayıcısında gerçekleştirir.

> **Canlı Demo (GitHub Pages):** [timurscr.github.io/eOkul](https://timurscr.github.io/eOkul/)  
> **Geliştirici / Derleyen:** Timur SEÇER ([GitHub: @TimuRSCR](https://github.com/TimuRSCR))

---

## Öne Çıkan Özellikler

- **Tam Çevrimdışı ve KVKK Uyumlu:** Tek bir `index.html` dosyasından oluşur; hiçbir harici script veya CDN içermez. Fotoğraflar hiçbir sunucuya gönderilmez; tüm işlemler HTML5 Canvas ve Web Worker ile yerel cihazda yapılır.
- **Hazır ve Özel Ölçü Profilleri:** e-Okul (`133 × 171 px`), e-Okul Yüksek Oran (`266 × 342 px`), Biyometrik (`591 × 709 px`), Standart Vesikalık (`531 × 709 px`) veya `30 – 4000 px` arası özel ölçüler.
- **Doğrudan Kadraj & 90° Döndürme:**
  - Önizleme görseli üzerinde **sürükle-konumlandır (drag-to-pan)** ve **fare tekerleğiyle yakınlaştırma (wheel-to-zoom)** desteği.
  - Her fotoğraf kartında **Sola / Sağa 90° Döndürme** butonları.
  - Her kartta dinamik ölçeklenen SVG **Yüz ve Göz Hizası Rehberi** ile kaydırıcı tabanlı (`1.0x – 2.4x` zoom, `-50 / +50` dikey ve yatay konum) hassas ayar.
- **Akıllı KB Optimizasyonu (İkili Arama + Çoklu Meta Dolgu):**
  - Üst sınırı aşan fotoğraflar ikili arama (binary search) yöntemiyle en uygun JPEG kalitesine sıkıştırılır.
  - Alt sınırın altında kalan sade görsellerin pikselleri bozulmadan, güvenli JPEG `COM (0xFFFE)` meta segment(ler)i ile hedef KB seviyesine tamamlanır.
- **Sınıf Klasörlerini Tanıma ve Özelleştirilebilir Ön Ek:**
  - Sürükle-bırak veya klasör seçimiyle alt klasörler (`9-A`, `10-B` vb.) otomatik algılanır.
  - Varsayılan olarak `e-Okul_` ön eki eklenir; isteğe bağlı olarak sol panelden ön ek değiştirilebilir veya kapatılabilir.
- **Arama, Uyarı Filtresi, Karanlık Mod ve Ayar Hafızası:**
  - Galeri içi anlık dosya/sınıf arama ve `Tümü / Uyarılar` filtresi.
  - Aydınlık / Karanlık tema desteği (`prefers-color-scheme` uyumlu) ve `localStorage` ile kalıcı ayar hafızası.
- **Web Worker Tabanlı PKZIP Motoru:** Arayüzü dondurmadan arka planda CRC32 hesaplayarak tüm fotoğrafları `sınıf/e-Okul_dosya.jpg` yapısında `e-Okul_Fotograflar.zip` olarak indirir.

---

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

---

## Kullanım

1. **Tek Tıkla Kullanım (GitHub Pages):** [https://timurscr.github.io/eOkul/](https://timurscr.github.io/eOkul/) bağlantısına tıklayın; uygulama doğrudan tarayıcınızda açılıp çalışır (fotoğraflarınız yine %100 yerel cihazda işlenir, sunucuya gönderilmez).  
   **İnternetsiz / Yerel Kullanım:** İsterseniz [index.html](index.html) dosyasını bilgisayarınıza indirip doğrudan tarayıcınızda açabilirsiniz.
2. Sol paneldeki **Ölçü ve Kalite Ayarları** bölümünden hedef piksel ölçüsünü, KB aralığını ve isterseniz çıkış dosya ön ekini seçin.
3. Sağ alandaki yükleme kutusuna fotoğrafları veya sınıf klasörlerini sürükleyip bırakın (alternatif olarak **Fotoğrafları Seç** veya **Klasör Seç** butonlarını kullanın).
4. Gerekirse kartlar üzerinden dosya adını, sınıf etiketini, 90° yönünü veya sürükle-bırak / kaydırıcı kadraj ayarlarını düzenleyin.
5. Sağ üstteki **Tümünü ZIP Olarak İndir** butonuna tıklayarak arşivi indirin (dilerseniz kartlardan tekil indirme de yapabilirsiniz).

---

## Teknik Mimari

- **Ön Yüz:** Saf HTML5, CSS3 (açık/koyu tema değişkenli tasarım sistemi) ve Vanilla JavaScript (sıfır harici bağımlılık, CSP uyumlu).
- **Bellek ve Eşzamanlılık Yönetimi:** Sıralı render kuyruğu ile korunan tek paylaşımlı `<canvas>` havuzu ve `createImageBitmap` kullanılır; ekstra bellek ayırmadan 90°/180°/270° döndürme dönüşümleri doğrudan çizim sırasında uygulanır.
- **Dosya Sistemi Erişimi:** Modern tarayıcılarda `showDirectoryPicker` ve `getAsFileSystemHandle` API'leri, diğer tarayıcılarda ise `webkitGetAsEntry` yedeği ile özyinelemeli klasör taraması yapılır.
- **Arşivleme:** Inline Blob URL üzerinden çalışan yerleşik Web Worker PKZIP motoru; Worker desteklenmeyen ortamlarda otomatik olarak yerel akış tabanlı yedek moda geçer.

---

## Doğrulama ve Testler

Proje sıfır bağımlılıklı otomatik doğrulama ve birim testleri içerir:

- **Node.js CI Doğrulama Betiği:**
  ```bash
  node tests/validate.mjs
  ```
- **Tarayıcı İçi Test Sayfası:** `tests/test.html` dosyasını doğrudan tarayıcınızda açarak birim testlerini çalıştırabilirsiniz.

---

## Lisans ve Telif Hakları

**Copyright &copy; 2026 Timur SEÇER ([GitHub: @TimuRSCR](https://github.com/TimuRSCR))**

Bu proje **[Creative Commons Atıf-TicariOlmayan-AynıLisanslaPaylaş 4.0 Uluslararası (CC BY-NC-SA 4.0)](LICENSE)** lisansı ile korunmaktadır. Ayrıntılı bildirimler için [NOTICE](NOTICE) dosyasını inceleyebilirsiniz.

- **Ücretsiz ve Açık Kullanım:** Bireysel, akademik ve okul/eğitim amaçlı tüm kullanımlar tamamen ücretsizdir.
- **Geliştiricilere Açık (ShareAlike):** Geliştiriciler depoyu forklayabilir, hata düzeltebilir, yeni özellik ekleyebilir ve Pull Request gönderebilir; ancak oluşturulan tüm türev çalışmalar da **aynı lisansla (CC BY-NC-SA 4.0)** ve açık kaynak olarak paylaşılmalıdır (kapalı kaynak ürüne dönüştürülemez).
- **Atıf ve Değişiklik Bildirimi:** Özgün yazar (`Timur SEÇER / @TimuRSCR`) ve kaynak bağlantısı korunmalı, yapılan değişiklikler açıkça belirtilmelidir.
- **Ticari Kullanım Yasağı:** Yazarın yazılı izni olmadan ticari satış, ücretli abonelik/SaaS veya ticari paketleme amacıyla kullanılamaz.
- **Marka / Onay Koruması ve Garanti Reddi:** Yazarın adı türev ürünleri onaylıyormuş gibi kullanılamaz; yazılım **"OLDUĞU GİBİ"** sunulur ve garanti verilmez.
