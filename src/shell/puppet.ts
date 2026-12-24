// One jointed cardboard puppet in many costumes, painted flat. Clearly not a picture of a real person.
// Tricksters are held together with brass pins. Real people are drawn the same way without them.
import type { CostumeId, PropId } from '../core/types.ts';

interface Costume {
  skin: [string, string];
  shirt: string;
  trim: string;
  hair: 'short' | 'plaits' | 'bun' | 'parted' | 'grey';
  hat?: 'police' | 'helmet' | 'delivery';
  moustache?: 'big' | 'thin';
  glasses?: boolean;
  extra?: 'headset' | 'tie' | 'dupatta' | 'garland';
  wall: [string, string];
  kind?: boolean;
  pins?: boolean;
}

const tan: [string, string] = ['#a9673a', '#96582f'];
const wheat: [string, string] = ['#c28a58', '#ac7446'];
const deep: [string, string] = ['#8d5430', '#7a4626'];

export const COSTUMES: Record<CostumeId, Costume> = {
  kadak: { skin: tan, shirt: '#b48a4c', trim: '#8e2f1f', hair: 'short', hat: 'police', moustache: 'big', wall: ['#5d6b4a', '#3f4a35'], pins: true },
  meenu: { skin: wheat, shirt: '#2f6b3a', trim: '#d9b04c', hair: 'plaits', wall: ['#e3b778', '#b97f4a'], kind: true },
  mohan: { skin: deep, shirt: '#b48a4c', trim: '#1f3a52', hair: 'short', hat: 'police', moustache: 'thin', wall: ['#9aa58a', '#6d775c'], kind: true },
  stranger: { skin: tan, shirt: '#5a5348', trim: '#3d382f', hair: 'parted', glasses: true, moustache: 'thin', wall: ['#4a5a6a', '#34404c'], pins: true },
  buyer: { skin: wheat, shirt: '#3f6f8f', trim: '#e8d6ab', hair: 'parted', moustache: 'thin', extra: 'tie', wall: ['#c98f5a', '#9a6436'], pins: true },
  courier: { skin: tan, shirt: '#4f7a4a', trim: '#d9b04c', hair: 'short', hat: 'delivery', wall: ['#8a7a5c', '#665941'], pins: true },
  lineman: { skin: deep, shirt: '#3f5f7f', trim: '#c9672a', hair: 'short', hat: 'helmet', moustache: 'big', wall: ['#3b4350', '#272d36'], pins: true },
  bank: { skin: wheat, shirt: '#1f3a52', trim: '#d9b04c', hair: 'bun', glasses: true, wall: ['#cbb98f', '#a08d63'], kind: true },
  ria: { skin: wheat, shirt: '#8e2f5f', trim: '#e8d6ab', hair: 'bun', extra: 'dupatta', wall: ['#7a8f8a', '#566964'], pins: true },
  guru: { skin: tan, shirt: '#c9672a', trim: '#e8d6ab', hair: 'grey', glasses: true, moustache: 'big', extra: 'garland', wall: ['#6a3f55', '#4a2a3c'], pins: true },
  // Every happy member of the lucky group is the same man again, in another costume.
  happy1: { skin: tan, shirt: '#2f6b6b', trim: '#e8d6ab', hair: 'plaits', glasses: true, moustache: 'big', wall: ['#d8b56a', '#a8854a'], pins: true },
  happy2: { skin: tan, shirt: '#8e2f1f', trim: '#e8d6ab', hair: 'short', hat: 'delivery', moustache: 'big', wall: ['#8fa06a', '#66744a'], pins: true },
  helper: { skin: wheat, shirt: '#4a4f9a', trim: '#e8d6ab', hair: 'parted', extra: 'headset', wall: ['#5a7a8a', '#3f5866'], pins: true },
};

