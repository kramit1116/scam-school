// The calm pages: first visit, the pretend phone's home, the trunk, settings, real help, the card.
import { linesOf, tricks } from '../core/engine.ts';
import { finish, forget, fresh, PROPS } from '../core/progress.ts';
import { allStories, meenu, stories } from '../core/stories.ts';
import type { Channel, Story } from '../core/types.ts';
import { say, type Key, type Lang } from '../strings.ts';
import { alive, app, focus, later, quiet, show, sound, t, toast } from './app.ts';
import { art, button, h } from './dom.ts';
import { ending, TRICK_TEXT } from './ending.ts';
import { bust, face, PROP_ART } from './puppet.ts';
import { voiceFor } from './speech.ts';
import { playStory } from './story.ts';

const page = (...children: Parameters<typeof h>[2][]) => h('div', { class: 'page' }, ...children);
const backBar = (to: () => void = home) => button(t('back'), to, 'plain', 'back');
/** Where Back goes from the first screen of all: to the language, until a story has been played. */
const before = () => (app.progress.seen.length ? home() : welcome());

export function start() {
  if (!app.progress.lang) return welcome();
  if (!app.progress.seen.length) return intro();
  home();
}

function welcome() {
  quiet();
  const pick = (lang: Lang) => () => { app.update({ lang }); intro(); };
  show(
    {},
    h('div', { class: 'page welcome' },
      art(bust('kadak'), 'bust'),
      h('h1', { lang: 'hi' }, say('appName', 'hi')),
      h('p', { lang: 'en' }, say('appName', 'en')),
      h('div', { class: 'push opts' },
        h('button', { type: 'button', lang: 'hi', id: 'hi', onclick: pick('hi') }, 'हिंदी'),
        h('button', { type: 'button', lang: 'en', id: 'en', onclick: pick('en') }, 'English'))),
  );
  focus('#hi');
}

export function intro() {
  quiet();
  const begin = (gentle: boolean) => () => { app.update({ gentle }); sound(); warmUp(); };
  show(
    { read: true, back: before },
    page(
      h('h1', {}, t('appName')),
      h('p', {}, t('introLead')),
      h('p', {}, t('introShout')),
      h('p', {}, t('introMoney')),
      h('p', { class: 'redline' }, h('i', { 'aria-hidden': 'true' }), t('introRed')),
      button(t('ready'), begin(false), 'green push', 'go'),
      button(t('gentle'), begin(true), 'plain', 'soft'),
      button(t('otherLang'), () => { app.update({ lang: app.lang === 'hi' ? 'en' : 'hi' }); intro(); }, 'plain', 'lang')),
  );
  focus('#go');
}

/** Meenu rings first: answer, reply and hang up, on a call that is kind. Then the inspector. */
function warmUp(again = false) {
  // A new first call is a new try of the phone's voice.
  if (!again) app.update({ voice: true });
  playStory(meenu, {
    done: (state) => {
      if (again) return home();
      // Nobody picked up: wait at the start rather than send a shouting stranger.
      if (state.over === 'waited') return intro();
      quiet();
      sound()?.cut(true);
      const first = () => play(stories[0]!);
      if (!voiceFor(app.lang)) {
        show({ back: home }, h('div', { class: 'page ended' }, art(bust('meenu'), 'bust'), h('p', { class: 'big' }, t('callEnded')), h('p', {}, t('thatsAll'))));
        later(first, 2600);
        return;
      }
      voiceQuestion(first);
    },
    stop: home,
    back: again ? home : intro,
  });
}

/** Phones can list a voice they cannot speak, so ask. "No" means the bark and the words carry it. */
function voiceQuestion(first: () => void) {
  show(
    { read: true, back: home },
    h('div', { class: 'page ended' },
      art(bust('meenu'), 'bust'),
      h('p', {}, t('thatsAll')),
      h('h1', {}, t('voiceAsk')),
      button(t('yes'), () => { app.update({ voice: true }); first(); }, 'green push', 'yes'),
      button(t('no'), () => {
        app.update({ voice: false });
        show({ back: () => voiceQuestion(first) }, page(h('p', { class: 'big' }, t('voiceHelp')), button(t('next'), first, 'push', 'go')));
        focus('#go');
      }, 'plain', 'no')),
  );
  focus('#yes');
}

