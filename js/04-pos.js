/* Sonuç ekranı, POS terminali, ödeme işlemi */
'use strict';

/* ───────────────── 7) SONUÇ EKRANI ───────────────── */
const ICON = {
  ok  : `<svg class="w-20 h-20" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
           <circle cx="26" cy="26" r="23" stroke-opacity=".3"/><path class="tick" d="M15 27l8 8 15-16"/></svg>`,
  ban : `<svg class="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
           <circle cx="12" cy="12" r="10"/><line x1="5" y1="5" x2="19" y2="19"/></svg>`,
  err : `<svg class="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
           <circle cx="12" cy="12" r="10"/><line x1="12" y1="7.5" x2="12" y2="13"/><line x1="12" y1="16.6" x2="12" y2="16.7"/></svg>`,
  warn: `<svg class="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
           <path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13.5"/><line x1="12" y1="17" x2="12" y2="17.1"/></svg>`
};
let resultTimer = null;

function showResult({kind, title, sub='', rows=null, ms=3000}){
  const skin = {
    ok  : ['bg-emerald-950/95 border-emerald-500/40 text-emerald-300', 'text-emerald-400'],
    ban : ['bg-red-950/95 border-red-500/50 text-red-300',            'text-red-400'],
    err : ['bg-red-950/95 border-red-500/40 text-red-300',            'text-red-400'],
    warn: ['bg-amber-950/95 border-amber-500/40 text-amber-300',      'text-amber-400']
  }[kind];

  $('#resultOverlay').className = 'fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center bg-black/80 backdrop-blur-md';
  const box = $('#resultBox');
  box.className = `w-full max-w-sm rounded-3xl border p-8 flex flex-col items-center ${skin[0]} ` + (CFG.anim ? (kind === 'ok' ? 'pop' : 'pop shake') : '');
  $('#resultIcon').className = skin[1];
  $('#resultIcon').innerHTML = ICON[kind];
  $('#resultTitle').textContent = title;
  $('#resultSub').textContent   = sub;

  const det = $('#resultDetail');
  if (rows && rows.length){
    det.classList.remove('hidden');
    det.innerHTML = rows.map(r =>
      `<div class="flex justify-between gap-3 text-[13px]">
         <span class="opacity-60">${esc(r[0])}</span>
         <span class="font-mono font-bold text-right break-all">${esc(r[1])}</span>
       </div>`).join('');
  } else {
    det.classList.add('hidden'); det.innerHTML = '';
  }

  clearTimeout(resultTimer);
  resultTimer = setTimeout(hideResult, ms);
}
function hideResult(){
  clearTimeout(resultTimer);
  $('#resultOverlay').classList.add('hidden');
}
$('#resultClose').addEventListener('click', hideResult);

/* ───────────────── 8) POS TERMİNALİ ───────────────── */
let digits = '';
const amountVal = () => parseInt(digits || '0', 10);

function renderAmount(){
  $('#posAmount').textContent = fmt(amountVal());
}
function pressKey(k){
  S.click(); buzz(12);
  if (k === 'del')      digits = digits.slice(0, -1);
  else if (k === '00')  { if (digits && digits.length <= 7) digits += '00'; }
  else                  { if (digits.length < 9) digits = (digits + k).replace(/^0+(?=\d)/, ''); }
  renderAmount();
}
$('#numpad').addEventListener('click', e => {
  const b = e.target.closest('[data-k]'); if (b) pressKey(b.dataset.k);
});
$('#btnClear').addEventListener('click', () => { S.click(); buzz(18); digits = ''; renderAmount(); });
$$('[data-quick]').forEach(b => b.addEventListener('click', () => {
  S.click(); buzz(12);
  digits = String(Math.min(999999999, amountVal() + parseInt(b.dataset.quick, 10)));
  renderAmount();
}));

$('#btnPay').addEventListener('click', () => {
  const amt = amountVal();
  if (amt <= 0){ S.error(); buzz([60,50,60]); toast('Önce bir tutar girin.', 'warn'); return; }
  if (!cards.length){ S.error(); toast('Sistemde kayıtlı kart yok. Önce Admin panelinden kart tanımlayın.', 'warn'); return; }
  NFC.start('pos', money(amt) + ' tahsil edilecek');
});

/* ───────────────── 9) ETİKET OKUNDUĞUNDA ───────────────── */
function handleTag(uid){
  const purpose = NFC.purpose;
  NFC.stop();

  if (purpose === 'enroll'){
    if (getCard(uid)){
      const c = getCard(uid);
      S.error(); buzz([80,60,80]);
      showResult({kind:'warn', title:'KART ZATEN KAYITLI', sub:'Bu etiket sistemde mevcut.',
        rows:[['Sahibi', c.owner], ['Bakiye', money(c.balance)], ['Kart ID', shortId(c.card_id)]], ms:3400});
      return;
    }
    $('#enrollUid').textContent = uid.toUpperCase();
    $('#enrollOwner').value = '';
    $('#enrollBalance').value = 5000;
    openM('modalEnroll');
    setTimeout(() => $('#enrollOwner').focus(), 100);
    return;
  }

  if (purpose === 'pos'){
    processPayment(uid, amountVal());
  }
}

