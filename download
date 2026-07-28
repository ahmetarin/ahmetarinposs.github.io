/* Kart QR, termal yazdırma, kamera ödeme */
'use strict';

/* ═══════════════ KART QR • TERMAL YAZDIRMA • KAMERA ÖDEME ═══════════════ */

let qrCardRef = null;

function showCardQR(c){
  qrCardRef = c;
  $('#qrTitle').textContent = c.owner;
  $('#qrAmount').textContent = isCredit(c) ? 'KREDİ KARTI' : 'BANKA KARTI';
  $('#qrHint').textContent = 'Bu kodu yazdırıp kartın arkasına yapıştır';
  makeQR('ALCARD-' + c.card_id);
  openM('modalQR');
}

/* PNG indir */
$('#qrDownload').addEventListener('click', () => {
  const cv = $('#qrBox').querySelector('canvas');
  const img = $('#qrBox').querySelector('img');
  const url = cv ? cv.toDataURL('image/png') : (img ? img.src : null);
  if (!url){ toast('QR oluşturulamadı.', 'error'); return; }
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kart-qr-' + (qrCardRef ? qrCardRef.owner.replace(/\s+/g,'-').toLowerCase() : 'kod') + '.png';
  a.click();
});

/* Termal yazıcı için yazdırma (58mm kağıda uygun) */
$('#qrPrint').addEventListener('click', () => {
  const cv = $('#qrBox').querySelector('canvas');
  const img = $('#qrBox').querySelector('img');
  const url = cv ? cv.toDataURL('image/png') : (img ? img.src : null);
  if (!url){ toast('QR oluşturulamadı.', 'error'); return; }
  const c = qrCardRef;
  const w = window.open('', '_blank', 'width=320,height=520');
  if (!w){ toast('Açılır pencere engellendi.', 'warn'); return; }
  w.document.write(
  '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Kart QR</title><style>'
  + '@page{size:58mm auto;margin:2mm}'
  + '*{box-sizing:border-box}body{font-family:ui-monospace,Menlo,Consolas,monospace;background:#fff;color:#000;'
  + 'width:54mm;margin:0 auto;padding:4px;text-align:center;font-size:11px;line-height:1.4}'
  + 'h1{font-size:13px;letter-spacing:1px;margin:0 0 1px}'
  + '.t{font-size:9px;color:#333;margin-bottom:6px}'
  + 'img{width:46mm;height:46mm;image-rendering:pixelated;display:block;margin:4px auto}'
  + '.n{font-weight:bold;font-size:13px;margin-top:4px}'
  + '.id{font-size:8px;color:#555;word-break:break-all;margin-top:2px}'
  + 'hr{border:0;border-top:1px dashed #000;margin:6px 0}'
  + '@media print{.noprint{display:none}}'
  + 'button{width:100%;padding:10px;margin-top:14px;border:0;border-radius:6px;background:#111;color:#fff;font-weight:bold}'
  + '</style></head><body>'
  + '<h1>ARIN LİRASI</h1><div class="t">KART TANIMA KODU</div>'
  + '<img src="' + url + '">'
  + '<div class="n">' + esc(c ? c.owner : '') + '</div>'
  + '<div class="t">' + (c && isCredit(c) ? 'KREDİ KARTI' : 'BANKA KARTI') + (c && c.family ? ' • AİLE' : '') + '</div>'
  + '<hr><div class="id">' + esc(c ? c.card_id : '') + '</div>'
  + '<button class="noprint" onclick="window.print()">YAZDIR</button>'
  + '</body></html>');
  w.document.close();
});

/* POS: QR ile öde → kamerayı aç, kart QR'ını oku */
$('#btnQR').addEventListener('click', () => {
  const amount = amountVal();
  if (amount <= 0){ toast('Önce tutar girin.', 'warn'); S.error(); return; }
  startScan(code => {
    const s = String(code).trim();
    const m = s.match(/^ALCARD-(.+)$/);
    const uid = m ? m[1] : s;
    if (!getCard(uid)){
      S.error(); buzz([160,80,160]);
      showResult({ kind:'err', title:'GEÇERSİZ KART KODU!',
        sub:'Okunan kod sistemde kayıtlı değil.', rows:[['Okunan', s.slice(0,40)]], ms:4000 });
      return;
    }
    processPayment(uid, amount, 'QR ile ödeme');
  });
});

function renderAll(){ renderStats(); renderCards(); renderLog(); renderPanel(); renderChips(); refreshCurLabels(); renderSettings(); fillOptCards(); }
