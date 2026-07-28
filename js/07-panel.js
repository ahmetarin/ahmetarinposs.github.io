/* Otomasyon, panel, bütçe, rozet, fiş */
'use strict';

/* ═══════════════ 18B) OTOMASYON • PANEL • ROZET • FİŞ ═══════════════ */

const DAY = 86400000;
const ADMIN_HASH = '7e0e85070e186a647776b3700906dd9f48c7fe274780a236ab70934cbaa7f93d';
let panelOpen = false;

async function sha256(s){
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2,'0')).join('');
}

/* ── Otomasyon: açılışta geçmiş dönemleri işle ── */
function runAutomation(){
  const now = Date.now();
  let count = 0, log = [];

  cards.forEach(c => {
    // --- MAAŞ ---
    if (c.salary > 0 && c.salaryDays > 0){
      if (!c.salaryLast) c.salaryLast = now;
      let n = Math.floor((now - c.salaryLast) / (c.salaryDays * DAY));
      if (n > 24) n = 24;                      // güvenlik sınırı
      for (let i = 0; i < n; i++){
        c.balance += c.salary;
        txs.unshift({ tx_id:newId(), card_id:c.card_id, owner:c.owner, amount:c.salary,
          currency:CFG.symbol, type:'topup', at:now, refunded:false, refunded_at:null, note:'Otomatik maaş' });
        count++;
      }
      if (n > 0){ c.salaryLast += n * c.salaryDays * DAY; log.push(c.owner + ' +' + money(c.salary * n) + ' maaş'); }
    }

    // --- FATURA ---
    if (c.bill > 0 && c.billDays > 0){
      if (!c.billLast) c.billLast = now;
      let n = Math.floor((now - c.billLast) / (c.billDays * DAY));
      if (n > 24) n = 24;
      let paid = 0;
      for (let i = 0; i < n; i++){
        if (c.balance < c.bill) break;
        c.balance -= c.bill; paid += c.bill;
        txs.unshift({ tx_id:newId(), card_id:c.card_id, owner:c.owner, amount:c.bill,
          currency:CFG.symbol, type:'payment', at:now, refunded:false, refunded_at:null, note:'Otomatik fatura' });
        count++;
      }
      if (n > 0){ c.billLast += n * c.billDays * DAY; if (paid) log.push(c.owner + ' -' + money(paid) + ' fatura'); }
    }

    // --- FAİZ ---
    if (c.rate > 0 && c.rateDays > 0){
      if (!c.rateLast) c.rateLast = now;
      let n = Math.floor((now - c.rateLast) / (c.rateDays * DAY));
      if (n > 24) n = 24;
      let gain = 0;
      for (let i = 0; i < n; i++){
        const g = Math.round(c.balance * c.rate / 100);
        if (g <= 0) break;
        c.balance += g; gain += g;
        txs.unshift({ tx_id:newId(), card_id:c.card_id, owner:c.owner, amount:g,
          currency:CFG.symbol, type:'topup', at:now, refunded:false, refunded_at:null, note:'Faiz geliri' });
        count++;
      }
      if (n > 0){ c.rateLast += n * c.rateDays * DAY; if (gain) log.push(c.owner + ' +' + money(gain) + ' faiz'); }
    }
  });

  if (count){
    saveCards(); saveTxs();
    toast('Otomatik işlem: ' + log.join(' • '), 'ok');
  }
}

/* ── Aile bütçesi ── */
function renderBudget(){
  const box = $('#budgetBox');
  if (!box) return;
  if (!cards.length){ box.innerHTML = '<p class="text-sm text-gray-600">Kayıtlı kart yok.</p>'; return; }
  const total = cards.reduce((s,c) => s + c.balance, 0);
  box.innerHTML = cards.map(c => {
    const pct = total > 0 ? Math.round(c.balance / total * 100) : 0;
    return '<div><div class="flex justify-between text-sm mb-1"><span class="' + (c.is_banned?'text-red-400 line-through':'') + '">' + esc(c.owner) + '</span>'
      + '<span class="font-mono font-bold text-gold-400">' + money(c.balance) + '</span></div>'
      + '<div class="h-1.5 rounded-full bg-white/5 overflow-hidden"><div class="h-full bg-gold-400/60" style="width:' + pct + '%"></div></div></div>';
  }).join('')
  + '<div class="pt-3 mt-2 border-t border-white/5 flex justify-between"><span class="text-sm font-bold">HANE TOPLAMI</span>'
  + '<span class="font-mono font-bold text-emerald-400">' + money(total) + '</span></div>';
}

