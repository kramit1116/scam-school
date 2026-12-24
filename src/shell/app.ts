// What every screen shares: language, the saved record, sound, timers, and the frame around it all.
import { load, save, type Progress } from '../core/progress.ts';
import { say, type Key, type Lang } from '../strings.ts';
import { button, h } from './dom.ts';
import { makeSound, type Sound } from './sound.ts';
import { hush, speak, voiceFor } from './speech.ts';

const store = (() => { try { return window.localStorage; } catch { return undefined; } })();
// `?speed=20` shortens every wait, so the browser tests can walk every path.
const query = new URLSearchParams(location.search);
const speed = Math.max(1, Number(query.get('speed')) || 1);
/** `?hold` stops calls moving on by themselves, so a test can take its time over every choice. */
export const hold = query.has('hold');

export const app = {
  progress: load(store) as Progress,
  store,
  get lang(): Lang { return this.progress.lang ?? 'hi'; },
  update(change: Partial<Progress>) {
    this.progress = { ...this.progress, ...change };
    save(store, this.progress);
    document.documentElement.lang = this.lang;
  },
};
export const t = (key: Key) => say(key, app.lang);

let ctx: AudioContext | undefined;
let made: Sound | undefined;
/** Sound can only start after a tap, so this is first called from one. */
export function sound(): Sound | undefined {
  try {
    ctx ??= new AudioContext();
    made ??= makeSound(ctx);
    if (ctx.state === 'suspended') void ctx.resume();
  } catch {
    return undefined;
  }
  return made;
}

/** The phone's voice, unless they told us they cannot hear it. */
export const voice = () => (app.progress.voice ? voiceFor(app.lang) : undefined);

interface Timer { fn: () => void; left: number; since: number; id: number }
let generation = 0;
const timers = new Set<Timer>();
/** Two reasons to stand still: the app is out of sight, or the page is being read out. */
let paused = false;
let held = false;
const running = () => !paused && !held;
export const beingRead = () => held;

function arm(timer: Timer) {
  timer.since = performance.now();
  timer.id = window.setTimeout(() => {
    timers.delete(timer);
    timer.fn();
  }, timer.left);
}
/** A timer that dies with the screen that set it, and waits while the app is out of sight or reading. */
export function later(fn: () => void, ms: number): () => void {
  const timer: Timer = { fn, left: ms / speed, since: 0, id: 0 };
  timers.add(timer);
  if (running()) arm(timer);
  return () => {
    clearTimeout(timer.id);
    timers.delete(timer);
  };
}
export const alive = () => { const mine = generation; return () => mine === generation; };

export function quiet() {
  generation++;
  timers.forEach((timer) => clearTimeout(timer.id));
  timers.clear();
  paused = false;
  held = false;
  readNo++;
  clearTimeout(readTimer);
  resumed = undefined;
  afterRead = undefined;
  document.querySelector('.paused')?.remove();
  hush();
  navigator.vibrate?.(0);
  made?.cut();
}

let resumed: (() => void) | undefined;
/** What the running screen must do again after a pause, such as say the line that was cut off. */
export const onResume = (fn: () => void) => { resumed = fn; };

function freeze() {
  const now = performance.now();
  timers.forEach((timer) => {
    clearTimeout(timer.id);
    if (timer.since) timer.left = Math.max(0, timer.left - (now - timer.since));
    timer.since = 0;
  });
  navigator.vibrate?.(0);
  made?.cut();
}
const thaw = () => { if (running()) timers.forEach(arm); };

/** Out of sight: no voice, no heart, no buzzing, and the clock stands still. */
function pause() {
  if (paused) return;
  stopReading();
  paused = true;
  freeze();
  hush();
}
function resume() {
  if (!paused) return;
  paused = false;
  if (ctx?.state === 'suspended') void ctx.resume();
  thaw();
  resumed?.();
}
/** A story waits for a tap before it goes on. The calm pages just carry on. */
function back() {
  if (!paused) return;
  if (!stopStory) return resume();
  if (document.querySelector('.paused')) return;
  const stop = stopStory;
  const cover = h('div', { class: 'paused', role: 'alertdialog', 'aria-labelledby': 'paused-title' },
    h('h2', { id: 'paused-title' }, t('paused')),
    button(t('goOn'), () => { cover.remove(); under.forEach((el) => el.removeAttribute('inert')); resume(); }, 'green', 'go-on'),
    button(t('stop'), stop, 'plain', 'stop-paused'));
  const under = [document.getElementById('strip')!, document.getElementById('screen')!];
  under.forEach((el) => el.setAttribute('inert', ''));
  document.getElementById('phone')!.append(cover);
  cover.querySelector<HTMLElement>('#go-on')!.focus();
}
const look = () => (document.hidden ? pause() : back());
document.addEventListener('visibilitychange', look);
window.addEventListener('pagehide', pause);
window.addEventListener('pageshow', () => { if (!document.hidden) back(); });

