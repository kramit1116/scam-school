# Design: Bahurupiya (scam-school)

Hindi name **बहुरूपिया**, English name **The man of many costumes**. The repo stays `scam-school`.

Built as designed below, with these changes, each found by looking at it: the moustache drops to his shirt (hanging from
one side read as a smear); a number nobody has saved shows no face, so the two new-number stories look the same; only calls
are held to one screen, chats and pages scroll, because at 200% text a fixed chat left no room for the replies; the clock is
ochre; the practice strip is shorter.

After the first review: every caller wears the same quiet face until they speak (only the inspector's first call keeps its
glare), the two new-number stories are three apart (the order is now 1 to 4, 6, 7, 5, 8 to 12), Meenu answers when you ask
at home, sent money stays visible, the pay screen says a PIN would come next, and the ending is read aloud after the silence.

## Who it is for

Someone of 60 or 70 whose phone rings with numbers they do not know. They were raised to respect a uniform and to be polite
on the phone. They may read slowly, hold the phone far away, and press hard. And the grandchild who hands it over and says
"try this", then watches, or leaves for the city again.

They do not need facts about cyber crime. They need to have *already hung up on a policeman once*.

## The moment

A "police officer" shouts on a video call. A clock runs. A heart beats faster under his voice. They press the red button, and
**everything stops**: real silence for more than a second. Then: "You just did the hardest part." Only then does his cap slip
off and his moustache peel away, and a sheepish man is left.

The first scam reaches this in under two minutes from the first tap. It works however they got there: at the first ring, after
arguing, or after paying.

## The idea that holds it together

A **bahurupiya** is India's travelling impersonator, who comes to the door as a policeman or a postman and then laughs with you.
Every scammer here is the same cardboard puppet in a different costume. His tricks are things he wears, and there are only five:

| Prop | What it does to you | What answers it |
|---|---|---|
| Cap (वर्दी) | you obey before you think | anyone can wear one; ring the office on a number you know |
| Clock (घड़ी) | no time to ask | real offices give time; let it run out |
| Lock (ताला) | you are alone with him | "tell no one" is the time to tell someone |
| Sweet (मिठाई) | you hope | money that comes too easily goes the same way |
| Key (चाबी) | he does it "for you" | no code, no PIN, no screen for anyone |

Twelve stories, five props. After the third story people start naming props themselves, and that is the skill that lasts.
The art form is honoured, not mocked: one line in "About" says who bahurupiyas are, and that they always tell you in the end.

### What the prototype showed

A throwaway prototype of this moment came first (in the history at `91c675e`). Played in a headless browser and looked at in pictures; not tested with real people.

- The flat puppet is threatening when he leans in, his brows drop and the edges redden. No photo or realistic face is needed.
- The silence works because it is total: rendered audio goes from -17.5 dB RMS to nothing. Do not put a "success" sound there.
  The order that felt right: cut, silence 1.3 s, the words, the cap at 2.7 s, one low chord at 4.3 s.
- **The clock reaching zero and nothing happening** ("Er… one LAST chance!") is the second-best thing in it. Keep it.
- "Hang up" slid off the screen at 200% text and on a 640 px tall phone. The call is now exactly one screen tall and only the
  replies scroll. That check is now `tests/browser/moment.test.ts`.
- Still weak: at 200% text on a 360 x 640 screen, his face is almost gone. Let the face take the caption's place while he
  speaks if there is a tidy way; the button and words matter more.

## How a visit goes

1. **Language**, two large buttons, each in its own script. Then one screen: this is pretend, you cannot lose money, someone will
   shout, the red button always ends it. Choices: "I am ready" and "Without shouting".
2. **Warm-up**: Meenu, the grandchild, rings. It teaches answer, reply and hang up in 20 seconds, on a call that is kind.
3. **Inspector Kadak** rings. The moment.
4. **The replay**: the costume laid out on the wall, each prop beside the words he used. Then one habit.
5. The pretend phone's home screen. Things now arrive by themselves, one at a time: a ring, a message, a parcel notice. "Not
   now" is always there. A story takes two or three minutes. Nothing nags, and there are no streaks or scores.
6. **The trunk** (संदूक): props you have seen through, kept. It fills up; it never shows a number or a mark.
7. After all twelve, or whenever wanted: **a card to print or save** with the three habits, 1930, and a line to write one
   family number by hand (on paper only; the app never asks for it).

## The stories

Pairs start the same way. The opening never tells you which one it is; only checking does. That is how it teaches judgement and not fear.

