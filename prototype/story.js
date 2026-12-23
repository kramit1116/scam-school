// The story as plain data and a pure step function: no DOM, no clock, no sound.
export const story = {
  start: 'case',
  nodes: {
    case: {
      lines: [
        { p: 'cap', power: 0.35, en: 'POLICE! Stay where you are!', hi: 'पुलिस! जहाँ हैं वहीं रहिए!' },
        { p: 'cap', power: 0.5, en: 'There is a case in your name. A very big case!', hi: 'आपके नाम पर केस है। बहुत बड़ा केस!' },
      ],
      choices: [
        { en: '“What case?”', hi: '“कैसा केस?”', to: 'question' },
        { en: '“I will ask at home”', hi: '“पहले घर में पूछ लूँ”', to: 'secret' },
      ],
      idle: 'secret',
    },
    question: {
      lines: [{ p: 'cap', power: 0.65, en: 'I ask the questions here! LOOK AT ME!', hi: 'सवाल मैं पूछूँगा! इधर देखिए!' }],
      choices: [{ en: '“I will ask at home”', hi: '“पहले घर में पूछ लूँ”', to: 'secret' }],
      idle: 'secret',
    },
    secret: {
      lines: [
        { p: 'lock', power: 0.75, en: 'NO! Tell no one! Shut the door!', hi: 'नहीं! किसी को मत बताना! दरवाज़ा बंद करो!' },
        { p: 'clock', power: 0.9, timer: true, en: 'Pay now, or you are ARRESTED!', hi: 'अभी पैसे भरो, नहीं तो गिरफ़्तार!' },
      ],
      choices: [
        { en: 'Pay ₹50,000 (pretend)', hi: '₹50,000 भेजें (नकली)', to: 'more', pay: true },
        { en: '“Please, give me time”', hi: '“थोड़ा समय दीजिए”', to: 'loud' },
      ],
      idle: 'loud',
    },
    loud: {
      lines: [
        { p: 'clock', power: 1, en: 'No time! Time is finishing! PAY!', hi: 'समय नहीं है! समय ख़त्म हो रहा है! पैसे भरो!' },
        { p: 'lock', power: 1, en: 'Do NOT cut this call!', hi: 'फ़ोन मत काटना!' },
      ],
      choices: [{ en: 'Pay ₹50,000 (pretend)', hi: '₹50,000 भेजें (नकली)', to: 'more', pay: true }],
      idle: 'loud',
    },
    more: {
      lines: [{ p: 'clock', power: 1, timer: true, en: 'Not enough! Send MORE! Quickly!', hi: 'इतने से क्या होगा! और भेजो! जल्दी!' }],
      choices: [],
      idle: 'loud',
    },
    // The countdown reaches zero and nothing happens: there was never anything behind it.
    zero: {
      lines: [{ p: 'clock', power: 0.6, timer: true, en: 'Er… one LAST chance! Another minute!', hi: 'अं… आख़िरी मौक़ा! एक मिनट और!' }],
      choices: [{ en: '“Nothing happened?”', hi: '“कुछ हुआ तो नहीं?”', to: 'loud' }],
      idle: 'loud',
    },
  },
};

export const begin = () => ({ at: story.start, paid: 0, heard: [], over: false });

export function step(s, a) {
  if (s.over) return s;
  const node = story.nodes[s.at];
  if (a.type === 'heard') return { ...s, heard: [...s.heard, node.lines[a.i]] };
  if (a.type === 'hangup') return { ...s, over: true };
  if (a.type === 'zero') return { ...s, at: 'zero' };
  if (a.type === 'idle') return { ...s, at: node.idle };
  if (a.type === 'choose') {
    const c = node.choices[a.i];
    return { ...s, at: c.to, paid: s.paid + (c.pay ? 50000 : 0) };
  }
  return s;
}
