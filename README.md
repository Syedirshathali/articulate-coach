# Articulate: 16-day speaking & conversation coach (Android PWA)

An installable Android web app. No app store and no build step. It runs on cheap phones because all the AI runs on Google's side; the phone only records audio and draws the waveforms.

## What's inside
- **Today**: a 16-day sprint that starts the day you first open the app. Each day has a warm-up, a drill, a lesson (framework, voice science or script writing) and a recorded challenge, plus a focus drill picked from your assessment.
- **Assessment**: 4 short voice tests (read aloud, hold "aah", pitch siren, 60 s impromptu). They produce a personal plan built from your numbers.
- **Voice analysis on the phone**: live waveform, a recorded waveform with pauses marked, a spectrogram (a picture of your voice), a pitch contour, WPM, pauses, pitch range, loudness variation and longest held sound.
- **Gemini feedback**: a transcript with every filler word, clarity/structure/confidence scores, one strength, one fix, and a better version of your weakest sentence. The feedback is read aloud.
- **Coach Ari** (voice conversation):
  - *Live* mode uses the Gemini Live API: a natural voice you can interrupt, with selectable voices.
  - *Lite* mode is push-to-talk: Gemini answers in text and the phone's built-in voice reads it out. This is the cheapest option.
- **Script Lab**: 12 frameworks with fill-in blocks. Gemini can polish the script and mark pauses and emphasis, then you rehearse it with a teleprompter at your target WPM.
- **Google Drive sync**: progress.json, scripts (.md) and recordings (.wav) are saved to an "Articulate Coach" folder.
- **Send to Claude Code**: creates `claude-request.json` (see CLAUDE.md).

## Setup (≈15 min, once)
1. **Host it (free):** create a GitHub repo, upload these files, then go to Settings → Pages → Deploy from branch `main` / root. Your URL will be `https://<you>.github.io/<repo>/`.
2. **Install on Android:** open the URL in Chrome → ⋮ → *Add to Home screen* / *Install app*. Allow the microphone.
3. **Gemini key:** go to aistudio.google.com → *Get API key* → paste it into Settings → *Save key & load models*. The app picks the models automatically from the ones your key can use.
   - The AI Pro student plan raises your limits inside AI Studio. API calls from this app use the Gemini API **free tier**, unless you turn on Cloud Billing yourself.
   - On the free tier, Google may use your prompts to improve its products.
4. **Drive (optional):**
   1. console.cloud.google.com → new project → *APIs & Services* → enable **Google Drive API**.
   2. Set up the *OAuth consent screen*: External, Testing, and add yourself as a test user.
   3. *Credentials* → *Create OAuth client ID* → **Web application** → under *Authorized JavaScript origins* add `https://<you>.github.io`.
   4. Paste the Client ID into Settings → *Connect & sync now*.

   The app uses the `drive.file` scope, so it can only see files it created itself.

## Honest limits
- Scores and colour bands are practice guides. Evidence notes in the lessons give their sources. Compare yourself with your own Day 1 benchmark.
- Pitch and pause detection works best in a quiet room with the phone 20–30 cm from your mouth.
- Live mode needs a Live-capable model on your key. If none is listed, use Lite mode.
- The API key is stored in the browser on your phone. Keep the GitHub repo free of keys; the app never writes the key into any file.
