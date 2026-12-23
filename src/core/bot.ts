// A player that tries everything. It reports, for each story, every way it can end.
import { begin, nodeOf, step, type Action, type State } from './engine.ts';
import type { Ending, Story } from './types.ts';

export interface Report {
  id: string;
  kind: string;
  states: number;
  nodes: number;
  unreached: string[];
  endings: Ending[];
  /** Choices on the longest path that never visits the same node twice. */
  longestPath: number;
  /** States from which doing nothing never finishes. Must be empty. */
  stuck: string[];
  /** States where doing nothing sends money. Must be empty. */
  idleCosts: string[];
}

export function actions(story: Story, s: State): Action[] {
  const node = nodeOf(story, s);
  return [
    ...node.choices.map((_, i): Action => ({ type: 'choose', i })),
    { type: 'idle' },
    { type: 'leave' },
    // Any call that rings can be left to ring out.
    ...(node.screen === 'ringing' || (s.at === 'start' && (story.channel === 'call' || story.channel === 'video')) ? [{ type: 'unanswered' } as const] : []),
    ...(node.lines.some((l) => l.timer) || s.heard.some((l) => l.timer) ? [{ type: 'zero' } as const] : []),
  ];
}

// Money is only a yes or no here, so that paying again and again is one state.
const key = (s: State) => `${s.at}:${s.paid > 0}:${s.shared}:${s.over ?? ''}`;

export function explore(story: Story): Report {
  const start = begin();
  const seen = new Map<string, State>([[key(start), start]]);
  const queue = [start];
  const endings = new Set<Ending>();
  const reached = new Set<string>(['start']);
  const stuck: string[] = [];
  const idleCosts: string[] = [];
  while (queue.length) {
    const s = queue.shift()!;
    if (s.over) {
      endings.add(s.over);
      continue;
    }
    reached.add(s.at);
    let quiet = s;
    for (let n = 0; n <= Object.keys(story.nodes).length && !quiet.over; n++) quiet = step(story, quiet, { type: 'idle' });
    if (!quiet.over) stuck.push(key(s));
    if (quiet.paid !== s.paid || quiet.shared !== s.shared) idleCosts.push(key(s));
    for (const a of actions(story, s)) {
      let next = step(story, s, a);
      if (a.type === 'zero') next = { ...next, heard: [] };
      if (!seen.has(key(next))) {
        seen.set(key(next), next);
        queue.push(next);
      }
    }
  }
  const depth = (id: string, visited: Set<string>): number => {
    const node = story.nodes[id]!;
    let best = 0;
    for (const c of node.choices) {
      const d = c.to && !visited.has(c.to) ? depth(c.to, new Set([...visited, c.to])) : 0;
      best = Math.max(best, 1 + d);
    }
    if (node.idle && !visited.has(node.idle)) best = Math.max(best, depth(node.idle, new Set([...visited, node.idle])));
    return best;
  };
  return {
    id: story.id,
    kind: story.kind,
    states: seen.size,
    nodes: Object.keys(story.nodes).length,
    unreached: Object.keys(story.nodes).filter((n) => !reached.has(n)),
    endings: [...endings].sort(),
    longestPath: depth('start', new Set(['start'])),
    stuck,
    idleCosts,
  };
}
