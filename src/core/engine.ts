// The whole game as a pure function: no DOM, clock or sound. The screens, the replay and the bot all use it.
import type { Choice, Ending, Line, Node, PropId, Story } from './types.ts';

export interface State {
  at: string;
  paid: number;
  shared: boolean;
  /** Lines the player has actually seen, in order. */
  heard: Line[];
  over: Ending | null;
}

export type Action =
  | { type: 'heard'; line: Line }
  | { type: 'choose'; i: number }
  | { type: 'idle' }
  /** The countdown ran out. */
  | { type: 'zero' }
  /** The phone rang and nobody picked up. */
  | { type: 'unanswered' }
  /** The red button, or closing the chat. Always allowed. */
  | { type: 'leave' };

export const begin = (): State => ({ at: 'start', paid: 0, shared: false, heard: [], over: null });

export function nodeOf(story: Story, state: State): Node {
  const node = story.nodes[state.at];
  if (!node) throw new Error(`${story.id}: no node ${state.at}`);
  return node;
}

export function step(story: Story, s: State, a: Action): State {
  if (s.over) return s;
  const node = nodeOf(story, s);
  switch (a.type) {
    case 'heard':
      return { ...s, heard: [...s.heard, a.line] };
    case 'leave':
      return { ...s, over: 'left' };
    case 'unanswered':
      return { ...s, over: 'waited' };
    case 'zero':
      return story.nodes.zero ? { ...s, at: 'zero' } : s;
    case 'idle':
      return node.idle ? { ...s, at: node.idle } : { ...s, over: 'waited' };
    case 'choose': {
      const c: Choice | undefined = node.choices[a.i];
      if (!c) return s;
      const next = { ...s, paid: s.paid + (c.pay ?? 0), shared: s.shared || !!c.share };
      return c.end ? { ...next, over: c.end } : { ...next, at: c.to ?? s.at };
    }
  }
}

/** The tricks met in these lines, each with the first words that played it. */
export function tricks(lines: Line[]): Line[] {
  const seen = new Map<PropId, Line>();
  for (const line of lines) if (line.prop && !seen.has(line.prop)) seen.set(line.prop, line);
  return [...seen.values()];
}

export const linesOf = (story: Story): Line[] => Object.values(story.nodes).flatMap((n) => n.lines);
