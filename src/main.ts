import './style.css';
import { start } from './shell/pages.ts';

// Voices load late on some phones; asking early means they are there when Meenu rings.
window.speechSynthesis?.getVoices();
start();

if (import.meta.env.PROD && 'serviceWorker' in navigator) void navigator.serviceWorker.register('sw.js').catch(() => {});