/* ── Rozetler ── */
const BADGES = [
  { id:'first',  icon:'🎉', name:'İlk İşlem',      test:() => txs.length >= 1 },
  { id:'ten',    icon:'🔟', name:'10 İşlem',        test:() => txs.length >= 10 },
  { id:'fifty',  icon:'🏅', name:'50 İşlem',        test:() => txs.length >= 50 },
  { id:'cards2', icon:'👥', name:'2 Kart',          test:() => cards.length >= 2 },
  { id:'rich',   icon:'💰', name:'100K Bakiye',     test:() => cards.some(c => c.balance >= 100000) },
  { id:'mill',   icon:'💎', name:'Milyoner',        test:() => cards.some(c => c.balance >= 1000000) },
  { id:'salary', icon:'🏦', name:'Otomatik Maaş',   test:() => txs.some(t => t.note === 'Otomatik maaş') },
  { id:'inter',  icon:'📈', name:'Faiz Kazandın',   test:() => txs.some(t => t.note === 'Faiz geliri') },
  { id:'refund', icon:'↩️', name:'İlk İade',        test:() => txs.some(t => t.refunded) },
  { id:'ban',    icon:'🚫', name:'Kart Blokesi',    test:() => cards.some(c => c.is_banned) }
];

function renderBadges(){
  const box = $('#badgeBox');
  if (!box) return;
  const earned = dbLoad(K_BADGE, []);
  let changed = false;
  BADGES.forEach(b => {
    let ok = false; try { ok = b.test(); } catch(e){}
    if (ok && !earned.includes(b.id)){ earned.push(b.id); changed = true; }
  });
  if (changed) dbSave(K_BADGE, earned);
  box.innerHTML = BADGES.map(b => {
    const on = earned.includes(b.id);
    return '<div class="rounded-xl px-3 py-2.5 border ' + (on ? 'bg-gold-400/10 border-gold-400/30' : 'bg-white/[0.02] border-white/5 opacity-40')
      + '"><div class="text-lg leading-none">' + b.icon + '</div>'
      + '<div class="text-[11px] font-bold mt-1 ' + (on ? 'text-gold-400' : 'text-gray-500') + '">' + b.name + '</div></div>';
  }).join('');
}

/* ── Fiş / PDF ── */
function printReceipt(tx){
  const c = getCard(tx.card_id);
  const d = new Date(tx.at);
  const mask = tx.card_id.length > 8 ? '**** ' + tx.card_id.slice(-6).toUpperCase() : tx.card_id.toUpperCase();
  const w = window.open('', '_blank', 'width=380,height=640');
  if (!w){ toast('Açılır pencere engellendi.', 'warn'); return; }
  w.document.write(
  '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Fiş ' + tx.tx_id + '</title><style>'
  + '*{box-sizing:border-box}body{font-family:ui-monospace,Menlo,Consolas,monospace;background:#fff;color:#000;padding:22px;max-width:340px;margin:auto;font-size:13px;line-height:1.55}'
  + 'h1{font-size:17px;letter-spacing:2px;text-align:center;margin:0}'
  + '.sub{text-align:center;font-size:10px;color:#555;margin:2px 0 14px}'
  + 'hr{border:0;border-top:1px dashed #999;margin:12px 0}'
  + '.r{display:flex;justify-content:space-between;gap:10px}'
  + '.tot{font-size:19px;font-weight:bold;display:flex;justify-content:space-between;margin:8px 0}'
  + '.ok{text-align:center;font-weight:bold;letter-spacing:1px;margin-top:6px}'
  + '.ft{text-align:center;font-size:10px;color:#666;margin-top:16px}'
  + '@media print{body{padding:0}.noprint{display:none}}'
  + 'button{width:100%;padding:11px;margin-top:18px;border:0;border-radius:8px;background:#111;color:#fff;font-weight:bold;font-size:13px}'
  + '</style></head><body>'
  + '<h1>ARIN LİRASI</h1><div class="sub">SİMÜLE POS TERMİNALİ</div><hr>'
  + '<div class="r"><span>Tarih</span><span>' + d.toLocaleDateString('tr-TR') + '</span></div>'
  + '<div class="r"><span>Saat</span><span>' + d.toLocaleTimeString('tr-TR') + '</span></div>'
  + '<div class="r"><span>Kart Sahibi</span><span>' + esc(tx.owner) + '</span></div>'
  + '<div class="r"><span>Kart No</span><span>' + mask + '</span></div>'
  + '<div class="r"><span>İşlem</span><span>' + (tx.type === 'payment' ? 'SATIŞ' : 'YÜKLEME') + '</span></div>'
  + (tx.note ? '<div class="r"><span>Açıklama</span><span>' + esc(tx.note) + '</span></div>' : '')
  + '<hr><div class="tot"><span>TUTAR</span><span>' + money(tx.amount) + '</span></div>'
  + (c ? '<div class="r"><span>Kalan Bakiye</span><span>' + money(c.balance) + '</span></div>' : '')
  + '<hr><div class="ok">' + (tx.refunded ? '*** İADE EDİLDİ ***' : 'İŞLEM ONAYLANDI') + '</div>'
  + '<div class="ft">Referans: ' + tx.tx_id + '<br>Bu belge simülasyon amaçlıdır.</div>'
  + '<button class="noprint" onclick="window.print()">YAZDIR / PDF KAYDET</button>'
  + '</body></html>');
  w.document.close();
}