export function play(story: Story) {
  const next = { home, again: () => play(story) };
  playStory(story, {
    done: (state) => {
      const props = story.kind === 'scam' ? tricks(state.heard.length ? state.heard : linesOf(story)).map((l) => l.prop!) : [];
      app.update(finish(app.progress, story.id, props));
      ending(story, state, next);
    },
    stop: home,
  });
}

const NOTICE: Record<Channel, Key> = { video: 'newVideo', call: 'newCall', chat: 'newChat', group: 'newGroup', sms: 'newSms' };

let skipped = 0;
export function home() {
  quiet();
  const waiting = stories.filter((s) => !app.progress.seen.includes(s.id));
  const slot = h('div', { class: 'slot', 'aria-live': 'polite' }, h('p', { class: 'hush' }, waiting.length ? t('quiet') : t('allDone')));
  const link = (label: Key, to: () => void, id: string) => h('li', {}, button(t(label), to, 'tile', id));
  show(
    { read: true },
    page(
      h('h1', {}, t('homeTitle')),
      slot,
      h('ul', { class: 'menu' },
        link('trunk', trunk, 'trunk'),
        link('again2', library, 'library'),
        link('card', card, 'card'),
        link('realHelp', realHelp, 'help'),
        link('settings', settings, 'settings'))),
  );
  if (!waiting.length) return;
  const live = alive();
  later(() => {
    if (!live()) return;
    const story = waiting[skipped % waiting.length]!;
    sound()?.pop();
    slot.replaceChildren(
      h('section', { class: 'notice' },
        art(face(story), 'avatar'),
        h('h2', {}, t(NOTICE[story.channel])),
        h('p', {}, t(story.who)),
        h('div', { class: 'row' },
          button(t('notNow'), () => { skipped++; home(); }, 'plain', 'later'),
          button(t('open'), () => play(story), 'green', 'open'))),
    );
  }, 1200);
}

function trunk() {
  quiet();
  show(
    { read: true, back: home },
    page(
      h('h1', {}, t('trunk')),
      h('p', {}, t('trunkLead')),
      h('ul', { class: 'trunk' }, ...PROPS.map((p) => {
        const [name, tell] = TRICK_TEXT[p];
        const has = app.progress.props.includes(p);
        return h('li', { class: has ? 'trick' : 'trick empty' },
          art(PROP_ART[p], 'prop'),
          h('h2', {}, has ? t(name) : t('trunkEmpty')),
          has ? h('p', {}, t(tell)) : false);
      })),
      backBar()),
  );
  focus('#back');
}

function library() {
  quiet();
  const met = allStories.filter((s) => app.progress.seen.includes(s.id) || s.id === 'meenu');
  show(
    { read: true, back: home },
    page(
      h('h1', {}, t('again2')),
      h('ul', { class: 'menu' }, ...met.map((s) =>
        h('li', {}, h('button', { type: 'button', class: 'tile who', id: `s-${s.id}`, onclick: () => (s.id === 'meenu' ? warmUp(true) : play(s)) },
          art(face(s), 'avatar'), h('span', {}, t(s.who)))))),
      backBar()),
  );
  focus('#back');
}

function settings() {
  quiet();
  const toggle = (label: Key, value: Key, fn: () => void, id: string) =>
    h('button', { type: 'button', class: 'plain setting', id, onclick: () => { fn(); settings(); focus(`#${id}`); } }, h('span', {}, t(label)), h('b', {}, t(value)));
  const wipe = button(t('forget'), () => {
    wipe.replaceWith(button(t('forgetSure'), () => {
      forget(app.store);
      app.progress = fresh();
      skipped = 0;
      welcome();
    }, 'geru', 'sure'));
    focus('#sure');
  }, 'plain', 'forget');
  show(
    { read: true, back: home },
    page(
      h('h1', {}, t('settings')),
      toggle('shouting', app.progress.gentle ? 'off' : 'on', () => app.update({ gentle: !app.progress.gentle }), 'loud'),
      toggle('phoneVoice', app.progress.voice ? 'on' : 'off', () => app.update({ voice: !app.progress.voice }), 'voice'),
      toggle('language', 'otherLang', () => app.update({ lang: app.lang === 'hi' ? 'en' : 'hi' }), 'language'),
      wipe,
      h('p', {}, t('privacy')),
      h('p', {}, t('about')),
      backBar()),
  );
  focus('#back');
}

