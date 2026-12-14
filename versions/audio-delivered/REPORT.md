# GATTONIA — Audio Asset Pass Report

Format: `gattonia-audio/1` | Studio Rules: Xinu (offline, zero dependencies, WebAudio synth, ≤8 channels, no sampled audio, no URLs).

---

## 1. Failures, Honest Gaps & Deviations (Failures First)

- **Automated Validator (`check-audio.js`):** `0` failures on baseline (`PASS`); `7/7` mutants `KILLED` (`[MEASURED]`, `node-v18.20.4`).
- **Offline Previewer Static Check (`preview.html`):** JavaScript syntax passes `node --check`, embedded `<script id="gattonia-audio-data">` parses identically to `gattonia-audio.json`, and static scan finds `0` external URLs (`[MEASURED]`).
- **Real-Browser WebAudio Playback (`untested`):** Headless VM environment has no audio output device; audible subjective listening, real-DAC headroom/clipping, and cross-browser `AudioContext` unlock behavior (Chrome, Firefox, Safari) are **`untested`** and must be audited interactively in `preview.html`.
- **Game Integration (`out of scope`):** Per brief ("You generate assets only — no game code"), `gattonia.html` was not modified. Note that `gattonia.html`'s existing placeholder `AudioEngine.playSfx` uses underscore/short names (`attack`, `hit`, `boss_hit`, `card_play`) whereas this manifest follows the exact hyphenated spec keys (`cane-swing`, `cane-hit`, `boss-hit`, `card-place`, etc.); the integrator should map or migrate keys during integration.
- **Manifest Key Clarifications:**
  - `double-jump/glide` in the manifest is shipped as two distinct one-shot keys: `double-jump` and `glide` (28 SFX total).
  - `rescue` is shipped both as the canonical non-looping `rescue` fanfare and as three friend-specific non-looping variants (`rescue-jimmy`, `rescue-bri`, `rescue-sal`), yielding 22 songs total.
- **STAND-IN Items:** None. All 22 songs and 28 SFX are complete tracker compositions.

---

## 2. Style Anchor & Musical Rules

The soundtrack is anchored on **`title` ("Giuseppe's Stride")** and **`zone0` ("Green Room Sanctum")**, composed first so every subsequent zone, wing, boss, and sting shares the same timbral and harmonic grammar.

### Instrumentation Language (18-Patch SNES/Genesis Palette, ≤8 Channels / ≤8 Instruments per Song)
- **Pulse/Square voices (`duty` strictly on `square` only):** `brass-lead` (25% duty, vibrato) for Giuseppe's heroic brass statements; `parlor-pulse` (50% duty) for warm Green Room / shop / lounge harmonies; `ferret-pulse` (12.5% thin nasal duty) for Jimmy's rapid skittering arpeggios and clockwork cogs; `watch-pluck` (25% staccato) for gallery tension and bingo-caller patter; `sfx-rise` (25% with `+4` semitone slide) for upward movement cues.
- **Sawtooth voices:** `pipe-organ` (vibrato) for gothic cathedral/spire pipes; `gallery-strings` (slow 70 ms attack, vibrato) for Bri Cat's watchful minor corridors; `ferry-horn` (`-0.5` semitone bend) for Staten Island harbor foghorns and broadcast swells; `boss-saw` (aggressive vibrato) and `bass-saw` for Genesis-style combat drive; `sfx-drop` (`-7` semitone slide) for impacts and rejections.
- **Triangle & Sine voices:** `bass-tri` for warm NES/SNES basslines; `kick-tri` (`-16` semitone drop) for punchy chiptune kick drums; `hearth-bell` (warm sine with decay) for Green Room / lounge Rhodes / save chimes; `ghost-sine` (wide 32-cent vibrato) for haunted cornfield theremin lines.
- **Noise percussion:** `noise-hat` (hi-hats, cornstalk rustle, clockwork ticks), `noise-snare` (snares, bingo-cage clatter), and `clap-snap` (high-five freeze-frame clap sting and cane-hit snap).

