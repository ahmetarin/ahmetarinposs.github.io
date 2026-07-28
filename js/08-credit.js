/* Kredi kartı, taksit, ekstre, transfer */
'use strict';

/* ═══════════════ 18C) KREDİ KARTI • TAKSİT • EKSTRE • TRANSFER ═══════════════ */

const CATS = ['Market','Fatura','Teknoloji','Eğlence','Diğer'];
let posCat = 'Diğer';
let posInst = 1;
let enrollType = 'debit';

const isCredit = c => c && c.ctype === 'credit';
const availOf  = c => isCredit(c) ? (c.limit || 0) - (c.debt || 0) : (c ? c.balance : 0);

/* ── POS: kategori & taksit şeritleri ── */
function renderChips(){
  const ir = $('#instRow');
  if (!ir) return;
  ir.innerHTML = [1,2,3,6,9].map(n =>
    '<button data-inst="' + n + '" class="py-2 rounded-lg text-[10px] font-bold border ' +
    (n === posInst ? 'bg-gold-400 text-ink-900 border-gold-400' : 'bg-ink-800 border-white/10 text-gray-400') +
    '">' + (n === 1 ? 'PEŞİN' : n + 'x') + '</button>').join('');
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-cat]');
  if (c){ posCat = c.dataset.cat; renderChips(); S.click(); buzz(10); return; }
  const i = e.target.closest('[data-inst]');
  if (i){ posInst = Number(i.dataset.inst); renderChips(); S.click(); buzz(10); }
});

/* ── Kart tanımlama: tip seçimi ── */
function renderCtype(){
  $$('.ctypebtn').forEach(b => {
    b.className = 'ctypebtn py-3 rounded-xl text-sm font-bold border ' +
      (b.dataset.ctype === enrollType ? 'bg-gold-400 text-ink-900 border-gold-400' : 'bg-ink-800 border-white/10 text-gray-400');
  });
  $('#fieldDebit').classList.toggle('hidden',  enrollType !== 'debit');
  $('#fieldCredit').classList.toggle('hidden', enrollType !== 'credit');
}
$$('.ctypebtn').forEach(b => b.addEventListener('click', () => {
  enrollType = b.dataset.ctype; renderCtype(); S.click(); buzz(12);
}));

/* ── Ekstre kesimi + gecikme faizi (otomasyona bağlı) ── */
function runCreditCycle(){
  const now = Date.now();
  let changed = false, notes = [];

  cards.filter(isCredit).forEach(c => {
    if (!c.stmtDays) c.stmtDays = 30;
    if (!c.stmtLast) c.stmtLast = now;

    // 1) Gecikme faizi — son ödeme tarihi geçti ve asgari ödenmediyse
    if (c.dueAt && now > c.dueAt && (c.stmtPaid || 0) < (c.minPay || 0) && c.debt > 0 && c.lateRate > 0){
      const fee = Math.round(c.debt * c.lateRate / 100);
      if (fee > 0){
        c.debt += fee; c.dueAt = 0; changed = true;
        notes.push(c.owner + ' +' + money(fee) + ' gecikme faizi');
        txs.unshift({ tx_id:newId(), card_id:c.card_id, owner:c.owner, amount:fee,
          currency:CFG.symbol, type:'payment', at:now, refunded:false, refunded_at:null,
          cat:'Faiz', note:'Gecikme faizi (%' + c.lateRate + ')' });
      }
    }

    // 2) Ekstre dönemi doldu mu?
    let n = Math.floor((now - c.stmtLast) / (c.stmtDays * DAY));
    if (n > 12) n = 12;
    for (let i = 0; i < n; i++){
      // taksitleri borca yaz
      (c.installments || []).forEach(t => {
        if (t.left > 0){ c.debt += t.per; t.left--; }
      });
      c.installments = (c.installments || []).filter(t => t.left > 0);
      // ekstre kes
      c.stmtAmount = c.debt;
      c.minPay = Math.round(c.debt * 0.20);
      c.stmtPaid = 0;
      c.dueAt = now + 10 * DAY;
      changed = true;
    }
    if (n > 0){
      c.stmtLast += n * c.stmtDays * DAY;
      if (c.stmtAmount > 0) notes.push(c.owner + ' ekstre: ' + money(c.stmtAmount));
    }
  });

  if (changed){
    saveCards(); saveTxs();
    if (notes.length) toast('Kredi kartı: ' + notes.join(' • '), 'warn');
  }
}

