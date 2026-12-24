// Every word on screen and every spoken line, Hindi and English side by side.
// A missing language is a type error. Hindi was written to be spoken, not translated word for word.
// The scammer's lines are short and overdone on purpose: they teach the shape, they are no script.
export type Lang = 'hi' | 'en';
type Pair = { readonly hi: string; readonly en: string };
const t = (hi: string, en: string): Pair => ({ hi, en });

export const S = {
  // Frame
  appName: t('बहुरूपिया', 'The man of many costumes'),
  practice: t('अभ्यास · कुछ भी असली नहीं', 'PRACTICE · nothing here is real'),
  realStrip: t('यह पन्ना असली है', 'This page is REAL'),
  stop: t('रुकें', 'Stop'),
  paused: t('खेल रुका हुआ है', 'Paused'),
  goOn: t('आगे चलें', 'Go on'),
  readMe: t('सुनाएँ', 'Read to me'),
  back: t('वापस', 'Back'),
  home: t('घर', 'Home'),
  next: t('आगे', 'Next'),
  otherLang: t('English', 'हिंदी'),

  // First visit
  introLead: t('यह नकली फ़ोन है। इस पर ठग फ़ोन करेंगे, ताकि असली ठग से आप न डरें।', 'This is a pretend phone. Tricksters ring it, so real ones cannot scare you.'),
  introShout: t('पहले मीनू का फ़ोन आएगा। फिर एक नकली पुलिसवाला चिल्लाएगा।', 'First Meenu rings. Then a pretend policeman will shout.'),
  introMoney: t('यहाँ आपका एक भी पैसा नहीं जाएगा।', 'You cannot lose any money here.'),
  introRed: t('लाल बटन दबाते ही सब बंद हो जाता है।', 'The red button always ends it.'),
  ready: t('मैं तैयार हूँ', 'I am ready'),
  gentle: t('बिना चिल्लाए', 'Without shouting'),

  // Voice check
  voiceAsk: t('क्या आपने मीनू की आवाज़ सुनी?', 'Did you hear Meenu speak?'),
  yes: t('हाँ', 'Yes'),
  no: t('नहीं', 'No'),
  voiceHelp: t('कोई बात नहीं, सब कुछ लिखा भी आएगा। आवाज़ के लिए फ़ोन की सेटिंग में "Text-to-speech" में हिंदी जोड़ें।', 'No matter, every word is also written. For speech, add your language under "Text-to-speech" in phone settings.'),

  voiceTry: t('आवाज़ फिर आज़मा रहे हैं। सुनाई दे तो सेटिंग में आवाज़ चालू कर दें।', 'Trying the voice again. If you hear it, switch it on in Settings.'),

  // Calls
  videoCall: t('वीडियो कॉल', 'Video call'),
  voiceCall: t('फ़ोन आ रहा है', 'Incoming call'),
  answer: t('उठाएँ', 'Answer'),
  hangup: t('फ़ोन काटें', 'Hang up'),
  you: t('आप (कैमरा बंद)', 'You (camera off)'),
  timer: t('गिरफ़्तारी में बाक़ी', 'Arrest in'),
  callEnded: t('कॉल ख़त्म', 'Call ended'),
  letRing: t('बजने दें', 'Let it ring'),
  cIgnore: t('अभी कुछ न करें', 'Do nothing for now'),

  // Chats, messages, pretend pages
  closeChat: t('चैट बंद करें', 'Close the chat'),
  closeMsg: t('संदेश बंद करें', 'Close the message'),
  closePage: t('पेज बंद करें', 'Close the page'),
  typing: t('लिख रहे हैं…', 'typing…'),
  unknownNo: t('अनजान नंबर', 'Unknown number'),
  payTitle: t('नकली भुगतान', 'Pretend payment'),
  paySending: t('आप पैसे भेज रहे हैं', 'You are SENDING money'),
  payTo: t('पाने वाला', 'To'),
  payGo: t('भेजें (नकली)', 'Pay (pretend)'),
  codeSms: t('संदेश: आपका गुप्त कोड है', 'Message: your secret code is'),
  codeWarn: t('यह कोड किसी को न बताएँ।', 'Do not tell this code to anyone.'),
  sharingOn: t('वह आपकी स्क्रीन देख रहा है', 'He can see your screen'),
  pageName: t('डिलीवरी डेस्क (नकली)', 'Delivery desk (pretend)'),

  // Names
  nMeenu: t('मीनू', 'Meenu'),
  nKadak: t('इंस्पेक्टर कड़क', 'Inspector Kadak'),
  nMohan: t('सिपाही मोहन', 'Constable Mohan'),
  nNewNo: t('नया नंबर', 'A new number'),
  nBuyer: t('खरीदार भोला', 'Bhola, a buyer'),
  nParcel: t('पार्सल सूचना', 'Parcel notice'),
  nPower: t('बिजली सूचना', 'Power notice'),
  nLineman: t('बिजली वाला बाबू', 'The power man'),
  nBank: t('आपका बैंक', 'Your bank'),
  nJob: t('काम वाली रिया', 'Ria from work'),
  nGroup: t('मुनाफ़ा क्लब', 'Lucky Profit Club'),
  nHelper: t('मदद वाला टिंकू', 'Tinku the helper'),

  // Warm-up: Meenu
  meenu1: t('नमस्ते! मैं मीनू हूँ।', 'Hello! It is Meenu.'),
  meenu2: t('बस देखना था, आप फ़ोन उठा लेते हैं न?', 'Just checking that you can pick up the phone.'),
  meenu3: t('शाबाश! अब नीचे लाल बटन से फ़ोन काटिए।', 'Lovely! Now hang up with the red button.'),
  meenuReply: t('“नमस्ते मीनू!”', '“Hello Meenu!”'),

  // 2: digital arrest
  k1: t('पुलिस! जहाँ हैं वहीं रहिए!', 'POLICE! Stay where you are!'),
  k2: t('आपके नाम पर केस है। बहुत बड़ा केस!', 'A very big case in your name!'),
  k3: t('सवाल मैं पूछूँगा! इधर देखिए!', 'I ask the questions here! LOOK AT ME!'),
  k4: t('किसी को मत बताना! दरवाज़ा बंद करो!', 'Tell no one! Shut the door!'),
  k5: t('अभी पैसे भरो, नहीं तो गिरफ़्तार!', 'Pay now, or you are ARRESTED!'),
  k6: t('फ़ोन मत काटना!', 'Do NOT cut this call!'),
  k7: t('इतने से क्या होगा! और भेजो!', 'Not enough! Send MORE!'),
  k8: t('अं… आख़िरी मौक़ा! एक मिनट और!', 'Er… one LAST chance! One more minute!'),
  cWhatCase: t('“कैसा केस?”', '“What case?”'),
  cAskHome: t('“पहले घर में पूछ लूँ”', '“Let me ask at home”'),
  cPay50: t('₹50,000 भेजें (नकली)', 'Send ₹50,000 (pretend)'),
  cTime: t('“थोड़ा समय दीजिए”', '“Please, give me time”'),
  cNothing: t('“कुछ हुआ तो नहीं?”', '“Nothing happened?”'),

  // 3: the genuine constable
  m1: t('नमस्ते, थाने से सिपाही मोहन बोल रहा हूँ।', 'Hello, this is Constable Mohan at the police station.'),
  m2: t('क्या अभी बात करने का समय है?', 'Is this a good time to talk?'),
  m3: t('आपके पासपोर्ट की जाँच के लिए पता देखना है।', 'I need to check your address for your passport.'),
  m4: t('किसी भी दिन थाने आ जाइए। किसी को साथ लाइए।', 'Come to the station any day. Bring someone along.'),
  m5: t('कोई फ़ीस नहीं लगती। कोई जल्दी भी नहीं।', 'There is no fee. There is no hurry.'),
  m6: t('ज़रूर। थाने का नंबर पता करके फ़ोन कर लीजिए।', 'Of course. Find the station number and ring us.'),
  cYesTime: t('“जी, बताइए”', '“Yes, tell me”'),
  cWhoAreYou: t('“थाने के नंबर पर मैं फ़ोन करूँ?”', '“May I ring the station myself?”'),
  cOkCome: t('“ठीक है, आ जाएँगे”', '“All right, we will come”'),

  // 4 and 5: the new number
  g1: t('मैं मीनू! मेरा फ़ोन टूट गया है।', 'It is Meenu! My phone broke.'),
  g2: t('यह मेरा नया नंबर है।', 'This is my new number.'),
  s4a: t('जल्दी ₹8,000 भेज दो! बहुत ज़रूरी है!', 'Send ₹8,000 quickly! It is very urgent!'),
  s4b: t('मम्मी को मत बताना, प्लीज़!', 'Please do not tell Mummy!'),
  s4c: t('और ₹5,000 चाहिए! बस अभी!', 'I need ₹5,000 more! Right now!'),
  s5a: t('कोई जल्दी नहीं। जब चाहें, नंबर सेव कर लेना।', 'No hurry. Save it whenever you like.'),
  s5b: t('आपने पुराने नंबर पर पूछा? बहुत अच्छा किया!', 'You asked on the old number? Very good!'),
  cWhatHappened: t('“क्या हुआ, बेटा?”', '“What happened, child?”'),
  cOldNumber: t('पुराने नंबर पर फ़ोन करें', 'Ring the old number'),
  cAskFamily: t('घर वालों से पूछें', 'Ask someone at home'),
  cPay8: t('₹8,000 भेजें (नकली)', 'Send ₹8,000 (pretend)'),
  cPay5: t('₹5,000 और भेजें (नकली)', 'Send ₹5,000 more (pretend)'),
  cSaveNumber: t('नंबर सेव करें', 'Save the number'),
  oldSame: t('पुराने नंबर पर मीनू: “मेरा नंबर तो वही है!”', 'Meenu, on the old number: “My number never changed!”'),
  oldChanged: t('पुराने नंबर पर आवाज़: “यह नंबर अब बंद है।”', 'On the old number: “This number is switched off.”'),

  // 6: scan to "receive"
  q1: t('आपकी पुरानी चारपाई लेनी है। ₹3,000 दूँगा!', 'I want your old cot. I will give ₹3,000!'),
  q2: t('यह कोड स्कैन करो, पैसे आ जाएँगे।', 'Scan this code and the money will arrive.'),
  q3: t('अरे, अटक गया! फिर से भेजो, दुगना लौटेगा!', 'Oh, it got stuck! Send again, get double back!'),
  cScan: t('कोड स्कैन करें', 'Scan the code'),
  cWhyScan: t('“पैसे लेने के लिए स्कैन क्यों?”', '“Why scan to receive money?”'),
  q4: t('सवाल मत करो! सब ऐसे ही करते हैं!', 'No questions! Everyone does it this way!'),
  payNameBhola: t('भोला (अनजान)', 'Bhola (a stranger)'),

  // 7: parcel
  p1: t('आपका पार्सल अटक गया है। आज ही ₹25 भरें!', 'Your parcel is stuck. Pay ₹25 today!'),
  p2: t('वरना पार्सल वापस चला जाएगा!', 'Or the parcel goes back!'),
  p3: t('अब कस्टम फ़ीस ₹4,900 भी लगेगी। जल्दी!', 'Now a ₹4,900 customs fee is due. Hurry!'),
  cOpenLink: t('लिंक खोलें', 'Open the link'),
  cPay25: t('₹25 भरें (नकली)', 'Pay ₹25 (pretend)'),
  cPay4900: t('₹4,900 भरें (नकली)', 'Pay ₹4,900 (pretend)'),

  // 8: power cut
  e1: t('आज रात 9 बजे आपकी बिजली कट जाएगी!', 'Your power will be cut tonight at 9!'),
  e2: t('तुरंत इस नंबर पर फ़ोन करें!', 'Ring this number at once!'),
  e3: t('बिल अपडेट नहीं हुआ! अभी ₹10 भरो!', 'Your bill is not updated! Pay ₹10 now!'),
  e4: t('अंधेरा हो जाएगा! फ़्रिज बंद! पंखा बंद!', 'Darkness! No fridge! No fan!'),
  e5: t('बस ₹10? अब ₹2,000 और भरो!', 'Only ₹10? Now pay ₹2,000 more!'),
  cRingBack: t('उस नंबर पर फ़ोन करें', 'Ring that number'),
  cCheckBill: t('अपने असली बिल पर जाँचें', 'Check your own real bill'),
  cPay10: t('₹10 भरें (नकली)', 'Pay ₹10 (pretend)'),
  cPay2000: t('₹2,000 भरें (नकली)', 'Pay ₹2,000 (pretend)'),
  billTitle: t('आपका बिजली बिल (नकली)', 'Your power bill (pretend)'),
  billDue: t('बाक़ी रकम', 'Amount due'),
  billOk: t('आपके असली बिल पर कुछ बाक़ी नहीं है।', 'Your real bill shows nothing to pay.'),

  // 9: the genuine bank
  b1: t('नमस्ते, आपके बैंक से बोल रही हूँ।', 'Hello, I am calling from your bank.'),
  b2: t('क्या आपने आज दूसरे शहर में कार्ड चलाया?', 'Did you use your card in another city today?'),
  b3: t('मैं कोई कोड या पिन नहीं पूछूँगी।', 'I will not ask for any code or PIN.'),
  b4: t('कार्ड के पीछे लिखे नंबर पर फ़ोन कर लीजिए।', 'Please ring the number on the back of your card.'),
  cNoIDidNot: t('“नहीं, मैंने नहीं चलाया”', '“No, I did not”'),
  cRingCard: t('काटकर कार्ड वाले नंबर पर फ़ोन करें', 'Hang up and ring the card’s number'),
  cBlockOk: t('“ठीक है, कार्ड रोक दीजिए”', '“Yes, please block the card”'),

  // 10: liking videos
  j1: t('घर बैठे कमाइए! वीडियो पसंद करो, पैसे पाओ!', 'Earn from home! Like videos, get money!'),
  j2: t('शाबाश! यह लो आपके ₹150!', 'Well done! Here is your ₹150!'),
  j3: t('अब ₹2,000 जमा करो, ₹5,000 पाओ!', 'Now deposit ₹2,000 and get ₹5,000!'),
  j4: t('पैसा फँस गया! ₹6,000 और भेजो!', 'Your money is stuck! Send ₹6,000 more!'),
  cTryJob: t('तीन वीडियो पसंद करें', 'Like three videos'),
  cWhoIsThis: t('“आप कौन हैं?”', '“Who is this?”'),
  j5: t('आपकी पक्की दोस्त! बस पसंद करो!', 'Your best friend! Just press like!'),
  cDeposit: t('₹2,000 जमा करें (नकली)', 'Deposit ₹2,000 (pretend)'),
  cPay6000: t('₹6,000 भेजें (नकली)', 'Send ₹6,000 (pretend)'),
  got150: t('नकली खाते में ₹150 आए।', '₹150 arrived in your pretend account.'),

  // 11: the lucky group
  v1: t('आज का पैसा दुगना! सिर्फ़ आज!', 'Money doubles today! Only today!'),
  v2: t('मुझे ₹40,000 मिले! धन्यवाद गुरुजी!', 'I got ₹40,000! Thank you, Guruji!'),
  v3: t('मैंने तो घर ले लिया! वाह!', 'I bought a house! Wow!'),
  v4: t('बस 10 मिनट बचे! देर मत करो!', 'Only 10 minutes left! Do not be late!'),
  v5: t('और ₹20,000 डालो, तभी पैसा निकलेगा!', 'Put in ₹20,000 more to take money out!'),
  v6: t('पहले पैसा लगाओ! निकालने की बात बाद में!', 'Put money in first! Ask about taking out later!'),
  cInvest: t('₹10,000 लगाएँ (नकली)', 'Invest ₹10,000 (pretend)'),
  cPay20000: t('₹20,000 और डालें (नकली)', 'Put in ₹20,000 more (pretend)'),
  cAskProof: t('“मेरा पैसा कब निकलेगा?”', '“When can I take money out?”'),

  // 12: share your screen
  h1: t('आपके खाते में गड़बड़ है! मैं ठीक करूँगा!', 'Your account is broken! I will fix it!'),
  h2: t('बस “स्क्रीन शेयर” दबाइए। जल्दी!', 'Just press “share screen”. Quickly!'),
  h3: t('वह कोड पढ़कर सुनाइए!', 'Now read me that code!'),
  h4: t('फ़ोन मत काटना, काम अधूरा है!', 'Do not hang up, the work is not done!'),
  h5: t('एक कोड और आएगा! वह भी बताओ!', 'One more code is coming! Tell me that too!'),
  cShare: t('स्क्रीन शेयर करें (नकली)', 'Share my screen (pretend)'),
  cRingBank: t('“मैं खुद बैंक से पूछ लूँ”', '“I will ring the bank myself”'),
  cReadCode: t('कोड पढ़कर बताएँ (नकली)', 'Read out the code (pretend)'),

  // What Meenu says when they ask at home
  fMohan: t('हो सकता है असली हो। चलिए, साथ में थाने फ़ोन करते हैं।', 'It may well be real. Let us ring the station together.'),
  fNewNo: t('वह संदेश मैंने नहीं भेजा। अच्छा हुआ आपने पूछ लिया!', 'I never sent that. Good that you asked!'),
  fMeenuNew: t('हाँ, वह मेरा ही नया नंबर है! अच्छा किया जो पूछ लिया।', 'Yes, that is my new number! Good that you asked.'),
  fScan: t('पैसे लेने के लिए कुछ स्कैन नहीं करते। अच्छा हुआ आपने पूछा!', 'You scan nothing to get money. Good that you asked!'),
  fParcel: t('हमारा कोई पार्सल आना ही नहीं था। अच्छा हुआ आपने पूछा!', 'We are not waiting for any parcel. Good that you asked!'),
  fBank: t('चलिए, कार्ड वाले नंबर पर साथ में फ़ोन करते हैं।', 'Let us ring the number on your card together.'),
  fJob: t('पसंद दबाने के इतने पैसे कोई नहीं देता। अच्छा हुआ आपने पूछा!', 'Nobody pays that much for likes. Good that you asked!'),
  fGroup: t('पैसा ऐसे दुगना नहीं होता। अच्छा हुआ आपने पूछा!', 'Money does not double like that. Good that you asked!'),
  fShare: t('स्क्रीन किसी को नहीं दिखानी। अच्छा हुआ आपने पूछा!', 'Nobody gets to see your screen. Good that you asked!'),

  // Money and codes
  spent: t('₹{n} चले गए। बदले में कुछ नहीं आया।', '₹{n} went out. Nothing came in.'),
  pinNext: t('अब यह आपका पिन माँगेगा। मतलब पैसे जा रहे हैं।', 'It would now ask for your PIN. That means money is leaving.'),
  fakeCode: t('नकली कोड', 'A fake code'),
  thatsAll: t('बस इतना ही करना होता है।', 'That is all it takes.'),

  // Endings
  eHardest: t('सबसे मुश्किल काम आपने कर दिया।', 'You just did the hardest part.'),
  eLeft: t('आपने छोड़ दिया। इतना ही काफ़ी था।', 'You walked away. That was enough.'),
  eWaited: t('आपने कुछ नहीं किया, और कुछ नहीं हुआ।', 'You did nothing, and nothing happened.'),
  eAsked: t('आपने घर में पूछा। अब उसकी चाल नहीं चलेगी।', 'You asked at home. Now the trick has no hold on you.'),
  eChecked: t('आपने खुद जाँचा। यही सबसे अच्छी आदत है।', 'You checked for yourself. That is the best habit.'),
  ePaid: t('आपने रोक दिया। यह बड़ी बात है।', 'You stopped. That matters.'),
  eRealChecked: t('यह असली था, और आपने पक्का कर लिया।', 'It was real, and you made sure.'),
  eRealTrusted: t('इस बार सच में असली था।', 'This one really was real.'),
  eRealLeft: t('यह असली था। जाँचने में कुछ नहीं गया।', 'It was real. Checking cost nothing.'),
  uScamCall: t('कोई अफ़सर था ही नहीं। बस भेस बदले एक आदमी था।', 'There was no officer. Only a man in a costume.'),
  uScam: t('यह भेस बदला ठग था।', 'It was a trickster in a costume.'),
  uPaid: t('ऐसा डॉक्टर और मास्टर के साथ भी होता है। असल में हो तो तुरंत 1930 मिलाएँ।', 'This happens to doctors and teachers too. If it is real, ring 1930 at once.'),
  uRealLeft: t('असली लोग दोबारा फ़ोन करेंगे। बुरा नहीं मानेंगे।', 'Real people will ring again. They will not mind.'),
  uRealTrusted: t('अगली बार पहले जाँच लें। इसमें कुछ नहीं जाता।', 'Next time you may check first. It costs nothing.'),
  uRealChecked: t('जाँचने पर असली लोग खुश होते हैं।', 'Real people are glad when you check.'),
  practise1930: t('1930 मिलाकर देखें (नकली)', 'Practise ringing 1930 (pretend)'),
  seeTricks: t('देखें, उसने क्या चाल चली', 'See how he did it'),
  seeSigns: t('कैसे पता चलता कि असली है?', 'How could you tell it was real?'),

  // Replay
  tricksTitle: t('उसके भेस में क्या-क्या था', 'What was in his costume'),
  signsTitle: t('असली होने के निशान', 'Signs that it was real'),
  said: t('उसने कहा', 'He said'),
  habitTitle: t('बस यह याद रखें', 'Just remember this'),
  again: t('एक बार फिर', 'Once more'),
  done: t('ठीक है', 'Done'),

  pCap: t('वर्दी', 'The uniform'),
  pClock: t('घड़ी', 'The clock'),
  pLock: t('ताला', 'The lock'),
  pSweet: t('मिठाई', 'The sweet'),
  pKey: t('चाबी', 'The key'),
  tCap: t('ताकि आप सोचे बिना मान लें। टोपी कोई भी पहन सकता है।', 'So you obey before you think. Anyone can wear a cap.'),
  tClock: t('ताकि पूछने का समय न मिले। असली दफ़्तर समय देता है।', 'So you have no time to ask. Real offices give time.'),
  tLock: t('ताकि आप अकेले रह जाएँ। “किसी को मत बताना” सुनें तो ज़रूर बताएँ।', 'So you stay alone with him. “Tell no one” means tell someone.'),
  tSweet: t('ताकि आप लालच में आएँ। आसान पैसा आसानी से ले जाता है।', 'So you start to hope. Easy money takes your money.'),
  tKey: t('ताकि वह “आपके लिए” सब करे। कोड, पिन और स्क्रीन किसी को नहीं।', 'So he does it “for you”. No code, PIN or screen for anyone.'),

  hCall: t('फ़ोन काटें। फिर जाने हुए नंबर पर खुद फ़ोन करें।', 'Hang up. Then ring back on a number you know.'),
  hArrest: t('वीडियो कॉल पर किसी की गिरफ़्तारी नहीं होती।', 'No one is ever arrested on a video call.'),
  hPin: t('पैसे लेने के लिए पिन कभी नहीं लगता।', 'You never enter a PIN to receive money.'),
  hNumber: t('नया नंबर? पहले पुराने नंबर पर पूछें।', 'New number? First ask on the old one.'),
  hLink: t('संदेश वाले लिंक से पैसे न भरें। खुद असली जगह पर जाएँ।', 'Never pay from a link in a message. Go there yourself.'),
  hEarn: t('कमाने के लिए पहले पैसे देने पड़ें, तो वह कमाई नहीं।', 'If you must pay to earn, it is not a job.'),
  hShare: t('स्क्रीन और कोड किसी को न दिखाएँ, न बताएँ।', 'Never show your screen or tell a code.'),
  hReal: t('जाँचना बुरा नहीं है। असली लोग इंतज़ार करते हैं।', 'Checking is not rude. Real people can wait.'),

  gNoFee: t('कोई पैसा नहीं माँगा।', 'They asked for no money.'),
  gNoHurry: t('कोई जल्दी नहीं थी।', 'There was no hurry.'),
  gNoSecret: t('कुछ छिपाने को नहीं कहा।', 'They asked for no secrets.'),
  gCallBack: t('खुद फ़ोन करने पर कोई एतराज़ नहीं था।', 'They were happy for you to ring back.'),
  gNoCode: t('कोई कोड या पिन नहीं माँगा।', 'They asked for no code or PIN.'),
  gCome: t('खुद आने और किसी को साथ लाने को कहा।', 'They asked you to visit, with company.'),

  // Home
  homeTitle: t('आपका नकली फ़ोन', 'Your pretend phone'),
  quiet: t('अभी शांत है।', 'All quiet for now.'),
  newCall: t('फ़ोन आ रहा है', 'A call is coming'),
  newVideo: t('वीडियो कॉल आ रही है', 'A video call is coming'),
  newChat: t('नया संदेश', 'A new message'),
  newGroup: t('आपको एक ग्रुप में जोड़ा गया', 'You were added to a group'),
  newSms: t('नया SMS', 'A new SMS'),
  open: t('देखें', 'Open'),
  notNow: t('अभी नहीं', 'Not now'),
  trunk: t('संदूक', 'The trunk'),
  realHelp: t('असली मदद', 'Real help'),
  card: t('याद का पर्चा', 'Card to keep'),
  again2: t('पुरानी कहानी फिर से', 'Play a story again'),
  settings: t('सेटिंग', 'Settings'),
  allDone: t('सारे भेस आप देख चुके। पर्चा छापकर घर में लगाएँ।', 'You have seen every costume. Print the card for home.'),

  // Trunk
  trunkLead: t('जो चालें आप पहचान चुके, वे यहाँ रखी हैं।', 'Tricks you have seen through are kept here.'),
  trunkEmpty: t('अभी खाली', 'Still empty'),

  // Settings
  shouting: t('चिल्लाना और धड़कन', 'Shouting and heartbeat'),
  on: t('चालू', 'On'),
  off: t('बंद', 'Off'),
  language: t('भाषा', 'Language'),
  phoneVoice: t('फ़ोन की आवाज़ में बोलना', 'Speak with the phone’s voice'),
  forget: t('सब भूल जाएँ', 'Forget everything'),
  forgetSure: t('हाँ, सब मिटा दें', 'Yes, erase it all'),
  about: t('बहुरूपिया पुराने ज़माने के भेस बदलने वाले कलाकार हैं। वे आख़िर में हमेशा बता देते हैं।', 'A bahurupiya is a travelling impersonator. In the end, he always tells you.'),
  privacy: t('यह ऐप कुछ भी बाहर नहीं भेजता। सब इसी फ़ोन पर रहता है।', 'This app sends nothing anywhere. Everything stays on this phone.'),

  // Real help
  thisIsReal: t('यह असली है', 'This is real'),
  helpLead: t('पैसे गए हों तो देर न करें। शर्म की कोई बात नहीं।', 'If money has gone, do not wait. There is no shame.'),
  call1930: t('1930 पर फ़ोन करें', 'Ring 1930'),
  call1930Sure: t('हाँ, सच में 1930 मिलाएँ', 'Yes, really ring 1930'),
  openPortal: t('cybercrime.gov.in खोलें', 'Open cybercrime.gov.in'),
  openPortalSure: t('हाँ, सरकारी वेबसाइट खोलें', 'Yes, open the government website'),
  bankToo: t('अपने बैंक को भी तुरंत बताएँ।', 'Tell your bank at once too.'),
  note1600: t('बैंक के सर्विस फ़ोन 1600 से शुरू होने चाहिए। फिर भी खुद फ़ोन करके जाँचें।', 'Banks must make service calls from 1600 numbers. Still, ring back yourself to check.'),
  source: t('स्रोत', 'Source'),

  // Pretend 1930
  dialTitle: t('1930 मिलाइए (नकली)', 'Dial 1930 (pretend)'),
  dialHint: t('एक-एक करके दबाएँ: 1, 9, 3, 0', 'Press one by one: 1, 9, 3, 0'),
  dialAnswer: t('“1930 से बोल रहे हैं। बताइए क्या हुआ, कब, और कितने पैसे गए।”', '“This is 1930. Tell us what happened, when, and how much.”'),
  dialDone: t('बस इतना ही। असल में भी ऐसे ही मिलाना है।', 'That is all. Dial it the same way if it is real.'),

  // Card
  cardTitle: t('फ़ोन पर ठगी से बचने का पर्चा', 'Stay safe on the phone'),
  c1: t('फ़ोन काटें। जाने हुए नंबर पर खुद फ़ोन करें।', 'Hang up. Ring back on a number you know.'),
  c2: t('वीडियो कॉल पर गिरफ़्तारी नहीं होती।', 'No one is arrested on a video call.'),
  c3: t('पैसे लेने के लिए पिन नहीं लगता।', 'No PIN is needed to receive money.'),
  cardHelp: t('पैसे गए? तुरंत 1930 · cybercrime.gov.in', 'Money gone? Ring 1930 · cybercrime.gov.in'),
  cardFamily: t('घर का भरोसे वाला नंबर (हाथ से लिखें):', 'A family number you trust (write it by hand):'),
  print: t('छापें या PDF बचाएँ', 'Print or save as PDF'),
} as const;

export type Key = keyof typeof S;
export const say = (key: Key, lang: Lang): string => S[key][lang];
