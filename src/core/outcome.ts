// What the player is told at the end. Refusing, ignoring and checking are never wrong.
import type { Key } from '../strings.ts';
import type { State } from './engine.ts';
import type { Story } from './types.ts';

export interface Outcome {
  title: Key;
  under: Key;
  /** Offer the pretend 1930 call: money or a code went to the scammer. */
  dial: boolean;
}

export function outcome(story: Story, s: State): Outcome {
  const end = s.over ?? 'left';
  if (story.kind === 'genuine') {
    if (end === 'checked') return { title: 'eRealChecked', under: 'uRealChecked', dial: false };
    if (end === 'trusted') return { title: 'eRealTrusted', under: 'uRealTrusted', dial: false };
    return { title: 'eRealLeft', under: 'uRealLeft', dial: false };
  }
  if (s.paid > 0 || s.shared) return { title: 'ePaid', under: 'uPaid', dial: true };
  const calls = story.channel === 'video' || story.channel === 'call';
  const title: Key =
    end === 'checked' ? 'eChecked'
    : end === 'asked' ? 'eAsked'
    : end === 'waited' ? 'eWaited'
    : calls ? 'eHardest' : 'eLeft';
  return { title, under: story.channel === 'video' ? 'uScamCall' : 'uScam', dial: false };
}
