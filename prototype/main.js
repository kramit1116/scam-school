import { S, PROPS } from './strings.js';
import { story, begin, step } from './story.js';
import { PUPPET, PROP_ART } from './puppet.js';
import { makeSound } from './sound.js';

const $ = (q) => document.querySelector(q);
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'hi';
let gentle = false;
let snd, state, run = 0, timers = [];
const t = (k) => S[k][lang];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const later = (f, ms) => { const mine = run; timers.push(setTimeout(() => mine === run && f(), ms)); };
const clear = () => { run++; timers.forEach(clearTimeout); timers = []; speechSynthesis?.cancel(); navigator.vibrate?.(0); };

function show(html) {
  document.body.classList.toggle('oncall', html.startsWith('<div class="call"'));
  $('#strip').textContent = t('practice');
  document.documentElement.lang = lang;
  $('#screen').innerHTML = html;
}

function intro() {
  clear();
  show(`<div class="page"><h1>${t('title')}</h1><p>${t('intro')}</p><p class="redline"><i></i>${t('red')}</p>
    <button class="green push" id="go">${t('start')}</button><button class="plain" id="soft">${t('gentle')}</button><button class="plain" id="lang">${t('lang')}</button></div>`);
  $('#go').onclick = () => { gentle = false; ringing(); };
  $('#soft').onclick = () => { gentle = true; ringing(); };
  $('#lang').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; intro(); };
}

function ringing() {
  clear();
  snd ??= makeSound(new AudioContext());
  snd.ctx.resume(); snd.reopen();
  show(`<div class="page ring"><p>${t('calling')}</p><div class="bust">${PUPPET.replace('0 0 390 520', '75 70 240 320')}</div><h1>${t('who')}</h1>
    <div class="row"><button class="red" id="no">${t('hangup')}</button><button class="green" id="yes">${t('answer')}</button></div></div>`);
  const ring = () => { snd.ring(); if (!gentle) navigator.vibrate?.([500, 600]); later(ring, 2900); };
  ring();
  state = begin();
  $('#yes').onclick = call;
  $('#no').onclick = hangup;
  $('#yes').focus();
}

function call() {
  clear(); snd.cut(); later(() => snd.reopen(), 60);
  show(`<div class="call"><div class="video">${PUPPET}<div class="edge"></div>
    <div class="self"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="8" fill="#f6ead0"/><path d="M4 40c0-22 32-22 32 0Z" fill="#f6ead0"/></svg>${t('you')}</div>
    <div class="timer" hidden>${t('timer')}<b></b></div></div>
    <p class="say" aria-live="assertive"></p><div class="acts"><div class="opts"></div><button class="red" id="off">${t('hangup')}</button></div></div>`);
  $('#off').onclick = hangup;
  $('#off').focus();
  let power = 0.3, left = null;
  const beat = () => {
    if (!gentle) { snd.thump(snd.ctx.currentTime, 0.25 + power * 0.5); navigator.vibrate?.([40, 110, 30]); }
    later(beat, 60000 / (70 + power * 62));
  };
  const tick = () => {
    left -= 1;
    $('.timer b').textContent = `0:${String(left).padStart(2, '0')}`;
    if (left === 0) { left = null; state = step(state, { type: 'zero' }); visit(++turn); return; }
    later(tick, 1000);
  };
  let turn = 0;
  const visit = (mine) => {
    const node = story.nodes[state.at];
    $('.opts').innerHTML = '';
    let i = 0;
    const next = () => {
      if (mine !== turn) return;
      if (i === node.lines.length) {
        node.choices.forEach((c, n) => {
          const b = document.createElement('button');
          b.textContent = c[lang];
          b.onclick = () => { state = step(state, { type: 'choose', i: n }); visit(++turn); };
          $('.opts').append(b);
        });
        later(() => { if (mine === turn) { state = step(state, { type: 'idle' }); visit(++turn); } }, node.choices.length ? 6500 : 1500);
        return;
      }
      const line = node.lines[i];
      state = step(state, { type: 'heard', i });
      i++;
      power = line.power;
      $('.call').style.setProperty('--p', power);
      $('.say').textContent = line[lang];
      if (line.timer && left === null) { $('.timer').hidden = false; left = 31; tick(); }
      later(next, speak(line[lang], power) * 1000 + 650);
    };
    next();
  };
  beat(); later(() => visit(turn), 500);
}

/** Says a line and moves the mouth. Returns seconds. Uses the device's voice if it has one for the language. */
function speak(text, power) {
  const syllables = Math.max(4, Math.round(lang === 'hi' ? (text.match(/[\u0904-\u0939]/g) ?? []).length * 0.8 : text.length / 3.1));
  const voice = window.speechSynthesis?.getVoices().find((v) => v.lang.replace('_', '-').startsWith(lang === 'hi' ? 'hi' : 'en-IN') && v.localService);
  let secs = snd.bark(syllables, gentle ? 0.05 : power, snd.ctx.currentTime, voice ? 0.18 : gentle ? 0.25 : 1);
  if (voice) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.pitch = 0.65; u.rate = gentle ? 0.9 : 1.05 + power * 0.15;
    speechSynthesis.speak(u);
    secs = Math.max(secs, syllables * 0.19);
  }
  const t0 = performance.now(), mine = run, el = $('.call');
  const move = (now) => {
    const s = (now - t0) / 1000;
    if (mine !== run) return;
    const m = s < secs ? Math.abs(Math.sin(s * 15)) * (0.45 + 0.55 * Math.abs(Math.sin(s * 5.3))) : 0;
    el.style.setProperty('--m', m.toFixed(2));
    if (!calm) el.style.setProperty('--n', (Math.sin(s * 6) * power * (s < secs ? 1 : 0)).toFixed(2));
    if (s < secs) requestAnimationFrame(move);
  };
  requestAnimationFrame(move);
  return secs;
}

function hangup() {
  clear(); snd.cut();
  state = step(state, { type: 'hangup' });
  show(`<div class="after"><p class="cut">${t('ended')}</p><div class="video">${PUPPET.replace('0 0 390 520', '20 66 350 400').replace('YMid slice', 'YMin meet')}</div>
    <div class="words" role="status"></div></div>`);
  later(() => {
    $('.after').classList.add('quiet');
    $('.words').innerHTML = `<h1>${t('hardest')}</h1><p>${t(state.paid ? 'paidUnder' : 'under')}</p><button class="push" id="see">${t(state.heard.length ? 'replay' : 'again')}</button>`;
    $('#see').onclick = state.heard.length ? replay : intro;
  }, 1300);
  later(() => $('.after').classList.add('fallen'), 2700);
  later(() => snd.tin(), 3400);
  later(() => { snd.settle(); $('#see').focus(); }, 4300);
}

function replay() {
  clear();
  const seen = ['cap', 'lock', 'clock'].map((p) => state.heard.find((l) => l.p === p)).filter(Boolean);
  show(`<div class="page"><h1>${t('replayTitle')}</h1>${seen.map((l) => `<section class="trick">${PROP_ART[l.p]}<h2>${PROPS[l.p].name[lang]}</h2>
    <p>${t('said')}: <q>${l[lang]}</q></p><p>${PROPS[l.p].tell[lang]}</p></section>`).join('')}
    <p><b>${t('noone')}</b></p><button id="again">${t('again')}</button></div>`);
  $('#again').onclick = intro;
  scrollTo(0, 0);
}
intro();
