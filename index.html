<!DOCTYPE html>
<html lang="tr" class="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1, user-scalable=no">
<meta name="theme-color" content="#0a0b10">
<title>Arın Lirası (AL) — Simüle POS</title>

<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="description" content="Kişisel simüle POS terminali.">
<link rel="manifest" href="manifest.json">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="icon-512.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Arın Lirası">

<link rel="stylesheet" href="css/style.css">

<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<script src="js/00-config.js"></script>
</head>

<body class="text-gray-200 antialiased">

<!-- ══════════════════════════ HEADER ══════════════════════════ -->

<!-- ══════════════════════════ GİRİŞ EKRANI ══════════════════════════ -->
<div id="loginScreen" class="fixed inset-0 z-[80] bg-ink-900 flex flex-col items-center justify-center px-6">
  <div class="w-full max-w-sm space-y-5">

    <div class="text-center mb-2">
      <div class="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center text-ink-900 font-black text-2xl mb-3">AL</div>
      <h1 class="font-black text-xl">Arın Lirası</h1>
      <p class="text-xs text-gray-500 mt-1">Kart Yönetim Sistemi</p>
    </div>

    <!-- Satıcı şifre -->
    <div id="loginMerchantBox" class="space-y-3">
      <p class="text-sm text-gray-400 text-center">Terminale giriş için şifre gerekli</p>
      <input id="loginPass" type="password" placeholder="Şifre"
        class="w-full bg-ink-800 border border-white/10 rounded-xl px-4 py-3 text-center tracking-widest outline-none focus:border-gold-400/50">
      <p id="loginErr" class="text-xs text-red-400 h-4 text-center"></p>
      <div class="flex gap-2">
        <button id="loginPassGo" class="w-full py-3 rounded-xl bg-gold-400 text-ink-900 font-black text-sm">GİRİŞ YAP</button>
      </div>
    </div>

  </div>
</div>

<header class="glass sticky top-0 z-30 border-b border-white/5">
  <div class="mx-auto max-w-2xl px-4 py-3 flex items-center gap-3">
    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center shadow-lg shadow-amber-900/30 shrink-0">
      <span class="text-ink-900 font-black text-lg">₳</span>
    </div>
    <div class="min-w-0 flex-1">
      <h1 class="font-bold text-[15px] leading-tight truncate">Arın Lirası <span class="text-gold-400">(AL)</span></h1>
      <p class="text-[11px] text-gray-500 leading-tight">Simüle POS &amp; Kart Yönetim Sistemi</p>
    </div>
    <div id="nfcBadge" class="text-[10px] font-semibold px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 shrink-0">
      <span id="nfcDot" class="w-1.5 h-1.5 rounded-full bg-gray-500"></span><span id="nfcTxt">…</span>
    </div>
  </div>
</header>

