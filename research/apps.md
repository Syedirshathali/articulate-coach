# Notes: existing public-speaking / articulation apps
Researched 2026-12-14. Paraphrased; vendor numbers labelled. "No published threshold" means the source gives none.

## Microsoft Speaker Coach (PowerPoint / Teams / Clipchamp)
Sources: https://support.microsoft.com/en-us/powerpoint/suggestions-from-speaker-coach ; https://support.microsoft.com/office/rehearse-your-slide-show-with-speaker-coach-cd7fc941-5c3b-498c-a225-83ef3f64f07b ; https://learn.microsoft.com/en-us/training/modules/develop-confident-presenters-speaker-progress/navigate-speaker-progress-dynamic-presentations ; https://www.microsoft.com/en-us/education/blog/2023/02/strengthen-presentation-skills-with-speaker-coach/ ; https://support.microsoft.com/en-gb/clipchamp/how-to-use-speaker-coach
- **Pace: recommended 100-165 WPM** (the only published numeric threshold in the whole MS stack). Live pace is computed over the last few seconds of speech, and the report graphs pace over time.
- Fillers, monotone pitch, pronunciation, originality (reading slide text aloud), inclusiveness, speech refinements (wordiness, euphemisms, informal language), and repetitive language. None of these has a published threshold.
- Repetitive language checks a list of about 200 words and phrases. Position matters: some words count only at the start of a sentence ("basically", "technically") and some only at the end ("right"). Good detail to copy.
- Body language (web only, off by default): eye contact, posture, distance from camera, framing.
- UX: a "Listening..." cue before you speak, live nudges ("speed up / slow down"), a post-run Rehearsal Report with a "Learn more" per section, and "Rehearse again". Weakness: the report is not saved (users have to take a screenshot), so there is no longitudinal history. Teams adds private in-meeting tips plus a timestamped report.
- Clipchamp's Speaker Coach was dropped for personal accounts from 1 Dec 2025. Its analysis also isn't stored.

## Yoodli (web; enterprise roleplay focus)
Sources: https://yoodli.ai/ ; https://yoodli.ai/blog/what-is-an-ai-speech-coach ; https://yoodli.ai/use-cases/toastmasters ; https://www.inc.com/minda-zetlin/improve-public-speaking-elon-musk-speech-yoodli.html ; https://www.techlearning.com/how-to/what-is-yoodli-how-to-use-it-to-teach-public-speaking
- Metrics: fillers, pacing (WPM), hedging words, repetitive phrases, word choice, eye contact, posture, confidence (scored 1-5 in the Inc. example).
- Example report (Inc., Musk speech): fillers counted per word ("um" x20, "uh" x18, "like" x2) and shown as a % of all words (5%), 34 hedges, 172 WPM with the note "consider slowing down". The Toastmasters page shows a 195 WPM "Slow down" nudge. No WPM target is published.
- Drills: Table Topics practice, Pathways speech prep, mock interviews (including panels with several interviewers), AI roleplay personas that ask follow-up questions, and a choice of audience (peers, technical, business).
- Feedback format: one line of praise plus one item "to work on". Copy this.
- Gamification: certifications and badges for enterprise, and classroom filler-reduction challenges. No streaks found.
- Marketing-only: the homepage figures (e.g. "36% skill improvement", "1M+ trained") are customer-reported with no methodology.
- Pricing (TechLearning): free plan with 5 sessions, Pro $8/mo, Advanced $20/mo (billed annually).

## Orai (iOS/Android, ~100K+ Play downloads, 4.1 stars)
Sources: https://play.google.com/store/apps/details?id=com.orai ; https://venturebeat.com/ai/orai-app-uses-ai-to-help-you-become-a-better-public-speaker ; https://www.toastmasters.org/magazine/magazine-issues/2019/may/handheld-help
- Metrics: fillers, pace (WPM), clarity/enunciation, energy (monotone detection and emphasis on key words), conciseness, confidence, pauses. No thresholds published.
- Drills: bite-sized lessons based on Toastmasters tips, plus Freestyle and Script modes with a transcript. Scenarios: presentations, interviews, meetings, pitches.
- Gamification: progress tracking and session history only.

## Poised (desktop live-meeting coach) — SHUTTING DOWN 10/8/2026
Sources: https://poised.com/ ; https://dataconomy.com/2023/01/how-to-use-poised-ai-reviews-features-what/
- Live, private in-meeting feedback with no bot joining the call. Metrics: fillers, hedging, talk-time share ("speakshare"), pace, energy, rambling/conciseness, empathy (interruptions, questions asked), emotion/tone, eye contact, camera position.
- Composite "Poised Score" (confidence, clarity, inspiration, empathy, emotion). Its formula was never published, so treat it as marketing. Also had peer comparison.
- Lesson: live coaching in real meetings is valued, but Poised streamed audio and video to the cloud, which hurt call quality (Product Hunt reviewer), and the company did not survive. On-device processing avoids both problems.

