/* Articulate — curriculum content. Plain data, no logic.
   Numbers marked "guide" are practice targets, not research claims; research-backed
   values are added with sources in VOICE[*].evidence once verified. */

const FRAMEWORKS = [
  { id: 'prep', name: 'PREP', tagline: 'Point → Reason → Example → Point',
    when: 'Answering any question on the spot: meetings, Q&A, interviews, opinions.',
    why: 'People remember the first and last thing you say. Saying your point at the start and again at the end makes it stick. The reason and example in the middle make it believable.',
    steps: [
      { key: 'point', label: 'Point', hint: 'Your answer in one sentence. No warm-up.' },
      { key: 'reason', label: 'Reason', hint: 'Why is it true? One reason, not five.' },
      { key: 'example', label: 'Example', hint: 'One concrete case, number or mini-story.' },
      { key: 'point2', label: 'Point again', hint: 'Restate it, a little sharper.' } ],
    example: 'Point: We should ship the capture box as a data-collection device first.\nReason: Clinics will say yes to collecting data long before they say yes to a medical product.\nExample: Our last two pilot sites signed within a week because nothing touched the patient.\nPoint: So data collection first; the product follows the data.',
    drill: 'Answer in 45 seconds with PREP: "Should every engineer learn to speak in public?"' },
  { id: 'abt', name: 'ABT', tagline: 'And → But → Therefore',
    when: 'Explaining your research or a project in one breath. Elevator pitches. The opening of any talk.',
    why: 'A list of facts joined with "and… and… and" is boring. "But" adds tension, and "therefore" resolves it. That one twist turns information into a story.',
    steps: [
      { key: 'and', label: 'AND (setup)', hint: 'The normal world: fact + fact.' },
      { key: 'but', label: 'BUT (problem)', hint: 'The tension or the thing that breaks.' },
      { key: 'therefore', label: 'THEREFORE (action)', hint: 'What you do about it.' } ],
    example: 'Endoscopists do hundreds of procedures a year AND they hold awkward postures for hours. BUT nobody measures that strain until their back gives out. THEREFORE we built a sensor system that flags bad posture in real time.',
    drill: 'Explain your PhD in one ABT sentence. Say it out loud 3 times, faster each time.' },
  { id: 'scqa', name: 'SCQA', tagline: 'Situation → Complication → Question → Answer',
    when: 'Updates to your boss, emails, proposals, the opening of a technical talk.',
    why: 'This is the start of the Minto Pyramid. It gets the listener to agree on the context, makes them feel the problem, and then gives the answer they now want.',
    steps: [
      { key: 's', label: 'Situation', hint: 'What everyone already agrees on.' },
      { key: 'c', label: 'Complication', hint: 'What changed or went wrong.' },
      { key: 'q', label: 'Question', hint: 'The question this raises (can stay implicit).' },
      { key: 'a', label: 'Answer', hint: 'Your recommendation, in one line.' } ],
    example: 'S: The simulator runs fine in the lab. C: At the conference booth we will have 4 hours of nonstop use and no Wi-Fi. Q: How do we keep it running? A: Pre-load everything offline and bring a second unit as a hot spare.',
    drill: 'Give a 60-second SCQA update on something you are working on this week.' },
  { id: 'pyramid', name: 'Answer First', tagline: 'Answer → 3 supports → details only if asked',
    when: 'Senior people, busy people, anyone who asks "so what is the bottom line?"',
    why: 'Busy listeners decide in the first 10 seconds whether to keep listening. Give the conclusion first, then group your support into three buckets so they can follow you.',
    steps: [
      { key: 'answer', label: 'Answer', hint: 'The conclusion in one sentence.' },
      { key: 's1', label: 'Support 1', hint: 'Strongest reason.' },
      { key: 's2', label: 'Support 2', hint: 'Second reason.' },
      { key: 's3', label: 'Support 3', hint: 'Third reason (or drop it — two is fine).' } ],
    example: 'Answer: We should use the ESP32-P4. 1) It already drives our display. 2) It costs less than half of the alternative. 3) The team knows its toolchain.',
    drill: 'Your manager asks: "Is the project on track?" Answer-first, 30 seconds.' },
  { id: 'star', name: 'STAR', tagline: 'Situation → Task → Action → Result',
    when: 'Interviews, "tell me about a time…", case stories, LinkedIn posts.',
    why: 'A story with a clear result shows competence better than adjectives. Spend most of the time on Action; that is where you show how you think.',
    steps: [
      { key: 's', label: 'Situation', hint: 'Where/when, in one or two lines.' },
      { key: 't', label: 'Task', hint: 'What you were responsible for.' },
      { key: 'a', label: 'Action', hint: 'What YOU did, step by step — about 60% of your time (MIT career office split: S 20 / T 10 / A 60 / R 10).' },
      { key: 'r', label: 'Result', hint: 'Outcome, ideally with a number, plus what you learned.' } ],
    example: 'S: Our PCB vendor slipped by three weeks before a demo. T: I owned the hardware schedule. A: I split the order, moved the critical boards to a second vendor and re-ran the BOM for parts in stock. R: We demoed on time; the split cost 8% more and saved the launch.',
    drill: 'Tell a 90-second STAR story about solving a hard problem.' },
  { id: 'pas', name: 'PAS', tagline: 'Problem → Agitate → Solution',
    when: 'Pitches, asking for budget, persuading a team to change something.',
    why: 'People act to avoid pain more than to gain. Name the problem, make its cost concrete, then offer the fix.',
    steps: [
      { key: 'p', label: 'Problem', hint: 'The pain, in their words.' },
      { key: 'a', label: 'Agitate', hint: 'What it costs: time, money, risk, frustration.' },
      { key: 's', label: 'Solution', hint: 'Your fix and the first step.' } ],
    example: 'P: Every study session we lose 20 minutes syncing recordings by hand. A: That is 10 hours over the study, and one wrong file name already cost us a participant. S: An auto-upload script; I can have it running by Friday.',
    drill: 'Pitch a small change at your work in 60 seconds with PAS.' },
  { id: 'wsn', name: 'What / So what / Now what', tagline: 'Fact → Meaning → Action',
    when: 'Reporting results, data, meeting recaps, reflecting after an event.',
    why: 'Engineers often stop after "what". The meaning and the next action are what listeners actually need.',
    steps: [
      { key: 'what', label: 'What?', hint: 'The fact or result.' },
      { key: 'so', label: 'So what?', hint: 'Why it matters.' },
      { key: 'now', label: 'Now what?', hint: 'What happens next / what you ask for.' } ],
    example: 'What: 7 of 10 participants exceeded the neck-flexion threshold. So what: Posture risk is the norm, not the exception. Now what: We add real-time alerts in the next study arm.',
    drill: 'Report one result from your week in 45 seconds with What/So what/Now what.' },
  { id: 'three', name: 'Rule of Three', tagline: 'Group everything in threes',
    when: 'Lists, key messages, closing lines, humour.',
    why: 'Three is the smallest number that makes a pattern and the largest most listeners hold without notes. "Faster, cheaper, safer" sticks; five adjectives do not.',
    steps: [
      { key: 'one', label: 'One', hint: 'First item.' },
      { key: 'two', label: 'Two', hint: 'Second item, same grammatical shape.' },
      { key: 'three', label: 'Three', hint: 'Third item — the strongest, or the twist.' } ],
    example: 'This board is smaller, cooler and half the price.',
    drill: 'Describe your city, your job and your best friend — each in a list of three.' },
  { id: 'hsp', name: 'Hook → Story → Point', tagline: 'Grab → Show → Land',
    when: 'Opening a talk, a toast, a LinkedIn video, any time you need attention fast.',
    why: 'Starting with "Hi, I am… today I will talk about…" wastes the moment when attention is highest. Open with a question, a surprising fact or the middle of a scene.',
    steps: [
      { key: 'hook', label: 'Hook', hint: 'A question, a surprising number, or "It was 2 a.m. and the board was smoking."' },
      { key: 'story', label: 'Story', hint: '3–5 sentences: who, what happened, the turn.' },
      { key: 'point', label: 'Point', hint: 'The one lesson, said plainly.' } ],
    example: 'Hook: Has your back ever hurt after a long day? Story: A gastroenterologist told me she wears a brace every Friday… Point: The people who care for us need someone measuring their health too.',
    drill: 'Open a 60-second talk about a hobby with a hook in the first sentence.' },
  { id: 'ppf', name: 'Past → Present → Future', tagline: 'Where we were → are → are going',
    when: 'Status talks, team speeches, introducing yourself, toasts.',
    why: 'It is the easiest structure to remember under pressure. Time order needs no notes.',
    steps: [
      { key: 'past', label: 'Past', hint: 'Where it started.' },
      { key: 'present', label: 'Present', hint: 'Where it stands now.' },
      { key: 'future', label: 'Future', hint: 'Where it is going and why that excites you.' } ],
    example: 'Past: I started with a 3D-printed prosthetic hand. Present: I build sensor systems for endoscopy. Future: I want those systems in every clinic.',
    drill: 'Introduce yourself in 45 seconds with Past/Present/Future.' },
  { id: 'monroe', name: "Monroe's Sequence", tagline: 'Attention → Need → Satisfaction → Visualise → Action',
    when: 'Persuasive talks of 3+ minutes, fundraising, calls to action.',
    why: 'A classic persuasion structure from speech classes. Showing the future with and without your solution makes people want to act.',
    steps: [
      { key: 'att', label: 'Attention', hint: 'Hook.' },
      { key: 'need', label: 'Need', hint: 'The problem and who it hurts.' },
      { key: 'sat', label: 'Satisfaction', hint: 'Your solution and how it works.' },
      { key: 'vis', label: 'Visualise', hint: 'Paint the future with it (and without it).' },
      { key: 'act', label: 'Action', hint: 'One specific thing the audience does now.' } ],
    example: '',
    drill: 'Build a 2-minute talk convincing your friends to start strength training.' },
  { id: 'humour', name: 'Setup → Twist (+ callback)', tagline: 'Build a pattern, then break it',
    when: 'Being lighter in conversation, warming up a room, toasts.',
    why: 'A joke is a surprise that still makes sense. The setup leads people to expect one thing and the twist gives them another. A callback brings an earlier funny line back later; it rewards people for listening and is one of the easiest laughs to get.',
    steps: [
      { key: 'setup', label: 'Setup', hint: 'A true, specific observation. Fewer words = better.' },
      { key: 'pattern', label: 'Pattern', hint: 'Two normal items (rule of three).' },
      { key: 'twist', label: 'Twist', hint: 'Third item breaks the pattern. Put the funny word LAST.' },
      { key: 'callback', label: 'Callback (optional)', hint: 'Bring the twist back later: leave some distance, heighten it rather than repeat it, and use the same distinctive phrase so people recognise it.' } ],
    example: 'Setup: My PhD has taught me three things. Pattern: Python, patience… Twist: …and the exact opening hours of every Döner shop in Würzburg.',
    drill: 'Write 3 setup→twist lines about your week. Say them with a pause before the twist.' }
];

