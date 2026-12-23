// Plays one story on the pretend phone. The rules are all in core/; this is timing, pictures and sound.
import { begin, nodeOf, step, type State } from '../core/engine.ts';
import type { Line, Screen, Story } from '../core/types.ts';
import { S, type Key } from '../strings.ts';
import { alive, app, focus, hold, later, quiet, show, sound, t } from './app.ts';
import { art, button, h } from './dom.ts';
import { bust, face, puppet } from './puppet.ts';
import { speak, syllables, voiceFor } from './speech.ts';

export interface Hooks {
  done: (state: State) => void;
  stop: () => void;
}

type View = 'ring' | 'call' | 'chat' | 'pay' | 'page';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const spoken = (label: string) => label.startsWith('“');

export function playStory(story: Story, hooks: Hooks) {
  let state = begin();
  let view: View | undefined;
  let turn = 0;
  let power = 0;
  let left: number | null = null;
  let zeroDone = false;
  let beating = false;
  let cancelIdle = () => {};
  const loud = () => !app.progress.gentle;
  const voice = story.channel === 'video' || story.channel === 'call';
  const textual: View = 'chat';
  const log = h('div', { class: 'log', role: 'log', 'aria-label': t(story.who), 'aria-live': 'polite' });

  const viewFor = (screen: Screen | undefined): View =>
    screen === 'ringing' ? 'ring'
    : screen === 'pay' ? 'pay'
    : screen === 'page' ? 'page'
    : screen === 'call' || screen === 'share' || voice ? 'call'
    : textual;

  const finish = () => hooks.done(state);
  const leave = () => {
    state = step(story, state, { type: 'leave' });
    finish();
  };

  function ringing(answer: () => void, decline: () => void, declineLabel: Key, label: Key) {
    view = 'ring';
    show(
      { mood: 'night', stop: hooks.stop },
      h('div', { class: 'page ring' },
        h('p', {}, t(label)),
        art(face(story), `bust${story.kind === 'scam' && loud() ? ' shake' : ''}`),
        h('h1', {}, t(story.who)),
        h('div', { class: 'row' },
          button(t(declineLabel), decline, 'red', 'no'),
          button(t('answer'), answer, 'green', 'yes'))),
    );
    const live = alive();
    const again = () => {
      if (!live() || view !== 'ring') return;
      sound()?.ring();
      if (loud()) navigator.vibrate?.([500, 600]);
      later(again, 2900);
    };
    again();
    focus('#yes');
  }

  function callView() {
    view = 'call';
    const video = story.channel === 'video';
    show(
      { mood: 'dark', fixed: true, stop: hooks.stop },
      h('div', { class: 'call' },
        h('h1', { class: 'sr' }, t(story.who)),
        h('div', { class: 'video' },
          art(puppet(story.costume), 'face'),
          h('div', { class: 'edge' }),
          video ? h('p', { class: 'self' }, t('you')) : h('p', { class: 'caller' }, t(story.who)),
          h('p', { class: 'timer', hidden: true }, t('timer'), h('b', {})),
          h('div', { class: 'overlay' })),
        // Words and replies scroll together when text is very large; the red button never moves.
        h('div', { class: 'middle' }, h('p', { class: 'say', 'aria-live': 'assertive' }), h('div', { class: 'opts' })),
        h('div', { class: 'acts' }, button(t('hangup'), leave, 'red', 'off'))),
    );
    if (!beating) beat();
    focus('#off');
  }

  function beat() {
    beating = true;
    if (view === 'call' && power > 0 && loud()) {
      sound()?.thump(0.25 + power * 0.5);
      navigator.vibrate?.([40, 110, 30]);
    }
    later(beat, power > 0 ? 60000 / (70 + power * 62) : 800);
  }

  function startClock(seconds: number) {
    const running = left !== null;
    left = seconds;
    if (running) return;
    const tick = () => {
      if (left === null || left <= 0) return;
      left -= 1;
      drawClock();
      if (left === 0 && !zeroDone && !hold) {
        zeroDone = true;
        left = null;
        state = step(story, state, { type: 'zero' });
        enter();
        return;
      }
      later(tick, 1000);
    };
    later(tick, 1000);
  }
  function drawClock() {
    const el = document.querySelector<HTMLElement>('.timer');
    if (!el || left === null) return;
    el.hidden = false;
    el.querySelector('b')!.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  }

  function chatView() {
    view = 'chat';
    const sms = story.channel === 'sms';
    show(
      { mood: 'calm', fixed: true, stop: hooks.stop },
      h('div', { class: `chat${sms ? ' sms' : ''}` },
        h('header', {},
          art(face(story), 'avatar'),
          h('div', {}, h('h1', {}, t(story.who)), story.unsaved ? h('p', {}, t('unknownNo')) : false)),
        log,
        h('div', { class: 'acts' }, h('div', { class: 'opts' }), button(t(sms ? 'closeMsg' : 'closeChat'), leave, 'plain', 'off'))),
    );
    log.scrollTop = log.scrollHeight;
    focus('#off');
  }

  function payView(amount: number) {
    view = 'pay';
    show(
      { mood: 'calm', stop: hooks.stop },
      h('div', { class: 'page pay' },
        h('p', { class: 'tag' }, t('payTitle')),
        h('h1', {}, t('paySending')),
        h('p', { class: 'amount' }, `₹${amount.toLocaleString('en-IN')}`),
        h('p', {}, `${t('payTo')}: ${story.id === 'scan' ? t('payNameBhola') : t(story.who)}`),
        h('div', { class: 'opts push' }),
        button(t('closePage'), leave, 'plain', 'off')),
    );
    focus('#off');
  }

  function pageView() {
    view = 'page';
    show(
      { mood: 'calm', stop: hooks.stop },
      h('div', { class: 'page web' },
        h('h1', { class: 'url' }, t('pageName')),
        h('div', { class: 'parcel', 'aria-hidden': 'true' }),
        h('p', { class: 'say', 'aria-live': 'assertive' }),
        h('div', { class: 'opts push' }),
        button(t('closePage'), leave, 'plain', 'off')),
    );
    focus('#off');
  }

  function choices(mine: number) {
    if (mine !== turn) return;
    const node = nodeOf(story, state);
    const box = document.querySelector<HTMLElement>('.opts');
    if (!box) return;
    box.replaceChildren(
      ...node.choices.map((c, i) => {
        const pay = c.k === 'payGo';
        const label = view === 'ring' ? '' : t(c.k);
        return button(label, () => {
          if (view === 'chat') {
            const mineBubble = spoken(label);
            log.append(h('p', { class: mineBubble ? 'msg me' : 'did' }, label.replace(/^“|”$/g, '')));
          }
          state = step(story, state, { type: 'choose', i });
          if (state.over) finish();
          else enter();
        }, pay ? 'pay-go' : view === 'pay' ? 'plain' : '');
      }),
    );
    // On a small screen with large text, bring the first reply into view and leave his words above it.
    box.firstElementChild?.scrollIntoView?.({ block: 'nearest' });
    if (view === 'chat') log.scrollTop = log.scrollHeight;
    // Only calls push on by themselves; a chat or a page waits as long as you like.
    if (view === 'call' && !hold) {
      const wait = node.idle ? (node.choices.length ? (loud() ? 9000 : 15000) : 2500) : 30000;
      cancelIdle = later(() => {
        if (mine !== turn) return;
        state = step(story, state, { type: 'idle' });
        if (state.over) finish();
        else enter();
      }, wait);
    }
  }

  /** Says one line and moves the mouth. Returns how long it takes, in ms. */
  function voiceLine(line: Line, text: string): number {
    const n = syllables(text, app.lang);
    const device = !!voiceFor(app.lang);
    const p = line.power ?? 0;
    let secs = n * 0.19;
    if (story.kind === 'scam' && !line.note) {
      const barked = sound()?.bark(n, loud() ? p : 0.05, device ? 0.16 : loud() ? 1 : 0.25) ?? 0;
      secs = device ? Math.max(barked, secs) : barked || secs;
    } else if (!device) {
      sound()?.pop();
    }
    if (device) {
      const rate = story.kind === 'scam' && loud() ? 1.05 + p * 0.15 : 0.9;
      speak(text, app.lang, story.kind === 'scam' ? 0.65 : 1.1, rate);
    }
    const face = document.querySelector<HTMLElement>('.call');
    if (face) {
      const live = alive();
      const t0 = performance.now();
      const move = (now: number) => {
        if (!live()) return;
        const s = (now - t0) / 1000;
        const m = s < secs ? Math.abs(Math.sin(s * 15)) * (0.45 + 0.55 * Math.abs(Math.sin(s * 5.3))) : 0;
        face.style.setProperty('--m', m.toFixed(2));
        if (!calm()) face.style.setProperty('--n', (s < secs ? Math.sin(s * 6) * p : 0).toFixed(2));
        if (s < secs) requestAnimationFrame(move);
      };
      requestAnimationFrame(move);
    }
    return secs * 1000 + 650;
  }

  function playLines(mine: number) {
    const node = nodeOf(story, state);
    let i = 0;
    const next = () => {
      if (mine !== turn) return;
      const line = node.lines[i++];
      if (!line) return choices(mine);
      const text = S[line.k][app.lang];
      state = step(story, state, { type: 'heard', line });
      power = loud() ? (line.power ?? 0) : 0;
      if (view === 'chat') {
        const typing = h('p', { class: 'msg typing', 'aria-hidden': 'true' }, t('typing'));
        log.append(typing);
        log.scrollTop = log.scrollHeight;
        later(() => {
          typing.remove();
          if (mine !== turn) return;
          const from = line.from && line.from !== story.costume ? art(bust(line.from), 'avatar') : false;
          log.append(line.note ? h('p', { class: 'did' }, text) : h('div', { class: `msg them${line.from ? ' group' : ''}` }, from, h('p', {}, text)));
          log.scrollTop = log.scrollHeight;
          sound()?.pop();
          later(next, 600 + text.length * 30);
        }, 800);
        return;
      }
      const say = document.querySelector<HTMLElement>('.say');
      if (say) {
        say.textContent = text;
        say.scrollIntoView?.({ block: 'nearest' });
      }
      document.querySelector<HTMLElement>('.call')?.style.setProperty('--p', String(power));
      if (line.timer) startClock(zeroDone ? 60 : 20);
      drawClock();
      later(next, view === 'call' ? voiceLine(line, text) : 1200 + text.length * 40);
    };
    next();
  }

  /** Arrives at the node the state points to. */
  function enter() {
    cancelIdle();
    const mine = ++turn;
    const node = nodeOf(story, state);
    const want = viewFor(node.screen);
    if (want === 'ring') {
      quiet();
      beating = false;
      const pick = (i: number) => () => {
        state = step(story, state, { type: 'choose', i });
        if (state.over) finish();
        else { quiet(); beating = false; enter(); }
      };
      return ringing(pick(0), pick(1), 'letRing', 'voiceCall');
    }
    if (want !== view || want === 'pay' || want === 'page') {
      if (want === 'call') callView();
      else if (want === 'chat') chatView();
      else if (want === 'pay') payView(node.choices.find((c) => c.pay)?.pay ?? 0);
      else pageView();
    }
    document.querySelector('.opts')?.replaceChildren();
    if (node.screen === 'share') shareOverlay();
    drawClock();
    later(() => playLines(mine), view === 'call' ? 500 : 250);
  }

  function shareOverlay() {
    const box = document.querySelector<HTMLElement>('.overlay');
    if (!box || box.childElementCount) return;
    box.append(
      h('p', { class: 'watching' }, t('sharingOn')),
      h('p', { class: 'code' }, t('codeSms'), h('b', {}, '4 8 1 9'), t('codeWarn')),
    );
  }

  quiet();
  if (voice) {
    ringing(
      () => { quiet(); enter(); },
      leave,
      'hangup',
      story.channel === 'video' ? 'videoCall' : 'voiceCall',
    );
  } else enter();
}
