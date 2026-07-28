/* WebNFC katmanı */
'use strict';

/* ───────────────── 6) WEB NFC KATMANI ───────────────── */
const NFC = {
  supported : ('NDEFReader' in window),
  secure    : window.isSecureContext,
  ctrl      : null,
  purpose   : null,       // 'pos' | 'enroll'
  lastUid   : null,
  lastTime  : 0,

  async start(purpose, subtitle){
    this.purpose = purpose;
    $('#scanSub').textContent = subtitle || '';
    $('#scanOverlay').classList.remove('hidden');
    S.scan(); buzz(25);

    if (!this.supported){
      $('#scanSub').innerHTML =
        '<span class="text-amber-400 font-semibold">Bu tarayıcı WebNFC desteklemiyor.</span><br>' +
        '<span class="text-gray-500">Manuel kod ile devam edebilirsiniz.</span>';
      return;
    }
    if (!this.secure){
      $('#scanSub').innerHTML =
        '<span class="text-amber-400 font-semibold">Güvenli bağlam (HTTPS) gerekli.</span><br>' +
        '<span class="text-gray-500">Sayfayı HTTPS veya localhost üzerinden açın.</span>';
      return;
    }

    this.stopReader();
    try {
      this.ctrl = new AbortController();
      const reader = new NDEFReader();
      reader.onreading = ev => this.onRead(ev.serialNumber);
      reader.onreadingerror = () => toast('Etiket okunamadı, tekrar deneyin.', 'warn');
      await reader.scan({ signal: this.ctrl.signal });
    } catch(err){
      console.error(err);
      let m = 'NFC başlatılamadı: ' + (err && err.name ? err.name : 'Bilinmeyen hata');
      if (err && err.name === 'NotAllowedError') m = 'NFC izni reddedildi. Tarayıcı izinlerini kontrol edin.';
      if (err && err.name === 'NotSupportedError') m = 'Cihazda NFC donanımı bulunamadı veya kapalı.';
      $('#scanSub').innerHTML = '<span class="text-red-400 font-semibold">' + esc(m) + '</span>';
      toast(m, 'error');
    }
  },

  onRead(serial){
    const uid = String(serial || '').toLowerCase().trim();
    if (!uid){ toast('Etiket UID okunamadı.', 'warn'); return; }
    const now = Date.now();
    if (uid === this.lastUid && now - this.lastTime < 2500) return;  // çift okuma koruması
    this.lastUid = uid; this.lastTime = now;
    handleTag(uid);
  },

  stopReader(){
    if (this.ctrl){ try { this.ctrl.abort(); } catch(e){} this.ctrl = null; }
  },

  stop(){
    this.stopReader();
    this.purpose = null;
    $('#scanOverlay').classList.add('hidden');
  }
};

function initNfcBadge(){
  const badge = $('#nfcBadge'), dot = $('#nfcDot'), txt = $('#nfcTxt');
  if (NFC.supported && NFC.secure){
    badge.className = badge.className.replace(/border-\S+/, '') + ' border-emerald-500/30 bg-emerald-500/10 text-emerald-400';
    dot.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400';
    txt.textContent = 'NFC HAZIR';
  } else if (NFC.supported && !NFC.secure){
    badge.className += ' border-amber-500/30 bg-amber-500/10 text-amber-400';
    dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-400';
    txt.textContent = 'HTTPS GEREKLİ';
  } else {
    badge.className += ' border-red-500/30 bg-red-500/10 text-red-400';
    dot.className = 'w-1.5 h-1.5 rounded-full bg-red-400';
    txt.textContent = 'NFC YOK';
    setTimeout(() => toast('WebNFC desteklenmiyor — Android + Chrome gerekir. Manuel kod ile test edebilirsiniz.', 'warn'), 700);
  }
}
