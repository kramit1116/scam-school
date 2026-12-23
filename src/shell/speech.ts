// The phone's own voices. Only voices already on the device are used: nothing is sent anywhere.
import type { Lang } from '../strings.ts';

export function voiceFor(lang: Lang): SpeechSynthesisVoice | undefined {
  const want = lang === 'hi' ? 'hi' : 'en';
  const all = window.speechSynthesis?.getVoices() ?? [];
  const mine = all.filter((v) => v.localService && v.lang.replace('_', '-').toLowerCase().startsWith(want));
  return mine.find((v) => /[-_]IN/i.test(v.lang)) ?? mine[0];
}

export function speak(text: string, lang: Lang, pitch = 1, rate = 0.95, ended?: () => void): boolean {
  const voice = voiceFor(lang);
  if (!voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.pitch = pitch;
  u.rate = rate;
  if (ended) u.onend = u.onerror = () => ended();
  speechSynthesis.speak(u);
  return true;
}

export const hush = () => window.speechSynthesis?.cancel();

export const syllables = (text: string, lang: Lang) =>
  Math.max(4, Math.round(lang === 'hi' ? (text.match(/[\u0904-\u0939]/g) ?? []).length * 0.8 : text.length / 3.1));