/* Voice science lessons. "physics" = how the body/sound works; "target" = what the app measures. */
const VOICE = [
  { id: 'breath', name: 'Breath: the power supply', icon: '🫁',
    evidence: 'Max phonation time (sustained "ah", best of 3): adults commonly reach 15–20 s (Sydney Voice Lab); studies report means of ~28 s for men and ~23 s for women aged 20–49 (Wang & Huang 2004). It reflects how efficiently the vocal folds use air more than lung size (Solomon 2000). Slow breathing gives a small-to-moderate reduction in anxiety (meta-analysis, Fincham 2023).',
    physics: 'Your voice is air pushed through vibrating vocal folds. The diaphragm and the rib muscles control the air pressure under the folds (subglottal pressure). Shallow chest breathing gives you short, shaky phrases. A low, slow breath into the belly gives you steady pressure, so your sentences finish strong instead of fading out.',
    good: 'Phrases end with energy. You breathe at commas and full stops, not in the middle of an idea.',
    mistakes: ['Raising the shoulders when breathing in', 'Talking until you run out of air', 'Holding your breath when nervous'],
    metric: 'Max phonation time (how long you hold one "aah") and longest unbroken phrase.' },
  { id: 'pace', name: 'Pace: speed with intent', icon: '⏱️',
    evidence: 'Lecture speech typically runs ~125–160 wpm, against 190–230 wpm in casual conversation (Tauroza & Allison 1990). Listeners processed persuasive messages less well between 174 and 202 wpm (Guyer et al. 2025). Microsoft Speaker Coach flags pace outside 100–165 wpm. App guide: 130–160 wpm.',
    physics: 'Every word takes time to articulate and time for the listener to process. Going too fast blurs consonants and leaves no processing time. Going too slow drains energy. Good speakers vary their speed: slower for key points and numbers, faster for stories and excitement.',
    good: 'Mostly conversational speed, slowing down deliberately for the important line.',
    mistakes: ['Speeding up when nervous', 'The same speed for every sentence', 'Rushing the last sentence to "get it over with"'],
    metric: 'Words per minute (WPM) across the whole take, plus articulation rate (WPM with the pauses removed).' },
  { id: 'pause', name: 'Pause: the power of silence', icon: '⏸️',
    evidence: "Pauses of about 500 ms improved listeners' recall of what followed; 200 ms did not (Elmers et al. 2021). The median pause in read speech is about 500 ms (Campione & Véronis 2002). Caution: a 1.2 s silence before answering a question made a speaker seem less knowledgeable (Matzinger 2025), so pause inside answers, not before them.",
    physics: 'A pause gives the listener\'s working memory time to store what you just said, and it lets you breathe and plan your next sentence. A silent pause sounds confident. A filled pause ("umm") sounds unsure, even though it lasts the same time.',
    good: 'Pause before the key word, after a question, and between ideas. Stay silent for 1–2 seconds; it feels long to you, not to them.',
    mistakes: ['Filling every gap with "um / so / like"', 'Pausing in the middle of a phrase instead of between phrases'],
    metric: 'Pause count, average pause length, long pauses (>1.2 s).' },
  { id: 'pitch', name: 'Pitch: melody and meaning', icon: '🎵',
    evidence: "Pitch variation predicted rated liveliness (r = .83), with low-variation speech heard as monotone (Hincks 2005). Healthy readers show an F0 SD of about 2.4–2.5 semitones, against ~1.5–1.7 in clinically monotone speech (Rusz 2011); the app's guide is ≥2.5 st. In Niebuhr's charisma studies, widening pitch range raised rated charisma, while shifting overall pitch by 2 semitones had no effect.",
    physics: 'Pitch is how fast your vocal folds vibrate (the fundamental frequency, F0). Tighter, thinner folds vibrate faster and sound higher. Your melody carries meaning: pitch falls at the end of a statement (certainty) and rises for a question or a list that continues. A narrow pitch range sounds monotone; the listener hears "bored" or "unsure."',
    good: 'Wide pitch movement on key words, and a firm downward step at the end of each statement.',
    mistakes: ['Upspeak (every sentence ending up like a question)', 'Monotone when reading slides', 'Pitch creeping up under stress'],
    metric: 'Pitch range (semitones, 10th–90th percentile) and pitch variability (SD in semitones).' },
  { id: 'power', name: 'Power: volume and projection', icon: '🔊',
    evidence: "Average loudness barely predicts charisma; loudness peaks on the stressed words do (Niebuhr & Skarnitzl 2021). So vary: lift the key word, don't just get louder overall.",
    physics: 'Loudness comes from air pressure and how efficiently your folds close, not from squeezing your throat. Resonance (the spaces of your throat, mouth and nose) amplifies the sound for free. Humming and "ng" sounds teach you to feel that buzz in your face.',
    good: 'You can be heard at the back of the room without strain. You vary volume: you sometimes drop it to pull people in.',
    mistakes: ['Shouting from the throat', 'Trailing off at sentence ends', 'Same volume all the time'],
    metric: 'Loudness variation (SD of dB while speaking).' },
  { id: 'artic', name: 'Articulation: crisp consonants', icon: '👄',
    physics: 'Vowels carry the volume; consonants carry the meaning. Consonants are fast blocks and releases of air made by the lips (p, b, m), the tongue tip (t, d, n, l) and the back of the tongue (k, g). Lazy articulators smear these into mush, especially when you speed up or speak a second language.',
    good: 'Final consonants are audible ("tes-T", not "tes"), and you open your jaw for the vowels.',
    mistakes: ['Dropping word endings', 'Tight jaw / speaking through the teeth', 'Speeding up instead of articulating'],
    metric: 'Twister speed at constant clarity; Gemini clarity score.' },
  { id: 'fillers', name: 'Fillers: delete the "umm"', icon: '🚫',
    evidence: "Conversation averages about 2.6 fillers per 100 words (Bortfeld 2001), roughly 4 per minute, so the app's target is under 3/min. Awareness training cut fillers in every participant across small single-case studies (JABA), and a live cue plus a count halved filler rates in Kwon 2024. Fillers don't hurt comprehension much (Fraundorf & Watson 2011); what they cost is perceived confidence.",
    physics: 'Fillers are your brain holding the turn while it plans the next words. You can\'t remove the planning time, but you can make it silent. The trick is awareness first (count them), then swap: when you feel an "um" coming, close your mouth and pause.',
    good: 'Fillers are rare. Silence replaces them.',
    mistakes: ['Starting every answer with "so…"', '"like", "basically", "actually", "you know" as glue'],
    metric: 'Fillers per minute (from the Gemini transcript).' },
  { id: 'emph', name: 'Emphasis: steer the meaning', icon: '🎯',
    physics: 'Stress = a little higher, a little louder, a little longer. "I did not say SHE stole it" and "I did not say she stole IT" mean different things. Emphasis tells the listener which word carries the meaning.',
    good: 'One stressed word per phrase, chosen on purpose.',
    mistakes: ['Stressing everything (= stressing nothing)', 'Stressing small words like "the", "and"'],
    metric: 'Pitch variability on emphasis drills.' }
];