const SOURCES = {
  helpline: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2114750',
  numbers: 'https://www.trai.gov.in/sites/default/files/2025-11/Direction_19112025_0.pdf',
};

/** The only page with real links. Each needs a second tap. */
function realHelp() {
  quiet();
  const twice = (first: Key, sure: Key, href: string, id: string) => {
    const b = button(t(first), () => {
      const a = h('a', { class: 'action', id: `${id}-go`, href, rel: 'noopener noreferrer', target: href.startsWith('tel:') ? undefined : '_blank' }, t(sure));
      b.replaceWith(a);
      a.focus();
    }, 'real', id);
    return b;
  };
  const source = (href: string, about: string) => h('a', { class: 'source', href, rel: 'noopener noreferrer', target: '_blank' }, `${t('source')}: ${about}`);
  show(
    { mood: 'real', read: true, back: home },
    page(
      h('h1', {}, t('thisIsReal')),
      h('p', {}, t('helpLead')),
      twice('call1930', 'call1930Sure', 'tel:1930', 'call'),
      twice('openPortal', 'openPortalSure', 'https://cybercrime.gov.in', 'portal'),
      h('p', {}, t('bankToo')),
      source(SOURCES.helpline, '1930'),
      h('p', {}, t('note1600')),
      source(SOURCES.numbers, '1600'),
      backBar()),
  );
  focus('#back');
}

/** A pretend call to 1930, so the hand has done it once. Only the right next digit does anything. */
export function dial(back: () => void) {
  quiet();
  const want = '1930';
  let typed = 0;
  const shown = h('p', { class: 'amount', 'aria-live': 'polite' }, '· · · ·');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) =>
    h('button', { type: 'button', class: 'key', id: `d${d}`, onclick: () => press(d) }, d));
  const mark = () => keys.forEach((k) => k.classList.toggle('want', k.textContent === want[typed]));
  const press = (d: string) => {
    if (d !== want[typed]) return;
    typed++;
    sound()?.pop();
    shown.textContent = [...want].map((c, i) => (i < typed ? c : '·')).join(' ');
    mark();
    if (typed < want.length) return;
    later(() => sound()?.ring(), 200);
    later(() => {
      sound()?.cut();
      sound()?.chime();
      show({ read: true, back }, page(h('h1', {}, '1930'), h('p', { class: 'big' }, t('dialAnswer')), h('p', {}, t('dialDone')), button(t('done'), back, 'push', 'done')));
      focus('#done');
    }, 2600);
  };
  mark();
  show(
    { read: true, back },
    page(h('h1', {}, t('dialTitle')), h('p', {}, t('dialHint')), shown, h('div', { class: 'keypad' }, ...keys), backBar(back)),
  );
  focus('#d1');
}

export function card() {
  quiet();
  show(
    { read: true, back: home },
    page(
      h('div', { class: 'sheet' },
        art(bust('kadak'), 'bust'),
        h('h1', {}, t('cardTitle')),
        h('ol', {}, h('li', {}, t('c1')), h('li', {}, t('c2')), h('li', {}, t('c3'))),
        h('p', { class: 'helpline' }, t('cardHelp')),
        h('p', {}, t('cardFamily')),
        h('p', { class: 'write', 'aria-hidden': 'true' })),
      button(t('print'), () => { if (window.print) window.print(); else toast(t('print')); }, 'push', 'print'),
      backBar()),
  );
  focus('#print');
}
