type Child = Node | string | false | null | undefined;
type Props = Record<string, string | number | boolean | ((e: Event) => void) | undefined>;

/** A small element builder. Text is always text, never markup. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (typeof v === 'function') el.addEventListener(k.replace(/^on/, ''), v);
    else if (v !== undefined && v !== false) el.setAttribute(k, v === true ? '' : String(v));
  }
  el.append(...children.filter((c): c is Node | string => !!c));
  return el;
}

/** Our own drawings only: never pass anything a person typed. */
export function art(svg: string, cls = ''): HTMLDivElement {
  const d = h('div', { class: cls, 'aria-hidden': 'true' });
  d.innerHTML = svg;
  return d;
}

export const button = (label: string, onclick: () => void, cls = '', id?: string) =>
  h('button', { type: 'button', class: cls, id, onclick }, label);
