// The one small record kept on the phone. No names, numbers or dates.
import type { Lang } from '../strings.ts';
import type { PropId } from './types.ts';

export interface Progress {
  lang: Lang | null;
  gentle: boolean;
  /** False once they said they could not hear the phone's voice: then it is not relied on. */
  voice: boolean;
  seen: string[];
  props: PropId[];
}

export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const KEY = 'bahurupiya';
export const PROPS: PropId[] = ['cap', 'clock', 'lock', 'sweet', 'key'];
export const fresh = (): Progress => ({ lang: null, gentle: false, voice: true, seen: [], props: [] });

export function load(store: Store | undefined): Progress {
  try {
    const raw = JSON.parse(store?.getItem(KEY) ?? 'null') as Partial<Progress> | null;
    if (!raw || typeof raw !== 'object') return fresh();
    return {
      lang: raw.lang === 'hi' || raw.lang === 'en' ? raw.lang : null,
      gentle: raw.gentle === true,
      voice: raw.voice !== false,
      seen: Array.isArray(raw.seen) ? raw.seen.filter((s) => typeof s === 'string') : [],
      props: PROPS.filter((p) => Array.isArray(raw.props) && raw.props.includes(p)),
    };
  } catch {
    return fresh();
  }
}

/** A full or locked-down storage must never stop the game. */
export function save(store: Store | undefined, p: Progress): void {
  try {
    store?.setItem(KEY, JSON.stringify(p));
  } catch {
    /* play on without remembering */
  }
}

export function forget(store: Store | undefined): void {
  try {
    store?.removeItem(KEY);
  } catch {
    /* nothing to erase */
  }
}

export function finish(p: Progress, id: string, props: PropId[]): Progress {
  return {
    ...p,
    seen: p.seen.includes(id) ? p.seen : [...p.seen, id],
    props: PROPS.filter((x) => p.props.includes(x) || props.includes(x)),
  };
}
