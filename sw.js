# Arın Lirası (AL) — Simüle POS

NFC + QR destekli, tarayıcıda çalışan simüle POS ve kart yönetim sistemi.

## Dosya yapısı

```
index.html          Arayüz iskeleti
css/style.css       Stiller (açık/koyu tema dahil)
js/00-config.js     Tailwind tema ayarları
js/01-core.js       Veritabanı (localStorage), yardımcılar
js/02-ui.js         Ses, bildirim, modal altyapısı
js/03-nfc.js        WebNFC katmanı
js/04-pos.js        Sonuç ekranı, POS terminali, ödeme işlemi
js/05-cards.js      Kart tanımlama, kart listesi, bakiye yükleme
js/06-history.js    Geçmiş, iade, yedekleme, sekmeler
js/07-panel.js      Otomasyon, yönetici paneli, bütçe, fiş
js/08-credit.js     Kredi kartı, taksit, ekstre, transfer
js/09-session.js    Giriş, tema, ayarlar, kart seçenekleri
js/10-qr.js         Kart QR, termal yazdırma, kamera ödeme
js/11-init.js       Başlangıç, klavye kısayolları
sw.js               Çevrimdışı önbellek
```

## Önemli

- **Dosya sırası önemli.** `index.html` içindeki script sırası değiştirilmemeli.
- Kod değiştirdiğinde `sw.js` içindeki `al-pos-v8` sürümünü artır, yoksa
  tarayıcı eski dosyaları önbellekten sunmaya devam eder.
- WebNFC yalnızca Android + Chrome + HTTPS'te çalışır.
- QR okuma için kamera izni gerekir.
- Veriler cihazın `localStorage`'ında durur; cihazlar arasında paylaşılmaz.

## Kullanım

1. Giriş ekranında yönetici şifresini gir.
2. **KARTLAR** sekmesinden kart tanımla (banka / kredi seçimi).
3. Kart QR kodunu yazdırıp kartın arkasına yapıştır.
4. **POS** sekmesinde tutarı gir, NFC ile okut ya da **QR İLE ÖDE** de.