/* ── Panel: kilit ── */
async function tryUnlock(){
  const v = $('#panelPass').value;
  if (!v) return;
  const ok = (await sha256(v)) === ADMIN_HASH;
  if (ok){
    panelOpen = true;
    $('#panelLock').classList.add('hidden');
    $('#panelBody').classList.remove('hidden');
    $('#panelPass').value = ''; $('#panelErr').textContent = '';
    renderPanel(); buzz([30,40,30]);
  } else {
    $('#panelErr').textContent = 'Şifre hatalı.';
    $('#panelPass').value = ''; buzz([80,60,80]);
  }
}

function lockPanel(){
  panelOpen = false;
  $('#panelLock').classList.remove('hidden');
  $('#panelBody').classList.add('hidden');
}

/* ── Panel render ── */
function renderPanel(){
  if (!panelOpen) return;
  renderBudget(); renderBadges();

  const opts = '<option value="">— kart seç —</option>' +
    cards.map(c => '<option value="' + c.card_id + '">' + esc(c.owner) + '</option>').join('');
  const a = $('#autoCard'), d = $('#delCard');
  const av = a.value, dv = d.value;
  a.innerHTML = opts; d.innerHTML = opts;
  a.value = av; d.value = dv;

  $$('.curbtn').forEach(b => {
    b.className = 'curbtn py-2 rounded-xl border text-sm font-bold ' +
      (b.dataset.cur === CFG.symbol ? 'bg-gold-400 text-ink-900 border-gold-400' : 'bg-ink-800 border-white/10');
  });
}

function fillAutoForm(){
  const c = getCard($('#autoCard').value);
  if (!c){ $('#autoForm').classList.add('hidden'); return; }
  $('#autoForm').classList.remove('hidden');
  $('#aSalary').value     = c.salary     || 0;
  $('#aSalaryDays').value = c.salaryDays || 0;
  $('#aBill').value       = c.bill       || 0;
  $('#aBillDays').value   = c.billDays   || 0;
  $('#aRate').value       = c.rate       || 0;
  $('#aRateDays').value   = c.rateDays   || 0;
}

/* ── Panel olayları ── */
$('#panelUnlock').addEventListener('click', tryUnlock);
$('#panelPass').addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
$('#panelLockBtn').addEventListener('click', lockPanel);
$('#autoCard').addEventListener('change', fillAutoForm);

$('#autoSave').addEventListener('click', () => {
  const c = getCard($('#autoCard').value);
  if (!c){ toast('Önce kart seç.', 'warn'); return; }
  const num = id => Math.max(0, Number($(id).value) || 0);
  const now = Date.now();
  const oldS = c.salary, oldB = c.bill, oldR = c.rate;
  c.salary = num('#aSalary');  c.salaryDays = num('#aSalaryDays');
  c.bill   = num('#aBill');    c.billDays   = num('#aBillDays');
  c.rate   = num('#aRate');    c.rateDays   = num('#aRateDays');
  if (!oldS && c.salary) c.salaryLast = now;
  if (!oldB && c.bill)   c.billLast   = now;
  if (!oldR && c.rate)   c.rateLast   = now;
  saveCards();
  toast(c.owner + ' otomasyon ayarları kaydedildi.', 'ok');
  renderAll();
});

$$('.curbtn').forEach(b => b.addEventListener('click', () => {
  CFG.symbol = b.dataset.cur; saveCfg(); renderAll();
  toast('Para birimi: ' + CFG.symbol, 'ok');
}));

$('#curSave').addEventListener('click', () => {
  const v = $('#curCustom').value.trim();
  if (!v){ toast('Bir birim adı yaz.', 'warn'); return; }
  CFG.symbol = v; saveCfg(); $('#curCustom').value = ''; renderAll();
  toast('Para birimi: ' + v, 'ok');
});

$('#delBtn').addEventListener('click', async () => {
  const c = getCard($('#delCard').value);
  if (!c){ toast('Önce kart seç.', 'warn'); return; }
  const yes = await askConfirm('Kartı Sil?', c.owner + ' kartı ve bakiyesi (' + money(c.balance) + ') kalıcı olarak silinecek. İşlem geçmişi kalır.');
  if (!yes) return;
  cards = cards.filter(x => x.card_id !== c.card_id);
  saveCards(); toast(c.owner + ' kartı silindi.', 'ok'); renderAll();
});

$('#banBtn').addEventListener('click', () => {
  const c = getCard($('#delCard').value);
  if (!c){ toast('Önce kart seç.', 'warn'); return; }
  c.is_banned = !c.is_banned; saveCards();
  toast(c.owner + (c.is_banned ? ' bloke edildi 🚫' : ' blokesi kaldırıldı ✅'), c.is_banned ? 'warn' : 'ok');
  renderAll();
});
