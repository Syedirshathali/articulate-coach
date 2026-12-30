# CLAUDE.md: how to work on Articulate

This is a dependency-free PWA. There is no build step, so editing a file is the whole release.

| File | Role |
|---|---|
| `content.js` | All curriculum data: `FRAMEWORKS`, `VOICE` lessons, `DRILLS`, `PASSAGES`, `TWISTERS`, `TOPICS`, the 16-day `PLAN`, `COACH_PERSONA`; conversation track `CONVO` (one `talk` drill + one real-world `mission` per day), Couchsurfer `PERSONAS`, recurring-mistake `HABITS` (tag → fix drill), `LEVELS`, `BADGES` |
| `app.js` | Logic: mic capture → 16 kHz → `analyze()` (pauses, pitch NSDF, loudness), drawing, Gemini (`G`), `LiveCoach` (Live API WebSocket), `Drive`, the views and the hash router |
| `speed.js` | Speed Dating Night: `DATERS` (24 personas), timed date flow, notes, scoring queue, results and the Markdown report for Claude. State: `S.speed` |
| `podcasts.js`, `audio/`, `listen.js` | Srinu's Table: 27 example conversations in two series (`series: 'nye'` = making friends alone on New Year's Eve). Each line has `n` (speaker, group scenes only), `t` (start, seconds) and, for Srinu, framework `f`, step `s`, reason `w`. Text and MP3 must match, so changing a line means re-recording that episode |
| `styles.css`, `index.html`, `sw.js`, `manifest.webmanifest` | Shell, offline cache and install metadata |

## When the user says "process claude-request.json"
1. Read `claude-request.json`, which the user exported from Settings. It contains:
   - `userRequest`: free text saying what they want
   - `assessment` and `focusAreas`: their measured voice profile
   - `recentSessions`: metrics plus the last coaching fix for each session
   - `currentDay`
2. Make the change, preferring the smallest edit:
   - New drill → add to `DRILLS`. Its `type` must be one of guided | sustain | glide | read | speak, and it needs the fields the existing drills of that type use.
   - Plan change → edit `PLAN`. Keep exactly one `warm`, `drill`, `learn`, `speak` per day. `learn` is one of `v:<voiceId>`, `f:<frameworkId>`, `s:<frameworkId>`, `review`.
   - New framework → add to `FRAMEWORKS` with steps `{key,label,hint}`.
   - Personalise from data: if `recentSessions` show a metric not improving, add or rotate drills for it (`FOCUS_DRILLS` in app.js maps focus areas to drills). `habits` shows recurring mistakes the AI tagged; a habit counts as broken after 3 clean rated sessions in a row.
   - New habit tag → add to `HABITS` with a fix drill. Gemini can only return tags listed there.
3. Rules:
   - No external libraries.
   - Must stay light for low-end Android (no heavy per-frame work).
   - Never invent research numbers; label a target "guide" if it has no source.
   - Escape all user or AI text with `esc()`.
4. Bump `CACHE` in `sw.js` (e.g. `articulate-v2`) so phones fetch the new version.
5. Check: `node --check app.js && node --check content.js`. Optionally serve with `python3 -m http.server` and open every `#/` route.
6. Commit and push. GitHub Pages redeploys, and the phone picks up the change on its next launch.
7. Reply with a short list of what changed.
