// After the call: silence first. Then the words. Then the costume comes off.
import { linesOf, tricks, type State } from '../core/engine.ts';
import { outcome } from '../core/outcome.ts';
import type { Story } from '../core/types.ts';
import { S, type Key } from '../strings.ts';
import { app, focus, later, quiet, show, sound, t, voice } from './app.ts';
import { art, button, h } from './dom.ts';
import { bust, PROP_ART, puppet } from './puppet.ts';
import { dial } from './pages.ts';
import { hush, speak } from './speech.ts';

export interface Next {
  home: () => void;
  again: () => void;
}

export const TRICK_TEXT = {
  cap: ['pCap', 'tCap'],
  clock: ['pClock', 'tClock'],
  lock: ['pLock', 'tLock'],
  sweet: ['pSweet', 'tSweet'],
  key: ['pKey', 'tKey'],
} as const satisfies Record<string, readonly [Key, Key]>;

export function ending(story: Story, state: State, next: Next) {
  const o = outcome(story, state);
  const real = story.kind === 'genuine';
  quiet();
  sound()?.cut(!real);
  const stage = art(puppet(story.costume, '20 66 350 400', 'xMidYMin meet'), 'video');
  const words = h('div', { class: 'words' });
  const family = state.over === 'asked' && story.family ? t(story.family) : undefined;
  const called = story.channel === 'video' || story.channel === 'call';
  show(
    { mood: real ? 'calm' : 'dark', read: true, back: next.home },
    // A tap anywhere is enough to hush the voice that reads the ending.
    h('div', { class: `after${real ? ' real' : ''}`, onclick: hush }, !real && called && h('p', { class: 'cut' }, t('callEnded')), stage, words),
  );
  const box = document.querySelector<HTMLElement>('.after')!;
  // The quiet comes before anything else: no sound and no words for more than a second.
  const hold = real ? 150 : 1300;
  later(() => {
    document.body.className = 'calm';
    box.classList.add('quiet');
    words.append(
      h('h1', { tabindex: '-1' }, t(o.title)),
      ...(family ? [h('div', { class: 'msg them family' }, art(bust('meenu'), 'avatar'), h('p', {}, h('b', {}, `${t('nMeenu')}: `), family))] : []),
      h('p', {}, t(o.under)),
      ...(o.dial ? [button(t('practise1930'), () => dial(() => ending(story, { ...state }, next)), 'green', 'dial')] : []),
      button(t(real ? 'seeSigns' : 'seeTricks'), () => replay(story, state, next), 'push', 'see'),
      button(t('home'), next.home, 'plain', 'home'),
    );
    // The best sentence comes first for a screen reader; the buttons are the next stop.
    focus('.words h1');
  }, hold);
  // And it is said aloud, kindly, for whoever cannot read it.
  later(() => {
    if (voice()) speak([t(o.title), family, t(o.under)].filter(Boolean).join(' '), app.lang, 1.1, 0.9);
  }, hold + 200);
  if (real) {
    later(() => sound()?.chime(), 400);
    return;
  }
  later(() => box.classList.add('fallen'), 2700);
  later(() => sound()?.tin(), 3400);
  later(() => sound()?.settle(), 4300);
}

export function replay(story: Story, state: State, next: Next) {
  quiet();
  const real = story.kind === 'genuine';
  const all = linesOf(story);
  // If they left before he could start, show what he had ready.
  const heard = tricks(state.heard);
  const shown = heard.length ? heard : tricks(all);
  const items = real
    ? [h('ul', { class: 'signs' }, ...(story.signs ?? []).map((k) => h('li', {}, t(k))))]
    : shown.map((line) => {
        const [name, tell] = TRICK_TEXT[line.prop!];
        return h('section', { class: 'trick' },
          art(PROP_ART[line.prop!], 'prop'),
          h('h2', {}, t(name)),
          h('p', {}, heard.length ? `${t('said')}: ` : '', h('q', {}, S[line.k][app.lang])),
          h('p', {}, t(tell)));
      });
  show(
    { read: true, back: next.home },
    h('div', { class: 'page' },
      h('h1', {}, t(real ? 'signsTitle' : 'tricksTitle')),
      ...items,
      h('div', { class: 'habit' }, h('h2', {}, t('habitTitle')), h('p', {}, t(story.habit))),
      button(t('done'), next.home, 'push', 'done'),
      button(t('again'), next.again, 'plain', 'again')),
  );
  focus('#done');
}
