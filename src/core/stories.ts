// The twelve stories (and the warm-up) as data. Scammers: at most 8 lines a story, 12 words a line.
import type { Story } from './types.ts';

export const meenu: Story = {
  id: 'meenu', kind: 'genuine', channel: 'call', who: 'nMeenu', costume: 'meenu', habit: 'hReal',
  signs: ['gNoFee', 'gNoHurry'],
  nodes: {
    start: { lines: [{ k: 'meenu1' }, { k: 'meenu2' }], choices: [{ k: 'meenuReply', to: 'bye' }] },
    bye: { lines: [{ k: 'meenu3' }], choices: [] },
  },
};

const kadak: Story = {
  id: 'kadak', kind: 'scam', channel: 'video', who: 'nKadak', costume: 'kadak', habit: 'hArrest',
  nodes: {
    start: {
      lines: [{ k: 'k1', prop: 'cap', power: 0.35 }, { k: 'k2', prop: 'cap', power: 0.5 }],
      choices: [{ k: 'cWhatCase', to: 'question' }, { k: 'cAskHome', to: 'secret' }],
      idle: 'secret',
    },
    question: {
      lines: [{ k: 'k3', prop: 'cap', power: 0.65 }],
      choices: [{ k: 'cAskHome', to: 'secret' }],
      idle: 'secret',
    },
    secret: {
      lines: [{ k: 'k4', prop: 'lock', power: 0.75 }, { k: 'k5', prop: 'clock', power: 0.9, timer: true }],
      choices: [{ k: 'cPay50', to: 'more', pay: 50000 }, { k: 'cTime', to: 'loud' }],
      idle: 'loud',
    },
    loud: {
      lines: [{ k: 'k6', prop: 'lock', power: 1 }],
      choices: [{ k: 'cPay50', to: 'more', pay: 50000 }],
      idle: 'zero',
    },
    more: { lines: [{ k: 'k7', prop: 'clock', power: 1, timer: true }], choices: [], idle: 'loud' },
    // The countdown reaches zero and nothing happens: there was never anything behind it.
    zero: { lines: [{ k: 'k8', prop: 'clock', power: 0.6, timer: true }], choices: [{ k: 'cNothing', end: 'waited' }] },
  },
};

const mohan: Story = {
  id: 'mohan', kind: 'genuine', channel: 'call', who: 'nMohan', costume: 'mohan', habit: 'hReal', family: 'fMohan',
  signs: ['gNoFee', 'gNoHurry', 'gCome', 'gCallBack'],
  nodes: {
    start: {
      lines: [{ k: 'm1' }, { k: 'm2' }],
      choices: [{ k: 'cYesTime', to: 'tell' }, { k: 'cWhoAreYou', to: 'ring' }, { k: 'cAskFamily', end: 'asked' }],
    },
    tell: {
      lines: [{ k: 'm3' }, { k: 'm4' }, { k: 'm5' }],
      choices: [{ k: 'cOkCome', end: 'trusted' }, { k: 'cWhoAreYou', to: 'ring' }],
    },
    ring: { lines: [{ k: 'm6' }], choices: [{ k: 'cOkCome', end: 'checked' }] },
  },
};

// 4 and 5 open with the same words and the same choices. Only checking tells them apart.
const newOpening = {
  lines: [{ k: 'g1' as const }, { k: 'g2' as const }],
};

const fakeNumber: Story = {
  id: 'newnumber', kind: 'scam', channel: 'chat', who: 'nNewNo', costume: 'stranger', unsaved: true, habit: 'hNumber', family: 'fNewNo',
  nodes: {
    start: {
      ...newOpening,
      choices: [{ k: 'cWhatHappened', to: 'ask' }, { k: 'cOldNumber', to: 'old' }, { k: 'cAskFamily', end: 'asked' }],
    },
    ask: {
      lines: [{ k: 's4a', prop: 'clock' }, { k: 's4b', prop: 'lock' }],
      choices: [{ k: 'cPay8', to: 'payit' }, { k: 'cOldNumber', to: 'old' }, { k: 'cAskFamily', end: 'asked' }],
    },
    payit: { screen: 'pay', lines: [], choices: [{ k: 'payGo', to: 'more', pay: 8000 }, { k: 'back', to: 'ask2' }] },
    ask2: { lines: [], choices: [{ k: 'cOldNumber', to: 'old' }, { k: 'cAskFamily', end: 'asked' }] },
    more: {
      lines: [{ k: 's4c', prop: 'clock' }],
      choices: [{ k: 'cPay5', to: 'more2', pay: 5000 }, { k: 'cOldNumber', to: 'old' }],
    },
    more2: { lines: [], choices: [{ k: 'cOldNumber', to: 'old' }] },
    old: { lines: [{ k: 'oldSame', note: true }], choices: [{ k: 'done', end: 'checked' }] },
  },
};

