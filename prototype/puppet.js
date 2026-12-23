// A jointed cardboard puppet, painted flat, held together with brass pins. Clearly not a photo of a person.
export const PUPPET = `
<svg viewBox="0 0 390 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="puppet">
  <g class="office">
    <rect x="-300" y="-300" width="990" height="900" fill="#5d6b4a"/>
    <path d="M-300 300H690V600H-300Z" fill="#3f4a35"/><path d="M-300 296H690V303H-300Z" fill="#c9a24a"/>
    <g transform="translate(26 96)"><rect width="84" height="150" fill="#6e3b22"/>
      <g fill="#e8d6ab"><rect x="8" y="10" width="13" height="38"/><rect x="24" y="16" width="10" height="32"/><rect x="38" y="8" width="16" height="40"/><rect x="58" y="14" width="12" height="34"/><rect x="9" y="64" width="18" height="34"/><rect x="31" y="58" width="11" height="40"/><rect x="46" y="66" width="24" height="32"/></g>
      <g fill="#b5402a"><rect x="8" y="22" width="13" height="7"/><rect x="38" y="20" width="16" height="7"/><rect x="31" y="70" width="11" height="7"/></g>
      <path d="M0 50h84v6H0zM0 100h84v6H0z" fill="#43210f"/></g>
    <g transform="translate(286 92)"><rect width="84" height="60" fill="#e8d6ab" stroke="#6e3b22" stroke-width="6"/><path d="M14 20h56M14 31h44M14 42h52" stroke="#6e3b22" stroke-width="4" fill="none"/></g>
    <path d="M42 270l-9 34M350 170l12 40-18 32" stroke="#4b573b" stroke-width="3" fill="none"/>
  </g>
  <g class="body">
    <path d="M40 540C44 420 96 388 160 376h70c64 12 116 44 120 164Z" fill="#b48a4c"/>
    <path d="M160 376l35 48 35-48-8-16h-54Z" fill="#94703a"/><path d="M195 424V540" stroke="#7b5b2c" stroke-width="4"/>
    <path d="M66 424l58-34 14 16-62 38Z" fill="#8e2f1f"/><path d="M324 424l-58-34-14 16 62 38Z" fill="#8e2f1f"/>
    <g fill="#d9b04c"><circle cx="195" cy="446" r="5"/><circle cx="195" cy="486" r="5"/><circle cx="98" cy="413" r="5"/><circle cx="292" cy="413" r="5"/></g>
    <rect x="226" y="450" width="62" height="20" rx="2" fill="#2b2118"/><path d="M234 460h46" stroke="#e8d6ab" stroke-width="4" stroke-dasharray="9 4"/>
    <g class="head">
      <path d="M165 322h60v54c-16 18-44 18-60 0Z" fill="#8a4f2c"/>
      <g class="face">
        <ellipse cx="112" cy="252" rx="14" ry="22" fill="#96582f"/><ellipse cx="278" cy="252" rx="14" ry="22" fill="#96582f"/>
        <path d="M116 190c0-58 158-58 158 0v78c0 54-40 92-79 92s-79-38-79-92Z" fill="#a9673a"/>
        <path class="hair" d="M114 214c-6-72 168-72 162 0l-10-12c-30-20-112-20-142 0Z" fill="#2b2118"/>
        <g class="eyes"><ellipse cx="163" cy="238" rx="19" ry="14" fill="#fbf1d8"/><ellipse cx="227" cy="238" rx="19" ry="14" fill="#fbf1d8"/>
          <circle class="iris" cx="163" cy="239" r="8" fill="#2b2118"/><circle class="iris" cx="227" cy="239" r="8" fill="#2b2118"/>
          <path class="lid" d="M142 238a21 16 0 0 1 42 0ZM206 238a21 16 0 0 1 42 0Z" fill="#96582f"/></g>
        <path class="brow left" d="M136 220l50 8-2-13-46-8Z" fill="#2b2118"/><path class="brow right" d="M254 220l-50 8 2-13 46-8Z" fill="#2b2118"/>
        <path d="M195 236l-15 42q15 10 30 0Z" fill="#96582f"/>
        <g class="mouth"><ellipse cx="195" cy="314" rx="30" ry="20" fill="#43130c"/><path d="M171 304q24-9 48 0v7h-48Z" fill="#fbf1d8"/><ellipse cx="195" cy="327" rx="16" ry="7" fill="#b5402a"/></g>
        <path class="sheepish" d="M172 316q23 13 46 0" stroke="#43130c" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path class="moustache" d="M195 286c-22-10-44 2-66-14 4 26 34 36 66 22 32 14 62 4 66-22-22 16-44 4-66 14Z" fill="#2b2118"/>
      </g>
      <g class="cap"><path d="M104 180c-20-70 38-92 91-92s111 22 91 92Z" fill="#b48a4c"/><path d="M104 180c-4-14-3-26 0-34h182c3 8 4 20 0 34Z" fill="#8e2f1f"/>
        <path d="M112 178c40-14 126-14 166 0 8 20-4 28-14 26-40-14-98-14-138 0-10 2-22-6-14-26Z" fill="#2b2118"/>
        <path d="M195 104l8 15 17 2-12 12 3 17-16-8-16 8 3-17-12-12 17-2Z" fill="#d9b04c"/></g>
    </g>
    <g class="arm"><path d="M306 540c4-50-2-90-22-120l38-14c26 40 36 84 32 134Z" fill="#a37b40"/>
      <path d="M284 424c-10-18-14-30-12-46 2-14 40-14 46 2 4 14 6 24 6 36Z" fill="#a9673a"/><path d="M279 378c-6-22-10-40-8-54 2-10 16-10 18 0l8 48Z" fill="#a9673a"/><path d="M298 384v18M308 384v16" stroke="#8a4f2c" stroke-width="3"/><circle cx="312" cy="440" r="6" fill="#d9b04c"/></g>
  </g>
</svg>`;

export const PROP_ART = {
  cap: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M10 42C4 14 24 8 40 8s36 6 30 34Z" fill="#b48a4c"/><path d="M10 44c-2-6-2-10 0-14h60c2 4 2 8 0 14Z" fill="#8e2f1f"/><path d="M12 43c16-6 40-6 56 0 4 9-1 14-6 12-14-6-30-6-44 0-5 2-10-3-6-12Z" fill="#2b2118"/><circle cx="40" cy="20" r="6" fill="#d9b04c"/></svg>',
  clock: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M18 14l-8 12M62 14l8 12M24 66l-6 8M56 66l6 8" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="42" r="28" fill="#b5402a"/><circle cx="40" cy="42" r="21" fill="#fbf1d8"/><path d="M40 42V28M40 42l10 6" stroke="#2b2118" stroke-width="5" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M24 38V26a16 16 0 0 1 32 0v12" fill="none" stroke="#5a5348" stroke-width="8"/><rect x="14" y="36" width="52" height="36" rx="5" fill="#d9b04c"/><circle cx="40" cy="51" r="6" fill="#2b2118"/><path d="M40 52v11" stroke="#2b2118" stroke-width="5"/></svg>',
};
