/* Oturum, tema, ayarlar, kart seçenekleri */
'use strict';

/* ═══════════════ 18D) OTURUM • TEMA • AYARLAR • QR ═══════════════ */

const K_SESS = 'al_sess_v1';
let SESS = dbLoad(K_SESS, null);   // {role:'merchant'|'customer', card_id}

/* ── Ayar varsayılanları ── */
CFG.light   = CFG.light   ?? false;
CFG.anim    = CFG.anim    ?? false;   // varsayılan KAPALI
CFG.sound   = CFG.sound   ?? true;
CFG.bigask  = CFG.bigask  ?? true;
CFG.bigLimit= CFG.bigLimit?? 50000;
CFG.backup  = CFG.backup  ?? true;
CFG.backupLast = CFG.backupLast || Date.now();

/* ── Tema ── */
function applyTheme(){
  const r = document.documentElement;
  if (CFG.light){
    r.style.setProperty('--bg','#f4f5f7');
    document.body.style.background = '#f4f5f7';
    document.body.style.color = '#12141c';
    document.body.classList.add('lightmode');
  } else {
    document.body.style.background = '';
    document.body.style.color = '';
    document.body.classList.remove('lightmode');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', CFG.light ? '#f4f5f7' : '#0a0b10');
}

/* ── Para birimi etiketlerini tazele ── */
function refreshCurLabels(){
  const big = $('#curBig'); if (big) big.textContent = CFG.symbol;
  $$('.curlbl').forEach(e => e.textContent = CFG.symbol);
}

/* ── Ayar anahtarları ── */
function renderSettings(){
  const map = { light:CFG.light, anim:CFG.anim, sound:CFG.sound, bigask:CFG.bigask, backup:CFG.backup };
  $$('.setbtn').forEach(b => {
    const on = !!map[b.dataset.set];
    b.className = 'setbtn w-12 h-6 rounded-full relative transition ' + (on ? 'bg-emerald-500' : 'bg-white/10');
    const d = b.querySelector('.dot');
    if (d) d.style.left = on ? '26px' : '2px';
  });
  const bl = $('#setBigLimit'); if (bl && document.activeElement !== bl) bl.value = CFG.bigLimit;
}

$$('.setbtn').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.set;
  CFG[k] = !CFG[k]; saveCfg();
  if (k === 'light') applyTheme();
  renderSettings(); buzz(12);
}));
$('#setBigLimit').addEventListener('change', e => {
  CFG.bigLimit = Math.max(0, Number(e.target.value) || 0); saveCfg();
});

/* ── Ses anahtarına saygı ── */
['click','ok','error','topup','scan'].forEach(k => {
  if (typeof S[k] === 'function'){
    const orig = S[k].bind(S);
    S[k] = (...a) => { if (CFG.sound) orig(...a); };
  }
});

/* ═══════════════ GİRİŞ SİSTEMİ ═══════════════ */

function showLogin(){
  $('#loginScreen').classList.remove('hidden');
  $('#loginMerchantBox').classList.remove('hidden');
  $('#loginPass').value = '';
  $('#loginErr').textContent = '';
}

function enterMerchant(){
  SESS = { role:'merchant' }; dbSave(K_SESS, SESS);
  $('#loginScreen').classList.add('hidden');
  panelOpen = true;                       // satıcı zaten şifreyle girdi
  $('#panelLock').classList.add('hidden');
  $('#panelBody').classList.remove('hidden');
  renderAll();
}





$$('[data-loginback]').forEach(b => b.addEventListener('click', showLogin));

async function loginPassGo(){
  const v = $('#loginPass').value;
  if (!v) return;
  if ((await sha256(v)) === ADMIN_HASH){
    $('#loginPass').value = ''; $('#loginErr').textContent = '';
    enterMerchant(); buzz([30,40,30]);
  } else {
    $('#loginErr').textContent = 'Şifre hatalı.';
    $('#loginPass').value = ''; buzz([80,60,80]);
  }
}
$('#loginPassGo').addEventListener('click', loginPassGo);
$('#loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') loginPassGo(); });



/* ═══════════════ QR SİSTEMİ ═══════════════ */

let qrPending = null;   // {amount, inst}

function makeQR(text){
  const box = $('#qrBox');
  box.innerHTML = '';
  if (typeof QRCode === 'undefined'){
    box.innerHTML = '<p class="font-mono text-ink-900 text-sm break-all px-2">' + esc(text) + '</p>';
    return;
  }
  new QRCode(box, { text: text, width: 210, height: 210, correctLevel: QRCode.CorrectLevel.M });
}



/* Kamera ile tarama */
let scanStream = null, scanLoop = null;