## Speeko (iOS/Mac/Android/web, 4.7 stars from 4.8K)
Sources: https://apps.apple.com/us/app/-/id1071468459 ; https://speeko.co/
- Metrics: pace (WPM), "Eloquence" (filler avoidance), intonation (pitch variety), sentiment, talk time, word choice (hedges, qualifiers, redundancy), pauses. No targets published. The 145 WPM on the website is an illustration only.
- Drills: daily vocal warm-ups, bite-sized guided exercises, courses (e.g. a TED-style talk course), notecards, interview prompts, and "Convos" (AI roleplay with live filler alerts plus a transcript report).
- Gamification: streaks and progress graphs. "2 minutes a day" is the habit framing (a marketing claim).
- Pricing: about $100/yr or $25/mo.

## Ummo (iOS)
Source: https://www.macstories.net/reviews/improve-your-speeches-with-ummo/
- Metrics: elapsed time, word frequency, WPM, volume, fillers, recognition clarity, pauses.
- Customizable filler list (9 defaults; "uh/um" can't be removed; users can add "I think", "stuff").
- UX: 5-second countdown, live transcript with fillers highlighted in red plus a sound, and a pace graph you can tap to jump to the matching transcript segment. Copy the tappable graph.
- Pitfall: transcription lag of several seconds meant alerts arrived late. Live alerts need low-latency on-device ASR or keyword spotting.

## VirtualSpeech (VR + browser)
Sources: https://virtualspeech.com/blog/analysing-speech-in-vr-with-feedback ; https://virtualspeech.com/blog/practice-virtual-reality-improve-eye-contact
- Real user data: across practice speeches, **median 112 WPM**, with 35% under 100 WPM. **Impromptu median 97 WPM**. Useful as a baseline: impromptu speech is slower.
- Eye contact is scored /10. The average rose from 5.0 to 5.5 over 5 speeches (n=462), and the overall score from 5.5 to 6.0. 65% improved by speech 5. This is a realistic expectation of small gains early on (vendor data).
- Metrics: pace, fillers, eye-contact heatmap, volume, "listenability", AI content review.
- Eye-contact drill: targets on audience avatars fade while you hold gaze for a few seconds, then the next target lights up. Gaze is approximated from head direction.

## LikeSo (iOS, 2016)
Sources: https://www.bustle.com/articles/161673-the-likeso-app-evaluates-your-speech-based-on-the-number-of-filler-words-you-use ; https://wtop.com/business-finance/2017/01/like-use-filler-words-stop-app ; https://preply.com/en/blog/best-public-speaking-apps/
- Timed drills of 30 or 60 seconds. FreeStyle mode (just listen and count) and TalkAbout (a conversation game with topics).
- You choose which fillers to listen for, or listen for all. The report shows an articulation grade (A+ down to "Uh Oh!"), word count, and top fillers.
- **Pace target about 150 WPM** (stated by the creator, Audrey Mann Cronin; WTOP).
- Framed as a fitness tracker for speech, with day, month, and year views.

## Vocal Image (iOS/Android, 4.5 stars from 11K; claims 4M+ users, a marketing figure)
Sources: https://www.vocalimage.app/ ; https://www.vocalimage.app/en/public-speaking/filler-words/ ; https://makeheadway.com/blog/vocal-image-app-review ; https://apps.apple.com/us/app/vocal-image-ai-speaking-coach/id1535324205
- Onboarding: choose a goal from 5, a 2-minute quiz, a 30-second voice test, then a personalized daily plan of about 3 minutes a day. Prompts you to re-test after 2 weeks and compare recordings. That before/after hook is worth copying.
- Exercises: tongue twisters with scores (Articulation Trainer, with a leaderboard), intonation pitch-curve matching ("Guitar Hero for your voice"), breathing, warm-ups, AI roleplay (interviews, salary talks), short videos, and Voice Arena (community rates your clip).
- Gamification: daily streaks with their own screen, achievements, an Energy currency for roleplay hints, leaderboards, and shareable streaks.
- **Filler norms (Vocal Image blog, no study cited)**: conversation runs about 2-5 fillers/min; under about 2/min sounds polished; 5+/min and listeners remember the fillers; broadcasters are near 0.
- Two-week filler plan: days 1-2, record 60 seconds unscripted for a baseline; days 3-7, re-listen and count fillers yourself before checking the app; days 8-14, close your mouth and stay silent when a filler is coming. Plus 60-second impromptu drills, and start sentences on the content word rather than "so".
- Complaints: the daily plan drifts from the user's goal, no personal best is shown on tongue twisters, a distracting cartoon coach, subscription confusion.

## ELSA Speak (iOS/Android, 4.7 stars from 116K)
Source: https://apps.apple.com/us/app/elsa-speak-english-learning/id1083804886
- Speech Analyzer maps pronunciation, fluency, grammar, and vocabulary to IELTS, TOEFL, and CEFR scales. That mapping to an external, recognised scale is credible.
- Coaches for presentation, interview, negotiation, and storytelling. Shadowing game, listen-and-repeat, and insights on pace and hesitation.
- Complaints: voice detection fails even in quiet rooms, billing confusion, data not syncing across devices, little guidance beyond pronunciation. Lesson: ASR robustness and honest billing matter more than the number of features.

## Toastmasters Pathways / meeting roles (a human system to emulate)
Sources: https://www.toastmasters.org/education/pathways/frequently-asked-questions ; https://www.toastmasters.org/membership/club-meeting-roles ; https://web.mit.edu/toastmasters/roles/timer.html ; https://www.toastmasters.org/magazine/magazine-issues/2025/feb/manage-your-speaking-time
- Structure: 5 levels, 15 projects (11 required, 4 elective). Level 1: Ice Breaker, Writing a Speech with Purpose, Vocal Variety and Body Language, Evaluation and Feedback. Each project gets both a written and a verbal evaluation.
- Meeting roles turn into app features: Ah-Counter (filler and overused-word tally), Grammarian (word of the day and grammar), Timer, Evaluator, Table Topics (impromptu).
- **Timing norms**: Table Topics 1-2 min (window 1:00-2:30); prepared speech 5-7 min (4:30-7:30); evaluation 2-3 min (1:30-3:30). Lights: green at the minimum, yellow halfway between minimum and maximum, red at the maximum. In contests, going over or under time disqualifies.
- Time-control drills (Toastmasters magazine 2025): rehearse aloud with a stopwatch; cap a 5-7 min talk at about 6:45; budget pauses for laughs (about 2 s, 4 s, or 6+ s); prepare a skippable story and an alternate shorter ending; aim for about 700 words for 7 minutes.

## Duolingo (speaking / Video Call)
Sources: https://blog.duolingo.com/video-call ; https://blog.duolingo.com/covering-all-the-bases-duolingos-approach-to-speaking-skills
- Video Call with Lily: calls are placed as nodes on the learning path with a Skip option (e.g. when you're somewhere noisy). Length grows from about 1 min to about 3 min as the course progresses. No corrections mid-call; low pressure is deliberate. The character has a personality (sarcasm) that grows over time.
- Speaking is progressive: repeat, then translate aloud, then dialogue, then free conversation. There are speaking-only Practice sessions.

## Niche filler / pace apps
- The Um Detector: https://apps.apple.com/us/app/id1566958588 — each filler flashes red and buzzes the phone. Free tier capped at 5 min/day, $0.99 to unlock. 3.1 stars; the main complaint is that it misses "um/umm". Shows that recall on "um" is the core quality bar.
- Fillerbuster: https://apps.apple.com/cr/app/fillerbuster/id1457372887 — counts fillers. Its idea is that a week of recording and re-listening builds awareness. Minimal.
- Credible: https://apps.apple.com/us/app/id6470220669 — always-on filler alerts during everyday speech (haptic, Apple Watch, a notification while locked). Speaker verification by reading a paragraph so it only counts your voice. Adjustable alert frequency, streaks, no drills. 4.4 stars from 240. One reviewer called it a "scam", showing that bare feedback (a wavy line) feels thin.
- PaceCoach: https://apps.apple.com/app/pacecoach/id6758337168 — a green/amber/red pace light **calibrated to the user's own natural rhythm**, not generic WPM. On-device, offline. Apple Watch haptics with distinct patterns for slow down, add pauses, speak more, and good pace.

## Newer AI coaches (2025-26)
- Wellspoken: https://apps.apple.com/pg/app/id6752822613 — "articulation coach": Daily 60 (60-second daily rep), Filler Eliminator, Lexicon Flash (word recall), STAR interview prep, and a composite "Wellspoken Index". Only 2 ratings.
- Oompf (Android): https://play.google.com/store/apps/details?id=app.oompf.mobile — structure, conciseness, confidence, energy, fillers, and pace. Journey lessons, Dojo roleplays, read-aloud teleprompter, metronome, box breathing, tongue twisters, Word of the Day widget, streaks. 1K+ downloads; reviews report bugs.
- Impromptu: Speaking Practice: https://apps.apple.com/app/id6502918007 — read a story, then summarize it or take a side. Feedback includes a check on whether the answer made a point, plus a stronger sample answer. "Say it again" compares two takes. Weekly leaderboard. 30-second podcast listen-and-repeat (shadowing).
- SpeakGym: https://apps.apple.com/us/app/id6762933114 — impromptu prompts, then a second take on the same prompt. **Each take focuses on ONE improvement**, with no grades or vague scores. Transcript highlights for fillers, pace, and pauses. On-device analysis, streaks.
- Roundup (Unite.ai): https://www.unite.ai/best-ai-tools-for-public-speaking/ — also lists Meenu (about 1-minute impromptu drills on unseen prompts), Exprea (Clarity, Tonality, Structure, Energy, Intellect, plus a free speaking-speed test), Ovation (VR simulator), and Pronounce.
- Older utilities (Toastmasters magazine 2019): SpeakerClock (traffic-light timer), Metronome Beats (pacing), PromptSmart (voice-tracking teleprompter), #BeFearless (Samsung VR).

## Cross-app observations
- **Published numeric targets are rare.** The only firm ones: MS Speaker Coach 100-165 WPM; LikeSo about 150 WPM (creator's opinion); Vocal Image filler bands <2 / 2-5 / 5+ per minute (blog, no citation); Toastmasters timing windows. Real-user baselines: VirtualSpeech median 112 WPM, 97 WPM impromptu.
- Composite scores (Poised Score, Wellspoken Index, Yoodli confidence 1-5, VirtualSpeech /10) are never documented. Treat them as marketing and don't copy them unless the formula is shown.
- Common failure modes: ASR misses "um" (Um Detector, ELSA), alerts arrive late (Ummo), reports aren't saved (MS), cloud streaming hurts calls (Poised), billing confusion (ELSA, Vocal Image), plans drift from the user's goal (Vocal Image).
- Gaps no single app fills well: Toastmasters-style structured progression plus objective metrics plus an impromptu-structure check ("did you make a point?"), all on Android and on-device.

## Recommendations for our app
1. Show WPM against two references: the MS 100-165 band as the outer guardrail, and the user's own calibrated baseline (as PaceCoach does). Expect impromptu speech to be slower (about 97 vs 112 WPM median, VirtualSpeech) and keep separate norms for impromptu and prepared modes.
2. Report fillers as **per minute** with bands: <2 green, 2-5 amber, 5+ red (Vocal Image bands). Label them in the UI as a heuristic, not a study-backed norm, and also show % of words (Yoodli style).
3. Ship a custom filler and hedge list with position rules (sentence-start "so/basically", sentence-end "right"), as MS does. Pre-load an engineer-specific hedge list ("kind of", "I guess", "sort of", "just").
4. Use on-device ASR or keyword spotting for live alerts, with an optional haptic buzz (Um Detector, Credible). Target low latency (Ummo's lag killed trust), and benchmark recall on "um/uh" before launch, since this is the top complaint.
5. Core daily loop: a 60-90 second impromptu prompt, then the report, then **one focus item** (SpeakGym, plus Yoodli's praise-plus-one-fix), then an immediate **second take on the same prompt** with a side-by-side delta (Impromptu "say it again").
6. Add a content check: "Did you make a point in the first 15 s? Did you close?" via the LLM, plus a stronger sample answer (Impromptu app). This is the articulateness gap that pure delivery apps miss.
7. Toastmasters-style timing lights on every drill (green at minimum, yellow at the midpoint, red at maximum). Table-Topics mode 1:00-2:30; prepared 5-7 min mode with a cap of about 6:45.
8. Progression: 5 levels, roughly 15 projects, mirroring Pathways Level 1 (Ice Breaker, then purpose-driven speech, then vocal variety, then giving evaluations), mapped to the calendar ending 29 Dec 2026.
9. Persist every session (MS loses reports) and show trend charts. Make the charts tappable so a point jumps to the transcript and audio moment (Ummo pace graph). Add a Day-1 baseline recording with a re-test prompt every 2 weeks (Vocal Image).
10. Gamification: daily streak plus a short "Daily 60" rep, a personal best per drill type (a requested Vocal Image fix), and no leaderboards (single user). Avoid opaque composite scores; if you show one, show its formula.
11. Short warm-up drills of 2-3 min: tongue twisters scored for speed and clarity, pitch-curve matching for monotone, box breathing, 30-second shadowing of a good speaker (Vocal Image, Oompf, Impromptu).
12. Optional "real-world mode": passive filler and pace logging during real meetings, on-device only (the Poised and Credible idea, without Poised's cloud streaming), with speaker verification so it only counts the user's voice.
