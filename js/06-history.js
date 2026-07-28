/* Geçmiş, iade, manuel kod, yedekleme, sekmeler, istatistik */
'use strict';

/* ───────────────── 14) İŞLEM GEÇMİŞİ & İADE ───────────────── */
let logFilter = 'all';

$('#logFilters').addEventListener('click', e => {
  const b = e.target.closest('[data-f]'); if (!b) return;
  S.click();
  logFilter = b.dataset.f;
  $$('#logFilters [data-f]').forEach(x => {
    const on = x.dataset.f === logFilter;
    x.className = 'shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border ' +
      (on ? 'border-gold-500/40 bg-gold-500/15 text-gold-400' : 'border-white/5 bg-ink-600 text-gray-400');
  });
  renderLog();
});

function renderLog(){
  const box = $('#logList');
  const list = txs.filter(t => {
    if (logFrom && t.at < logFrom) return false;
    if (logTo   && t.at > logTo)   return false;
    if (logFilter === 'all') return true;
    if (logFilter === 'refunded') return !!t.refunded;
    return t.type === logFilter;
  });

  if (!list.length){
    box.innerHTML = `<div class="text-center py-14 text-gray-600">
        <svg class="w-14 h-14 mx-auto mb-3 opacity-25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
        <p class="text-sm font-semibold">Bu filtrede kayıt yok.</p>
      </div>`;
    return;
  }

  box.innerHTML = list.map(t => {
    const isPay = t.type === 'payment';
    const gone  = !getCard(t.card_id);
    return `
    <div class="rounded-2xl border ${t.refunded ? 'border-amber-500/25 bg-amber-950/15' : 'border-white/6 bg-ink-600/70'} p-4">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-xl grid place-items-center shrink-0 ${isPay ? 'bg-red-500/12 text-red-400' : 'bg-emerald-500/12 text-emerald-400'}">
          <svg class="w-4.5 h-4.5" style="width:18px;height:18px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            ${isPay ? '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 19 19 12"/>'
                    : '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 5 5 12"/>'}
          </svg>
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <p class="font-bold text-sm truncate">${esc(t.owner)}</p>
            ${t.refunded ? '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">İADE EDİLDİ</span>' : ''}
            ${gone ? '<span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-gray-500/20 text-gray-400 border border-gray-500/25">KART SİLİNMİŞ</span>' : ''}
          </div>
          <p class="text-[11px] text-gray-500 mt-0.5">${dateStr(t.at)}</p>
          <p class="font-mono text-[10px] text-gray-600 break-all mt-0.5">${esc(shortId(t.card_id))}${t.note ? ' • ' + esc(t.note) : ''}</p>
        </div>
        <div class="text-right shrink-0">
          <p class="font-mono font-black text-base ${isPay ? (t.refunded ? 'text-gray-500 line-through' : 'text-red-400') : 'text-emerald-400'} leading-none">
            ${isPay ? '−' : '+'}${fmt(t.amount)}
          </p>
          <p class="text-[10px] text-gray-500 font-semibold curlbl">AL</p>
        </div>
      </div>
      ${isPay && !t.refunded ? `
      <button data-refund="${esc(t.tx_id)}" class="key w-full mt-3 py-2.5 rounded-xl bg-amber-500/12 border border-amber-500/25 text-amber-400 text-[11px] font-bold">
        İADE ET (${fmt(t.amount)} ${CFG.symbol})
      </button>` : ''}
      <button data-receipt="${esc(t.tx_id)}" class="key w-full mt-2 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-[11px] font-bold">🧾 FİŞ / PDF</button>
      ${t.refunded ? `<p class="text-[10px] text-amber-500/70 mt-2.5 text-center">İade tarihi: ${dateStr(t.refunded_at)}</p>` : ''}
    </div>`;
  }).join('');
}

$('#logList').addEventListener('click', e => {
  const r = e.target.closest('[data-receipt]');
  if (r){ const t = txs.find(x => x.tx_id === r.dataset.receipt); if (t) printReceipt(t); }
});

