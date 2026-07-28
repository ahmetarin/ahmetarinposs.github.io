/* Kart tanımlama, kart listesi, bakiye yükleme */
'use strict';

/* ───────────────── 11) KART TANIMLAMA ───────────────── */
$('#btnNewCard').addEventListener('click', () => NFC.start('enroll', 'Tanımlanacak kartı okutun'));

$('#enrollSave').addEventListener('click', () => {
  const uid   = $('#enrollUid').textContent.trim().toLowerCase();
  const owner = $('#enrollOwner').value.trim();
  const bal   = parseInt($('#enrollBalance').value, 10);

  if (!owner){ toast('Kart sahibinin adını girin.', 'warn'); return; }
  if (!Number.isFinite(bal) || bal < 0){ toast('Geçerli bir başlangıç bakiyesi girin.', 'warn'); return; }
  if (getCard(uid)){ toast('Bu kart zaten kayıtlı.', 'error'); return; }

  const now = Date.now();
  const c = {
    card_id: uid, owner: owner, balance: 0,
    currency: CFG.symbol, is_banned: false, created_at: now,
    ctype: enrollType, points: 0, family: $('#enrollFamily').checked, frozen:false, monthLimit:0
  };
  if (enrollType === 'credit'){
    c.limit = Math.max(0, Number($('#enrollLimit').value) || 0);
    c.debt = 0; c.installments = [];
    c.stmtDays = Math.max(1, Number($('#enrollStmt').value) || 30);
    c.lateRate = Math.max(0, Number($('#enrollLate').value) || 0);
    c.stmtLast = now; c.stmtAmount = 0; c.minPay = 0; c.dueAt = 0; c.stmtPaid = 0;
  } else {
    c.balance = bal;
  }
  cards.push(c);
  saveCards();

  txs.unshift({
    tx_id: newId(), card_id: uid, owner: owner, amount: bal, currency:CFG.symbol,
    type: 'topup', at: Date.now(), refunded: false, refunded_at: null, note: 'Kart tanımlama'
  });
  saveTxs();

  closeM('modalEnroll');
  S.topup(); buzz([30,40,30,40,60]);
  toast(owner + ' kartı sisteme kaydedildi.', 'ok');
  setTimeout(() => showCardQR(c), 700);
  renderAll();
});

/* ───────────────── 12) KART LİSTESİ ───────────────── */
let cardFilter = '';
$('#cardSearch').addEventListener('input', e => { cardFilter = e.target.value.toLowerCase().trim(); renderCards(); });

function renderCards(){
  const box = $('#cardList');
  const list = cards
    .filter(c => !cardFilter || c.owner.toLowerCase().includes(cardFilter) || c.card_id.toLowerCase().includes(cardFilter))
    .slice().sort((a,b) => a.owner.localeCompare(b.owner, 'tr'));

  if (!list.length){
    box.innerHTML = `<div class="text-center py-14 text-gray-600">
        <svg class="w-14 h-14 mx-auto mb-3 opacity-25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
        <p class="text-sm font-semibold">${cardFilter ? 'Eşleşen kart bulunamadı.' : 'Henüz kart tanımlanmadı.'}</p>
        ${cardFilter ? '' : '<p class="text-xs mt-1">Yukarıdaki butondan ilk kartı ekleyin.</p>'}
      </div>`;
    return;
  }

  box.innerHTML = list.map(c => `
    <div class="rounded-2xl border ${c.is_banned ? 'border-red-500/30 bg-red-950/25' : 'border-white/6 bg-ink-600/70'} p-4">
      <div class="flex items-start gap-3">
        <div class="w-11 h-11 rounded-xl grid place-items-center font-black text-base shrink-0 ${c.is_banned ? 'bg-red-500/20 text-red-400' : 'bg-gradient-to-br from-gold-400 to-gold-600 text-ink-900'}">
          ${esc(c.owner.charAt(0).toUpperCase())}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <p class="font-bold text-[15px] truncate">${esc(c.owner)}</p>
            ${c.is_banned
              ? '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">BANLI</span>'
              : '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">AKTİF</span>'}
            ${isCredit(c)
              ? '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">💳 KREDİ</span>'
              : '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/25">🏧 BANKA</span>'}
          </div>
          <p class="font-mono text-[10px] text-gray-500 break-all mt-0.5">${esc(shortId(c.card_id))}</p>
          <p class="text-[10px] text-gray-600 mt-0.5">Kayıt: ${dateStr(c.created_at)}${(c.points||0) ? ' • ⭐ ' + fmt(c.points) + ' puan' : ''}</p>
          ${isCredit(c) ? `<p class="text-[10px] mt-1"><span class="text-gray-500">Limit</span> <span class="font-mono text-gray-300">${money(c.limit||0)}</span> <span class="text-gray-600">•</span> <span class="text-gray-500">Kullanılabilir</span> <span class="font-mono text-emerald-400">${money(availOf(c))}</span>${(c.installments||[]).length ? ' <span class="text-gray-600">•</span> <span class="text-violet-300">' + c.installments.length + ' taksitli</span>' : ''}</p>` : ''}
        </div>
        <div class="text-right shrink-0">
          <p class="font-mono font-black text-lg ${c.is_banned ? 'text-red-400' : (isCredit(c) ? ((c.debt||0) > 0 ? 'text-red-400' : 'text-emerald-400') : 'text-gold-400')} leading-none">${isCredit(c) ? fmt(c.debt||0) : fmt(c.balance)}</p>
          <p class="text-[10px] text-gray-500 font-semibold">${isCredit(c) ? 'BORÇ ' + CFG.symbol : CFG.symbol}</p>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 mt-3.5">
        ${isCredit(c)
          ? `<button data-act="stmt" data-id="${esc(c.card_id)}" class="key py-2.5 rounded-xl bg-violet-500/12 border border-violet-500/25 text-violet-300 text-[11px] font-bold">EKSTRE</button>`
          : `<button data-act="topup" data-id="${esc(c.card_id)}" class="key py-2.5 rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-400 text-[11px] font-bold">BAKİYE</button>`}
        <button data-act="ban" data-id="${esc(c.card_id)}" class="key py-2.5 rounded-xl text-[11px] font-bold ${c.is_banned ? 'bg-emerald-500/12 border border-emerald-500/25 text-emerald-400' : 'bg-amber-500/12 border border-amber-500/25 text-amber-400'}">
          ${c.is_banned ? 'BAN KALDIR' : 'BANLA'}
        </button>
        <button data-act="del" data-id="${esc(c.card_id)}" class="key py-2.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-[11px] font-bold">SİL</button>
      </div>
      <button data-act="qr" data-id="${esc(c.card_id)}" class="key w-full mt-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-[11px] font-bold">🎫 KART QR KODU</button>
    </div>`).join('');
}

