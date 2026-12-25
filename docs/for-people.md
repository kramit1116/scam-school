# What only a person can judge

Nothing here has been tried with real people yet.

## Try it (15 minutes)

1. Open https://scam-school.vercel.app on a phone, sound on. (Or `npm install && npm start`, then http://localhost:4173 in a narrow browser window.)
2. Play as if you had never seen it: language, "I am ready", Meenu, the inspector.
3. Then hand it to someone older and say only "try this". Do not help. Watch.

On an Android phone in Chrome, also: start the inspector's call, then press the phone's Back button twice, quickly.
The first should hang up; the second should go to the pretend phone's home, not leave the app.

## Questions

- Did your heart speed up while he shouted?
- After hanging up, did the silence feel like relief, or like something had broken?
- Did the older person find the red button without being told?
- Did anyone laugh when the cap came off? Did it feel kind, or did it feel like mocking them?
- Was anyone upset afterwards? This is the first thing to watch. "Without shouting" must be easy to find for them.
- After three stories, can they name a trick ("that's the lock!") on their own?
- Do the genuine callers feel genuine? After playing, would they still answer a real call?

## Sound (the build machine has no ears and no voices)

- On an Android phone with a Hindi voice installed: does the spoken Hindi sound right for the inspector? For Meenu?
- With no Hindi voice: is the wordless bark frightening or funny?
- Is the heartbeat audible on a phone speaker? Does the vibration help?

- After hanging up, the phone reads the ending aloud. Is that welcome, or does it break the quiet? With TalkBack on,
  do the two voices talk over each other?
- Do the faces before the first word look neutral, or sad or stern? Does anyone still guess from the face?

## Hindi to check

The Hindi was written to be spoken, by a machine. Read `src/strings.ts` aloud once. Least sure of:

| Key | Hindi | Doubt |
|---|---|---|
| `appName` | बहुरूपिया | Will people take it as a game about an impersonator? |
| `uScamCall` | कोई अफ़सर था ही नहीं। बस भेस बदले एक आदमी था। | natural enough? |
| `card`, `cardTitle` | याद का पर्चा, ठगी से बचने का पर्चा | is "पर्चा" the household word? |
| `trunk` | संदूक | or "पेटी"? |
| `tKey` | ताकि वह “आपके लिए” सब करे… | clear? |
| `goOn`, `paused` | आगे चलें, खेल रुका हुआ है | natural? |
| `cRingBank` | मैं खुद बैंक से पूछ लूँ | |
| `cIgnore` | अभी कुछ न करें | |
| `voiceTry` | आवाज़ फिर आज़मा रहे हैं… | clear? |
| `voiceHelp` | …"Text-to-speech" में हिंदी जोड़ें | do the phone's Hindi settings use another name? |
| `eWaited` | आपने कुछ नहीं किया, और कुछ नहीं हुआ। | does it sound like praise? |
| `eAsked` | अब उसकी चाल नहीं चलेगी | natural? |
| `spent`, `pinNext` | ₹… चले गए। बदले में कुछ नहीं आया। / अब यह आपका पिन माँगेगा… | is "चले गए" clear enough? |
| `fMohan` … `fShare` | what Meenu says when asked | do they sound like a grandchild? |
| `b1`, `b3` | आपके बैंक से बोल रही हूँ / नहीं पूछूँगी | the bank caller is a woman; right? |

## Facts to open once

Government sites cannot be opened from the build machine; these come from search results (see `docs/design.md`):
1930 and cybercrime.gov.in, and the 1600 numbering rule linked from "Real help".