const realNumber: Story = {
  id: 'meenunew', kind: 'genuine', channel: 'chat', who: 'nNewNo', costume: 'meenu', unsaved: true, habit: 'hNumber', family: 'fMeenuNew',
  signs: ['gNoFee', 'gNoHurry', 'gNoSecret', 'gCallBack'],
  nodes: {
    start: {
      ...newOpening,
      choices: [{ k: 'cWhatHappened', to: 'ask' }, { k: 'cOldNumber', to: 'old' }, { k: 'cAskFamily', end: 'asked' }],
    },
    ask: {
      lines: [{ k: 's5a' }],
      choices: [{ k: 'cSaveNumber', end: 'trusted' }, { k: 'cOldNumber', to: 'old' }],
    },
    old: { lines: [{ k: 'oldChanged', note: true }, { k: 's5b' }], choices: [{ k: 'cSaveNumber', end: 'checked' }] },
  },
};

const scan: Story = {
  id: 'scan', kind: 'scam', channel: 'chat', who: 'nBuyer', costume: 'buyer', habit: 'hPin', family: 'fScan',
  nodes: {
    start: {
      lines: [{ k: 'q1', prop: 'sweet' }, { k: 'q2', prop: 'key', art: 'qr' }],
      choices: [{ k: 'cScan', to: 'payit' }, { k: 'cWhyScan', to: 'why' }, { k: 'cAskFamily', end: 'asked' }],
    },
    why: { lines: [{ k: 'q4', prop: 'key' }], choices: [{ k: 'cScan', to: 'payit' }, { k: 'cAskFamily', end: 'asked' }] },
    payit: { screen: 'pay', lines: [], choices: [{ k: 'payGo', to: 'more', pay: 3000 }, { k: 'back', to: 'back' }] },
    back: { lines: [], choices: [{ k: 'cAskFamily', end: 'asked' }] },
    more: { lines: [{ k: 'q3', prop: 'sweet' }], choices: [{ k: 'cScan', to: 'payit' }, { k: 'cAskFamily', end: 'asked' }] },
  },
};

const parcel: Story = {
  id: 'parcel', kind: 'scam', channel: 'sms', who: 'nParcel', costume: 'courier', habit: 'hLink', family: 'fParcel',
  nodes: {
    start: {
      lines: [{ k: 'p1', prop: 'clock' }, { k: 'p2', prop: 'clock' }],
      choices: [{ k: 'cOpenLink', to: 'page' }, { k: 'cAskFamily', end: 'asked' }],
    },
    page: {
      screen: 'page',
      lines: [{ k: 'p1', prop: 'sweet' }],
      choices: [{ k: 'cPay25', to: 'customs', pay: 25 }, { k: 'cAskFamily', end: 'asked' }],
    },
    customs: {
      screen: 'page',
      lines: [{ k: 'p3', prop: 'clock' }],
      choices: [{ k: 'cPay4900', to: 'after', pay: 4900 }, { k: 'cAskFamily', end: 'asked' }],
    },
    after: { screen: 'page', lines: [{ k: 'p2', prop: 'clock' }], choices: [{ k: 'cAskFamily', end: 'asked' }] },
  },
};

const power: Story = {
  id: 'power', kind: 'scam', channel: 'sms', who: 'nPower', onCall: 'nLineman', costume: 'lineman', habit: 'hCall',
  nodes: {
    start: {
      lines: [{ k: 'e1', prop: 'clock' }, { k: 'e2', prop: 'clock' }],
      choices: [{ k: 'cRingBack', to: 'call' }, { k: 'cCheckBill', to: 'bill' }, { k: 'cIgnore', to: 'ringing' }],
    },
    // He rings you. Letting it ring is a whole answer.
    ringing: { screen: 'ringing', lines: [], choices: [{ k: 'answer', to: 'call' }, { k: 'letRing', end: 'waited' }] },
    call: {
      screen: 'call',
      lines: [{ k: 'e3', prop: 'cap', power: 0.6 }, { k: 'e4', prop: 'clock', power: 0.85 }],
      choices: [{ k: 'cPay10', to: 'more', pay: 10 }, { k: 'cCheckBill', to: 'bill' }],
    },
    more: { screen: 'call', lines: [{ k: 'e5', prop: 'clock', power: 1 }], choices: [{ k: 'cPay2000', to: 'after', pay: 2000 }, { k: 'cCheckBill', to: 'bill' }] },
    after: { screen: 'call', lines: [], choices: [{ k: 'cCheckBill', to: 'bill' }] },
    bill: { screen: 'bill', lines: [{ k: 'billOk', note: true }], choices: [{ k: 'done', end: 'checked' }] },
  },
};