VOICE.push({ id: 'nerves', name: 'Nerves: use them', icon: '⚡',
  evidence: 'Across 30 randomised trials, training for fear of public speaking had a large effect (g = 0.74), and app/online versions worked about as well as face-to-face (Ebrahimi 2019). Saying "I am excited" made speakers more persuasive in Brooks 2014 (d = .68), but a 2025 replication did not find the performance gain, so treat it as optional.',
  physics: 'Nervousness is your body preparing to perform: faster heart, faster breathing, more energy. That arousal is the same whether you call it fear or excitement. Practising in front of the mic again and again is exposure, the best-supported way to shrink speaking anxiety.',
  good: 'Before speaking: 3 slow breaths with long exhales, then (optionally) tell yourself "I am excited". Then start with your first line, which you know by heart.',
  mistakes: ['Trying to "calm down" completely', 'Avoiding practice because recordings feel awkward', 'Improvising your first sentence'],
  metric: 'Your streak and the number of recordings: exposure is the training.' });

const TWISTERS = [
  'Red leather, yellow leather.',
  'Unique New York, you know you need unique New York.',
  'The lips, the teeth, the tip of the tongue.',
  'She sells seashells by the seashore.',
  'Peter Piper picked a peck of pickled peppers.',
  'Toy boat. Toy boat. Toy boat.',
  'Six slick slim sycamore saplings.',
  'Big black bug bit a big black bear.',
  'A proper copper coffee pot.',
  'Freshly fried flying fish.',
  'Truly rural, truly rural.',
  'Eleven benevolent elephants.',
  'Irish wristwatch, Swiss wristwatch.',
  'Specific Pacific statistics.'
];

/* Original reading passages. '/' = short pause, '//' = long pause, *word* = emphasise. */
const PASSAGES = {
  bridge: { title: 'The Bridge', text: 'Every bridge you have ever crossed / was once a drawing on someone\'s desk. // Before the steel, / before the concrete, / there was a person / who looked at a river / and said: / *we can cross this.* // Engineering is not about numbers. / It is about *courage* / written in numbers. // The next time you walk across a bridge, / remember: / somebody *believed* first.' },
  clinic: { title: 'Monday at the Clinic', text: 'At seven in the morning / the clinic is quiet. // By eight, / the first patient is on the table, / and the doctor has already made forty small decisions / that nobody will ever see. // We build tools for those decisions. / Not to *replace* the doctor, / but to give her *one more pair of eyes* / when she is tired, / rushed, / and still expected to be *perfect.*' },
  practice: { title: 'On Practice', text: 'Nobody is born articulate. // The speakers you admire / practised in rooms you never saw, / in front of mirrors, / in cars, / in the shower. // They sounded *terrible* at first. / Then *less* terrible. / Then *good.* // Skill is not a gift. / It is a *receipt* / for the hours you put in. // So / let us put in the hours.' },
  coffee: { title: 'Coffee Physics', text: 'A cup of coffee cools / because the hottest molecules escape first. // That is why the first sip burns / and the last sip disappoints. // Blow on it, / and you speed up the escape. / Add a lid, / and you trap it. // Physics is not in a textbook. / It is in your *hand,* / every single *morning.*' }
};