| # | Story | Kind | Where | Props | Turning point |
|---|---|---|---|---|---|
| 1 | Meenu says hello | genuine | call | | learn the buttons |
| 2 | Inspector Kadak: digital arrest | scam | video call | cap, clock, lock | hang up |
| 3 | Constable about your passport check | genuine (pair of 2) | call | | he asks you to come to the station any day, with anyone, no fee |
| 4 | "Granny, this is my new number" | scam | chat | clock, lock | ring the old number |
| 5 | Meenu really has a new number | genuine (pair of 4) | chat | | ring the old number: it is true, and Meenu is glad you checked |
| 6 | Scan this to *receive* money | scam | chat, then pay screen | sweet, key | the pay screen says "you are sending" |
| 7 | Your parcel is stuck | scam | SMS, page | clock, sweet | a small fee, then a bigger one |
| 8 | Power goes off tonight at 9 | scam | SMS, call | clock, cap | he rings back; let it ring |
| 9 | The bank about your card | genuine | call | | she asks for nothing; hanging up and calling the bank back is also right |
| 10 | Earn from home by liking videos | scam | chat | sweet | the first ₹150 is real, then "deposit to go on" |
| 11 | The lucky investors' group | scam | group chat | sweet, clock | every happy member is the same puppet in another hat |
| 12 | "Let me fix it, share your screen" | scam | call | key, cap | your code appears on a screen he can see |

If time is short, cut 7, never a genuine one. That still leaves eight scams.

**Rules for the scammer's lines.** At most 12 words a line and 8 lines a story. Loud and overdone. No working order of steps, no
explanation of how he got a name or number, no real company, bank, agency or officer. If a line would help on a real call, cut it.

**Rules for outcomes.**
- Refusing, hanging up, ignoring and asking family all lead to the good ending. Rejecting a genuine call is never wrong either:
  "It was real, and checking cost nothing. They will ring again."
- Paying or sharing never ends in failure. He asks for *more*, as they do, and the red button is still there. Afterwards:
  "This happens to doctors and teachers too", and then **a pretend 1930 to dial**, so the hand has done that once as well.
- No story can hang: doing nothing is always an answer, and it costs nothing.

## Safety of the pretend phone

- **No input field anywhere in the app.** No PIN pad, no number to type. Pay is one button marked "(pretend)"; the code to
  share is already shown in a pretend SMS. Nobody can type a real PIN by habit. A test searches the built pages for inputs.
- The brass strip "PRACTICE · nothing here is real" is on every screen, and story screens never hide it.
- The app never asks for camera, microphone, contacts or notifications. "You (camera is off)" is a drawing.
- The pretend 1930 dials nothing. The real `tel:1930` and `https://cybercrime.gov.in` are only on the **Real help** page, in a
  different colour, headed "This is real", and need a second tap.
- Whoever has been through this before is told first that there will be shouting. "Without shouting" is an equal button, keeps the
  story whole, and drops the barks, the heartbeat and the vibration. **Stop** at any point goes home without comment.

## Look

From hand-painted travelling theatre: limewashed wall, red-ochre lettering, flat cut card, brass pins. Nothing glossy.

| Role | Colour |
|---|---|
| Wall, calm screens | lime `#f6ead0` |
| Words | ink `#2b2118` |
| Headings, the reveal | geru `#8e2f1f` |
| Phone frame, main buttons | neel `#1f3a52` |
| Practice strip, pins, stars | brass `#d9b04c` |
| Hang up, and only that | red `#b3261e` |
| Answer | green `#2f6b3a` |

The clock badge in the prototype is red too; make it ochre, so that red means one thing. Headings in Yatra One, whose letters come
from hand-painted Indian signs; text in Mukta at 18 px and up. Buttons are words, never a bare icon. Dark while he talks, lime
when he is gone: the light change is half the relief.

The puppet is one SVG with swappable parts: cap, helmet, tie, dupatta, headset, moustaches, spectacles. Genuine callers are
people drawn the same way **but without brass pins**: a small detail that is never pointed out until the "About" page.

## Sound

All made in code. His voice is a wordless bark (sawtooth through two vowel filters and a telephone band), louder and faster with
pressure. When the device has an on-device Hindi or Indian English voice, that speaks the line and the bark drops under it. The
heart goes from 70 to 132 beats a minute and vibrates where that is allowed. The ring is a small brass bell. The relief is
silence, a tin cap landing, and one low open chord.

Chrome on Android may list voices that are not installed, and WebView may have none. So: words are always on the screen, voices
are tried for real once at the start ("Did you hear Meenu?" Yes / No), and "No" explains in one line how to add Hindi speech in the
phone's settings. The narrator and buttons are read aloud on a tap of one large "Read to me" button that stays where it is.

## How it is built

- TypeScript, Vite, no framework. Installable web app with a small hand-written service worker; everything is cached on the first visit.
- `src/core/`: stories as data, and a pure `step(state, action)`; no DOM, time or sound. The bot, the replay and the
  screens all use this. 
- `src/shell/`: phone screens (home, call, video call, chat, SMS, pay), the puppet, sound and speech.
- `src/strings/`: Hindi and English side by side in one file; a missing translation fails the type check.
- Progress is one small `localStorage` record: stories seen, language, shouting or not. "Forget everything" clears it. No network calls.
- Budget: under 450 KB in the first load, Devanagari fonts included (the three needed are about 280 KB). Mukta Devanagari may be cut to one weight.
- APK: optional and last, in CI. Speech in a WebView is unreliable, so it must open in the browser engine (a Trusted Web Activity), which needs a
  public address. The web app is at https://scam-school.vercel.app; "Add to Home Screen" is the way to install.

