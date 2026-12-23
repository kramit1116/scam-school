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

let generation = 0;
let timers: number[] = [];
/** A timer that dies with the screen that set it. */
export function later(fn: () => void, ms: number): () => void {
  const mine = generation;
  const id = window.setTimeout(() => mine === generation && fn(), ms / speed);
  timers.push(id);
  return () => clearTimeout(id);
}
export const alive = () => { const mine = generation; return () => mine === generation; };

export function quiet() {
  generation++;
  timers.forEach(clearTimeout);
  timers = [];
  hush();
  navigator.vibrate?.(0);
  made?.cut();
}

export interface Frame {
  /** 'calm' is limewashed wall, 'dark' is a call. */
  mood?: 'calm' | 'dark' | 'night' | 'real';
  /** Exactly one screen tall: only the replies scroll, so the red button cannot leave. */
  fixed?: boolean;
  /** Shown while a story is running. Goes home without a word. */
  stop?: () => void;
  /** Offer to read the page aloud. */
  read?: boolean;
}

export function show(frame: Frame, ...children: (Node | string | false | undefined)[]): HTMLElement {
  const screen = document.getElementById('screen')!;
  const strip = document.getElementById('strip')!;
  document.body.className = `${frame.mood ?? 'calm'}${frame.fixed ? ' fixed' : ''}`;
  document.documentElement.lang = app.lang;
  strip.replaceChildren(
    h('p', {}, t('practice')),
    ...(frame.stop ? [button(t('stop'), frame.stop, 'chip', 'stop')] : []),
    ...(frame.read ? [button(t('readMe'), readAloud, 'chip', 'read')] : []),
  );
  screen.replaceChildren(...children.filter((c): c is Node | string => !!c));
  window.scrollTo(0, 0);
  screen.scrollTop = 0;
  return screen;
}

function readAloud() {
  hush();
  const parts = document.querySelectorAll<HTMLElement>('#screen :is(h1,h2,p,li,figcaption,button,a)');
  const text = [...parts]
    .filter((el) => el.offsetParent !== null && !el.parentElement?.closest('p,li,button,a'))
    .map((el) => el.innerText.trim())
    .filter(Boolean)
    .join('. ');
  if (!voiceFor(app.lang)) toast(t('voiceHelp'));
  else speak(text, app.lang);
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