<main class="mx-auto max-w-2xl px-4 pt-4 pb-32">

  <!-- ══════════════════════════ POS TERMİNALİ ══════════════════════════ -->
  <section id="view-pos" class="space-y-4">

    <!-- Tutar ekranı -->
    <div class="rounded-3xl border border-white/8 bg-gradient-to-b from-ink-600 to-ink-700 p-5 shadow-2xl shadow-black/40">
      <div class="flex items-center justify-between mb-1">
        <span class="text-[11px] uppercase tracking-widest text-gray-500 font-semibold">Tahsil Edilecek Tutar</span>
        <span class="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">TERMİNAL AKTİF</span>
      </div>
      <div class="flex items-end justify-end gap-2 py-2">
        <span id="posAmount" class="font-mono font-black text-5xl sm:text-6xl tracking-tight tabular-nums text-white leading-none">0</span>
        <span id="curBig" class="text-gold-400 font-bold text-xl pb-1">AL</span>
      </div>
      <div class="flex gap-2 mt-2">
        <button data-quick="50"   class="key flex-1 py-2 rounded-xl bg-ink-500/70 border border-white/5 text-xs font-semibold text-gray-300">+50</button>
        <button data-quick="100"  class="key flex-1 py-2 rounded-xl bg-ink-500/70 border border-white/5 text-xs font-semibold text-gray-300">+100</button>
        <button data-quick="250"  class="key flex-1 py-2 rounded-xl bg-ink-500/70 border border-white/5 text-xs font-semibold text-gray-300">+250</button>
        <button data-quick="1000" class="key flex-1 py-2 rounded-xl bg-ink-500/70 border border-white/5 text-xs font-semibold text-gray-300">+1000</button>
      </div>
    </div>

    <!-- Numpad -->
    <div id="numpad" class="grid grid-cols-3 gap-2.5">
      <button data-k="1" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">1</button>
      <button data-k="2" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">2</button>
      <button data-k="3" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">3</button>
      <button data-k="4" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">4</button>
      <button data-k="5" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">5</button>
      <button data-k="6" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">6</button>
      <button data-k="7" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">7</button>
      <button data-k="8" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">8</button>
      <button data-k="9" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">9</button>
      <button data-k="00" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold text-gray-400">00</button>
      <button data-k="0" class="key py-5 rounded-2xl bg-ink-600 border border-white/5 text-2xl font-bold">0</button>
      <button data-k="del" class="key py-5 rounded-2xl bg-ink-500 border border-white/5 grid place-items-center" aria-label="Sil">
        <svg class="w-6 h-6 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>
      </button>
    </div>

    <div class="grid grid-cols-4 gap-2.5">
      <button id="btnClear" class="key col-span-1 py-4 rounded-2xl bg-ink-600 border border-white/5 font-bold text-red-400 text-sm">C</button>
      <div class="col-span-3 space-y-2 mb-1">
        <div>
          <p class="text-[10px] text-gray-500 uppercase font-bold mb-1.5 tracking-wider">Taksit <span class="text-gray-600 normal-case font-normal">(sadece kredi kartı)</span></p>
          <div id="instRow" class="grid grid-cols-5 gap-1.5"></div>
        </div>
      </div>
      <button id="btnQR" class="key col-span-3 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 font-bold text-sm flex items-center justify-center gap-2 mb-1">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 19h2v2h-2zM14 19h2v2h-2zM19 14h2v2h-2z"/></svg>
        QR İLE ÖDE
      </button>
      <button id="btnPay" class="key col-span-3 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-ink-900 font-black text-base shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 8.5a8 8 0 0 1 0 7M10 5.5a13 13 0 0 1 0 13M14 3a17 17 0 0 1 0 18M18 6a11 11 0 0 1 0 12"/></svg>
        KART OKUT
      </button>
    </div>

    <!-- Özet -->
    <div class="grid grid-cols-3 gap-2.5 pt-1">
      <div class="rounded-2xl bg-ink-600/60 border border-white/5 p-3">
        <p class="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Kart</p>
        <p id="statCards" class="font-mono font-bold text-lg text-white">0</p>
      </div>
      <div class="rounded-2xl bg-ink-600/60 border border-white/5 p-3">
        <p class="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Dolaşımda</p>
        <p id="statTotal" class="font-mono font-bold text-lg text-gold-400">0</p>
      </div>
      <div class="rounded-2xl bg-ink-600/60 border border-white/5 p-3">
        <p class="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Bugün</p>
        <p id="statToday" class="font-mono font-bold text-lg text-emerald-400">0</p>
      </div>
    </div>
  </section>

  <!-- ══════════════════════════ ADMİN / KARTLAR ══════════════════════════ -->
  <section id="view-admin" class="space-y-4 hidden">

  <div class="card p-4 space-y-3">
    <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Kredi & Transfer İşlemleri</p>
    <div class="grid grid-cols-3 gap-2">
      <button id="btnDebt"     class="py-2.5 rounded-xl bg-red-500/12 border border-red-500/25 text-red-400 text-[11px] font-bold">💸 BORÇ ÖDE</button>
      <button id="btnStmt"     class="py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-[11px] font-bold">🧾 EKSTRE</button>
      <button id="btnTransfer" class="py-2.5 rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-400 text-[11px] font-bold">🔄 TRANSFER</button>
    </div>
  </div>

    <button id="btnNewCard" class="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 text-ink-900 font-black flex items-center justify-center gap-2 shadow-lg shadow-amber-900/30">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      YENİ KART EKLE / TANIMLA
    </button>

    <div class="flex gap-2">
      <div class="relative flex-1">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.7" y2="16.7"/></svg>
        <input id="cardSearch" type="text" placeholder="Kart sahibi veya ID ara…" class="w-full bg-ink-600 border border-white/5 rounded-xl pl-9 pr-3 py-3 text-sm outline-none focus:border-gold-500/50 placeholder:text-gray-600">
      </div>
      <button id="btnBackup" class="px-3.5 rounded-xl bg-ink-600 border border-white/5 text-gray-400" title="Yedekle / Geri Yükle">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </button>
    </div>

    <div id="cardList" class="space-y-2.5"></div>
  </section>

  <!-- ══════════════════════════ İŞLEM GEÇMİŞİ ══════════════════════════ -->
  <section id="view-log" class="space-y-4 hidden">

  <div class="card p-3">
    <div class="grid grid-cols-2 gap-2">
      <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Başlangıç</span>
        <input id="logFrom" type="date" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-2.5 py-2 text-xs outline-none focus:border-gold-400/50"></label>
      <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Bitiş</span>
        <input id="logTo" type="date" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-2.5 py-2 text-xs outline-none focus:border-gold-400/50"></label>
    </div>
    <button id="logClear" class="w-full mt-2 py-1.5 rounded-lg bg-white/5 text-[10px] font-bold text-gray-400">FİLTREYİ TEMİZLE</button>
  </div>

    <div class="flex gap-2 overflow-x-auto pb-1" id="logFilters">
      <button data-f="all"      class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border border-gold-500/40 bg-gold-500/15 text-gold-400">Tümü</button>
      <button data-f="payment"  class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border border-white/5 bg-ink-600 text-gray-400">Harcama</button>
      <button data-f="topup"    class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border border-white/5 bg-ink-600 text-gray-400">Yükleme</button>
      <button data-f="refunded" class="shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border border-white/5 bg-ink-600 text-gray-400">İade Edilen</button>
    </div>
    <div id="logList" class="space-y-2.5"></div>
    <button id="btnClearLog" class="w-full py-3 rounded-xl bg-ink-600 border border-red-500/20 text-red-400 text-xs font-bold">TÜM GEÇMİŞİ TEMİZLE</button>
  </section>