const INK = '#2b2118';
const PIN = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="7" fill="#d9b04c" stroke="#7b5b2c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#7b5b2c"/>`;

const HAIR: Record<Costume['hair'], [string, string]> = {
  // [behind the head, over the forehead]
  short: ['', `<path d="M114 214c-6-72 168-72 162 0l-10-12c-30-20-112-20-142 0Z" fill="${INK}"/>`],
  parted: ['', `<path d="M113 220c-10-84 164-92 164 0l-12-22c-40 6-72-6-90-24-12 24-36 30-52 30Z" fill="${INK}"/>`],
  grey: ['', `<path d="M112 232c-6-40 6-70 20-76l-4 66Zm166 0c6-40-6-70-20-76l4 66Z" fill="#d8d2c4"/>`],
  bun: [`<circle cx="195" cy="132" r="38" fill="${INK}"/>`, `<path d="M112 250c-14-118 180-118 166 0l-10-44c-32-4-60-18-73-40-13 22-41 36-73 40Z" fill="${INK}"/>`],
  plaits: [
    `<g fill="${INK}"><ellipse cx="96" cy="292" rx="18" ry="24"/><ellipse cx="90" cy="332" rx="15" ry="20"/><ellipse cx="86" cy="366" rx="12" ry="17"/><ellipse cx="294" cy="292" rx="18" ry="24"/><ellipse cx="300" cy="332" rx="15" ry="20"/><ellipse cx="304" cy="366" rx="12" ry="17"/></g><g fill="#b3261e"><circle cx="85" cy="385" r="9"/><circle cx="305" cy="385" r="9"/></g>`,
    `<path d="M112 250c-14-118 180-118 166 0l-10-44c-32-4-60-18-73-40-13 22-41 36-73 40Z" fill="${INK}"/>`,
  ],
};

function hat(c: Costume): string {
  if (c.hat === 'police')
    return `<path d="M104 180c-20-70 38-92 91-92s111 22 91 92Z" fill="#b48a4c"/><path d="M104 180c-4-14-3-26 0-34h182c3 8 4 20 0 34Z" fill="${c.trim}"/><path d="M112 178c40-14 126-14 166 0 8 20-4 28-14 26-40-14-98-14-138 0-10 2-22-6-14-26Z" fill="${INK}"/><path d="M195 104l8 15 17 2-12 12 3 17-16-8-16 8 3-17-12-12 17-2Z" fill="#d9b04c"/>`;
  if (c.hat === 'helmet')
    return `<path d="M106 176c0-110 178-110 178 0Z" fill="#e0a021"/><path d="M186 94h18v82h-18Z" fill="#c4871a"/><path d="M92 174h206v16H92Z" fill="#c4871a"/>`;
  if (c.hat === 'delivery')
    return `<path d="M112 176c-4-92 170-92 166 0Z" fill="${c.trim}"/><path d="M112 164c60-14 120-14 190 8l-2 18c-60-18-130-18-188-8Z" fill="#7b5b2c"/>`;
  return '';
}

function extra(c: Costume): string {
  if (c.extra === 'headset')
    return `<path d="M108 250c-10-150 184-150 174 0" fill="none" stroke="${INK}" stroke-width="10"/><rect x="92" y="232" width="32" height="50" rx="12" fill="#b3261e"/><rect x="266" y="232" width="32" height="50" rx="12" fill="#b3261e"/><path d="M108 280c4 40 30 56 62 54" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="174" cy="334" r="10" fill="${INK}"/>`;
  return '';
}

function clothes(c: Costume): string {
  const base = `<path d="M40 540C44 420 96 388 160 376h70c64 12 116 44 120 164Z" fill="${c.shirt}"/><path d="M160 376l35 48 35-48-8-16h-54Z" fill="${c.trim}" opacity=".75"/><path d="M195 424V540" stroke="#00000040" stroke-width="4"/>`;
  const police = c.hat === 'police'
    ? `<path d="M66 424l58-34 14 16-62 38Z" fill="${c.trim}"/><path d="M324 424l-58-34-14 16 62 38Z" fill="${c.trim}"/><rect x="226" y="450" width="62" height="20" rx="2" fill="${INK}"/><path d="M234 460h46" stroke="#e8d6ab" stroke-width="4" stroke-dasharray="9 4"/>`
    : '';
  const tie = c.extra === 'tie' ? `<path d="M186 420h18l10 90-19 24-19-24Z" fill="#8e2f1f"/>` : '';
  const dupatta = c.extra === 'dupatta' ? `<path d="M120 384c10 70 60 110 150 156h-60c-60-40-110-90-120-146Z" fill="#e0a021"/>` : '';
  const garland = c.extra === 'garland'
    ? `<g fill="#e0a021">${[[138, 390], [142, 418], [152, 446], [168, 470], [190, 482], [214, 476], [232, 456], [244, 430], [250, 402]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/><circle cx="${x}" cy="${y}" r="6" fill="#c9672a"/>`).join('')}</g>`
    : '';
  const hi = c.hat === 'helmet' ? `<path d="M96 396l30 144H96l-20-130Zm198 0l-30 144h30l20-130Z" fill="${c.trim}"/>` : '';
  return base + police + tie + dupatta + garland + hi + (c.pins ? PIN(104, 420) + PIN(286, 420) : '');
}

const office = (c: Costume) => `<g class="office"><rect x="-300" y="-300" width="990" height="900" fill="${c.wall[0]}"/><path d="M-300 300H690V600H-300Z" fill="${c.wall[1]}"/><path d="M-300 296H690V303H-300Z" fill="#c9a24a"/>
<g transform="translate(26 96)"><rect width="84" height="150" fill="#6e3b22"/><g fill="#e8d6ab"><rect x="8" y="10" width="13" height="38"/><rect x="24" y="16" width="10" height="32"/><rect x="38" y="8" width="16" height="40"/><rect x="58" y="14" width="12" height="34"/><rect x="9" y="64" width="18" height="34"/><rect x="31" y="58" width="11" height="40"/><rect x="46" y="66" width="24" height="32"/></g><path d="M0 50h84v6H0zM0 100h84v6H0z" fill="#43210f"/></g>
<g transform="translate(286 92)"><rect width="84" height="60" fill="#e8d6ab" stroke="#6e3b22" stroke-width="6"/><path d="M14 20h56M14 31h44M14 42h52" stroke="#6e3b22" stroke-width="4" fill="none"/></g></g>`;

/** `view` crops the drawing: the whole caller by default. `still` is a face that gives nothing away. */
export function puppet(id: CostumeId, view = '0 0 390 520', fit = 'xMidYMid slice', still = false): string {
  const c = COSTUMES[id];
  const [skin, shade] = c.skin;
  const [back, front] = HAIR[c.hair];
  // Whatever makes the costume is what drops off at the end.
  const top = hat(c) || extra(c);
  const glasses = c.glasses
    ? `<g class="${top ? '' : 'cap'}" fill="none" stroke="${INK}" stroke-width="5"><circle cx="163" cy="238" r="26"/><circle cx="227" cy="238" r="26"/><path d="M189 234q6-6 12 0M137 234l-22-6M253 234l22-6"/></g>`
    : '';
  const moustache = c.moustache === 'big'
    ? `<path class="moustache" d="M195 286c-22-10-44 2-66-14 4 26 34 36 66 22 32 14 62 4 66-22-22 16-44 4-66 14Z" fill="${INK}"/>`
    : c.moustache === 'thin' ? `<path class="moustache" d="M195 288c-16-8-34-4-48 8 18-2 32 4 48-2 16 6 30 0 48 2-14-12-32-16-48-8Z" fill="${INK}"/>` : '';
  const arm = c.kind ? '' : `<g class="arm"><path d="M306 540c4-50-2-90-22-120l38-14c26 40 36 84 32 134Z" fill="${c.shirt}" stroke="#00000030" stroke-width="3"/><path d="M284 424c-10-18-14-30-12-46 2-14 40-14 46 2 4 14 6 24 6 36Z" fill="${skin}"/><path d="M279 378c-6-22-10-40-8-54 2-10 16-10 18 0l8 48Z" fill="${skin}"/><path d="M298 384v18M308 384v16" stroke="${shade}" stroke-width="3"/>${c.pins ? PIN(314, 444) : ''}</g>`;
  return `<svg viewBox="${view}" preserveAspectRatio="${fit}" class="puppet${c.kind ? ' kind' : ''}${still ? ' still' : ''}" aria-hidden="true" focusable="false">${office(c)}
<g class="body">${clothes(c)}<g class="head">${back}<path d="M165 322h60v54c-16 18-44 18-60 0Z" fill="${shade}"/>
<g class="face"><ellipse cx="112" cy="252" rx="14" ry="22" fill="${shade}"/><ellipse cx="278" cy="252" rx="14" ry="22" fill="${shade}"/>
<path d="M116 190c0-58 158-58 158 0v78c0 54-40 92-79 92s-79-38-79-92Z" fill="${skin}"/>${front}
<g class="eyes"><ellipse cx="163" cy="238" rx="19" ry="14" fill="#fbf1d8"/><ellipse cx="227" cy="238" rx="19" ry="14" fill="#fbf1d8"/><circle cx="163" cy="239" r="8" fill="${INK}"/><circle cx="227" cy="239" r="8" fill="${INK}"/><path class="lid" d="M142 238a21 16 0 0 1 42 0ZM206 238a21 16 0 0 1 42 0Z" fill="${shade}"/></g>
<path class="brow left" d="M136 220l50 8-2-13-46-8Z" fill="${INK}"/><path class="brow right" d="M254 220l-50 8 2-13 46-8Z" fill="${INK}"/>
<path d="M195 236l-15 42q15 10 30 0Z" fill="${shade}"/>
<g class="mouth"><ellipse cx="195" cy="314" rx="30" ry="20" fill="#43130c"/><path d="M171 304q24-9 48 0v7h-48Z" fill="#fbf1d8"/><ellipse cx="195" cy="327" rx="16" ry="7" fill="#b5402a"/></g>
<path class="sheepish" d="M172 316q23 13 46 0" stroke="#43130c" stroke-width="6" stroke-linecap="round" fill="none"/>
<path class="flat" d="M175 313q20 7 40 0" stroke="#43130c" stroke-width="6" stroke-linecap="round" fill="none"/>
<path class="smile" d="M168 310q27 30 54 0Z" fill="#fbf1d8" stroke="#43130c" stroke-width="5" stroke-linejoin="round"/>
${moustache}${glasses}</g>${top ? `<g class="cap">${top}</g>` : ''}</g>${arm}</g></svg>`;
}

/** Head and shoulders, for the ringing screen, chats and message cards. */
export const bust = (id: CostumeId, still = false) => puppet(id, '70 70 250 310', 'xMidYMid slice', still);

/** A number nobody has saved has no face yet. */
export const NOBODY = '<svg viewBox="0 0 80 80" class="puppet" aria-hidden="true" focusable="false"><rect width="80" height="80" fill="#7d7466"/><circle cx="40" cy="31" r="15" fill="#f6ead0"/><path d="M11 80c0-42 58-42 58 0Z" fill="#f6ead0"/></svg>';
/** How a caller looks before they have said anything: the same for the honest and the rest. */
export const face = (s: { costume: CostumeId; unsaved?: boolean }, still = true) => (s.unsaved ? NOBODY : bust(s.costume, still));

/** A code to "scan" that no camera could read: scattered squares, and his moustache in the middle. */
export function fakeCode(): string {
  const corner = (x: number, y: number) => `<path d="M${x} ${y}h7v7h-7zm1 1v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
  let squares = '';
  for (let y = 0; y < 25; y++)
    for (let x = 0; x < 25; x++) {
      const inCorner = (x < 8 && (y < 8 || y > 16)) || (x > 16 && y < 8);
      const inMiddle = x > 4 && x < 20 && y > 8 && y < 16;
      if (!inCorner && !inMiddle && (x * x * 3 + y * 7 + x * y * 5) % 11 < 5) squares += `M${x} ${y}h1v1h-1z`;
    }
  return `<svg viewBox="-2 -2 29 29" aria-hidden="true" focusable="false"><rect x="-2" y="-2" width="29" height="29" fill="#fff"/><g fill="${INK}"><path d="${squares}"/>${corner(0, 0)}${corner(18, 0)}${corner(0, 18)}<path d="M12.5 11.4c-1.6-.8-3.2.1-4.8-1 .3 1.900 2.5 2.600 4.8 1.600 2.300 1 4.500.3 4.800-1.600-1.600 1.100-3.200.2-4.800 1Z" transform="translate(12.5 11.8) scale(1.5) translate(-12.5 -11.8)"/></g></svg>`;
}

const box = (body: string) => `<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">${body}</svg>`;
export const PROP_ART: Record<PropId, string> = {
  cap: box('<path d="M10 42C4 14 24 8 40 8s36 6 30 34Z" fill="#b48a4c"/><path d="M10 44c-2-6-2-10 0-14h60c2 4 2 8 0 14Z" fill="#8e2f1f"/><path d="M12 43c16-6 40-6 56 0 4 9-1 14-6 12-14-6-30-6-44 0-5 2-10-3-6-12Z" fill="#2b2118"/><circle cx="40" cy="20" r="6" fill="#d9b04c"/>'),
  clock: box('<path d="M18 14l-8 12M62 14l8 12M24 66l-6 8M56 66l6 8" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="42" r="28" fill="#b5402a"/><circle cx="40" cy="42" r="21" fill="#fbf1d8"/><path d="M40 42V28M40 42l10 6" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/>'),
  lock: box('<path d="M24 38V26a16 16 0 0 1 32 0v12" fill="none" stroke="#5a5348" stroke-width="8"/><rect x="14" y="36" width="52" height="36" rx="5" fill="#d9b04c"/><circle cx="40" cy="51" r="6" fill="#2b2118"/><path d="M40 52v11" stroke="#2b2118" stroke-width="5"/>'),
  sweet: box('<path d="M14 30L2 20v40l12-10Zm52 0l12-10v40L66 50Z" fill="#d9b04c"/><ellipse cx="40" cy="40" rx="28" ry="22" fill="#b5402a"/><path d="M26 22c10 12 10 24 0 36M42 18c10 14 10 30 0 44" stroke="#fbf1d8" stroke-width="5" fill="none"/>'),
  key: box('<circle cx="24" cy="40" r="17" fill="none" stroke="#8a6a24" stroke-width="11"/><path d="M40 40h34M62 40v18M74 40v13" stroke="#8a6a24" stroke-width="10"/>'),
};