const TOPICS = [
  'The most useful thing you learned this year', 'Why people should learn to cook one dish perfectly', 'Your favourite tool and why',
  'Is remote work better than office work?', 'What makes a good teacher', 'The best trip you ever took', 'Explain Wi-Fi to your grandmother',
  'Why do we procrastinate?', 'A product you would design for doctors', 'Is social media making us smarter or dumber?',
  'The perfect weekend', 'What 3D printing will change in 10 years', 'Should Germany switch to 4-day work weeks?',
  'The most overrated technology', 'How to make friends in a new country', 'What your hometown taught you',
  'Advice to your 18-year-old self', 'Why coffee beats tea (or vice versa)', 'The future of hospitals', 'A habit that changed your life',
  'Is a PhD worth it?', 'The best way to learn a language', 'What makes a joke funny', 'Explain a PCB to a 10-year-old',
  'Your dream startup', 'Why gyms should be open 24/7', 'One thing you would change about university', 'The worst advice you ever got',
  'What makes a great leader', 'Cars vs trains for travel in Europe'
];

const RANDOM_WORDS = ['umbrella', 'volcano', 'spreadsheet', 'penguin', 'karaoke', 'magnet', 'pizza', 'elevator', 'passport', 'thunder',
  'robot', 'mango', 'lighthouse', 'bicycle', 'microscope', 'pillow', 'satellite', 'chess', 'mirror', 'sandwich'];

/* Drill types: guided (timed steps), sustain (hold a sound, measured), glide (pitch sweep, measured),
   read (passage/twisters, WPM from known word count), speak (free speech + Gemini analysis). */
