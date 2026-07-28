/* Veritabanı, yardımcılar */
/* ═══════════════════════════════════════════════════════════════
   ARIN LİRASI (AL) — Simüle POS & Kart Yönetim Sistemi
   Vanilla JS • WebNFC (NDEFReader) • QR • localStorage
   NOT: Gerçek finansal sistemlerle hiçbir bağı yoktur. Oyun/simülasyon.
   ═══════════════════════════════════════════════════════════════ */
'use strict';

/* ───────────────── 1) VERİTABANI (localStorage) ───────────────── */
const K_CARDS = 'al_cards_v1';
const K_TX    = 'al_tx_v1';

function dbLoad(key, fallback){
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
  catch(e){ console.warn('DB okuma hatası:', e); return fallback; }
}
function dbSave(key, val){
  try { localStorage.setItem(key, JSON.stringify(val)); }
  catch(e){ toast('Depolama hatası! Hafıza dolu olabilir.', 'error'); }
}

const K_CFG   = 'al_cfg_v1';
const K_BADGE = 'al_badge_v1';
let CFG = Object.assign({ symbol:'AL' }, dbLoad(K_CFG, {}));
const saveCfg = () => dbSave(K_CFG, CFG);

let cards = dbLoad(K_CARDS, []);   // {card_id, owner, balance, currency, is_banned, created_at}
let txs   = dbLoad(K_TX, []);      // {tx_id, card_id, owner, amount, currency, type, at, refunded, refunded_at}

const saveCards = () => dbSave(K_CARDS, cards);
const saveTxs   = () => dbSave(K_TX, txs);

const getCard = id => cards.find(c => c.card_id === id);
const newId   = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* ───────────────── 2) YARDIMCILAR ───────────────── */
const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

const nf = new Intl.NumberFormat('tr-TR');
const fmt   = n => nf.format(Math.round(n));
const money = n => fmt(n) + ' ' + CFG.symbol;

function dateStr(ts){
  const d = new Date(ts);
  return d.toLocaleDateString('tr-TR', {day:'2-digit', month:'2-digit', year:'numeric'}) +
         ' • ' + d.toLocaleTimeString('tr-TR', {hour:'2-digit', minute:'2-digit'});
}
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function shortId(id){
  const s = String(id).toUpperCase();
  return s.length > 20 ? s.slice(0,10) + '…' + s.slice(-8) : s;
}