$('#cardList').addEventListener('click', async e => {
  const btn = e.target.closest('[data-act]'); if (!btn) return;
  const card = getCard(btn.dataset.id); if (!card) return;
  const act = btn.dataset.act;
  S.click(); buzz(15);

  if (act === 'ban'){
    card.is_banned = !card.is_banned;
    saveCards();
    if (card.is_banned){ S.ban(); buzz([90,60,90]); toast(card.owner + ' kartı BANLANDI.', 'error'); }
    else { S.ok(); buzz(45); toast(card.owner + ' kartının banı kaldırıldı.', 'ok'); }
    renderAll();
  }

  if (act === 'del'){
    const yes = await askConfirm('Kartı Sil?', `"${card.owner}" kartı ve bakiyesi (${money(card.balance)}) kalıcı olarak silinecek. İşlem geçmişi korunur.`);
    if (!yes) return;
    cards = cards.filter(c => c.card_id !== card.card_id);
    saveCards();
    S.error(); buzz([60,40,60]);
    toast('Kart silindi.', 'info');
    renderAll();
  }

  if (act === 'qr'){ showCardQR(card); return; }
  if (act === 'stmt'){ printStatement(card); return; }
  if (act === 'topup'){
    topupTarget = card.card_id;
    $('#topupWho').textContent = `${card.owner} • Mevcut bakiye: ${money(card.balance)}`;
    $('#topupAmount').value = '';
    openM('modalTopup');
    setTimeout(() => $('#topupAmount').focus(), 100);
  }
});

/* ───────────────── 13) BAKİYE YÜKLEME ───────────────── */
let topupTarget = null;

$$('[data-tq]').forEach(b => b.addEventListener('click', () => {
  S.click(); buzz(12);
  const cur = parseInt($('#topupAmount').value || '0', 10);
  $('#topupAmount').value = cur + parseInt(b.dataset.tq, 10);
}));

$('#topupAdd').addEventListener('click', () => {
  const card = getCard(topupTarget); if (!card) return;
  const amt = parseInt($('#topupAmount').value, 10);
  if (!Number.isFinite(amt) || amt <= 0){ toast('Geçerli bir tutar girin.', 'warn'); return; }

  card.balance += amt;
  saveCards();
  txs.unshift({
    tx_id:newId(), card_id:card.card_id, owner:card.owner, amount:amt, currency:CFG.symbol,
    type:'topup', at:Date.now(), refunded:false, refunded_at:null, note:'Manuel yükleme'
  });
  saveTxs();

  closeM('modalTopup');
  S.topup(); buzz([30,40,30,40,60]);
  toast(`${card.owner} → +${money(amt)} yüklendi. Yeni bakiye: ${money(card.balance)}`, 'ok');
  renderAll();
});

$('#topupSet').addEventListener('click', async () => {
  const card = getCard(topupTarget); if (!card) return;
  const amt = parseInt($('#topupAmount').value, 10);
  if (!Number.isFinite(amt) || amt < 0){ toast('Geçerli bir tutar girin.', 'warn'); return; }

  const yes = await askConfirm('Bakiye Sabitlensin mi?', `${card.owner} kartının bakiyesi ${money(card.balance)} → ${money(amt)} olarak değiştirilecek.`);
  if (!yes) return;

  const diff = amt - card.balance;
  card.balance = amt;
  saveCards();
  txs.unshift({
    tx_id:newId(), card_id:card.card_id, owner:card.owner, amount:Math.abs(diff), currency:CFG.symbol,
    type:'topup', at:Date.now(), refunded:false, refunded_at:null,
    note: diff >= 0 ? 'Bakiye düzeltme (+)' : 'Bakiye düzeltme (−)'
  });
  saveTxs();

  closeM('modalTopup');
  S.topup(); buzz(60);
  toast(`${card.owner} bakiyesi ${money(amt)} olarak ayarlandı.`, 'ok');
  renderAll();
});