### Harmonic Language & How the Three Rescue Wings Differ
- **Hub & Overworld (`title`, `zone0`, `zone1`, `shop`, `card-table`):** Bright, inviting major and Mixolydian centers (`D Maj`, `G Maj`, `F Mix`, `C Maj`, `Eb Maj7` lounge) with swinging or steady 4/4 grooves.
- **Wing 1 — Jimmy Ferret (`zone2`, Ferret Spire):** **A Harmonic Minor / Dorian at 148 BPM.** Ferret-quick 16th-note skittering arpeggios on thin 12.5% `ferret-pulse` dart beneath gothic `pipe-organ` melodies and a racing `bass-saw` line.
- **Wing 2 — Bri Cat (`zone3`, Arachnid Gallery & Drive-Way):** **C Minor / Dorian at 104 BPM.** Watchful, gallery-quiet pacing: slow-attack `gallery-strings` hover over a creeping chromatic spider-leg ostinato (`C4–Eb4–G4–Ab4–G4–F#4–G4`) on `watch-pluck` with a restrained motoric sub-pulse.
- **Wing 3 — Sal Vulture (`zone4`, Haunted Cornfield & Bingo Crypt):** **E Phrygian at 114 BPM.** Haunted `ghost-sine` theremin melody leans on the uneasy flat-2nd (`F5`), while `watch-pluck` delivers staccato bingo-caller patter over `noise-snare` bingo-cage clatter and `noise-hat` cornstalk rustle.
- **Late Fortress & Bosses (`zone5`–`zone9`, `boss`, `boss-final`):** Escalates from playful `Bb Maj/Gm` focus-group bureaucracy (`zone5`) and `D Dorian` kitchen bounce (`zone6`) into `F#m` clockwork (`zone7`), `Bm` coliseum fanfare (`zone8`), `C#m` broadcast cathedral (`zone9`), `Gm` boss urgency (`boss`), and `Dm` thumbs-down tritone hammers (`boss-final`).

---

## 3. Giuseppe's Motif Statement & Transformations

**Canonical Statement (`title`, D Major, bars 1–2, `brass-lead`):**
- Phrase A: `D5:2  F#5:2  A5:2  B5:2  A5:2  F#5:2  E5:4`
- Phrase B: `D5:2  F#5:2  A5:2  D6:4  B5:2  A5:4`

| Track | Key / Mode | Transformation of Giuseppe's Motif |
| --- | --- | --- |
| `title` | D Major | Plain heroic statement on `brass-lead` (bars 1–2, 5–6, 13–14). |
| `zone0` | G Major | Transposed hearthside variant (`G4–B4–D5–E5–D5–B4–A4`) on warm `hearth-bell`. |
| `zone1` | F Mixolydian | Maritime statement (`F5–A5–C6–D6–C6–A5–G5`) answered by `Eb` sea-shanty cadence. |
| `zone2` | A Harm. Minor | Ferret-quick minor double-time (`A5–C6–E6–F6–E6–C6–B5`) on `pipe-organ`. |
| `zone3` | C Minor | Darkened watchful gallery phrasing (`C5–Eb5–G5–Ab5–G5–Eb5–D5`) on `gallery-strings`. |
| `zone4` | E Phrygian | Haunted Phrygian warp (`E5–G5–B5–C6–B5–G5–F5`) on wide-vibrato `ghost-sine`. |
| `zone9` | C# Minor | Cathedral broadcast restatement (`C#5–E5–G#5–A5–G#5–E5–D#5`) on `pipe-organ`. |
| `boss-final` | D Minor / Major | Breaks through in bars 9–10 (`D5–F#5–A5–B5` clashing into `D minor`) against the Biggest Loser's descending `D6–B5–Ab5–F5` thumbs-down hammers. |
| `rescue` | D Major | Rising 4-bar non-looping fanfare (`D5–F#5–A5–B5` resolving to `D6:12`); friend variants transpose to `A Maj` (`rescue-jimmy`), `C Maj` (`rescue-bri`), and `E Maj` (`rescue-sal`). |
| `ending` | D Major | Full warm credits bloom on `brass-lead` + `hearth-bell`. |
| `ending-secret` | D Major | Rising 3-bar build on the motif → Bar 4 rest + **high-five `clap-snap` sting at tick 56** → funky credits groove looping cleanly from `loopStart: 64` (Bar 5). |

---

## 4. Per-Song Manifest Table (`[MEASURED]` via `check-audio.js`)

