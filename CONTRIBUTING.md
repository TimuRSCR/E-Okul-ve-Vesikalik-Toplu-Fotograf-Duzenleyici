# Katkıda Bulunma Rehberi

`eOkul` projesine katkı sağlamak istediğiniz için teşekkür ederiz!

## Temel Mimari İlkeler

1. **Tek Dosya ve Sıfır Harici Bağımlılık:** `index.html` harici CDN, harici CSS/JS dosyası veya npm paketi olmadan tek başına (`file://` üzerinden bile) tam çevrimdışı çalışmalıdır.
2. **KVKK ve Gizlilik:** Hiçbir görsel veya kullanıcı verisi harici bir sunucuya gönderilmemelidir.
3. **CSP Uyumu:** `eval`, `new Function` veya harici script enjeksiyonu kullanılmamalıdır.

## Değişiklikleri Doğrulama

Pull Request açmadan önce aşağıdaki doğrulamaları çalıştırın:

```bash
node tests/validate.mjs
```

Ayrıca `tests/test.html` dosyasını bir tarayıcıda açarak tarayıcı içi birim testlerinin tamamının geçtiğinden emin olun.

## Pull Request Süreci

1. Depoyu fork edin ve `main` dalından yeni bir dal oluşturun.
2. Değişikliklerinizi yapın ve `node tests/validate.mjs` komutunun hatasız geçtiğini doğrulayın.
3. Gerekliyse `README.md` ve `CHANGELOG.md` dosyalarını güncelleyin.
4. Açıklayıcı bir başlık ve test özetini içeren Pull Request gönderin.
