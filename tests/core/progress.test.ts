import { describe, expect, it } from 'vitest';
import { finish, fresh, load, save, type Store } from '../../src/core/progress.ts';

const memory = (first?: string): Store => {
  let value = first ?? null;
  return { getItem: () => value, setItem: (_, v) => void (value = v), removeItem: () => void (value = null) };
};

describe('progress', () => {
  it('survives a round trip', () => {
    const store = memory();
    save(store, finish({ ...fresh(), lang: 'hi' }, 'kadak', ['clock', 'cap']));
    expect(load(store)).toEqual({ lang: 'hi', gentle: false, voice: true, seen: ['kadak'], props: ['cap', 'clock'] });
  });
  it.each(['{', '7', 'null', '{"seen":5,"props":["x"],"lang":"fr"}'])('shrugs off a broken record: %s', (raw) => {
    expect(load(memory(raw))).toEqual(fresh());
  });
  it('plays on when storage throws', () => {
    const locked: Store = {
      getItem: () => { throw new Error('locked'); },
      setItem: () => { throw new Error('full'); },
      removeItem: () => {},
    };
    expect(load(locked)).toEqual(fresh());
    expect(() => save(locked, fresh())).not.toThrow();
  });
});