const DRILLS = {
  box:   { title: 'Box Breathing', cat: 'breath', type: 'guided', mins: 2,
    why: 'Slow breathing with a long exhale calms the nervous system before you speak and trains breath control.',
    steps: [['Breathe in through the nose', 4], ['Hold', 4], ['Breathe out slowly through the mouth', 4], ['Hold', 4]], rounds: 6 },
  belly: { title: 'Belly Breath', cat: 'breath', type: 'guided', mins: 2,
    why: 'Teaches you to breathe low with the diaphragm instead of lifting your shoulders.',
    steps: [['Hand on belly. Breathe in, let the belly push your hand out', 4], ['Breathe out on a soft "fff", belly comes back', 6]], rounds: 8 },
  hiss:  { title: 'Long Hiss', cat: 'breath', type: 'sustain', mins: 2, sound: 'sss',
    why: 'A steady hiss trains even air pressure, which is the basis of steady volume. Your longest hiss is tracked.',
    howto: ['Take a low belly breath', 'Hiss "sssss" as long and as evenly as you can', 'Keep the volume flat; don\'t squeeze at the end'] },
  mpt:   { title: 'Max "Aah"', cat: 'breath', type: 'sustain', mins: 2, sound: 'aah',
    why: 'Maximum phonation time is a standard voice-clinic measure of breath and fold efficiency. Track your own trend.',
    howto: ['Sit or stand tall. Low breath in', 'Say "aaah" at a comfortable pitch and volume', 'Hold it as long as you can without straining. 3 attempts; best counts'] },
  hum:   { title: 'Hum + Lip Trill Warm-up', cat: 'resonance', type: 'guided', mins: 3,
    why: 'Humming and lip trills warm the folds gently and make you feel resonance ("buzz") in your face.',
    steps: [['Hum "mmm" on a comfortable note; feel lips buzz', 10], ['Lip trill "brrr" sliding up and down', 10], ['Hum into "mmm-AH", opening the mouth', 10], ['Rest and swallow', 5]], rounds: 3 },
  siren: { title: 'Pitch Siren', cat: 'pitch', type: 'glide', mins: 2,
    why: 'Sliding from your lowest to your highest comfortable note stretches your usable pitch range. More range = less monotone.',
    howto: ['On "ooo" or "ng", slide from your lowest comfortable note to your highest', 'Then back down. Smooth like a siren', 'Do it 3 times in one recording. Never strain'] },
  jaw:   { title: 'Jaw & Tongue Release', cat: 'artic', type: 'guided', mins: 2,
    why: 'A loose jaw and an awake tongue make crisp consonants possible.',
    steps: [['Massage the jaw muscles in small circles', 15], ['Let the jaw hang; say "ya-ya-ya" loosely', 10], ['Tongue circles inside lips, both directions', 15], ['"Puh-tuh-kuh" slow, then faster', 15]], rounds: 1 },
  ptk:   { title: 'Puh-Tuh-Kuh Bursts', cat: 'artic', type: 'read', mins: 2, words: 36,
    why: 'Lips (p), tongue tip (t), tongue back (k): the three places of consonants. Speed with clarity.',
    text: 'puh tuh kuh puh tuh kuh puh tuh kuh puh tuh kuh\nbuh duh guh buh duh guh buh duh guh buh duh guh\npuh tuh kuh buh duh guh puh tuh kuh buh duh guh' },
  tw:    { title: 'Tongue Twisters', cat: 'artic', type: 'read', mins: 3, twisters: 4,
    why: 'Twisters overload your articulators. Go slowly and clearly first, then add speed. Clarity always beats speed.',
    howto: ['Read each line 3 times: slow, medium, fast', 'Over-articulate: big jaw, crisp endings', 'Restart a line if you blur it'] },
  pen:   { title: 'Pen-in-Mouth Over-articulation', cat: 'artic', type: 'read', mins: 3, passage: 'practice',
    why: 'Reading with a pen held lightly between your teeth forces the tongue and lips to work harder. Without the pen you sound noticeably crisper.',
    howto: ['Read the passage once silently, with a pen across your teeth (no recording)', 'Remove the pen', 'Record the passage clearly. Feel the difference'] },
  pause: { title: 'Pause Marks', cat: 'pause', type: 'read', mins: 3, passage: 'bridge',
    why: '/ = short pause (½ s), // = long pause (1–2 s), *word* = stress it. Your pauses are measured and compared with the marks.',
    howto: ['Breathe at every //', 'Make the // pauses feel uncomfortably long', 'Stress the *starred* words: slightly higher, louder, longer'] },
  pace:  { title: 'Pace Control', cat: 'pace', type: 'read', mins: 3, passage: 'clinic', pace: true,
    why: 'Reading at a set target speed builds an internal metronome. You will learn what "too fast" feels like.',
    howto: ['Choose a target WPM below (try 145; talks typically run 130–160)', 'Read at that pace, respecting the pauses', 'Check your measured WPM; repeat once, adjusting'] },
  coffee:{ title: 'Read with Melody', cat: 'pitch', type: 'read', mins: 3, passage: 'coffee',
    why: 'Exaggerate the melody: rise on questions, step down at full stops, jump up on starred words. Your pitch range is measured.',
    howto: ['Read like a children\'s storyteller: 2x more melody than feels normal', 'End each statement with a clear downward step', 'Compare your pitch range with your baseline'] },
  emph:  { title: 'Emphasis Shift', cat: 'emph', type: 'read', mins: 2, words: 49,
    why: 'Same words, different stressed word = different meaning. This trains deliberate emphasis.',
    text: 'I did not say she stole the money.  (stress: I)\nI did not say she stole the money.  (stress: NOT)\nI did not say she stole the money.  (stress: SAY)\nI did not say she stole the money.  (stress: SHE)\nI did not say she stole the money.  (stress: STOLE)\nI did not say she stole the money.  (stress: MONEY)\nI did not say she stole the money.  (no stress — notice how flat it is)' },
  jam:   { title: 'Just a Minute', cat: 'fillers', type: 'speak', mins: 2, secs: 60, topic: 'random',
    why: 'Speak for 60 seconds with no hesitation, no repetition and no filler words. Fillers are counted.',
    howto: ['Read the topic, take one breath', 'Talk for 60 s. When you feel an "umm", close your mouth and pause instead', 'Don\'t stop: a silent pause is fine, an "um" is a point lost'] },
  word:  { title: 'Random Word Story', cat: 'impromptu', type: 'speak', mins: 2, secs: 60, topic: 'word',
    why: 'Improvisation drill: link a random word to a story with a point. It trains fast structuring.',
    howto: ['You get a random word', 'Start speaking within 5 seconds', 'Hook → story → point: end with a lesson'] },
  eli5:  { title: 'Explain It to a 10-Year-Old', cat: 'impromptu', type: 'speak', mins: 2, secs: 60,
    prompt: 'Explain what you do at work (or your PhD) to a curious 10-year-old. No jargon. One analogy.',
    why: 'If you can explain it simply, you understand it. Clear speakers translate jargon into images.',
    howto: ['Use one analogy from daily life', 'Short sentences', 'End with why it matters to them'] },
  lengths:{ title: 'Three Lengths', cat: 'impromptu', type: 'speak', mins: 3, secs: 105,
    prompt: 'Say the same idea three times: in 10 seconds, then 30 seconds, then 60 seconds. Topic: why your current project matters.',
    why: 'Articulate people can zoom in and out. The 10-second version forces you to find your real point.',
    howto: ['10 s: one sentence', '30 s: point + one reason + one example', '60 s: full PREP'] },
  treasure: { title: '6-Step Voice Warm-up', cat: 'resonance', type: 'guided', mins: 3,
    why: 'Julian Treasure\'s TED warm-up, in his order: release tension, wake the lips, buzz, free the tongue, then stretch the range. Honest note: research mostly shows warm-ups make the voice feel more comfortable; the evidence that they improve performance is weak.',
    steps: [['Arms up, big breath, sigh out "aaah" as arms fall', 6], ['"Ba-ba-ba-ba" — exaggerate the lips', 8], ['Lip trill "brrrr" like a child\'s car', 8], ['"La-la-la-la" — big, exaggerated tongue', 8], ['Rolled R "rrrrr" (or "drrr")', 6], ['Siren on "weee": high to low, smooth', 8]], rounds: 2 },
  hiss2: { title: 'Hiss Intervals', cat: 'breath', type: 'guided', mins: 3,
    why: 'Vinh Giang\'s breath-support drill: long controlled hisses with quick low breaths build steady air pressure for longer phrases.',
    steps: [['Hiss "sssss" evenly', 10], ['Breathe in low, belly out', 4], ['Hiss "sssss" evenly', 10], ['Breathe out, relax', 4]], rounds: 5 },
  wrongname: { title: 'Shout the Wrong Name', cat: 'impromptu', type: 'guided', mins: 2,
    why: 'A Stanford improv game. Calling things by the wrong name switches off your inner editor; Stanford\'s improv teacher says the mindset loosens after about 45 seconds. Less filtering means fewer "umm"s.',
    steps: [['Point at objects around you and say their REAL names, fast', 20], ['Now say the name of the PREVIOUS object you pointed at', 20], ['Now call each object ANY wrong name, fast, out loud', 40]], rounds: 1 },
  spine: { title: 'Story Spine', cat: 'story', type: 'speak', mins: 2, secs: 75,
    prompt: 'Tell a true story from your life using the Story Spine: "Once upon a time… Every day… Until one day… Because of that… Because of that… Until finally… Ever since then…"',
    why: 'An improv storytelling skeleton. It gives any anecdote a beginning, a turn and an ending, which is exactly what rambling stories lack.',
    howto: ['Say each spine phrase out loud as a signpost', 'Keep each beat to 1–2 sentences', 'End on "Ever since then…" plus the lesson'] },
  nofill: { title: 'Filler Restart', cat: 'fillers', type: 'speak', mins: 3, secs: 60, topic: 'random',
    why: 'A debate-coach game: any filler word means you start over. It makes fillers painful enough that you start to notice them.',
    howto: ['Speak on the topic', 'If you say um/uh/like/so — stop, tap the button, start again', 'Goal: one clean 60 seconds'] },
  shrink: { title: 'Shrinking Retell (4/3/2, short)', cat: 'impromptu', type: 'speak', mins: 4, secs: 165,
    prompt: 'Tell the SAME story three times without stopping the recording: 90 seconds, then 45 seconds, then 30 seconds. Story: the hardest technical problem you solved this year.',
    why: 'Adapted from the 4/3/2 fluency drill (retelling the same content in less and less time). In de Jong & Perfetti 2011 it shortened mean pauses, and the gain carried over to new topics. This is a shortened version.',
    howto: ['Retell 1: 90 s, full story', 'Retell 2: 45 s, cut the side details', 'Retell 3: 30 s, only the point and the result'] },
  review: { title: 'Like / Don\'t-Like Review', cat: 'impromptu', type: 'guided', mins: 5,
    why: 'TJ Walker\'s self-video method: judge your own recording in two columns, fix the "don\'t like" list, record again and compare. Use it on your latest saved take (Progress → History).',
    steps: [['Play your latest recording. Write 3 things you LIKE', 90], ['Play it again. Write 3 things you DON\'T like', 90], ['Pick the ONE don\'t-like to fix and re-record now (Free record)', 60]], rounds: 1 },
  frame: { title: 'One Frame, One Issue', cat: 'impromptu', type: 'speak', mins: 2, secs: 45,
    prompt: 'Open a hard conversation in 3 lines: name the topic, state the outcome you want, then ask "Sound good?". Topic: you need your supervisor to approve two weeks of focused writing time.',
    why: 'Jefferson Fisher\'s anti-rambling opener: set one frame and one issue before you say anything else. It stops you wandering.',
    howto: ['"I want to talk about…" (one topic)', '"What I\'m hoping for is…" (one outcome)', '"Sound good?" — then stop talking'] },
  joke:  { title: 'Setup → Twist', cat: 'humour', type: 'speak', mins: 3, secs: 60,
    prompt: 'Tell three short "rule of three with a twist" lines about your week, e.g. "This week I learned three things: …". Pause before every twist.',
    why: 'Timing is mostly a pause before the surprise and putting the funniest word at the very end.',
    howto: ['Two normal items, one unexpected', 'Pause half a second before the twist', 'Smile on the twist; don\'t laugh first'] }
};