<!-- ══════════════════════════ PANEL (Admin) ══════════════════════════ -->
<section id="view-panel" class="space-y-4 hidden">

  <!-- Kilit ekranı -->
  <div id="panelLock" class="card p-6 text-center space-y-4">
    <div class="w-14 h-14 mx-auto rounded-2xl bg-gold-400/10 grid place-items-center">
      <svg class="w-7 h-7 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
    </div>
    <div>
      <p class="font-bold text-lg">Yönetici Paneli</p>
      <p class="text-xs text-gray-500 mt-1">Devam etmek için şifre gerekli</p>
    </div>
    <input id="panelPass" type="password" inputmode="text" placeholder="Şifre"
      class="w-full bg-ink-800 border border-white/10 rounded-xl px-4 py-3 text-center tracking-widest outline-none focus:border-gold-400/50">
    <button id="panelUnlock" class="w-full py-3 rounded-xl bg-gold-400 text-ink-900 font-bold">KİLİDİ AÇ</button>
    <p id="panelErr" class="text-xs text-red-400 h-4"></p>
  </div>

  <!-- Panel içeriği -->
  <div id="panelBody" class="hidden space-y-4">

    <!-- Aile bütçesi -->
    <div class="card p-4">
      <div class="flex items-center justify-between mb-3">
        <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Aile Bütçesi</p>
        <button id="panelLockBtn" class="text-[10px] px-2 py-1 rounded-lg bg-white/5 text-gray-400">KİLİTLE</button>
      </div>
      <div id="budgetBox" class="space-y-2"></div>
    </div>

    <!-- Para birimi -->
    <div class="card p-4 space-y-3">
      <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Para Birimi</p>
      <div class="grid grid-cols-4 gap-2">
        <button data-cur="AL" class="curbtn py-2 rounded-xl bg-ink-800 border border-white/10 text-sm font-bold">AL</button>
        <button data-cur="TL" class="curbtn py-2 rounded-xl bg-ink-800 border border-white/10 text-sm font-bold">TL</button>
        <button data-cur="$"  class="curbtn py-2 rounded-xl bg-ink-800 border border-white/10 text-sm font-bold">$</button>
        <button data-cur="€"  class="curbtn py-2 rounded-xl bg-ink-800 border border-white/10 text-sm font-bold">€</button>
      </div>
      <div class="flex gap-2">
        <input id="curCustom" maxlength="8" placeholder="Kendi birimin…"
          class="flex-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50">
        <button id="curSave" class="px-4 rounded-xl bg-gold-400 text-ink-900 font-bold text-sm">UYGULA</button>
      </div>
      <p class="text-[10px] text-gray-600">Sadece etiket değişir — tutarlar aynı kalır, kur çevrimi yapılmaz.</p>
    </div>

    <!-- Kart otomasyonu -->
    <div class="card p-4 space-y-3">
      <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Kart Otomasyonu</p>
      <select id="autoCard" class="w-full bg-ink-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold-400/50"></select>
      <div id="autoForm" class="space-y-3 hidden">
        <div class="grid grid-cols-2 gap-2">
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Maaş tutarı</span>
            <input id="aSalary" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Kaç günde bir</span>
            <input id="aSalaryDays" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Fatura tutarı</span>
            <input id="aBill" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Kaç günde bir</span>
            <input id="aBillDays" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Faiz % (dönemlik)</span>
            <input id="aRate" type="number" min="0" step="0.1" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
          <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Kaç günde bir</span>
            <input id="aRateDays" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-gold-400/50"></label>
        </div>
        <button id="autoSave" class="w-full py-2.5 rounded-xl bg-gold-400 text-ink-900 font-bold text-sm">AYARLARI KAYDET</button>
        <p class="text-[10px] text-gray-600">0 yazarsan o özellik kapanır. Otomasyon, uygulamayı her açtığında geçmiş dönemleri hesaplayıp işler.</p>
      </div>
    </div>

    <!-- Tehlikeli bölge -->
    <div class="card p-4 space-y-3 border-red-500/20">
      <p class="text-xs uppercase tracking-wider text-red-400 font-bold">Tehlikeli Bölge</p>
      <select id="delCard" class="w-full bg-ink-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-red-400/50"></select>
      <button id="delBtn" class="w-full py-2.5 rounded-xl bg-red-500/15 text-red-400 font-bold text-sm border border-red-500/30">KARTI SİL</button>
      <button id="banBtn" class="w-full py-2.5 rounded-xl bg-white/5 text-gray-300 font-bold text-sm">BLOKE AÇ / KAPAT</button>
    </div>

    <!-- Ayarlar -->
    <div class="card p-4 space-y-3">
      <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Ayarlar</p>

      <div class="flex items-center justify-between py-1.5">
        <div><p class="text-sm">Açık tema</p><p class="text-[10px] text-gray-600">Aydınlık renk paleti</p></div>
        <button data-set="light" class="setbtn w-12 h-6 rounded-full relative transition"><span class="dot absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>

      <div class="flex items-center justify-between py-1.5 border-t border-white/5">
        <div><p class="text-sm">Ödeme animasyonu</p><p class="text-[10px] text-gray-600">Onay ekranında hareketli efekt</p></div>
        <button data-set="anim" class="setbtn w-12 h-6 rounded-full relative transition"><span class="dot absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>

      <div class="flex items-center justify-between py-1.5 border-t border-white/5">
        <div><p class="text-sm">İşlem sesleri</p><p class="text-[10px] text-gray-600">Terminal onay/hata sesleri</p></div>
        <button data-set="sound" class="setbtn w-12 h-6 rounded-full relative transition"><span class="dot absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>

      <div class="flex items-center justify-between py-1.5 border-t border-white/5">
        <div><p class="text-sm">Büyük işlem onayı</p><p class="text-[10px] text-gray-600">Yüksek tutarlarda ek soru</p></div>
        <button data-set="bigask" class="setbtn w-12 h-6 rounded-full relative transition"><span class="dot absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>

      <label class="block pt-2 border-t border-white/5">
        <span class="text-[10px] text-gray-500 uppercase font-bold">Büyük işlem eşiği</span>
        <input id="setBigLimit" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono outline-none focus:border-gold-400/50">
      </label>

      <div class="flex items-center justify-between py-1.5 border-t border-white/5">
        <div><p class="text-sm">Yedek hatırlatıcısı</p><p class="text-[10px] text-gray-600">7 günde bir uyar</p></div>
        <button data-set="backup" class="setbtn w-12 h-6 rounded-full relative transition"><span class="dot absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>
    </div>

    <!-- Kart limitleri -->
    <div class="card p-4 space-y-3">
      <p class="text-xs uppercase tracking-wider text-gray-500 font-bold">Kart Seçenekleri</p>
      <select id="optCard" class="w-full bg-ink-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold-400/50"></select>
      <div id="optForm" class="space-y-3 hidden">
        <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Aylık harcama limiti (0 = sınırsız)</span>
          <input id="optLimit" type="number" min="0" class="w-full mt-1 bg-ink-800 border border-white/10 rounded-xl px-3 py-2 text-sm font-mono outline-none focus:border-gold-400/50"></label>
        <div class="flex items-center justify-between py-1.5">
          <div><p class="text-sm">❄️ Kartı dondur</p><p class="text-[10px] text-gray-600">Geçici olarak işleme kapat</p></div>
          <button id="optFreeze" class="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-gray-300">DONDUR</button>
        </div>
        <div class="flex items-center justify-between py-1.5 border-t border-white/5">
          <div><p class="text-sm">👨‍👩‍👧 Aile kartı</p><p class="text-[10px] text-gray-600">Ortak kullanım işareti</p></div>
          <button id="optFamily" class="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-gray-300">DEĞİŞTİR</button>
        </div>
        <button id="optSave" class="w-full py-2.5 rounded-xl bg-gold-400 text-ink-900 font-bold text-sm">KAYDET</button>
      </div>
    </div>

    <!-- Rozetler -->
    <div class="card p-4">
      <p class="text-xs uppercase tracking-wider text-gray-500 font-bold mb-3">Başarımlar</p>
      <div id="badgeBox" class="grid grid-cols-2 gap-2"></div>
    </div>

  </div>