async function startScan(onCode){
  $('#scanMsg').textContent = '';
  $('#scanManual').value = '';
  openM('modalScan');
  try {
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    const v = $('#scanVideo'); v.srcObject = scanStream; await v.play();
    if ('BarcodeDetector' in window){
      const det = new BarcodeDetector({ formats: ['qr_code'] });
      scanLoop = setInterval(async () => {
        try {
          const res = await det.detect(v);
          if (res && res.length){ const val = res[0].rawValue; stopScan(); onCode(val); }
        } catch(e){}
      }, 400);
    } else {
      $('#scanMsg').textContent = 'Otomatik okuma desteklenmiyor — kodu elle gir.';
    }
  } catch(e){
    $('#scanMsg').textContent = 'Kamera açılamadı — kodu elle girebilirsin.';
  }
  $('#scanManualGo').onclick = () => {
    const v = $('#scanManual').value.trim();
    if (v){ stopScan(); onCode(v); }
  };
}

function stopScan(){
  clearInterval(scanLoop); scanLoop = null;
  if (scanStream){ scanStream.getTracks().forEach(t => t.stop()); scanStream = null; }
  closeM('modalScan');
}
$('#scanCancel').addEventListener('click', stopScan);


/* ═══════════════ KART SEÇENEKLERİ (Panel) ═══════════════ */

function fillOptCards(){
  const s = $('#optCard'); if (!s) return;
  const v = s.value;
  s.innerHTML = '<option value="">— kart seç —</option>' +
    cards.map(c => '<option value="' + c.card_id + '">' + esc(c.owner) + '</option>').join('');
  s.value = v;
}

$('#optCard').addEventListener('change', () => {
  const c = getCard($('#optCard').value);
  if (!c){ $('#optForm').classList.add('hidden'); return; }
  $('#optForm').classList.remove('hidden');
  $('#optLimit').value = c.monthLimit || 0;
  $('#optFreeze').textContent = c.frozen ? 'ÇÖZ' : 'DONDUR';
  $('#optFamily').textContent = c.family ? 'KALDIR' : 'YAP';
});

$('#optFreeze').addEventListener('click', () => {
  const c = getCard($('#optCard').value); if (!c) return;
  c.frozen = !c.frozen; saveCards();
  $('#optFreeze').textContent = c.frozen ? 'ÇÖZ' : 'DONDUR';
  toast(c.owner + (c.frozen ? ' kartı donduruldu ❄️' : ' kartı çözüldü ✅'), c.frozen ? 'warn' : 'ok');
  renderAll();
});

$('#optFamily').addEventListener('click', () => {
  const c = getCard($('#optCard').value); if (!c) return;
  c.family = !c.family; saveCards();
  $('#optFamily').textContent = c.family ? 'KALDIR' : 'YAP';
  toast(c.owner + (c.family ? ' aile kartı yapıldı 👨‍👩‍👧' : ' aile kartı kaldırıldı'), 'ok');
  renderAll();
});

$('#optSave').addEventListener('click', () => {
  const c = getCard($('#optCard').value); if (!c){ toast('Önce kart seç.', 'warn'); return; }
  c.monthLimit = Math.max(0, Number($('#optLimit').value) || 0);
  saveCards(); toast(c.owner + ' seçenekleri kaydedildi.', 'ok'); renderAll();
});

/* ── Aylık harcama toplamı ── */
function monthSpent(cardId){
  const d = new Date(); d.setDate(1); d.setHours(0,0,0,0);
  return txs.filter(t => t.card_id === cardId && t.type === 'payment' && !t.refunded && t.at >= d.getTime())
            .reduce((s,t) => s + t.amount, 0);
}

/* ── Yedek hatırlatıcısı ── */
function backupCheck(){
  if (!CFG.backup) return;
  if (Date.now() - (CFG.backupLast || 0) > 7 * DAY){
    toast('📦 Son yedeklemenin üzerinden 7 gün geçti. Kartlar sekmesinden yedek almayı unutma.', 'warn');
    CFG.backupLast = Date.now(); saveCfg();
  }
}

/* ── Geçmiş tarih filtresi ── */
let logFrom = 0, logTo = 0;
$('#logFrom').addEventListener('change', e => { logFrom = e.target.value ? new Date(e.target.value).setHours(0,0,0,0) : 0; renderLog(); });
$('#logTo').addEventListener('change',   e => { logTo   = e.target.value ? new Date(e.target.value).setHours(23,59,59,999) : 0; renderLog(); });
$('#logClear').addEventListener('click', () => { logFrom = 0; logTo = 0; $('#logFrom').value=''; $('#logTo').value=''; renderLog(); });