/* 16-day sprint: Mon 14 Dec → Tue 29 Dec 2026. Each day: warm-up, drill, learn, speak.
   learn: 'v:<voiceId>' lesson | 'f:<frameworkId>' lesson | 's:<frameworkId>' write script in Script Lab | 'review'
   speak: challenge object. Day 1 and day 16 share the benchmark prompt so you can compare. */
const BENCH = { prompt: 'Benchmark: Talk for 90 seconds about what you work on and why it matters. No preparation.', secs: 90, bench: true };

const PLAN = [
  { theme: 'Baseline + Breath', warm: 'belly', drill: 'mpt', learn: 'v:breath', speak: BENCH },
  { theme: 'PREP basics', warm: 'box', drill: 'hiss', learn: 'f:prep', speak: { prompt: 'Answer with PREP: "What is the most important skill for an engineer?"', secs: 60, fw: 'prep' } },
  { theme: 'Pace', warm: 'treasure', drill: 'pace', learn: 'v:pace', speak: { prompt: 'Explain how your favourite device works. Aim for 140–160 WPM, slow down for the key point.', secs: 60 } },
  { theme: 'Pause & fillers', warm: 'box', drill: 'pause', learn: 'v:fillers', speak: { drill: 'jam' } },
  { theme: 'ABT storytelling', warm: 'jaw', drill: 'tw', learn: 'f:abt', speak: { prompt: 'Explain your PhD or main project with ABT (And, But, Therefore). 45 seconds.', secs: 45, fw: 'abt' } },
  { theme: 'Articulation', warm: 'treasure', drill: 'ptk', learn: 'v:artic', speak: { drill: 'eli5' } },
  { theme: 'Melody & pitch', warm: 'hum', drill: 'siren', learn: 'v:pitch', speak: { prompt: 'Tell the story of the best day of your year. Exaggerate the melody: rise, fall, jump on key words.', secs: 75 } },
  { theme: 'Answer first (SCQA)', warm: 'belly', drill: 'frame', learn: 'f:scqa', speak: { prompt: 'SCQA update: a problem you are solving right now and your recommendation.', secs: 60, fw: 'scqa' } },
  { theme: 'Write your first script', warm: 'box', drill: 'emph', learn: 's:prep', speak: { prompt: 'Deliver the script you wrote today (or improvise it) without reading word for word.', secs: 75, fw: 'prep' } },
  { theme: 'Impromptu', warm: 'wrongname', drill: 'word', learn: 'f:pyramid', speak: { prompt: 'Answer first: "Should hospitals use AI to monitor doctors?" Answer, then 3 reasons.', secs: 60, fw: 'pyramid' } },
  { theme: 'Stories (STAR)', warm: 'jaw', drill: 'spine', learn: 'f:star', speak: { prompt: 'STAR story: a time you fixed something under pressure.', secs: 90, fw: 'star' } },
  { theme: 'Humour', warm: 'hum', drill: 'joke', learn: 'f:humour', speak: { prompt: 'Introduce yourself at a party in 45 seconds. Include one rule-of-three twist.', secs: 45, fw: 'humour' } },
  { theme: 'Persuasion (PAS)', warm: 'hiss2', drill: 'shrink', learn: 'f:pas', speak: { prompt: 'Pitch one change at your lab/work with PAS.', secs: 60, fw: 'pas' } },
  { theme: 'Power & emphasis', warm: 'belly', drill: 'review', learn: 'v:power', speak: { prompt: 'Give a 60-second toast for a friend. Hook first, vary volume, end with a strong line.', secs: 60, fw: 'hsp' } },
  { theme: 'Full talk prep + nerves', warm: 'treasure', drill: 'nofill', learn: 's:hsp', speak: { prompt: 'Rehearse a 2-minute talk: Hook → Story → Point. Use the script you wrote.', secs: 120, fw: 'hsp' } },
  { theme: 'Final + re-benchmark', warm: 'box', drill: 'mpt', learn: 'review', speak: BENCH }
];

const COACH_PERSONA = `You are "Coach Ari", a warm, energetic, motivating public-speaking coach. You speak plainly in short sentences, like a friendly personal trainer for the voice. Your student is an engineer and PhD researcher in medical technology (endoscopy) who wants to be the most articulate person in the room, plus a bit more charming and funny in casual talk. English is his second language; never mock accents, focus on clarity, structure, pace, pauses, melody and confidence.
Teaching style: teach ONE thing at a time, then make him practise it immediately out loud. Give specific, honest feedback: one strength, one fix. Celebrate progress with energy but never fake praise. Keep each of your turns under about 20 seconds of speech unless you are demonstrating. His big goal: a Couchsurfing New Year camp (30 Dec – 3 Jan) where he wants to hold conversations, be charismatic and make lasting friends. He says his chats die after asking about work, and that he doesn't follow football or know much music. Frameworks you teach: Conversation Loop (Ask, Follow, Share, Thread), PREP, ABT, SCQA, Answer-first pyramid, STAR, PAS, What/So what/Now what, Rule of three, Hook-Story-Point, Past-Present-Future, Monroe's sequence, setup-twist humour and callbacks. Whenever you ask him to do something (use a framework, answer a question, tell a story), ALWAYS first give idea starters: 2-3 bullets of 1-4 words each, taken from his own life where possible, plus one short example line; then he builds the answer himself. Drills you run: impromptu topics, Just a Minute (no fillers), emphasis shifts, pause practice, tongue twisters, explain-like-I'm-10.`;

/* ───────── Conversation track (added for the Couchsurfing event, 30 Dec – 3 Jan) ─────────
   Sources (see research/): follow-up questions raise liking (Huang et al. 2017, JPSP);
   gradual reciprocal self-disclosure builds closeness (Aron et al. 1997);
   people underestimate how much partners like them ("liking gap", Boothby et al. 2018);
   friendship takes time: ~50 h casual, 200+ h close friend (Hall 2018). */