/* ───────────────── 10) ÖDEME İŞLEMİ ───────────────── */
async function processPayment(uid, amount, srcNote){
  const card = getCard(uid);

  // 1) Kayıtsız kart
  if (!card){
    S.error(); buzz([120,70,120]);
    showResult({
      kind:'err', title:'GEÇERSİZ KART!',
      sub:'Lütfen önce Admin panelinden kartı tanımlayın.',
      rows:[['Okunan UID', uid.toUpperCase()]], ms:4200
    });
    return;
  }

  // 2) Banlı kart
  if (card.is_banned){
    S.ban(); buzz([220,90,220,90,220]);
    showResult({
      kind:'ban', title:'KART ENGELLENDİ!',
      sub:'Bu kart ile ödeme yapılamaz.',
      rows:[['Kart Sahibi', card.owner], ['Durum', 'BANLI 🚫'], ['Kart ID', shortId(card.card_id)]], ms:4600
    });
    return;
  }

  // 2b) Dondurulmuş kart
  if (card.frozen){
    S.error(); buzz([200,80,200]);
    showResult({ kind:'ban', title:'KART DONDURULMUŞ!', sub:'Bu kart geçici olarak işleme kapalı.',
      rows:[['Kart Sahibi', card.owner], ['Durum', 'DONDURULDU ❄️']], ms:4200 });
    return;
  }

  // 2c) Aylık harcama limiti
  if (card.monthLimit > 0){
    const spent = monthSpent(card.card_id);
    if (spent + amount > card.monthLimit){
      S.error(); buzz([160,80,160]);
      showResult({ kind:'warn', title:'AYLIK LİMİT AŞILDI!', sub:'Bu ay için tanımlı sınır dolu.',
        rows:[['Kart Sahibi', card.owner], ['Aylık Limit', money(card.monthLimit)],
              ['Bu Ay Harcanan', money(spent)], ['Kalan', money(Math.max(0, card.monthLimit - spent))]], ms:4600 });
      return;
    }
  }

  // 2d) Büyük işlem onayı
  if (CFG.bigask && CFG.bigLimit > 0 && amount >= CFG.bigLimit){
    const ok = await askConfirm('Büyük İşlem Onayı',
      money(amount) + ' tutarında bir işlem yapılmak üzere. Devam edilsin mi?');
    if (!ok) return;
  }

  const isCredit = card.ctype === 'credit';
  const avail    = isCredit ? (card.limit || 0) - (card.debt || 0) : card.balance;

  // 3) Limit / bakiye yetersiz  →  RED EKRANI
  if (avail < amount){
    S.error(); buzz([160,80,160,80,200]);
    showResult({
      kind:'err',
      title: isCredit ? 'İŞLEM REDDEDİLDİ!' : 'YETERSİZ BAKİYE!',
      sub: isCredit ? 'Kart limiti yetersiz' : 'Mevcut Bakiye: ' + money(card.balance),
      rows:[['Kart Sahibi', card.owner],
            [isCredit ? 'Kullanılabilir Limit' : 'Mevcut Bakiye', money(Math.max(0, avail))],
            ['İstenen', money(amount)],
            ['Eksik', money(amount - avail)]], ms:4600
    });
    return;
  }

  // 4) BAŞARILI
  const inst = isCredit ? posInst : 1;
  if (isCredit){
    if (inst > 1){
      const per = Math.round(amount / inst);
      card.installments = card.installments || [];
      card.installments.push({ id:newId(), desc:posCat, per:per, left:inst, total:amount, at:Date.now() });
      card.debt = (card.debt || 0) + per;           // ilk taksit hemen borca yazılır
      card.installments[card.installments.length-1].left = inst - 1;
    } else {
      card.debt = (card.debt || 0) + amount;
    }
  } else {
    card.balance -= amount;
  }
  const pts = Math.floor(amount * 0.01);
  card.points = (card.points || 0) + pts;
  saveCards();

  txs.unshift({
    tx_id: newId(), card_id: card.card_id, owner: card.owner,
    amount: amount, currency: CFG.symbol, type: 'payment',
    at: Date.now(), refunded: false, refunded_at: null,
    cat: posCat, inst: inst, ctype: card.ctype || 'debit',
    note: srcNote || (inst > 1 ? inst + ' taksit' : 'Satış')
  });
  saveTxs();

  S.ok(); buzz([35,45,70]);
  showResult({
    kind:'ok', title:'İŞLEM BAŞARILI!',
    sub: isCredit ? 'Güncel Borç: ' + money(card.debt) : 'Kalan Bakiye: ' + money(card.balance),
    rows:[['Kart Sahibi', card.owner],
          ['Tutar', money(amount)],
          ['Kategori', posCat],
          (inst > 1 ? ['Taksit', inst + ' x ' + money(Math.round(amount/inst))] : null),
          (isCredit ? ['Kalan Limit', money((card.limit||0) - card.debt)] : ['Kalan Bakiye', money(card.balance)]),
          ['Kazanılan Puan', '+' + fmt(pts) + ' ⭐']].filter(Boolean),
    ms:4200
  });

  digits = '';
  renderAmount();
  renderAll();
}