$('#logList').addEventListener('click', async e => {
  const b = e.target.closest('[data-refund]'); if (!b) return;
  const tx = txs.find(t => t.tx_id === b.dataset.refund); if (!tx || tx.refunded) return;
  S.click();

  const card = getCard(tx.card_id);
  if (!card){ S.error(); toast('Bu karta ait kayıt bulunamadı (kart silinmiş).', 'error'); return; }

  const yes = await askConfirm('İade Onayı', `${money(tx.amount)} tutarı "${card.owner}" kartına geri yüklenecek. Onaylıyor musunuz?`);
  if (!yes) return;

  card.balance += tx.amount;
  tx.refunded = true;
  tx.refunded_at = Date.now();
  saveCards(); saveTxs();

  S.topup(); buzz([40,50,40,50,80]);
  showResult({
    kind:'ok', title:'İADE TAMAMLANDI',
    sub:'Tutar karta geri yüklendi.',
    rows:[['Kart Sahibi', card.owner], ['İade Edilen', money(tx.amount)], ['Yeni Bakiye', money(card.balance)]],
    ms:3000
  });
  renderAll();
});

$('#btnClearLog').addEventListener('click', async () => {
  if (!txs.length){ toast('Geçmiş zaten boş.', 'info'); return; }
  const yes = await askConfirm('Geçmişi Temizle?', 'Tüm işlem kayıtları silinecek. Kart bakiyeleri değişmez, bu işlem geri alınamaz.');
  if (!yes) return;
  txs = []; saveTxs();
  S.error(); buzz(70);
  toast('İşlem geçmişi temizlendi.', 'info');
  renderAll();
});

/* ───────────────── 15) MANUEL KOD (NFC'siz test) ───────────────── */
$('#btnManual').addEventListener('click', async () => {
  const purpose = NFC.purpose;
  NFC.stopReader();
  $('#scanOverlay').classList.add('hidden');

  const code = await askText({
    title: 'Manuel Kart Kodu',
    desc: purpose === 'enroll'
          ? 'NFC olmadan test için benzersiz bir kart kodu yazın.'
          : 'Ödeme yapılacak kartın kodunu/UID’sini yazın.',
    placeholder: 'orn: manuel-001'
  });

  if (!code){ NFC.purpose = null; return; }
  NFC.purpose = purpose;
  handleTag(code.toLowerCase().trim());
});

$('#btnScanCancel').addEventListener('click', () => { S.click(); buzz(15); NFC.stop(); });

/* ───────────────── 16) YEDEKLEME (JSON dışa/içe aktar) ───────────────── */
$('#btnBackup').addEventListener('click', async () => {
  S.click();
  const yes = await askConfirm('Yedekleme', 'EVET → Verileri JSON olarak indir.\nHAYIR → Yedek dosyasından geri yükle.');
  if (yes){
    const blob = new Blob([JSON.stringify({ v:1, exported_at:Date.now(), cards, txs }, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'arin-lirasi-yedek-' + new Date().toISOString().slice(0,10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Yedek indiriliyor…', 'ok');
  } else {
    $('#importFile').click();
  }
});

$('#importFile').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0]; if (!file) return;
  const rd = new FileReader();
  rd.onload = async () => {
    try {
      const data = JSON.parse(rd.result);
      if (!Array.isArray(data.cards)) throw new Error('format');
      const yes = await askConfirm('Geri Yükle?', `${data.cards.length} kart ve ${(data.txs||[]).length} işlem kaydı yüklenecek. Mevcut veriler silinecek.`);
      if (!yes) return;
      cards = data.cards; txs = Array.isArray(data.txs) ? data.txs : [];
      saveCards(); saveTxs(); renderAll();
      S.ok(); toast('Yedek geri yüklendi.', 'ok');
    } catch(err){
      S.error(); toast('Geçersiz yedek dosyası.', 'error');
    }
  };
  rd.readAsText(file);
  e.target.value = '';
});

/* ───────────────── 17) SEKMELER ───────────────── */
function switchTab(tab){
  S.click(); buzz(12);
  ['pos','admin','log','panel'].forEach(t => $('#view-'+t).classList.toggle('hidden', t !== tab));
  $$('.tabbtn').forEach(b => {
    b.className = 'tabbtn py-3 flex flex-col items-center gap-1 ' + (b.dataset.tab === tab ? 'text-gold-400' : 'text-gray-500');
  });
  window.scrollTo({top:0, behavior:'smooth'});
}
$$('.tabbtn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

/* ───────────────── 18) İSTATİSTİK & GENEL RENDER ───────────────── */
function renderStats(){
  $('#statCards').textContent = fmt(cards.length);
  $('#statTotal').textContent = fmt(cards.reduce((s,c) => s + c.balance, 0));
  const d0 = new Date(); d0.setHours(0,0,0,0);
  const today = txs
    .filter(t => t.type === 'payment' && !t.refunded && t.at >= d0.getTime())
    .reduce((s,t) => s + t.amount, 0);
  $('#statToday').textContent = fmt(today);
}
