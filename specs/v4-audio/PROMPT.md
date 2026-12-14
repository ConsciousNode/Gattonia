# GATTONIA audio pass: generate the music and sound assets

You are generating the complete audio asset set for **Gattonia**, a one-file
metroidvania (ConsciousNode SoftWorks). Giuseppe Neko, an anthropomorphic cat,
rescues Jimmy Ferret, Bri Cat and Sal Vulture from the Biggest Loser, a wizard
in the fortress Truty Vi. Steampunk animal fantasy, dense Impractical Jokers
references, year 20XX. The game exists, is playable, and just got a full
visual asset pass. Its current audio is procedural placeholder-grade
(per-zone themes exist but are thin). Your assets will be integrated by the
thread that built the game. **You generate assets only — no game code.**

**Studio rules ("Xinu"), hard:** the finished game is one HTML file, zero
dependencies, offline. Every asset must embed as data and synthesize with
WebAudio. **No sampled audio, no audio files, no URLs.** SNES/Genesis
palette: ≤8 simultaneous channels.

Two rules, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

"I can't" is allowed for any part. A stand-in is allowed if labelled
`STAND-IN` in the manifest and report.

---

## 1. Format (exact — the integrator depends on it)

All assets ship in one file, `gattonia-audio.json`, tracker-style:

```json
{
  "format": "gattonia-audio/1",
  "instruments": {
    "lead-square": { "wave": "square", "duty": 0.5,
                     "adsr": [0.01, 0.08, 0.6, 0.12], "gain": 0.5 },
    "bass-tri":    { "wave": "triangle", "adsr": [0.005, 0.1, 0.8, 0.1], "gain": 0.7 },
    "noise-hat":   { "wave": "noise", "adsr": [0.001, 0.03, 0.0, 0.03], "gain": 0.3 }
  },
  "songs": {
    "zone0": { "title": "Green Room Hearth", "bpm": 112, "loop": true,
               "channels": [
                 { "instrument": "lead-square",
                   "pattern": ["C5:2", "E5:2", "G5:4", "R:2", "..."] },
                 { "instrument": "bass-tri", "pattern": ["C3:4", "..."] }
               ] }
  },
  "sfx": {
    "jump": { "instrument": "lead-square", "pattern": ["C5:1", "G5:1", "C6:2"] }
  }
}
```

Rules:
- Notes are `NameOctave:ticks` (`C5:2`, `F#4:1`, `Bb3:3`); `R:ticks` is a rest.
  16 ticks = one bar of 4/4 unless the song states `ticksPerBar`.
- Every channel pattern in a song sums to the same total ticks; loop point
  is the pattern start unless `loopStart` (in ticks) is stated.
- ≤8 channels per song, ≤8 instruments total per song.
- Instruments: `wave` ∈ square/triangle/sawtooth/sine/noise; `duty` only for
  square; `adsr` seconds; optional `vibrato` [rateHz, depthCents],
  `pitchSlide` semitones over the note.
- No note outside A0–C8. No zero/negative ticks. The checker will count.

## 2. Style anchor first

Generate **`zone0` (Green Room Sanctum) + the title theme** first and state
your style rules in REPORT.md: instrumentation language, harmonic language
(key/mode choices per wing), how the three rescue wings differ musically.
Everything else is composed against that anchor. One-shot is acceptable if
the rules are stated first and held.

## 3. The manifest (compose all of it)

### Songs (looping unless noted)
- `title` — main theme, Giuseppe's motif stated plainly. The motif must
  recur, transformed, in wing themes and the ending.
- `zone0`–`zone9` — one per zone. The three rescue wings read as their
  Joker: Jimmy Ferret's wing (ferret-quick, organ pipes), Bri Cat's wing
  (gallery, minor, watchful), Sal Vulture's wing (cornfield, bingo-cage
  clatter, haunted). Zone identities are in the attached report/catalogue.
- `boss` — boss theme; `boss-final` — the Biggest Loser, thumbs-down energy.
- `card-table` — Triple Triad table theme, focus-group lounge.
- `shop` — short loop.
- `rescue` — sting (non-looping), one per friend if they differ: state it.
- `ending` — credits theme; `ending-secret` — the high-five freeze frame:
  build, clap sting on the freeze, then credits groove.
- `gameover` — short, kind, not punishing. Death is a counter, not a fail state.

### SFX (one-shots, each ≤2 s)
jump, double-jump/glide, land, cane-swing, cane-hit, tool, hurt, death,
pickup-jollar, pickup-card, door, gate-unlock, save, card-place, card-flip,
card-win, card-lose, boss-hit, boss-telegraph, boss-defeat, summon-cast,
dinner-party (the big one — four friends arriving; still explains nothing),
menu-move, menu-confirm, menu-cancel, password-accept, password-reject.

## 4. Reference layer

`REFERENCE-CATALOGUE.md` is attached (220 sourced Impractical Jokers
references). Musical deep cuts welcome — focus-group jingle energy for
Cranjis, bingo caller patter rhythms, ferry horns — listed by catalogue ID
in REPORT.md. Nothing that explains Jollars or Dinner Party. Ever.

## 5. Deliverables

- `gattonia-audio.json` (format above, complete manifest)
- `preview.html` — one offline file that plays every song and SFX with
  WebAudio (click to start; nothing sounds before input), grouped, with
  stop buttons. A preview tool, not the game.
- `REPORT.md` — failures first; per-song table (title, bpm, channels,
  bars, loop); style rules; motif statement (the Giuseppe motif in note
  names); reference IDs placed; STAND-INs and gaps honest.
- `MANIFEST.md` — SHA-256 of every file.
- `check-audio.js` (Node, no packages): verifies every manifest entry
  present, channel tick-sums equal per song, note names/ticks valid,
  channel/instrument limits held. Must pass on your delivery and fail on
  mutants: one pattern shortened by a tick; one invalid note name.

Package what you have at the end of every turn.