/* ── Ekstre görüntüle / PDF ── */
function printStatement(c){
  const d = new Date();
  const due = c.dueAt ? new Date(c.dueAt) : null;
  const w = window.open('', '_blank', 'width=400,height=680');
  if (!w){ toast('Açılır pencere engellendi.', 'warn'); return; }
  const instRows = (c.installments || []).map(t =>
    '<div class="r"><span>' + esc(t.desc) + ' (' + t.left + ' taksit kaldı)</span><span>' + money(t.per) + '/ay</span></div>').join('');
  w.document.write(
  '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Ekstre</title><style>'
  + '*{box-sizing:border-box}body{font-family:ui-monospace,Menlo,Consolas,monospace;background:#fff;color:#000;padding:24px;max-width:380px;margin:auto;font-size:13px;line-height:1.6}'
  + 'h1{font-size:17px;letter-spacing:2px;text-align:center;margin:0}'
  + '.sub{text-align:center;font-size:10px;color:#555;margin:2px 0 16px}'
  + 'hr{border:0;border-top:1px dashed #999;margin:12px 0}'
  + '.r{display:flex;justify-content:space-between;gap:10px}'
  + '.big{font-size:20px;font-weight:bold;display:flex;justify-content:space-between;margin:10px 0}'
  + '.warn{background:#ffe9e9;border:1px solid #e00;padding:8px;text-align:center;font-weight:bold;margin-top:10px;font-size:12px}'
  + '.ft{text-align:center;font-size:10px;color:#666;margin-top:16px}'
  + '@media print{body{padding:0}.noprint{display:none}}'
  + 'button{width:100%;padding:11px;margin-top:18px;border:0;border-radius:8px;background:#111;color:#fff;font-weight:bold}'
  + '</style></head><body>'
  + '<h1>ARIN LİRASI</h1><div class="sub">KREDİ KARTI HESAP ÖZETİ</div><hr>'
  + '<div class="r"><span>Kart Sahibi</span><span>' + esc(c.owner) + '</span></div>'
  + '<div class="r"><span>Kart No</span><span>**** ' + c.card_id.slice(-6).toUpperCase() + '</span></div>'
  + '<div class="r"><span>Ekstre Tarihi</span><span>' + d.toLocaleDateString('tr-TR') + '</span></div>'
  + '<div class="r"><span>Kart Limiti</span><span>' + money(c.limit || 0) + '</span></div>'
  + '<div class="r"><span>Kullanılabilir</span><span>' + money(availOf(c)) + '</span></div>'
  + '<hr><div class="big"><span>GÜNCEL BORÇ</span><span>' + money(c.debt || 0) + '</span></div>'
  + '<div class="r"><span>Dönem Borcu</span><span>' + money(c.stmtAmount || 0) + '</span></div>'
  + '<div class="r"><span>Asgari Ödeme</span><span>' + money(c.minPay || 0) + '</span></div>'
  + (due ? '<div class="r"><span>Son Ödeme Tarihi</span><span>' + due.toLocaleDateString('tr-TR') + '</span></div>' : '')
  + '<div class="r"><span>Puan Bakiyesi</span><span>' + fmt(c.points || 0) + ' puan</span></div>'
  + (instRows ? '<hr><div style="font-weight:bold;margin-bottom:4px">TAKSİTLİ İŞLEMLER</div>' + instRows : '')
  + (c.dueAt && Date.now() > c.dueAt && (c.stmtPaid||0) < (c.minPay||0)
      ? '<div class="warn">GECİKMİŞ ÖDEME — %' + (c.lateRate||0) + ' faiz uygulanacak</div>' : '')
  + '<div class="ft">Bu belge simülasyon amaçlıdır.</div>'
  + '<button class="noprint" onclick="window.print()">YAZDIR / PDF KAYDET</button>'
  + '</body></html>');
  w.document.close();
}

/* ── Borç ödeme ── */
function fillCardSelect(el, filter){
  el.innerHTML = '<option value="">— seç —</option>' +
    cards.filter(filter).map(c => '<option value="' + c.card_id + '">' + esc(c.owner) +
      ' (' + (isCredit(c) ? 'borç ' + money(c.debt||0) : money(c.balance)) + ')</option>').join('');
}

$('#btnDebt').addEventListener('click', () => {
  if (!cards.some(isCredit)){ toast('Kayıtlı kredi kartı yok.', 'warn'); return; }
  fillCardSelect($('#debtCard'), isCredit);
  $('#debtSrc').innerHTML = '<option value="cash">💵 Nakit (dışarıdan)</option>' +
    cards.filter(c => !isCredit(c)).map(c => '<option value="' + c.card_id + '">🏧 ' + esc(c.owner) + ' — ' + money(c.balance) + '</option>').join('');
  $('#debtAmt').value = ''; $('#debtInfo').textContent = 'Kart seçin';
  openM('modalDebt');
});

$('#debtCard').addEventListener('change', () => {
  const c = getCard($('#debtCard').value);
  $('#debtInfo').textContent = c
    ? 'Borç: ' + money(c.debt||0) + ' • Asgari: ' + money(c.minPay||0)
    : 'Kart seçin';
});
$('#debtMin').addEventListener('click', () => {
  const c = getCard($('#debtCard').value); if (c) $('#debtAmt').value = c.minPay || 0;
});
$('#debtAll').addEventListener('click', () => {
  const c = getCard($('#debtCard').value); if (c) $('#debtAmt').value = c.debt || 0;
});

