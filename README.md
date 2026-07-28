# Arın Lirası (AL) — Simüle POS

Kişisel, tek dosyalık simüle POS terminali. Vanilla JS + WebNFC + localStorage.

## Kurulum (GitHub Pages)

1. Repodaki tüm dosyaları yükle (`.nojekyll` dahil — gizli dosya, unutma).
2. **Settings → Pages → Source:** `Deploy from a branch` → `main` / `(root)` → Save.
3. 1–2 dakika bekle, adres hazır.

## Ana ekrana ekleme (Android / Chrome)

Siteyi aç → ⋮ menü → **Uygulamayı yükle** veya **Ana ekrana ekle**.
`display: standalone` sayesinde tarayıcı çubuğu olmadan açılır.

## Güncelleme yaparken

`index.html`'i her değiştirdiğinde `sw.js` içindeki satırı artır:

```js
const CACHE = 'al-pos-v1';   // → 'al-pos-v2'
```

Yoksa telefon eski sürümü önbellekten göstermeye devam eder.

## Notlar

- **WebNFC** yalnızca Android + Chrome'da ve HTTPS üzerinde çalışır.
  GitHub Pages HTTPS verdiği için sorun yok.
- Veriler `localStorage`'da, yani cihazın kendisinde durur.
  Tarayıcı verisi silinirse kayıtlar da gider.
- `robots.txt` + `noindex` arama motorlarını engeller, ancak
  repo public olduğu için site teknik olarak herkese açıktır.

## Dosyalar

| Dosya | İş |
|---|---|
| `index.html` | Uygulamanın tamamı |
| `manifest.json` | Ana ekran kimliği (isim, ikon, renk) |
| `sw.js` | Çevrimdışı önbellek |
| `icon-*.png` | Uygulama ikonları |
| `robots.txt` | Arama motoru engeli |
| `.nojekyll` | GitHub'ın Jekyll işlemesini kapatır |