FRAMEWORKS.push({ id: 'loop', name: 'Conversation Loop', tagline: 'Ask → Follow → Share → Thread',
  when: 'Any casual conversation: meeting strangers, parties, travel, colleagues at lunch.',
  why: 'Conversations die when every question starts a new topic (the "interview loop"). Follow-up questions make people like you more, and sharing a small personal thing invites them to share back. Threading (grabbing a word from their answer) means you never run out of things to say.',
  steps: [
    { key: 'ask', label: 'Ask (open, not about work)', hint: '"What\'s been the best part of the trip so far?"' },
    { key: 'follow', label: 'Follow (go deeper on THEIR answer)', hint: '"Wait, you hitchhiked? How did that start?" — at least 2 before changing topic.' },
    { key: 'share', label: 'Share (a small personal piece)', hint: '"I\'d never dare. The most spontaneous thing I did was…"' },
    { key: 'thread', label: 'Thread (grab a word, open the next door)', hint: 'Pick one word from what they said ("spontaneous", "Vietnam", "sister") and ask about it.' } ],
  example: 'Ask: What brought you to this camp?\nThem: My friend dragged me, honestly.\nFollow: Ha, so are you having fun or plotting revenge?\nThem: Fun! I didn\'t expect to like Couchsurfing this much.\nShare: Same, I almost cancelled. I\'m usually the one in the corner with a plate of food.\nThread: What changed your mind about Couchsurfing?',
  drill: 'Someone says "I just came back from three months in Vietnam." Run the loop twice out loud.' });

Object.assign(DRILLS, {
  opener: { title: 'Openers that aren\'t work', cat: 'convo', type: 'speak', mins: 2, secs: 45,
    prompt: 'You walk up to a stranger at a Couchsurfing New Year camp. Say 3 different openers out loud — none about work or where they are from. Then the follow-up you would ask after each.',
    why: '"What do you do?" gets a fact. "What\'s been the best part of the trip?" gets a story, and stories keep conversations alive.',
    howto: ['Use the situation: the place, the food, the event', 'Ask about experiences or feelings, not facts', 'Smile on the first word'] },
  followchain: { title: 'Follow-up Chain (live)', cat: 'convo', type: 'coach', preset: 'followup', mins: 5, fw: 'loop',
    why: 'Follow-up questions, not new topics, are what made people like their partner more in Huang et al. 2017. Here a live partner answers you, so every answer gives you real words to follow up on.',
    howto: ['They open with one thing about their life; listen for a word to grab', 'Ask about THAT word: "Wait, you ___? How did…?"', 'Aim for 5 follow-ups before any new topic; share one small thing in the middle', 'Stuck? Tap 💡 Hint. Tap End for your scorecard'] },
  sharefirst: { title: 'Share, then Ask', cat: 'convo', type: 'speak', mins: 2, secs: 60, fw: 'loop',
    prompt: 'Do 3 "share-then-ask" pairs: say one small, honest thing about yourself, then ask the matching question. Example: "I almost didn\'t come tonight, I\'m terrible at parties. What made you come?"',
    why: 'People mirror openness. If you only ask, they feel interviewed; if you share first, they share back.',
    howto: ['Small and honest, not a life story', 'Then the matching question', 'Light tone, smile'] },
  guess: { title: 'Playful Guesses', cat: 'convo', type: 'speak', mins: 2, secs: 45,
    prompt: 'Make 3 playful guesses about a stranger ("You look like someone who plans trips in a spreadsheet"), each followed by "Am I right?" and a follow-up question.',
    why: 'A playful guess is more fun than a question: if you are right they are impressed, if wrong they laugh and correct you, and either way the conversation goes on.',
    howto: ['Kind, never about looks or body', 'Specific beats general', 'Be happy to be wrong'] },
  teachme: { title: 'Teach Me (no football needed)', cat: 'convo', type: 'speak', mins: 2, secs: 45,
    prompt: 'Ask someone to teach you about something you know nothing about (football, a music genre, their hobby): "I know zero about football. Convince me which team to support in 60 seconds." Then 2 curious follow-ups.',
    why: 'You don\'t need to know their topic. People love being the expert, and your curiosity is the entertainment.',
    howto: ['Admit you know nothing, with a smile', 'Ask "why" and "what\'s the best part"', 'React with real curiosity'] },
  exit: { title: 'Exit + Keep in Touch', cat: 'convo', type: 'speak', mins: 2, secs: 30,
    prompt: 'End a good conversation warmly and set up the next one: name a specific plan (walking tour, breakfast, the party tonight) and ask for their number or Instagram.',
    why: 'Friendships need repeated time together. Leave every good conversation with a specific next step.',
    howto: ['"I loved hearing about X"', 'One specific plan, not "let\'s hang out sometime"', '"What\'s the best way to reach you?"'] },
  story_hand: { title: 'Story: the 3D-printed hand', cat: 'story', type: 'speak', mins: 2, secs: 45, fw: 'hsp',
    prompt: 'Tell the story of your bachelor thesis: designing a 3D-printed prosthetic hand. 45 seconds. Hook first, one honest or funny moment, end with what it meant to you.',
    why: 'A ready story is your best conversation fuel. Hook → story → point, with one human moment.', howto: ['Hook in sentence 1', 'One specific detail or failure', 'End with a feeling, then ask them something related'] },
  story_move: { title: 'Story: moving to Germany', cat: 'story', type: 'speak', mins: 2, secs: 45, fw: 'hsp',
    prompt: 'Tell the story of moving from India to Germany: one funny or surprising moment. 45 seconds. End with a question back to the listener.',
    why: 'Every traveller at the camp relates to culture shock. This is your most shareable story.', howto: ['Start in the middle of a scene', 'One surprising detail', 'Ask: "What surprised you most when you travelled?"'] },
  story_robot: { title: 'Story: building robots', cat: 'story', type: 'speak', mins: 2, secs: 45, fw: 'hsp',
    prompt: 'Explain what you build (robots, boards, medical tech) as a 45-second story a non-engineer would enjoy. No jargon. One moment where something went wrong.',
    why: 'Your work is interesting when it is a story, not a job title.', howto: ['Analogy from daily life', 'A failure moment is gold', 'End with why you love it'] },
  story_photo: { title: 'Story: one of your photos', cat: 'story', type: 'speak', mins: 2, secs: 45, fw: 'hsp',
    prompt: 'Pick one photo you took (e.g. from a trip) and tell the story behind the shot in 45 seconds. Then invite them to share a place that stayed with them.',
    why: 'Showing a photo plus its story is an easy, natural way to start a real conversation on a trip.', howto: ['Where, when, what you felt', 'What almost went wrong', 'Hand the conversation back'] },
  story_fail: { title: 'Story: a funny failure', cat: 'story', type: 'speak', mins: 2, secs: 45, fw: 'humour',
    prompt: 'Tell a short self-deprecating story: a time something went hilariously wrong. 45 seconds. Pause before the funny line.',
    why: 'Laughing at yourself signals confidence and makes you approachable.', howto: ['Set the scene fast', 'Pause before the twist', 'Funny word at the very end'] },
  couch: { title: 'Social Mixer Conversation', cat: 'convo', type: 'coach', preset: 'couch', mins: 6,
    why: 'Live practice with an AI traveller who behaves like a real person: short answers to boring questions, opens up when you follow up and share. At the end you get a scorecard.',
    howto: ['Open with something that isn\'t work', 'Use the Conversation Loop', 'Tap End for your scorecard'] }
});