</section>
</main>

<!-- ══════════════════════════ ALT MENÜ ══════════════════════════ -->



<nav class="fixed bottom-0 inset-x-0 z-30 glass border-t border-white/5 safe-b">
  <div class="mx-auto max-w-2xl grid grid-cols-4">
    <button data-tab="pos" class="tabbtn py-3 flex flex-col items-center gap-1 text-gold-400">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
      <span class="text-[10px] font-bold">POS</span>
    </button>
    <button data-tab="admin" class="tabbtn py-3 flex flex-col items-center gap-1 text-gray-500">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span class="text-[10px] font-bold">KARTLAR</span>
    </button>
    <button data-tab="log" class="tabbtn py-3 flex flex-col items-center gap-1 text-gray-500">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
      <span class="text-[10px] font-bold">GEÇMİŞ</span>
    </button>
    <button data-tab="panel" class="tabbtn py-3 flex flex-col items-center gap-1 text-gray-500">
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6 1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.5.5.9 1 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
      <span class="text-[10px] font-bold">PANEL</span>
    </button>
  </div>
</nav>

<!-- ══════════════════════════ NFC OKUTMA EKRANI ══════════════════════════ -->
<div id="scanOverlay" class="hidden fixed inset-0 z-50 bg-ink-900/95 backdrop-blur-md flex flex-col items-center justify-center px-6">
  <div class="relative w-56 h-56 grid place-items-center mb-8">
    <span class="wave absolute w-40 h-40 rounded-full border-2 border-gold-500/50"></span>
    <span class="wave absolute w-40 h-40 rounded-full border-2 border-gold-500/50"></span>
    <span class="wave absolute w-40 h-40 rounded-full border-2 border-gold-500/50"></span>
    <div class="floaty relative w-28 h-28 rounded-3xl bg-gradient-to-br from-gold-400 to-gold-600 grid place-items-center shadow-2xl shadow-amber-900/50">
      <svg class="w-14 h-14 text-ink-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 8.5a8 8 0 0 1 0 7M10 5.5a13 13 0 0 1 0 13M14 3a17 17 0 0 1 0 18M18 6a11 11 0 0 1 0 12"/></svg>
    </div>
  </div>
  <h2 class="text-xl font-black text-center">Kartınızı Telefona Yaklaştırın<span class="blink">…</span></h2>
  <p id="scanSub" class="text-sm text-gray-400 mt-2 text-center"></p>
  <p class="text-[11px] text-gray-600 mt-5 text-center max-w-xs leading-relaxed">NTAG213 etiketini telefonun arka üst kısmına (NFC anteni) temas ettirin.</p>

  <div class="mt-8 w-full max-w-xs space-y-2.5">
    <button id="btnManual" class="w-full py-3 rounded-xl bg-ink-600 border border-white/8 text-sm font-semibold text-gray-300">Manuel Kod Gir (NFC'siz Test)</button>
    <button id="btnScanCancel" class="w-full py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-sm font-bold text-red-400">İPTAL</button>
  </div>
</div>

<!-- ══════════════════════════ SONUÇ EKRANI ══════════════════════════ -->
<div id="resultOverlay" class="hidden fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center">
  <div id="resultBox" class="pop w-full max-w-sm rounded-3xl border p-8 flex flex-col items-center">
    <div id="resultIcon" class="mb-5"></div>
    <h2 id="resultTitle" class="text-2xl font-black leading-tight"></h2>
    <p id="resultSub" class="text-sm mt-2 opacity-80"></p>
    <div id="resultDetail" class="mt-5 w-full rounded-2xl bg-black/25 p-4 space-y-1.5 text-left hidden"></div>
    <button id="resultClose" class="mt-6 w-full py-3 rounded-xl bg-white/10 font-bold text-sm">TAMAM</button>
  </div>
</div>

<!-- ══════════════════════════ MODAL: KART TANIMLA ══════════════════════════ -->

<!-- Borç Ödeme -->
<div id="modalDebt" class="hidden fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
  <div class="sheet w-full sm:max-w-sm bg-ink-700 border border-white/8 rounded-t-3xl sm:rounded-3xl p-5 safe-b">
    <h3 class="font-black text-lg mb-1">Kredi Kartı Borç Ödeme</h3>
    <p id="debtInfo" class="text-xs text-gray-500 mb-4">—</p>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Kredi Kartı</label>
    <select id="debtCard" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-3 text-sm outline-none focus:border-gold-500/50"></select>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Ödenecek Tutar</label>
    <input id="debtAmt" type="number" min="1" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-3 text-sm font-mono outline-none focus:border-gold-500/50">
    <div class="grid grid-cols-2 gap-2 mb-3">
      <button id="debtMin" class="py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-gray-300">ASGARİ</button>
      <button id="debtAll" class="py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-gray-300">TAMAMI</button>
    </div>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Ödeme Kaynağı</label>
    <select id="debtSrc" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-5 text-sm outline-none focus:border-gold-500/50"></select>
    <div class="flex gap-2.5">
      <button data-close="modalDebt" class="flex-1 py-3 rounded-xl bg-ink-500 font-bold text-sm text-gray-300">Vazgeç</button>
      <button id="debtPay" class="flex-[2] py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-ink-900 font-black text-sm">ÖDEMEYİ YAP</button>
    </div>
  </div>
</div>

<!-- Transfer -->
<div id="modalTransfer" class="hidden fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
  <div class="sheet w-full sm:max-w-sm bg-ink-700 border border-white/8 rounded-t-3xl sm:rounded-3xl p-5 safe-b">
    <h3 class="font-black text-lg mb-4">Kartlar Arası Transfer</h3>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Gönderen</label>
    <select id="trFrom" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-3 text-sm outline-none focus:border-gold-500/50"></select>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Alıcı</label>
    <select id="trTo" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-3 text-sm outline-none focus:border-gold-500/50"></select>
    <label class="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Tutar</label>
    <input id="trAmt" type="number" min="1" class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-5 text-sm font-mono outline-none focus:border-gold-500/50">
    <div class="flex gap-2.5">
      <button data-close="modalTransfer" class="flex-1 py-3 rounded-xl bg-ink-500 font-bold text-sm text-gray-300">Vazgeç</button>
      <button id="trSend" class="flex-[2] py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-ink-900 font-black text-sm">GÖNDER</button>
    </div>
  </div>
</div>


<!-- QR Göster -->
<div id="modalQR" class="hidden fixed inset-0 z-[75] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6">
  <div class="w-full max-w-xs bg-white rounded-3xl p-6 text-center">
    <p id="qrTitle" class="font-black text-ink-900 text-lg">ÖDEME KODU</p>
    <p id="qrAmount" class="font-mono font-black text-2xl text-ink-900 mt-1">—</p>
    <div id="qrBox" class="grid place-items-center my-5 min-h-[220px]"></div>
    <p id="qrHint" class="text-[11px] text-gray-500 mb-4">Kartın arkasına yapıştırılacak kod</p>
    <div class="grid grid-cols-2 gap-2 mb-2">
      <button id="qrPrint" class="py-3 rounded-xl bg-ink-900 text-white font-bold text-xs">🖨️ YAZDIR</button>
      <button id="qrDownload" class="py-3 rounded-xl bg-gray-200 text-ink-900 font-bold text-xs">⬇️ PNG İNDİR</button>
    </div>
    <button data-close="modalQR" class="w-full py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold text-xs">KAPAT</button>
  </div>
</div>

<!-- QR Tara -->
<div id="modalScan" class="hidden fixed inset-0 z-[75] bg-ink-900 flex flex-col items-center justify-center p-6">
  <p class="font-black text-lg mb-1">QR KODU OKUT</p>
  <p class="text-xs text-gray-500 mb-5">Kamerayı koda doğrult</p>
  <div class="relative w-full max-w-xs aspect-square rounded-3xl overflow-hidden bg-black border-2 border-gold-400/40">
    <video id="scanVideo" class="w-full h-full object-cover" playsinline muted></video>
    <div class="absolute inset-6 border-2 border-gold-400/70 rounded-2xl pointer-events-none"></div>
  </div>
  <p id="scanMsg" class="text-xs text-gray-400 mt-4 h-4"></p>
  <div class="w-full max-w-xs mt-4 space-y-2">
    <input id="scanManual" placeholder="Kod okunmuyorsa elle gir" class="w-full bg-ink-800 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-center outline-none focus:border-gold-400/50">
    <button id="scanManualGo" class="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-bold text-sm">KODU KULLAN</button>
    <button id="scanCancel" class="w-full py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 font-bold text-sm">İPTAL</button>
  </div>
</div>

<div id="modalEnroll" class="hidden fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
  <div class="sheet w-full sm:max-w-sm bg-ink-700 border border-white/8 rounded-t-3xl sm:rounded-3xl p-5 safe-b">
    <h3 class="font-black text-lg mb-1">Yeni Kart Tanımla</h3>
    <p class="text-xs text-gray-500 mb-4">Okutulan etiket UID'si veritabanına eşleştirilecek.</p>

    <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Kart ID (UID)</label>
    <div id="enrollUid" class="font-mono text-[13px] bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-4 text-gold-400 break-all"></div>

    <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Kart Sahibi</label>
    <input id="enrollOwner" type="text" placeholder="Örn: Yağız" autocomplete="off"
           class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-4 text-sm outline-none focus:border-gold-500/50 placeholder:text-gray-600">

    <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Kart Tipi</label>
    <div class="grid grid-cols-2 gap-2 mb-4">
      <button type="button" data-ctype="debit" class="ctypebtn py-3 rounded-xl text-sm font-bold border">🏧 Banka Kartı</button>
      <button type="button" data-ctype="credit" class="ctypebtn py-3 rounded-xl text-sm font-bold border">💳 Kredi Kartı</button>
    </div>

    <div id="fieldDebit">
      <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Başlangıç Bakiyesi</label>
      <input id="enrollBalance" type="number" inputmode="numeric" value="5000" min="0"
             class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-5 text-sm font-mono outline-none focus:border-gold-500/50">
    </div>

    <label class="flex items-center gap-2.5 mb-4 cursor-pointer">
      <input id="enrollFamily" type="checkbox" class="w-4 h-4 accent-amber-400">
      <span class="text-sm text-gray-300">👨‍👩‍👧 Aile kartı <span class="text-gray-600 text-xs">(ortak kullanım)</span></span>
    </label>

    <div id="fieldCredit" class="hidden">
      <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Kart Limiti</label>
      <input id="enrollLimit" type="number" inputmode="numeric" value="50000" min="0"
             class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-3 text-sm font-mono outline-none focus:border-gold-500/50">
      <div class="grid grid-cols-2 gap-2 mb-5">
        <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Ekstre (gün)</span>
          <input id="enrollStmt" type="number" value="30" min="1" class="w-full mt-1 bg-ink-800 border border-white/5 rounded-xl px-3 py-2.5 text-sm font-mono outline-none focus:border-gold-500/50"></label>
        <label class="block"><span class="text-[10px] text-gray-500 uppercase font-bold">Gecikme faizi %</span>
          <input id="enrollLate" type="number" value="5" min="0" step="0.5" class="w-full mt-1 bg-ink-800 border border-white/5 rounded-xl px-3 py-2.5 text-sm font-mono outline-none focus:border-gold-500/50"></label>
      </div>
    </div>

    <div class="flex gap-2.5">
      <button data-close="modalEnroll" class="flex-1 py-3 rounded-xl bg-ink-500 font-bold text-sm text-gray-300">Vazgeç</button>
      <button id="enrollSave" class="flex-[2] py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-ink-900 font-black text-sm">SİSTEME KAYDET</button>
    </div>
  </div>
</div>

<!-- ══════════════════════════ MODAL: BAKİYE ══════════════════════════ -->
<div id="modalTopup" class="hidden fixed inset-0 z-[55] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
  <div class="sheet w-full sm:max-w-sm bg-ink-700 border border-white/8 rounded-t-3xl sm:rounded-3xl p-5 safe-b">
    <h3 class="font-black text-lg mb-1">Bakiye Yükle / Düzenle</h3>
    <p id="topupWho" class="text-xs text-gray-500 mb-4"></p>

    <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Tutar (<span class="curlbl">AL</span>)</label>
    <input id="topupAmount" type="number" inputmode="numeric" value="0" min="0"
           class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3.5 mb-3 text-lg font-mono font-bold outline-none focus:border-emerald-500/50">

    <div class="grid grid-cols-4 gap-2 mb-5">
      <button data-tq="100"  class="key py-2.5 rounded-xl bg-ink-500 text-xs font-bold">100</button>
      <button data-tq="500"  class="key py-2.5 rounded-xl bg-ink-500 text-xs font-bold">500</button>
      <button data-tq="1000" class="key py-2.5 rounded-xl bg-ink-500 text-xs font-bold">1000</button>
      <button data-tq="5000" class="key py-2.5 rounded-xl bg-ink-500 text-xs font-bold">5000</button>
    </div>

    <div class="space-y-2.5">
      <button id="topupAdd" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-ink-900 font-black text-sm">BAKİYEYE EKLE (+)</button>
      <button id="topupSet" class="w-full py-3 rounded-xl bg-ink-500 border border-white/8 font-bold text-sm text-gray-300">BAKİYEYİ BU DEĞERE SABİTLE (=)</button>
      <button data-close="modalTopup" class="w-full py-2.5 text-xs font-bold text-gray-500">Vazgeç</button>
    </div>
  </div>
</div>

<!-- ══════════════════════════ MODAL: GENEL GİRİŞ ══════════════════════════ -->
<div id="modalPrompt" class="hidden fixed inset-0 z-[58] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
  <div class="sheet w-full sm:max-w-sm bg-ink-700 border border-white/8 rounded-t-3xl sm:rounded-3xl p-5 safe-b">
    <h3 id="promptTitle" class="font-black text-lg mb-1"></h3>
    <p id="promptDesc" class="text-xs text-gray-500 mb-4"></p>
    <input id="promptInput" type="text" autocomplete="off"
           class="w-full bg-ink-800 border border-white/5 rounded-xl px-3 py-3 mb-5 text-sm outline-none focus:border-gold-500/50 placeholder:text-gray-600">
    <div class="flex gap-2.5">
      <button id="promptCancel" class="flex-1 py-3 rounded-xl bg-ink-500 font-bold text-sm text-gray-300">Vazgeç</button>
      <button id="promptOk" class="flex-[2] py-3 rounded-xl bg-gold-500 text-ink-900 font-black text-sm">TAMAM</button>
    </div>
  </div>
</div>

<!-- ══════════════════════════ MODAL: ONAY ══════════════════════════ -->
<div id="modalConfirm" class="hidden fixed inset-0 z-[59] bg-black/75 backdrop-blur-sm flex items-center justify-center p-6">
  <div class="sheet w-full max-w-xs bg-ink-700 border border-white/8 rounded-3xl p-5 text-center">
    <h3 id="confirmTitle" class="font-black text-lg mb-1.5"></h3>
    <p id="confirmDesc" class="text-xs text-gray-400 mb-5 leading-relaxed"></p>
    <div class="flex gap-2.5">
      <button id="confirmNo" class="flex-1 py-3 rounded-xl bg-ink-500 font-bold text-sm text-gray-300">Hayır</button>
      <button id="confirmYes" class="flex-1 py-3 rounded-xl bg-red-500 text-white font-black text-sm">Evet</button>
    </div>
  </div>
</div>

<!-- ══════════════════════════ TOAST ══════════════════════════ -->
<div id="toastWrap" class="fixed top-[70px] inset-x-0 z-[70] flex flex-col items-center gap-2 px-4 pointer-events-none"></div>

<input id="importFile" type="file" accept="application/json,.json" class="hidden">

<!-- ══════════════════════════ UYGULAMA KODU ══════════════════════════ -->
<script src="js/01-core.js"></script>
<script src="js/02-ui.js"></script>
<script src="js/03-nfc.js"></script>
<script src="js/04-pos.js"></script>
<script src="js/05-cards.js"></script>
<script src="js/06-history.js"></script>
<script src="js/07-panel.js"></script>
<script src="js/08-credit.js"></script>
<script src="js/09-session.js"></script>
<script src="js/10-qr.js"></script>
<script src="js/11-init.js"></script>
</script>
</body>
</html>