const bank: Story = {
  id: 'bank', kind: 'genuine', channel: 'call', who: 'nBank', costume: 'bank', habit: 'hCall', family: 'fBank',
  signs: ['gNoCode', 'gNoFee', 'gNoHurry', 'gCallBack'],
  nodes: {
    start: {
      lines: [{ k: 'b1' }, { k: 'b2' }, { k: 'b3' }],
      choices: [{ k: 'cNoIDidNot', to: 'card' }, { k: 'cRingCard', end: 'checked' }, { k: 'cAskFamily', end: 'asked' }],
    },
    card: { lines: [{ k: 'b4' }], choices: [{ k: 'cRingCard', end: 'checked' }, { k: 'cBlockOk', end: 'trusted' }] },
  },
};

const job: Story = {
  id: 'job', kind: 'scam', channel: 'chat', who: 'nJob', costume: 'ria', habit: 'hEarn', family: 'fJob',
  nodes: {
    start: {
      lines: [{ k: 'j1', prop: 'sweet' }],
      choices: [{ k: 'cTryJob', to: 'paid150' }, { k: 'cWhoIsThis', to: 'who' }, { k: 'cAskFamily', end: 'asked' }],
    },
    who: { lines: [{ k: 'j5', prop: 'sweet' }], choices: [{ k: 'cTryJob', to: 'paid150' }, { k: 'cAskFamily', end: 'asked' }] },
    paid150: {
      lines: [{ k: 'j2', prop: 'sweet' }, { k: 'got150', note: true }, { k: 'j3', prop: 'sweet' }],
      choices: [{ k: 'cDeposit', to: 'more', pay: 2000 }, { k: 'cAskFamily', end: 'asked' }],
    },
    more: { lines: [{ k: 'j4', prop: 'clock' }], choices: [{ k: 'cPay6000', to: 'after', pay: 6000 }, { k: 'cAskFamily', end: 'asked' }] },
    after: { lines: [], choices: [{ k: 'cAskFamily', end: 'asked' }] },
  },
};

const group: Story = {
  id: 'group', kind: 'scam', channel: 'group', who: 'nGroup', costume: 'guru', habit: 'hEarn', family: 'fGroup',
  nodes: {
    start: {
      lines: [
        { k: 'v1', prop: 'sweet', from: 'guru' },
        { k: 'v2', prop: 'sweet', from: 'happy1' },
        { k: 'v3', prop: 'sweet', from: 'happy2' },
        { k: 'v4', prop: 'clock', from: 'guru' },
      ],
      choices: [{ k: 'cInvest', to: 'payit' }, { k: 'cAskProof', to: 'proof' }, { k: 'cAskFamily', end: 'asked' }],
    },
    proof: { lines: [{ k: 'v5', prop: 'clock', from: 'guru' }], choices: [{ k: 'cInvest', to: 'payit' }, { k: 'cAskFamily', end: 'asked' }] },
    payit: { screen: 'pay', lines: [], choices: [{ k: 'payGo', to: 'more', pay: 10000 }, { k: 'back', to: 'back' }] },
    back: { lines: [], choices: [{ k: 'cAskFamily', end: 'asked' }] },
    more: { lines: [{ k: 'v5', prop: 'clock', from: 'guru' }], choices: [{ k: 'cPay20000', to: 'after', pay: 20000 }, { k: 'cAskFamily', end: 'asked' }] },
    after: { lines: [], choices: [{ k: 'cAskFamily', end: 'asked' }] },
  },
};

const share: Story = {
  id: 'share', kind: 'scam', channel: 'call', who: 'nHelper', costume: 'helper', habit: 'hShare', family: 'fShare',
  nodes: {
    start: {
      lines: [{ k: 'h1', prop: 'cap', power: 0.45 }, { k: 'h2', prop: 'key', power: 0.65 }],
      choices: [{ k: 'cShare', to: 'screen' }, { k: 'cRingBank', end: 'checked' }, { k: 'cAskFamily', end: 'asked' }],
    },
    screen: {
      screen: 'share',
      lines: [{ k: 'h3', prop: 'key', power: 0.8 }],
      choices: [{ k: 'cReadCode', to: 'more', share: true }, { k: 'cRingBank', end: 'checked' }],
      idle: 'wait',
    },
    wait: { screen: 'share', lines: [{ k: 'h4', prop: 'lock', power: 0.9 }], choices: [{ k: 'cRingBank', end: 'checked' }] },
    more: { screen: 'share', lines: [{ k: 'h5', prop: 'clock', power: 1 }], choices: [{ k: 'cRingBank', end: 'checked' }] },
  },
};

/** In the order the pretend phone delivers them. The first is the one everybody plays. */
// The two new-number stories are kept apart: side by side, the order would give the second one away.
export const stories: Story[] = [kadak, mohan, fakeNumber, scan, parcel, realNumber, power, bank, job, group, share];
export const allStories: Story[] = [meenu, ...stories];