## Choices not taken

- **Real-looking police video or cloned voices**: stronger fear, but it is a scam kit, and it may hurt people who lived it.
- **A quiz or a list of tips**: a randomised study of about 4,000 US adults found that practising on simulated emails helped and
  static training did not, without lowering trust in real messages; the effect faded with time and did not carry over to other
  channels ([Robb and Wendel](https://pmc.ncbi.nlm.nih.gov/articles/PMC9786522)). It was email, not calls, so it supports our direction and proves nothing about this app.
- **Scores, stars, "you failed"**: shame is what keeps victims from ringing 1930.
- **Showing the props during the call**: tried on paper; it turns the call into a puzzle and the fear goes. Props appear only in the replay.
- **A framework or a game engine**: nothing here needs it, and old phones pay for it.

## Facts for the screen and README

Government sites cannot be opened from the build session; these come from search results. The owner should open the first two once.

| Fact | Source |
|---|---|
| Indians reported losing over ₹55,050 crore to financial cyber fraud in 2021 to 2025 | [Home Ministry, Lok Sabha reply, 21 July 2026](https://www.mha.gov.in/MHA1/Par2017/pdfs/par2026-pdfs/LS21072026/251.pdf) |
| 1930 is the helpline, cybercrime.gov.in the portal | [Home Ministry, PIB, March 2025](https://pib.gov.in/PressReleasePage.aspx?PRID=2114750) |
| Police, CBI, customs, ED and judges do not arrest on video calls | I4C advisory of October 2024, [as reported](https://theprint.in/india/cbi-ed-police-dont-arrest-people-through-video-calls-indian-cyber-crime-coordination-centre/2299608) |
| ₹22,495 crore in 2025 alone (press report of a parliamentary reply; use only with that label) | [Dynamite News](https://www.dynamitenews.com/national/cyber-frauds-mount-to-rs22495-crore-in-2025-over-rs8000-crore-saved-through-rapid-response-system) |
| A UPI PIN is only for sending, never for receiving | [Google India](https://india.googleblog.com/2019/07/whats-under-hood-security-on-google-pay.html) |
| Person-to-person "collect" requests ended on 1 October 2025, so story 6 uses a QR code instead | [Business Standard](https://www.business-standard.com/finance/personal-finance/upi-collect-requests-to-end-from-october-here-s-how-it-changes-payments-125081500767_1.html) |
| Banks must make service calls from 1600 numbers (since 1 January 2026) | [TRAI direction](https://www.trai.gov.in/sites/default/files/2025-11/Direction_19112025_0.pdf) |

The 1600 rule goes in "Real help" as a small note, never as "1600 means safe". The habit stays: hang up, call the number on your card.

## Risks

| Risk | What we do |
|---|---|
| It frightens someone badly | Warning first, "Without shouting", Stop, no realism. Listed in `for-people.md` as the first thing to watch |
| It teaches fear of every call | A third of the stories are genuine, and they are warm |
| Hindi sounds like a translation | Written in Hindi first, short, spoken; polite "आप"; avoid verbs that guess the reader's gender ("पूछ लूँ?", not "पूछती हूँ") |
| No Hindi voice on the phone | Barks and large words carry the story; the voice check at the start |
| Twelve stories become twelve half-stories | The milestones below stop being about content after each one is playable |
| Someone lifts it as a script | Line rules above; a test checks length and a list of banned real names |

## Milestones

1. **The core and the moment.** Vite app, strings, core, Meenu's call, Inspector Kadak in full, replay. *Check:* core tests; the bot plays every
   branch of stories 1 and 2; a browser test measures zero scheduled sound for 1.2 s after hanging up, the words by 1.6 s, and "Hang up" fully
   on screen at 360 x 640 with 200% text at every step.
2. **The pretend phone.** Home, chat, SMS, pay screen, pretend 1930, Real help, trunk. Stories 3 to 6. *Check:* bot over all; no input
   elements; `tel:` only on Real help; pictures looked at in both languages at 390, 820 and 1440 px.
3. **The remaining stories,** 7 to 12, each with its own costume. *Check:* the bot reports for every story: endings reached, no dead end, longest path,
   and that doing nothing ends well; line rules and banned names pass. Results in `results/stories.json`.
4. **For everyone.** Speech, voice check, "Read to me", keyboard, screen reader labels and announcements, reduced motion, 200% text, printed card.
   *Check:* axe with no violations on every screen; a run using only the keyboard; reading level: average sentence at most 10 words in both
   languages, none over 18, saved in `results/reading.json`.
5. **Offline and finished.** Service worker, manifest, icons (his cap on brass), weight. *Check:* with the network off after one load, a whole
   story plays; first load under 450 KB, in `results/weight.json`. Then "Done means" in RULES.md, and delete `prototype/`.

`docs/for-people.md` should ask the owner: did your heart speed up; did the silence feel like relief; would your grandmother press the
red button without being told; is the Hindi how people talk; was anyone upset afterwards.
