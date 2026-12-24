import { describe, expect, it } from 'vitest';
import { explore } from '../../src/core/bot.ts';
import { begin, linesOf, step, tricks } from '../../src/core/engine.ts';
import { outcome } from '../../src/core/outcome.ts';
import { allStories, stories } from '../../src/core/stories.ts';
import { S, type Key } from '../../src/strings.ts';

const kadak = stories[0]!;
const words = (s: string) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

describe('the bot plays every branch', () => {
  it.each(allStories)('$id has no dead end, and doing nothing costs nothing', (story) => {
    const r = explore(story);
    expect(r.unreached).toEqual([]);
    expect(r.stuck).toEqual([]);
    expect(r.idleCosts).toEqual([]);
    expect(r.endings).toContain('left');
  });
});

describe('the shouted call', () => {
  it('ends well at the first ring', () => {
    const s = step(kadak, begin(), { type: 'leave' });
    expect(outcome(kadak, s)).toEqual({ title: 'eHardest', under: 'uScamCall', dial: false });
  });
  it('after paying, never calls it failure and offers the pretend 1930', () => {
    let s = step(kadak, begin(), { type: 'choose', i: 1 });
    s = step(kadak, s, { type: 'choose', i: 0 });
    expect(s.paid).toBe(50000);
    expect(s.at).toBe('more');
    s = step(kadak, s, { type: 'leave' });
    expect(outcome(kadak, s)).toEqual({ title: 'ePaid', under: 'uPaid', dial: true });
  });
  it('doing nothing at all finishes with nothing lost', () => {
    let s = begin();
    for (let i = 0; i < 9 && !s.over; i++) s = step(kadak, s, { type: 'idle' });
    expect([s.over, s.paid]).toEqual(['waited', 0]);
  });
  it('the clock reaching zero brings a sheepish extra minute', () => {
    expect(step(kadak, begin(), { type: 'zero' }).at).toBe('zero');
  });
  it('replays the tricks in the order they were heard', () => {
    const lines = linesOf(kadak);
    expect(tricks(lines).map((l) => l.prop)).toEqual(['cap', 'lock', 'clock']);
  });
});

describe('judgement, not fear', () => {
  it('has genuine callers, and no ending in them is a mistake', () => {
    const genuine = stories.filter((s) => s.kind === 'genuine');
    expect(genuine.length).toBeGreaterThanOrEqual(3);
    for (const story of genuine) {
      expect(linesOf(story).every((l) => !l.prop)).toBe(true);
      for (const end of explore(story).endings) {
        const o = outcome(story, { ...begin(), over: end });
        expect(o.dial).toBe(false);
        expect(['eRealChecked', 'eRealTrusted', 'eRealLeft']).toContain(o.title);
      }
    }
  });
  it('opens the two new-number stories identically', () => {
    const [a, b] = ['newnumber', 'meenunew'].map((id) => stories.find((s) => s.id === id)!);
    expect(a!.nodes.start).toEqual(b!.nodes.start);
    expect(a!.who).toBe(b!.who);
    expect([a!.unsaved, b!.unsaved]).toEqual([true, true]);
  });
});

describe('the pretend phone', () => {
  it('keeps the two new-number stories well apart', () => {
    const at = (id: string) => stories.findIndex((s) => s.id === id);
    expect(Math.abs(at('newnumber') - at('meenunew'))).toBeGreaterThanOrEqual(3);
  });
  it('has Meenu answer wherever someone at home can be asked', () => {
    for (const story of stories) {
      const asks = Object.values(story.nodes).some((n) => n.choices.some((c) => c.end === 'asked'));
      expect(!!story.family, story.id).toBe(asks);
    }
  });
});

describe('the scammer’s lines are no use as a script', () => {
  const scams = stories.filter((s) => s.kind === 'scam');
  it('covers at least eight kinds of scam', () => expect(scams.length).toBeGreaterThanOrEqual(8));
  it.each(scams)('$id: at most 8 lines of at most 12 words', (story) => {
    const keys = new Set(linesOf(story).filter((l) => !l.note).map((l) => l.k));
    expect(keys.size).toBeLessThanOrEqual(8);
    for (const k of keys) for (const lang of ['hi', 'en'] as const) expect(words(S[k][lang]), `${k}.${lang}`).toBeLessThanOrEqual(12);
  });
  it('names no real company, bank, agency or officer', () => {
    const banned = /\b(CBI|TRAI|RBI|NIA|ED|SBI|HDFC|ICICI|Paytm|PhonePe|GPay|Google|Amazon|Flipkart|WhatsApp|Telegram|FedEx|DHL|Airtel|Jio|BSNL|Aadhaar|UPI|customs department|supreme court)\b|सीबीआई|आधार|पेटीएम|गूगल|व्हाट्सऐप/i;
    for (const [k, pair] of Object.entries(S)) for (const text of Object.values(pair)) expect(text, k).not.toMatch(banned);
  });
  it('has both languages for every line', () => {
    for (const [k, v] of Object.entries(S)) {
      expect(v.hi.length && v.en.length, k as Key).toBeTruthy();
    }
  });
});