// The phone's own Back button. While there is somewhere to go back to, spare history entries are
// held, so that Back comes to us instead of leaving the app. There are two, added on a tap: Chrome on
// Android may skip an entry that no tap made, and one of ours is put back without one after a Back.
const SPARE = 2;
let goBack: (() => void) | undefined;
let stopStory: (() => void) | undefined;
let ours = false;
const depth = () => (history.state as { deep?: number } | null)?.deep ?? 0;
function guard() {
  if (ours) return;
  if (goBack) {
    for (let d = depth(); d < SPARE; d++) history.pushState({ deep: d + 1 }, '');
  } else if (depth()) {
    ours = true;
    history.go(-depth());
  }
}
window.addEventListener('popstate', () => {
  if (ours) ours = false;
  else goBack?.();
  guard();
});
// After the button has done its work, so that the screen it opened is the one guarded.
window.addEventListener('click', guard);
// Whoever presses something has heard enough.
window.addEventListener('click', (e) => {
  const pressed = (e.target as Element).closest('button,a');
  if (!pressed || pressed.id === 'read') return;
  stopReading();
  hush();
}, true);

export interface Frame {
  /** 'calm' is limewashed wall, 'dark' is a call. */
  mood?: 'calm' | 'dark' | 'night' | 'real';
  /** Exactly one screen tall: only the replies scroll, so the red button cannot leave. */
  fixed?: boolean;
  /** Shown while a story is running. Goes home without a word. */
  stop?: () => void;
  /** Offer to read the page aloud. */
  read?: boolean;
  /** Where the phone's Back button goes. Without it, Back leaves the app. */
  back?: () => void;
}

export function show(frame: Frame, ...children: (Node | string | false | undefined)[]): HTMLElement {
  const screen = document.getElementById('screen')!;
  const strip = document.getElementById('strip')!;
  stopReading();
  stopStory = frame.stop;
  goBack = frame.back;
  document.querySelector('.paused')?.remove();
  strip.removeAttribute('inert');
  screen.removeAttribute('inert');
  guard();
  document.body.className = `${frame.mood ?? 'calm'}${frame.fixed ? ' fixed' : ''}`;
  document.documentElement.lang = app.lang;
  strip.replaceChildren(
    h('p', {}, t(frame.mood === 'real' ? 'realStrip' : 'practice')),
    ...(frame.stop ? [button(t('stop'), frame.stop, 'chip', 'stop')] : []),
    ...(frame.read ? [button(t('readMe'), readAloud, 'chip', 'read')] : []),
  );
  screen.replaceChildren(...children.filter((c): c is Node | string => !!c));
  window.scrollTo(0, 0);
  screen.scrollTop = 0;
  if (document.hidden) pause();
  return screen;
}

// While the page is read out, nothing moves on by itself: not his next line, not the clock, not the heart.
let afterRead: (() => void) | undefined;
let readNo = 0;
let readTimer = 0;
/** What the running screen must do after a reading has run to its end. */
export const onReadingDone = (fn: () => void) => { afterRead = fn; };

function release() {
  readNo++;
  clearTimeout(readTimer);
  held = false;
  thaw();
}
function stopReading() {
  if (!held) return;
  release();
  hush();
}

function readAloud() {
  stopReading();
  hush();
  const parts = document.querySelectorAll<HTMLElement>('#screen :is(h1,h2,p,li,figcaption,button,a)');
  const text = [...parts]
    .filter((el) => el.offsetParent !== null && !el.parentElement?.closest('p,li,button,a') && !el.closest('[aria-hidden]'))
    .map((el) => el.innerText.trim())
    .filter(Boolean)
    .join('. ');
  // A tap on this button is a fair new try of a voice they once said they could not hear.
  if (!voiceFor(app.lang)) return toast(t('voiceHelp'));
  if (!app.progress.voice) toast(t('voiceTry'));
  held = true;
  freeze();
  const mine = ++readNo;
  const end = () => {
    if (mine !== readNo) return;
    release();
    afterRead?.();
  };
  speak(text, app.lang, 1, 0.9, end);
  // Some phones never say they have finished; the story must not wait for ever.
  readTimer = window.setTimeout(end, (4000 + text.length * 130) / speed);
}

export function toast(message: string) {
  document.querySelector('.toast')?.remove();
  const el = h('p', { class: 'toast', role: 'status' }, message);
  document.getElementById('phone')!.append(el);
  setTimeout(() => el.remove(), 9000);
}

/** Moves focus to the new screen's main thing, so keyboard and screen reader users land there. */
export function focus(selector: string) {
  document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
}
