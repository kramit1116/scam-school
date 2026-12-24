// Plays one story on the pretend phone. The rules are all in core/; this is timing, pictures and sound.
import { begin, nodeOf, step, type State } from '../core/engine.ts';
import type { Line, Screen, Story } from '../core/types.ts';
import { S, type Key } from '../strings.ts';
import { alive, app, beingRead, focus, hold, later, onReadingDone, onResume, quiet, show, sound, t, voice as phoneVoice } from './app.ts';
import { art, button, h } from './dom.ts';
import { bust, face, fakeCode, puppet } from './puppet.ts';
import { hush, speak, syllables } from './speech.ts';

export interface Hooks {
  done: (state: State) => void;
  stop: () => void;
  /** Where Back goes from the first ring, when that is not the same as hanging up. */
  back?: () => void;
}

type View = 'ring' | 'call' | 'chat' | 'pay' | 'page' | 'bill';
/** How many times a call rings before the caller gives up. */
const RINGS = 6;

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
  let cancelNext = () => {};
  const loud = () => !app.progress.gentle;
  // Only the first time the inspector rings does a face frighten before a word is said.
  const glaring = story.id === 'kadak' && !app.progress.seen.includes('kadak');
  let spoke = false;
  const spentText = (n: number) => t('spent').replace('{n}', n.toLocaleString('en-IN'));
  /** What has left their pretend pocket, where there is no chat to keep the record. */
  const spent = () => h('p', { class: 'did spent', role: 'status', hidden: true });
  function drawSpent() {
    const el = document.querySelector<HTMLElement>('.sheetview .spent, .call .spent');
    if (!el || !state.paid) return;
    el.hidden = false;
    el.textContent = spentText(state.paid);
  }
  const voice = story.channel === 'video' || story.channel === 'call';
  const textual: View = 'chat';
  const log = h('div', { class: 'log', role: 'log', 'aria-label': t(story.who), 'aria-live': 'polite', tabindex: '0' });
  /** The messages scroll in their own space. The newest shows, from its first line if it is taller than that space. */
  function reveal(el: Element | null) {
    if (!(el instanceof HTMLElement)) return;
    const tall = el.offsetHeight > log.clientHeight;
    log.scrollTop = tall ? el.offsetTop - log.offsetTop : log.scrollHeight;
  }

  const viewFor = (screen: Screen | undefined): View =>
    screen === 'ringing' ? 'ring'
    : screen === 'pay' ? 'pay'
    : screen === 'page' ? 'page'
    : screen === 'bill' ? 'bill'
    : screen === 'call' || screen === 'share' || voice ? 'call'
    : textual;

  const finish = () => hooks.done(state);
  const leave = () => {
    state = step(story, state, { type: 'leave' });
    finish();
  };

  const unanswered = () => {
    state = step(story, state, { type: 'unanswered' });
    finish();
  };

  function ringing(answer: () => void, decline: () => void, declineLabel: Key, label: Key, back = decline) {
    view = 'ring';
    show(
      { mood: 'night', fixed: true, stop: hooks.stop, read: true, back },
      h('div', { class: 'page ring' },
        h('p', {}, t(label)),
        art(face(story, !glaring), `bust${glaring && loud() ? ' shake' : ''}`),
        h('h1', {}, t(story.who)),
        h('div', { class: 'row' },
          button(t(declineLabel), decline, 'red', 'no'),
          button(t('answer'), answer, 'green', 'yes'))),
    );
    const live = alive();
    let rings = 0;
    const again = () => {
      if (!live() || view !== 'ring') return;
      // Doing nothing is an answer too.
      if (rings++ >= RINGS && !hold) return unanswered();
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
      { mood: 'dark', fixed: true, stop: hooks.stop, read: true, back: leave },
      h('div', { class: `call${glaring || spoke ? '' : ' still'}` },
        h('h1', { class: 'sr' }, t(story.onCall ?? story.who)),
        h('div', { class: 'video' },
          art(puppet(story.costume), 'face'),
          h('div', { class: 'edge' }),
          video ? h('p', { class: 'self' }, t('you')) : h('p', { class: 'caller' }, t(story.onCall ?? story.who)),
          h('p', { class: 'timer', hidden: true }, t('timer'), h('b', {})),
          h('div', { class: 'overlay' })),
        // Words and replies scroll together when text is very large; the red button never moves.
        h('div', { class: 'middle' }, h('p', { class: 'say', 'aria-live': 'assertive' }), spent(), h('div', { class: 'opts' })),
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
      { mood: 'calm', fixed: true, stop: hooks.stop, read: true, back: leave },
      h('div', { class: `chat${sms ? ' sms' : ''}` },
        h('header', {},
          art(face(story), 'avatar'),
          h('div', {}, h('h1', {}, t(story.who)), story.unsaved ? h('p', {}, t('unknownNo')) : false)),
        log,
        h('div', { class: 'acts' }, h('div', { class: 'opts' }), button(t(sms ? 'closeMsg' : 'closeChat'), leave, 'plain', 'off'))),
    );
    focus('#off');
  }

  function payView(amount: number) {
    view = 'pay';
    // Back is "go back" where the pay screen offers it, and closing it otherwise.
    const retreat = () => {
      const i = nodeOf(story, state).choices.findIndex((c) => c.k === 'back');
      if (i < 0) return leave();
      state = step(story, state, { type: 'choose', i });
      enter();
    };
    paper('pay', retreat,
      h('p', { class: 'tag' }, t('payTitle')),
      h('h1', {}, t('paySending')),
      h('p', { class: 'amount' }, `₹${amount.toLocaleString('en-IN')}`),
      // The lesson sits straight under the sum, where the smallest phone still shows it.
      h('p', { class: 'pin' }, t('pinNext')),
      h('p', {}, `${t('payTo')}: ${story.id === 'scan' ? t('payNameBhola') : t(story.who)}`));
  }

  function pageView() {
    view = 'page';
    paper('web', leave,
      h('h1', { class: 'url' }, t('pageName')),
      h('div', { class: 'parcel', 'aria-hidden': 'true' }),
      spent(),
      h('p', { class: 'say', 'aria-live': 'assertive' }));
  }

  /** Their own bill, on their own paper: nobody rings, nobody shouts. */
  function billView() {
    view = 'bill';
    paper('bill', leave,
      h('h1', {}, t('billTitle')),
      h('div', { class: 'paper' },
        h('p', {}, t('billDue')),
        h('p', { class: 'amount' }, '₹0'),
        h('p', { class: 'say', 'aria-live': 'assertive' })));
  }

  /** A pretend page: what it says scrolls if it must, and the choices stay under the thumb. */
  function paper(kind: string, back: () => void, ...content: Node[]) {
    show(
      { mood: 'calm', fixed: true, stop: hooks.stop, read: true, back },
      h('div', { class: `sheetview ${kind}` },
        h('div', { class: 'page', tabindex: '0', role: 'group', 'aria-label': t(kind === 'pay' ? 'payTitle' : kind === 'web' ? 'pageName' : 'billTitle') }, ...content),
        h('div', { class: 'acts' }, h('div', { class: 'opts' }), button(t('closePage'), leave, 'plain', 'off'))),
    );
    focus('#off');
  }

  /** Into view. Words taller than their space show from their first line, not from their last. */
  function showWords(say: HTMLElement | null) {
    const room = say?.parentElement?.clientHeight ?? 0;
    say?.scrollIntoView?.({ block: say.offsetHeight > room ? 'start' : 'nearest' });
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
          // His last words must not still be queued when he answers this.
          hush();
          if (view === 'chat') {
            const mineBubble = spoken(label);
            log.append(h('p', { class: mineBubble ? 'msg me' : 'did' }, label.replace(/^“|”$/g, '')));
          }
          state = step(story, state, { type: 'choose', i });
          // In a chat the money leaves a mark where they can see it.
          if (c.pay) log.append(h('p', { class: 'did spent' }, spentText(c.pay)));
          if (state.over) finish();
          else enter();
        }, pay ? 'pay-go' : view === 'pay' ? 'plain' : '');
      }),
    );
    // On a small screen with large text, bring the first reply into view and leave his words above it.
    if (view === 'chat') {
      // The choices take room from the messages: keep the newest in view.
      reveal(log.lastElementChild);
      box.scrollTop = 0;
    } else box.firstElementChild?.scrollIntoView?.({ block: 'nearest' });
    // If both cannot be seen, his words come first: the reply peeks out below them.
    if (view === 'call') showWords(document.querySelector<HTMLElement>('.say'));
    // Only calls push on by themselves; a chat or a page waits as long as you like.
    if (view === 'call') armIdle(mine);
  }

  function armIdle(mine: number) {
    cancelIdle();
    if (hold) return;
    const node = nodeOf(story, state);
    const wait = node.idle ? (node.choices.length ? (loud() ? 9000 : 15000) : 2500) : 30000;
    cancelIdle = later(() => {
      if (mine !== turn) return;
      state = step(story, state, { type: 'idle' });
      if (state.over) finish();
      else enter();
    }, wait);
  }

  /** Says one line and moves the mouth. Returns how long it takes, in ms. */
  function voiceLine(line: Line, text: string): number {
    const n = syllables(text, app.lang);
    const device = !!phoneVoice();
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
        const m = s < secs && !beingRead() ? Math.abs(Math.sin(s * 15)) * (0.45 + 0.55 * Math.abs(Math.sin(s * 5.3))) : 0;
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
    let saying: { line: Line; text: string } | undefined;
    const next = () => {
      if (mine !== turn) return;
      const line = node.lines[i++];
      if (!line) {
        saying = undefined;
        return choices(mine);
      }
      const text = S[line.k][app.lang];
      state = step(story, state, { type: 'heard', line });
      power = loud() ? (line.power ?? 0) : 0;
      if (view === 'chat') {
        const typing = h('p', { class: 'msg typing', 'aria-hidden': 'true' }, t('typing'));
        log.append(typing);
        reveal(typing);
        later(() => {
          typing.remove();
          if (mine !== turn) return;
          const from = line.from && line.from !== story.costume ? art(bust(line.from, true), 'avatar') : false;
          const bubble = line.note ? h('p', { class: 'did' }, text) : h('div', { class: `msg them${line.from ? ' group' : ''}` }, from, h('p', {}, text));
          log.append(bubble);
          let last: HTMLElement = bubble;
          if (line.art === 'qr') {
            last = h('figure', { class: 'msg them code-pic' }, art(fakeCode(), 'qr'), h('figcaption', {}, t('fakeCode')));
            log.append(last);
          }
          reveal(last);
          sound()?.pop();
          later(next, 600 + text.length * 30);
        }, 800);
        return;
      }
      const say = document.querySelector<HTMLElement>('.say');
      if (say) {
        say.textContent = text;
        showWords(say);
      }
      // Expression begins with the first word.
      spoke = true;
      document.querySelector('.call')?.classList.remove('still');
      document.querySelector<HTMLElement>('.call')?.style.setProperty('--p', String(power));
      // The minute he offers after the clock has run out.
      if (state.at === 'zero') zeroDone = true;
      if (line.timer) startClock(zeroDone ? 60 : 20);
      drawClock();
      saying = { line, text };
      cancelNext = later(next, view === 'call' ? voiceLine(line, text) : 1200 + text.length * 40);
    };
    if (view === 'call') {
      // A call that was cut off by a pause says its line again.
      onResume(() => {
        if (mine !== turn || !saying) return;
        cancelNext();
        cancelNext = later(next, voiceLine(saying.line, saying.text));
      });
      // After a reading, the line it covered is over, and they get the whole wait to choose.
      onReadingDone(() => {
        if (mine !== turn) return;
        cancelNext();
        if (saying) cancelNext = later(next, 400);
        else armIdle(mine);
      });
    }
    next();
  }

  /** Arrives at the node the state points to. */
  function enter() {
    cancelIdle();
    cancelNext();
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
    if (want !== view || want === 'pay' || want === 'page' || want === 'bill') {
      if (want === 'call') callView();
      else if (want === 'chat') chatView();
      else if (want === 'pay') payView(node.choices.find((c) => c.pay)?.pay ?? 0);
      else if (want === 'bill') billView();
      else pageView();
    }
    document.querySelector('.opts')?.replaceChildren();
    if (node.screen === 'share') shareOverlay();
    drawClock();
    drawSpent();
    later(() => playLines(mine), view === 'call' ? 500 : 250);
  }

  function shareOverlay() {
    const box = document.querySelector<HTMLElement>('.overlay');
    if (!box || box.childElementCount) return;
    box.append(
      h('p', { class: 'watching' }, t('sharingOn')),
      h('p', { class: 'code' }, t('codeSms'), h('b', {}, '4 8 1 9'), t('codeWarn')),
    );
    // With very large text the code is taller than the picture: then the picture grows to hold it.
    const video = box.parentElement!;
    const fit = new ResizeObserver(() => {
      if (!video.isConnected) return fit.disconnect();
      if (box.offsetHeight + 8 > video.clientHeight) video.classList.add('tall');
    });
    fit.observe(video);
  }

  quiet();
  if (voice) {
    ringing(
      () => { quiet(); enter(); },
      leave,
      'hangup',
      story.channel === 'video' ? 'videoCall' : 'voiceCall',
      hooks.back ?? leave,
    );
  } else enter();
}
