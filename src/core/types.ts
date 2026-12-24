import type { Key } from '../strings.ts';

export type PropId = 'cap' | 'clock' | 'lock' | 'sweet' | 'key';
export type Channel = 'video' | 'call' | 'chat' | 'group' | 'sms';
export type Screen = 'call' | 'pay' | 'page' | 'share' | 'ringing' | 'bill';
export type CostumeId =
  | 'meenu' | 'kadak' | 'mohan' | 'stranger' | 'buyer' | 'courier' | 'lineman'
  | 'bank' | 'ria' | 'guru' | 'happy1' | 'happy2' | 'helper';
/** How a visit to a story can finish. There is no failing end. */
export type Ending = 'left' | 'waited' | 'asked' | 'checked' | 'trusted';

export interface Line {
  k: Key;
  /** Which trick this line plays. Only scammers have one. */
  prop?: PropId;
  /** 0 to 1: how hard he is pushing. Drives the puppet, the voice and the heartbeat. */
  power?: number;
  /** A narrator's line (what you find out), not somebody speaking to you. */
  note?: boolean;
  /** Who speaks, when it is not the story's caller (group chats). */
  from?: CostumeId;
  /** A picture sent along with the words. */
  art?: 'qr';
  /** Starts the countdown. */
  timer?: boolean;
}

export interface Choice {
  k: Key;
  to?: string;
  end?: Ending;
  /** Pretend rupees this choice sends. */
  pay?: number;
  /** The player gave away a code. */
  share?: boolean;
}

export interface Node {
  screen?: Screen;
  lines: Line[];
  choices: Choice[];
  /** Where doing nothing leads. Without it, doing nothing ends the story as 'waited'. */
  idle?: string;
}

export interface Story {
  id: string;
  kind: 'scam' | 'genuine';
  channel: Channel;
  who: Key;
  /** The name on the call itself, when a message brought you there under another one. */
  onCall?: Key;
  costume: CostumeId;
  /** A number with no saved name: no face is shown until the story is over. */
  unsaved?: boolean;
  /** The one habit this story teaches. */
  habit: Key;
  /** What Meenu says when they ask someone at home. */
  family?: Key;
  /** For genuine callers: how one could tell. */
  signs?: Key[];
  nodes: Record<string, Node> & { start: Node };
}