$('#debtPay').addEventListener('click', () => {
  const c = getCard($('#debtCard').value);
  const amt = Math.round(Number($('#debtAmt').value) || 0);
  const srcId = $('#debtSrc').value;
  if (!c){ toast('Kredi kartı seç.', 'warn'); return; }
  if (amt <= 0){ toast('Geçerli tutar gir.', 'warn'); return; }
  if (amt > (c.debt || 0)){ toast('Borçtan fazla ödeyemezsin.', 'warn'); return; }

  let src = null;
  if (srcId !== 'cash'){
    src = getCard(srcId);
    if (!src){ toast('Kaynak kart bulunamadı.', 'error'); return; }
    if (src.balance < amt){ toast(src.owner + ' bakiyesi yetersiz.', 'error'); S.error(); return; }
    src.balance -= amt;
    txs.unshift({ tx_id:newId(), card_id:src.card_id, owner:src.owner, amount:amt,
      currency:CFG.symbol, type:'payment', at:Date.now(), refunded:false, refunded_at:null,
      cat:'Borç Ödeme', note:c.owner + ' kredi kartı borcu' });
  }

  c.debt -= amt;
  c.stmtPaid = (c.stmtPaid || 0) + amt;
  if (c.debt <= 0){ c.debt = 0; c.dueAt = 0; }
  txs.unshift({ tx_id:newId(), card_id:c.card_id, owner:c.owner, amount:amt,
    currency:CFG.symbol, type:'topup', at:Date.now(), refunded:false, refunded_at:null,
    cat:'Borç Ödeme', note:'Borç ödemesi' + (src ? ' (' + src.owner + ')' : ' (nakit)') });

  saveCards(); saveTxs(); closeM('modalDebt'); S.ok(); buzz([35,45,70]);
  showResult({ kind:'ok', title:'BORÇ ÖDENDİ!', sub:'Kalan Borç: ' + money(c.debt),
    rows:[['Kart', c.owner], ['Ödenen', money(amt)], ['Kalan Borç', money(c.debt)],
          ['Kaynak', src ? src.owner : 'Nakit']], ms:3800 });
  renderAll();
});

/* ── Ekstre butonu ── */
$('#btnStmt').addEventListener('click', async () => {
  const list = cards.filter(isCredit);
  if (!list.length){ toast('Kayıtlı kredi kartı yok.', 'warn'); return; }
  if (list.length === 1){ printStatement(list[0]); return; }
  const names = list.map((c,i) => (i+1) + ') ' + c.owner).join('\n');
  const pick = prompt('Hangi kartın ekstresi?\n' + names, '1');
  const idx = Number(pick) - 1;
  if (list[idx]) printStatement(list[idx]);
});

/* ── Transfer ── */
$('#btnTransfer').addEventListener('click', () => {
  const debits = cards.filter(c => !isCredit(c));
  if (debits.length < 2){ toast('Transfer için en az 2 banka kartı gerekli.', 'warn'); return; }
  fillCardSelect($('#trFrom'), c => !isCredit(c));
  fillCardSelect($('#trTo'),   c => !isCredit(c));
  $('#trAmt').value = '';
  openM('modalTransfer');
});

$('#trSend').addEventListener('click', () => {
  const a = getCard($('#trFrom').value), b = getCard($('#trTo').value);
  const amt = Math.round(Number($('#trAmt').value) || 0);
  if (!a || !b){ toast('Gönderen ve alıcı seç.', 'warn'); return; }
  if (a.card_id === b.card_id){ toast('Aynı karta transfer olmaz.', 'warn'); return; }
  if (amt <= 0){ toast('Geçerli tutar gir.', 'warn'); return; }
  if (a.balance < amt){ toast(a.owner + ' bakiyesi yetersiz.', 'error'); S.error(); return; }
  if (a.is_banned || b.is_banned){ toast('Bloke kartla transfer yapılamaz.', 'error'); return; }

  a.balance -= amt; b.balance += amt;
  const t = Date.now();
  txs.unshift({ tx_id:newId(), card_id:a.card_id, owner:a.owner, amount:amt, currency:CFG.symbol,
    type:'payment', at:t, refunded:false, refunded_at:null, cat:'Transfer', note:'→ ' + b.owner });
  txs.unshift({ tx_id:newId(), card_id:b.card_id, owner:b.owner, amount:amt, currency:CFG.symbol,
    type:'topup', at:t, refunded:false, refunded_at:null, cat:'Transfer', note:'← ' + a.owner });

  saveCards(); saveTxs(); closeM('modalTransfer'); S.ok(); buzz([35,45,70]);
  showResult({ kind:'ok', title:'TRANSFER TAMAM!', sub:money(amt) + ' gönderildi',
    rows:[['Gönderen', a.owner + ' → ' + money(a.balance)], ['Alıcı', b.owner + ' → ' + money(b.balance)],
          ['Tutar', money(amt)]], ms:3600 });
  renderAll();
});
