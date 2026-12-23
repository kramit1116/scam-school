# Prototype: the shouted call

A throwaway build of the one moment the project depends on. From this folder: `python3 -m http.server 8000`, then open
http://localhost:8000 (add `?lang=en` for English).

- `node shoot.mjs <folder>` plays it at four sizes, takes pictures, and fails loudly if "Hang up" leaves the screen.
- `node branches.mjs <folder>` plays refusing, paying, and letting the clock run out.
- `node render.mjs call.wav` renders the sound and prints its levels.

Fonts: Yatra One and Mukta, SIL Open Font License 1.1, from the `@fontsource` packages.
