# Güvenlik Politikası

## Gizlilik ve Veri İşleme Modeli

`eOkul` tamamen istemci tarafında (tarayıcı içinde) çalışır:

- Fotoğraflar hiçbir sunucuya yüklenmez; tüm yeniden boyutlandırma, kırpma, döndürme ve PKZIP arşivleme işlemleri kullanıcının cihazında yerel olarak gerçekleştirilir.
- Uygulama hiçbir harici CDN, analitik aracı veya üçüncü parti betik yüklemez.

## Güvenlik Açığı Bildirimi

Bir güvenlik açığı (ör. XSS, dosya adı/klasör yolu enjeksiyonu veya beklenmeyen ağ isteği) tespit ederseniz:

1. Lütfen herkese açık bir Issue açmadan önce depo sahibiyle ([GitHub: @TimuRSCR](https://github.com/TimuRSCR)) doğrudan iletişime geçin veya GitHub üzerinden **Private Vulnerability Reporting** özelliğini kullanın.
2. Hatayı yeniden oluşturma adımlarını ve varsa etkilenen tarayıcı sürümünü paylaşın.