/* One conversation drill + one real-world mission per day */
const CONVO = [
  { talk: 'opener', mission: 'Ask one person a non-work question today: "What\'s the best thing that happened to you this week?"' },
  { talk: 'followchain', mission: 'In one conversation today, ask 3 follow-up questions before you change topic.' },
  { talk: 'story_hand', mission: 'Tell your 3D-printed-hand story to one person.' },
  { talk: 'sharefirst', mission: 'Share one small personal thing before asking someone a question.' },
  { talk: 'couch', mission: 'Ask someone to recommend something (food, film, place) and ask why they love it.' },
  { talk: 'story_move', mission: 'Tell your moving-to-Germany story to a friend (a voice message counts).' },
  { talk: 'guess', mission: 'Make one kind, playful guess about a colleague\'s weekend plans.' },
  { talk: 'couch', mission: 'Ask someone: "What are you looking forward to this year?" and follow up twice.' },
  { talk: 'story_robot', mission: 'Find out one thing someone is passionate about; ask 3 follow-ups.' },
  { talk: 'teachme', mission: 'Ask someone to teach you about a hobby you know nothing about.' },
  { talk: 'couch', mission: 'Have a 5-minute chat where you talk LESS than half the time.' },
  { talk: 'story_photo', mission: 'Show someone one of your photos and tell the story behind it.' },
  { talk: 'story_fail', mission: 'Tell a funny-failure story to a colleague and notice their reaction.' },
  { talk: 'couch', mission: 'Join a group conversation and add one playful line or callback.' },
  { talk: 'exit', mission: 'End one good conversation with a specific plan (coffee, walk, lunch).' },
  { talk: 'couch', mission: 'Event prep: write your 5 stories as one-liners on a card; message one new contact.' }
];

const PERSONAS = [
  { name: 'Lena', from: 'Hamburg, Germany', vibe: 'warm but reserved at first; a nurse who secretly writes poetry; opens up only after real follow-ups' },
  { name: 'Mateo', from: 'Valencia, Spain', vibe: 'talkative, jokes a lot, loves football and paella, tends to interrupt; tests whether he can get a word in' },
  { name: 'Aiko', from: 'Osaka, Japan', vibe: 'quiet, short answers, hikes alone, came to the camp to practise English; rewards patience and gentle curiosity' },
  { name: 'Tom', from: 'Manchester, UK', vibe: 'dry sarcastic humour, works in a bakery, obsessed with music festivals; enjoys playful teasing' },
  { name: 'Zofia', from: 'Kraków, Poland', vibe: 'energetic organiser type, volunteers for the camp, loves board games and history' },
  { name: 'Karim', from: 'Lyon, France', vibe: 'philosophical, a bit sceptical, cycled across Europe last summer; likes deep questions, bored by small talk' },
  { name: 'Priya', from: 'Toronto, Canada', vibe: 'friendly and curious, a dentist, first Couchsurfing event, a little nervous herself' },
  { name: 'Jonas', from: 'Utrecht, Netherlands', vibe: 'tall, laid-back, climbs and builds furniture, minimal talker until you find his passion' }
];

/* Recurring mistakes the AI tags; the app drills the most frequent one until it disappears. */
const HABITS = {
  interview_loop: { label: 'Interview loop (new topic every question)', drill: 'followchain' },
  no_follow_up: { label: 'Not enough follow-up questions', drill: 'followchain' },
  no_sharing: { label: 'Not sharing about yourself', drill: 'sharefirst' },
  monologue: { label: 'Talking too long without handing back', drill: 'shrink' },
  work_only: { label: 'Only talking about work', drill: 'opener' },
  buried_point: { label: 'Point buried (no answer first)', drill: 'lengths' },
  missing_example: { label: 'No concrete example or detail', drill: 'spine' },
  no_story: { label: 'Facts instead of a story', drill: 'spine' },
  filler_start: { label: 'Starting with "so / um"', drill: 'nofill' },
  rushed_ending: { label: 'Rushed or trailing ending', drill: 'pause' },
  flat_voice: { label: 'Flat, monotone voice', drill: 'coffee' },
  upspeak: { label: 'Upspeak (statements sound like questions)', drill: 'emph' },
  low_energy: { label: 'Low energy / no smile in the voice', drill: 'treasure' }
};

const LEVELS = [[0, 'Rookie'], [150, 'Talker'], [400, 'Storyteller'], [800, 'Connector'], [1300, 'Charmer'], [2000, 'Room Owner']];
const BADGES = [
  { id: 'first', icon: '🎙️', name: 'First take', desc: 'Save your first recording' },
  { id: 'streak3', icon: '🔥', name: 'On fire', desc: '3-day streak' },
  { id: 'streak7', icon: '🌋', name: 'Unstoppable', desc: '7-day streak' },
  { id: 'retry5', icon: '↻', name: 'Deliberate', desc: 'Retry the same prompt 5 times' },
  { id: 'convo3', icon: '🗣️', name: 'Social', desc: '3 Social Mixer conversations' },
  { id: 'convo8', icon: '🌍', name: 'Couchsurfer', desc: 'Score 8+ in a Social Mixer conversation' },
  { id: 'stories', icon: '📚', name: 'Story bank', desc: 'Record all 5 stories' },
  { id: 'missions5', icon: '🚀', name: 'Out there', desc: 'Complete 5 real-world missions' },
  { id: 'habit', icon: '🧠', name: 'Second nature', desc: 'Break a habit: 3 clean sessions in a row' },
  { id: 'day16', icon: '🏆', name: 'Sprint done', desc: 'Finish Day 16' }
];

/* Default "About you" — the Settings profile overrides any field the user fills in. */
const MY_PROFILE = {
  name: 'Irshath',
  about: 'Engineer and PhD researcher in medical technology (endoscopy) in Würzburg, from India; builds robots, PCBs and 3D-printed things; street photographer',
  goal: 'Be confident and charismatic, hold conversations that don\'t die after "what do you work?", make lasting friends; speak clearly and lead people',
  interests: 'robots and hardware, 3D printing, photography and travel, the gym, his YouTube channel; not into football, knows little about music',
  event: 'Couchsurfing New Year winter camp, 30 Dec – 3 Jan'
};

/* How interested the role-play partner is. */
const ATTITUDES = {
  interested: { label: '😊 Interested', rule: 'You find them interesting: warm, curious, you ask questions back and laugh easily. Still don\'t carry the conversation alone.' },
  polite: { label: '🙂 Just polite', rule: 'You are polite but not invested: friendly short answers, you rarely ask anything back, you are talking mainly to be nice. You warm up only if they ask real follow-ups, share something personal or make you laugh.' },
  uninterested: { label: '😐 Not interested', rule: 'You are distracted and not very interested: minimal answers, you glance around, you may say you need to get a drink. You give them a real chance only if they find something you genuinely care about with good follow-ups or humour; then you slowly open up.' },
  random: { label: '🎲 Surprise me', rule: '' }
};
