/* Ses, toast, modal altyapısı */
'use strict';

/* ───────────────── 3) SES (Web Audio API — harici dosya yok) ───────────────── */
let AC = null;
function ac(){
  if (!AC){
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    AC = new Ctx();
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
function beep(freq, start, dur, type='square', vol=0.22, sweepTo=null){
  const ctx = ac(); if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.03);
}
const S = {
  click : () => beep(2100, 0, .022, 'square', .05),
  scan  : () => { beep(880, 0, .07, 'sine', .13); beep(1320, .08, .10, 'sine', .13); },
  ok    : () => { beep(1180, 0, .085, 'square', .24); beep(1720, .10, .19, 'square', .24); },
  error : () => { beep(240, 0, .17, 'sawtooth', .18); beep(180, .21, .30, 'sawtooth', .18); },
  ban   : () => { [0,.17,.34].forEach(t => beep(340, t, .13, 'square', .22)); beep(190, .50, .40, 'sawtooth', .20); },
  topup : () => { beep(660, 0, .07, 'sine', .18); beep(880, .07, .07, 'sine', .18); beep(1320, .14, .18, 'sine', .18); }
};
function buzz(pattern){ if (navigator.vibrate) { try { navigator.vibrate(pattern); } catch(e){} } }

/* ───────────────── 4) TOAST ───────────────── */
function toast(msg, kind='info'){
  const map = {
    info    : 'bg-ink-600 border-white/10 text-gray-200',
    ok      : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300',
    warn    : 'bg-amber-500/15 border-amber-500/35 text-amber-300',
    error   : 'bg-red-500/15 border-red-500/35 text-red-300'
  };
  const el = document.createElement('div');
  el.className = `fadeUp pointer-events-auto max-w-sm w-full text-center text-[13px] font-semibold px-4 py-3 rounded-xl border backdrop-blur-md shadow-xl ${map[kind]||map.info}`;
  el.textContent = msg;
  $('#toastWrap').appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .3s, transform .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(-10px)'; }, 2300);
  setTimeout(() => el.remove(), 2650);
}

/* ───────────────── 5) MODAL ALTYAPISI ───────────────── */
const openM  = id => $('#'+id).classList.remove('hidden');
const closeM = id => $('#'+id).classList.add('hidden');
$$('[data-close]').forEach(b => b.addEventListener('click', () => closeM(b.dataset.close)));

function askText({title, desc='', placeholder='', value='', numeric=false}){
  return new Promise(resolve => {
    $('#promptTitle').textContent = title;
    $('#promptDesc').textContent  = desc;
    const inp = $('#promptInput');
    inp.value = value;
    inp.placeholder = placeholder;
    inp.type = numeric ? 'number' : 'text';
    inp.inputMode = numeric ? 'numeric' : 'text';
    openM('modalPrompt');
    setTimeout(() => inp.focus(), 80);

    const done = val => {
      closeM('modalPrompt');
      $('#promptOk').removeEventListener('click', onOk);
      $('#promptCancel').removeEventListener('click', onNo);
      inp.removeEventListener('keydown', onKey);
      resolve(val);
    };
    const onOk  = () => done(inp.value.trim());
    const onNo  = () => done(null);
    const onKey = e => { if (e.key === 'Enter') onOk(); };
    $('#promptOk').addEventListener('click', onOk);
    $('#promptCancel').addEventListener('click', onNo);
    inp.addEventListener('keydown', onKey);
  });
}

function askConfirm(title, desc){
  return new Promise(resolve => {
    $('#confirmTitle').textContent = title;
    $('#confirmDesc').textContent  = desc;
    openM('modalConfirm');
    const done = val => {
      closeM('modalConfirm');
      $('#confirmYes').removeEventListener('click', onY);
      $('#confirmNo').removeEventListener('click', onN);
      resolve(val);
    };
    const onY = () => done(true), onN = () => done(false);
    $('#confirmYes').addEventListener('click', onY);
    $('#confirmNo').addEventListener('click', onN);
  });
}
