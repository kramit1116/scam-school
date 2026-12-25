# बहुरूपिया · The man of many costumes

A pretend phone where you get scammed safely, so it never works on you again. Hindi and English.

![A pretend inspector shouting on a video call; the same man with his cap off, under the words "You just did the hardest part"; and the three tricks he used](docs/screenshot.png)

It is for someone whose phone rings with numbers they do not know, and for the grandchild who hands it to them and says
"try this". A "police officer" shouts, a clock runs, a heart beats faster. You press the red button and everything goes
quiet. Then: "You just did the hardest part."

Indians reported losing over ₹55,050 crore to financial cyber fraud from 2021 to 2025
([Home Ministry reply in the Lok Sabha](https://www.mha.gov.in/MHA1/Par2017/pdfs/par2026-pdfs/LS21072026/251.pdf)).
If it happens to you: ring **1930**, or go to **cybercrime.gov.in**
([Home Ministry, PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2114750)).

**Not tested with real people yet.** Nobody knows from evidence that it changes what a person does on a real call.

## Try it

**https://scam-school.vercel.app** opens on a phone or a computer. There is nothing to sign up for. After one visit it
works with no network, and "Add to Home Screen" installs it.

## Run it

```sh
npm install
npm start
```

Then open http://localhost:4173. Node 22 or newer. `npm run dev` serves it while you change it.

To host your own copy, run `npm run build` and serve the `dist/` folder over HTTPS from any static host.

## What is in it

- A first call from a grandchild that teaches answer and hang up, then eleven stories: an inspector who "arrests" on video,
  a new number "from" family, a code to scan to "receive" money, a stuck parcel, a power cut, work from home, a lucky
  investment group, a helper who wants your screen.
- Some callers are genuine (a constable, your bank, family with a truly new number), so the lesson is judgement, not fear.
- Nobody's face gives them away before they speak, and Meenu answers when you ask someone at home.
- Pretend money that leaves stays on the screen, and the ending is read aloud where the phone has a voice.
- After each one, a calm replay of the tricks used, as five things he wears: cap, clock, lock, sweet, key.
- A pretend call to 1930 for whoever "lost money", a card to print for the wall, and one page of real help.
- "Read to me" on calls, chats, messages and payments reads what is said and what you can press.
- The phone's Back button hangs up or goes one screen back. A call that goes out of sight falls silent and waits.
- "Without shouting" keeps every story and drops the barking, heartbeat and vibration.

## How it treats you

- There is nowhere to type: no PIN pad, no number field. A test checks every screen.
- No account, tracking, ads or network calls. The only things saved are your language, the shouting and voice settings, which stories
  you have seen and which tricks are in the trunk, on your own phone. "Forget everything" erases them.
- Real phone and website links are on the "Real help" page only, behind a second tap.
- No ending is called a failure.

## How it works

- `src/core/` holds the stories as data and one pure function that moves through them. No screen, clock or sound.
- `src/shell/` is the pretend phone. The puppet is one SVG with changeable costumes; all sounds are synthesised.
- `src/strings.ts` is every word, Hindi and English side by side. A missing one is a type error.

## Checks

```sh
npm run check      # lint, types, rules of every story, then the real app in a headless browser
npm run measure    # rewrites results/
node tools/sound.mjs
```

The browser tests play every branch of every story, measure that nothing is audible after you hang up, keep "Hang up" on
screen at 360×640 with 200% text and "PRACTICE" and Stop in view through every chat, run [axe](https://github.com/dequelabs/axe-core) on each screen in both languages, do a
first visit with only the keyboard, and play a story with the network off.

| Measured | Value | From |
|---|---|---|
| First load, everything included | 349 KB (budget 450) | `results/weight.json` |
| Words per sentence, average and longest, Hindi | 4.2 and 12 | `results/reading.json` |
| The same, English | 4.2 and 11 | `results/reading.json` |
| Stories with a dead end | none | `results/stories.json` |

## Limits

- Speech uses the phone's own voice. Many phones have no Hindi voice, and some browsers none at all; then you get the
  written words and a wordless bark. The spoken path has only been tested with a stand-in voice.
- Seen only in headless Chromium. Not tried on a real phone, with a real screen reader, or on iOS.
- The scammers' lines are short and silly on purpose. Real ones are smoother.
- There is no Android package. "Add to Home Screen" installs it.

Code under the MIT licence. Fonts and their licences are in [CREDITS.md](CREDITS.md).
