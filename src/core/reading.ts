// How hard the words are: sentence length in words, the measure that carries across Hindi and English.
import { S, type Lang } from '../strings.ts';

export const sentences = (text: string) => text.split(/[।.!?…]+["”]?(?=\s|$)/).map((s) => s.trim()).filter((s) => /[\p{L}\p{N}]/u.test(s));
export const words = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export function reading(lang: Lang) {
  const all = Object.entries(S).flatMap(([key, pair]) => sentences(pair[lang]).map((text) => ({ key, text, words: words(text) })));
  const total = all.reduce((n, s) => n + s.words, 0);
  const longest = all.reduce((a, b) => (b.words > a.words ? b : a));
  return { sentences: all.length, average: Math.round((total / all.length) * 100) / 100, longest };
}