| ID | Title | Key / Mode | BPM | Channels | Instruments | Bars | Loop |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| `title` | Giuseppe's Stride (Title Theme) | D Major | 124 | 6 | 6 | 16 | Yes (tick 0) |
| `zone0` | Green Room Sanctum | G Major | 108 | 5 | 5 | 16 | Yes (tick 0) |
| `zone1` | Ferry Crossing & Staten Viaduct | F Mixolydian | 118 | 6 | 6 | 16 | Yes (tick 0) |
| `zone2` | Ferret Spire (Jimmy's Wing) | A Harm. Minor | 148 | 6 | 6 | 16 | Yes (tick 0) |
| `zone3` | Arachnid Gallery & Drive-Way (Bri's Wing) | C Minor / Dorian | 104 | 5 | 5 | 16 | Yes (tick 0) |
| `zone4` | Haunted Cornfield & Bingo Crypt (Sal's Wing) | E Phrygian | 114 | 5 | 5 | 16 | Yes (tick 0) |
| `zone5` | The Name-Game Archives | Bb Major / G Minor | 120 | 5 | 5 | 16 | Yes (tick 0) |
| `zone6` | Scoopski Kitchens & Cellars | D Dorian / Major | 126 | 5 | 5 | 16 | Yes (tick 0) |
| `zone7` | Wheel of Doom Spire | F# Minor | 132 | 6 | 6 | 16 | Yes (tick 0) |
| `zone8` | The Misery Arena | B Minor | 142 | 5 | 5 | 16 | Yes (tick 0) |
| `zone9` | Heart of Truty Vi | C# Minor | 136 | 6 | 6 | 16 | Yes (tick 0) |
| `boss` | Punishment Boss | G Minor | 156 | 6 | 6 | 16 | Yes (tick 0) |
| `boss-final` | The Biggest Loser (Thumbs-Down Finale) | D Minor | 164 | 7 | 7 | 16 | Yes (tick 0) |
| `card-table` | Focus-Group Lounge (Card Table) | Eb Major | 102 | 5 | 5 | 16 | Yes (tick 0) |
| `shop` | Flagship Counter (Shop) | C Major | 116 | 4 | 4 | 8 | Yes (tick 0) |
| `rescue` | Friend Rescued (Fanfare) | D Major | 138 | 4 | 4 | 4 | No (one-shot) |
| `rescue-jimmy` | Jimmy Ferret Rescued | A Major | 152 | 3 | 3 | 4 | No (one-shot) |
| `rescue-bri` | Bri Cat Rescued | C Major | 126 | 3 | 3 | 4 | No (one-shot) |
| `rescue-sal` | Sal Vulture Rescued | E Major | 134 | 3 | 3 | 4 | No (one-shot) |
| `ending` | Staten Harbor Home (Credits) | D Major | 118 | 5 | 5 | 16 | Yes (tick 0) |
| `ending-secret` | High-Five Freeze Frame (Secret Ending) | D Major | 124 | 5 | 5 | 20 | Yes (`loopStart: 64`) |
| `gameover` | Dust Yourself Off (Game Over) | G Major | 92 | 3 | 3 | 4 | No (one-shot) |

---

## 5. Per-SFX Manifest Table (28 One-Shots, All ≤ 2.0 s) `[MEASURED]`

| SFX ID | Instrument | BPM | Ticks | Duration (s) |
| --- | --- | ---: | ---: | ---: |
| `jump` | `sfx-rise` | 320 | 4 | 0.188 |
| `double-jump` | `sfx-rise` | 340 | 5 | 0.221 |
| `glide` | `hearth-bell` | 240 | 10 | 0.625 |
| `land` | `kick-tri` | 300 | 3 | 0.150 |
| `cane-swing` | `noise-hat` | 320 | 3 | 0.141 |
| `cane-hit` | `clap-snap` | 320 | 3 | 0.141 |
| `tool` | `ferret-pulse` | 300 | 5 | 0.250 |
| `hurt` | `sfx-drop` | 280 | 4 | 0.214 |
| `death` | `sfx-drop` | 180 | 12 | 1.000 |
| `pickup-jollar` | `parlor-pulse` | 320 | 3 | 0.141 |
| `pickup-card` | `hearth-bell` | 280 | 6 | 0.321 |
| `door` | `bass-tri` | 240 | 6 | 0.375 |
| `gate-unlock` | `brass-lead` | 240 | 8 | 0.500 |
| `save` | `hearth-bell` | 220 | 10 | 0.682 |
| `card-place` | `watch-pluck` | 320 | 2 | 0.094 |
| `card-flip` | `ferret-pulse` | 340 | 3 | 0.132 |
| `card-win` | `brass-lead` | 240 | 8 | 0.500 |
| `card-lose` | `parlor-pulse` | 220 | 10 | 0.682 |
| `boss-hit` | `sfx-drop` | 300 | 4 | 0.200 |
| `boss-telegraph` | `ferry-horn` | 220 | 8 | 0.545 |
| `boss-defeat` | `boss-saw` | 220 | 12 | 0.818 |
| `summon-cast` | `ghost-sine` | 240 | 8 | 0.500 |
| `dinner-party` | `brass-lead` | 160 | 15 | 1.406 |
| `menu-move` | `watch-pluck` | 360 | 1 | 0.042 |
| `menu-confirm` | `parlor-pulse` | 340 | 3 | 0.132 |
| `menu-cancel` | `parlor-pulse` | 340 | 3 | 0.132 |
| `password-accept` | `hearth-bell` | 260 | 8 | 0.462 |
| `password-reject` | `sfx-drop` | 260 | 5 | 0.288 |

---

## 6. Reference Layer (Catalogue IDs Placed)

Musical deep cuts mapped to the studio `IJ-###` IDs from `gattonia.html` / `REFERENCE-CATALOGUE.md` (no lore explanations of Jollars or Dinner Party):

- **`IJ-008` (Green Room / Earpiece):** `zone0` warm parlor hearthside pulse.
- **`IJ-009` (Staten Ferry):** `zone1` low `ferry-horn` fifths (`F2`/`C3`) with downward pitch bend across harbor fog.
- **`IJ-003`, `IJ-010`, `IJ-012`, `IJ-020`, `IJ-077`, `IJ-084` (Jimmy Ferret / Skydiving / Dracula Choir / Fraudway / Pacific Southern Model Railway):** `zone2` & `rescue-jimmy` — gothic `pipe-organ` paired with ferret-quick 16th-note skittering arps and racing locomotive bass.
- **`IJ-004`, `IJ-021`, `IJ-022`, `IJ-023` (Bri Cat / Tarantulas / Red-X / Drive, Drive, Drive):** `zone3` & `rescue-bri` — creeping chromatic spider-leg pluck, watchful minor gallery strings, and hypnotic motoric sub-pulse.
- **`IJ-005`, `IJ-032`, `IJ-033`, `IJ-102` (Sal Vulture / Field of Screams / B-I-N-G-NO! / Ringing Phone):** `zone4` & `rescue-sal` — E Phrygian `ghost-sine` haunt, bingo-cage `noise-snare` clatter, and staccato bingo-caller patter rhythms.
- **`IJ-051` (Cranjis McBasketball / Focus-Group Name Game):** `zone5` syncopated focus-group jingle phrases and `card-table` Eb Maj7 waiting-room lounge groove.
- **`IJ-047` (Scoopski Potatoes):** `zone6` upbeat Italian-American trattoria bounce in D Dorian/Major.
- **`IJ-056` (Wheel of Doom):** `zone7` ticking clockwork percussion and ratcheting minor arpeggios.
- **`IJ-055`, `IJ-067` (Misery Arena / Byamba Sumo Ring):** `zone8` heavy coliseum stomp and brass fanfares.
- **`IJ-006`, `IJ-058`, `IJ-074` (Truty Vi / Thumbs-Down / "Weeeeeell…"):** `zone9` bar-16 descending horn swell ("Weeeeeell…") and `boss-final` descending tritone thumbs-down hammers (`D6–B5–Ab5–F5`).
- **`IJ-075`, `IJ-108` (Dogfather Kennel / Flagship Taproom):** `shop` warm, jaunty C Major 8-bar loop.

---

## 7. Verification & Mutation Test Results (`[MEASURED]`)

Executed via `node check-audio.js gattonia-audio.json` (`node-v18.20.4`):

| Check | Result | Detail |
| --- | --- | --- |
| Baseline (`gattonia-audio.json`) | **PASS** | `format=gattonia-audio/1`, 18 instruments, 22 songs (19 required), 28 SFX (28 required), 0 errors |
| Mutant M1 (shorten 1 pattern by 1 tick) | **KILLED** | `Song "zone0" ch[1] (parlor-pulse): tick sum 256 !== ch[0] tick sum 255` |
| Mutant M2 (invalid note name `H5:2`) | **KILLED** | `Song "title" ch[0] token[0]: Invalid note token syntax: "H5:2"` |
| Mutant M3 (out-of-range note `C9:2`) | **KILLED** | `Song "title" ch[0] token[0]: Note out of A0–C8 range: "C9:2" (MIDI 120)` |
| Mutant M4 (zero ticks `C5:0`) | **KILLED** | `SFX "jump" token[0]: Non-positive note ticks in "C5:0"` |
| Mutant M5 (`duty` on non-square `bass-tri`) | **KILLED** | `Instrument "bass-tri": "duty" is only allowed for square wave (got wave="triangle")` |
| Mutant M6 (missing manifest song `zone4`) | **KILLED** | `Missing required manifest song: "zone4"` |
| Mutant M7 (>8 channels on `boss`) | **KILLED** | `Song "boss": exceeds 8-channel limit (9 channels)` |
