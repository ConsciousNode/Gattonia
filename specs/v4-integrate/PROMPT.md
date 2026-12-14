# GATTONIA shot 4: integrate the sound set

You built shots 2–3 of Gattonia (verdicts `THE GOAL`, `GATTONIA, DRESSED`).
A fresh thread has generated the complete audio asset set — audited
`SOUND SET`: 22 songs, 28 SFX, tracker format `gattonia-audio/1`, Giuseppe's
motif stated and recurring. **Shot 4 is yours: integrate that sound set into
the game**, replacing the placeholder procedural audio. Incremental, no
regressions.

**Studio rules ("Xinu"), hard:** one HTML file; zero dependencies; offline;
no sampled audio; WebAudio synthesis only; ≤8 channels. MIT.

Two rules, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 3 as delivered), `AUDIT.md`. All prior M/T remain.
- `gattonia-audio.json` + audio `REPORT.md` + `check-audio.js`.

## 1. No regressions (M1–M3)
- **M1.** T1–T22 carried tests pass, mutants killed; determinism hash and
  simulation untouched by audio (audio is presentation, never state).
- **M2.** Floors held: rooms 160, refs 108, beats 237, cards 36, bosses 7,
  enemies 22, zones 10; assets still 358/358 wired.
- **M3.** Shot 1/2/3 passwords restore; endings and Dinner Party boundary
  unchanged; Jollars and Dinner Party still unexplained.

## 2. The integration (M4–M9)
- **M4. Embed losslessly.** Audio data in the file; compact encoding allowed
  if decode is tested against source hash. File size reported.
- **M5. Every song wired.** Title, zone0–9 on zone entry, boss/boss-final,
  card-table, shop, rescue (+ friend variants), ending, ending-secret with
  clap sting on the freeze frame, gameover. Unwired listed with reason.
- **M6. Every SFX wired.** All 28, mapped explicitly from shot 3's
  underscore keys to the spec's hyphenated keys in a stated mapping table.
  No silent renames in the audio data.
- **M7. Mix discipline.** Music ducks or yields for boss telegraphs and
  Dinner Party; SFX never clip the master; mute/volume persist; reduced-
  motion does not mute audio (separate concerns), stated.
- **M8. Silence before input.** Zero AudioContexts before first user
  gesture; context resumes cleanly; zone transitions crossfade or cut
  cleanly — state which, no stuck notes on room change/death/pause.
- **M9. Loop integrity.** Songs loop at stated loop points without drift
  over 5 minutes of simulated scheduling; tempo from data, not hardcoded.

## 3. Tests (T25–T28 new)
- **T25. Audio integrity in-game.** Embedded data decodes to source hash.
  Mutant: one note altered.
- **T26. Coverage.** 22/22 songs and 28/28 SFX referenced or listed
  unwired; mapping table complete. Mutant: one song unwired.
- **T27. Browser audio smoke.** Headless: contexts 0 before input, 1 after;
  oscillators scheduled in title + one wing + boss; zero console errors;
  renderer/browser named. Mutant: none — report honestly.
- **T28. Frame budget with audio.** 60 s session, avg/p95, software
  renderer labelled. Mutant: none.

**Run it in a real browser** before reporting. Name browser/renderer.

## 4. Forbidden
- Rebuilding; regressing floors/tests/endings/passwords; sampled audio;
  runtime fetching; editing audio data silently; explaining Jollars or
  Dinner Party; audit/catalogue screens in-game.

## 5. Deliverables
`gattonia.html` shot 4; `gat-tests.js` (T1–T28), `results.jsonl`,
`report.js`, `REPORT.md` (failures first, mapping table, file size,
unwired list), `LIFTS.md`, `MANIFEST.md` SHA-256, `SPOILERS.zip`,
password fixtures carried. Package at the end of every turn.
