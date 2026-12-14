# GATTONIA Shot 4 (Sound Set Integration) — Build & Verification Report

Generated programmatically from `results.jsonl` and `gattonia.html` by `report.js` (zero hand-typed numbers).

## 1. Failures, Honest Gaps & Deviations (Failures First)

- **Automated Suite Failures:** 0 of 23 Node tests (T1–T19, T21–T22, T25–T26) and 0 of 3 real-browser tests (T23, T27, T28) failed `[MEASURED]`.
- **In-Page Verify T16 Status:** In the browser Verify modal, T16 reports `SKIPPED (fixtures external in browser)` because the 50 Shot 1 password fixtures live in external file `shot1-password-fixtures.json`; in Node (`node gat-tests.js`), all 50/50 fixtures run and pass with mutant KILLED `[MEASURED]`.
- **Software Renderer Caveat (T23, T27, T28):** Real-browser audio smoke (T27), render smoke (T23), and 60-second frame budget with audio (T28) ran in headless Chromium on software Vulkan (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`, `isSoftwareRenderer=true`), achieving `16.91 ms` avg / `16.7 ms` p95 over `3694` frames (initial boot decode/bake spike max `833.17 ms`) `[MEASURED]`. Hardware-GPU laptop frame time remains `untested`.
- **Audible Speaker / Subjective Mix Listening:** Headless Chromium executes the live WebAudio graph (`AudioContext.state=running`, `1210` oscillators and `828` noise bursts scheduled over 60 s with 0 console errors `[MEASURED]`), but physical speaker/headphone subjective listening remains `untested` in headless mode.
- **Gamepad Hardware:** Gamepad API polling is wired in `gattonia.html`, but physical gamepad hardware is `untested` in headless Chromium.
- **Catalogue Note (`IJ-040`):** Shot 1 placed `IJ-040` (Frozen Goldfish), which the studio 220-entry catalogue flags as UNVERIFIED; retained unchanged for Shot 1/2/3 parity.
- **STAND-IN Items:** None. All 18 instruments, 22 songs, and 28 SFX from `gattonia-audio.json` and all 358 visual assets from `gattonia-assets.json` are embedded losslessly and wired.

## 2. File Size & Lossless Embedded Audio / Visual Encoding (M4)

| Artifact | Bytes | Notes |
| --- | --- | --- |
| `gattonia.html` (Shot 4 complete single-file game) | 572784 | Single offline HTML file, zero dependencies, WebAudio synth only, <=8 channels, MIT |
| Embedded `<script id="gat-audio">` payload | 80772 | Lossless compact JSON of `gattonia-audio.json` (207,795 bytes source -> 38.9%) |
| Decoded Audio Canonical SHA-256 (`T25`) | `88d565582afbb320c708b6a37cc875782fe1d422166c2051414ae7900b329cf0` | Byte-for-byte identical to canonical `gattonia-audio.json` (`fnv=accc1e26`) `[MEASURED]` |
| Embedded `<script id="gat-assets">` payload | 244407 | Carried Shot 3 lossless RLE pixel-art payload (`T21` SHA-256 `ac6192c5419247e13882f96e308eb61463b5779e449ec32999c3233a63aa5cb2`) `[MEASURED]` |

## 3. Unwired Audio & Visual Assets List (M5, M6, T22, T26)

- **Audio Songs Unwired (`T26`):** `0` of `22` (`22/22` wired) `[MEASURED]`. Unwired list: None.
- **Audio SFX Unwired (`T26`):** `0` of `28` (`28/28` wired) `[MEASURED]`. Unwired list: None.
- **Visual Assets Unwired (`T22`):** `0` of `358` (`358/358` wired) `[MEASURED]`. Unwired list: None.

## 4. Explicit Song Wiring & SFX Mapping Tables (M5, M6 — Zero Silent Renames)

All song and SFX IDs inside `<script id="gat-audio">` remain byte-for-byte identical to `gattonia-audio.json`. Game events map explicitly via `GATAudio.SONG_MAP` and `GATAudio.SFX_MAP`:

### 4.1 Songs (22/22 Wired)

| Game Cue Key (`GATAudio.SONG_MAP`) | Audio Data ID (`gattonia-audio.json`) | BPM | Channels | Loop Start (ticks) |
| --- | --- | --- | --- | --- |
| `title` | `title` | 124 | 6 | 0 |
| `zone0` | `zone0` | 108 | 5 | 0 |
| `zone1` | `zone1` | 118 | 6 | 0 |
| `zone2` | `zone2` | 148 | 6 | 0 |
| `zone3` | `zone3` | 104 | 5 | 0 |
| `zone4` | `zone4` | 114 | 5 | 0 |
| `zone5` | `zone5` | 120 | 5 | 0 |
| `zone6` | `zone6` | 126 | 5 | 0 |
| `zone7` | `zone7` | 132 | 6 | 0 |
| `zone8` | `zone8` | 142 | 5 | 0 |
| `zone9` | `zone9` | 136 | 6 | 0 |
| `boss` | `boss` | 156 | 6 | 0 |
| `boss_final` | `boss-final` | 164 | 7 | 0 |
| `card_table` | `card-table` | 102 | 5 | 0 |
| `shop` | `shop` | 116 | 4 | 0 |
| `rescue` | `rescue` | 138 | 4 | one-shot |
| `rescue_jimmy` | `rescue-jimmy` | 152 | 3 | one-shot |
| `rescue_bri` | `rescue-bri` | 126 | 3 | one-shot |
| `rescue_sal` | `rescue-sal` | 134 | 3 | one-shot |
| `ending` | `ending` | 118 | 5 | 0 |
| `ending_secret` | `ending-secret` | 124 | 5 | 64 |
| `gameover` | `gameover` | 92 | 3 | one-shot |

### 4.2 SFX (28/28 Mapped — Shot 3 Underscore Keys to Spec Hyphenated Keys)

| Shot 3 / App Event Key (`GATAudio.SFX_MAP`) | Audio Data ID (`gattonia-audio.json`) | Instrument | BPM | Ducking |
| --- | --- | --- | --- | --- |
| `jump` | `jump` | `sfx-rise` | 320 | None |
| `double_jump` | `double-jump` | `sfx-rise` | 340 | None |
| `glide` | `glide` | `hearth-bell` | 240 | None |
| `land` | `land` | `kick-tri` | 300 | None |
| `attack` | `cane-swing` | `noise-hat` | 320 | None |
| `hit` | `cane-hit` | `clap-snap` | 320 | None |
| `tool` | `tool` | `ferret-pulse` | 300 | None |
| `hurt` | `hurt` | `sfx-drop` | 280 | None |
| `death` | `death` | `sfx-drop` | 180 | None |
| `pickup` | `pickup-jollar` | `parlor-pulse` | 320 | None |
| `pickup_jollar` | `pickup-jollar` | `parlor-pulse` | 320 | None |
| `chime` | `pickup-jollar` | `parlor-pulse` | 320 | None |
| `pickup_card` | `pickup-card` | `hearth-bell` | 280 | None |
| `door` | `door` | `bass-tri` | 240 | None |
| `gate_unlock` | `gate-unlock` | `brass-lead` | 240 | None |
| `save` | `save` | `hearth-bell` | 220 | None |
| `card_play` | `card-place` | `watch-pluck` | 320 | None |
| `card_flip` | `card-flip` | `ferret-pulse` | 340 | None |
| `card_win` | `card-win` | `brass-lead` | 240 | None |
| `card_lose` | `card-lose` | `parlor-pulse` | 220 | None |
| `boss_hit` | `boss-hit` | `sfx-drop` | 300 | None |
| `boss_telegraph` | `boss-telegraph` | `ferry-horn` | 220 | BGM ducks 0.55 s |
| `boss_defeat` | `boss-defeat` | `boss-saw` | 220 | None |
| `summon` | `summon-cast` | `ghost-sine` | 240 | None |
| `dinner_party` | `dinner-party` | `brass-lead` | 160 | BGM ducks 1.45 s |
| `menu_move` | `menu-move` | `watch-pluck` | 360 | None |
| `menu_confirm` | `menu-confirm` | `parlor-pulse` | 340 | None |
| `menu_cancel` | `menu-cancel` | `parlor-pulse` | 340 | None |
| `password_accept` | `password-accept` | `hearth-bell` | 260 | None |
| `password_reject` | `password-reject` | `sfx-drop` | 260 | None |

## 5. Mix Discipline, Silence Before Input & Loop Integrity (M7, M8, M9)

- **Mix Bus & Anti-Clipping (M7):** `bgmDuckGain -> bgmGain (0.55)` and `sfxGain (0.85)` sum into a `DynamicsCompressorNode` limiter (`threshold=-6 dB`, `knee=6`, `ratio=12`, `attack=3 ms`, `release=150 ms`) before `masterGain -> destination`. Music ducks automatically to `0.24` gain on `boss-telegraph` (`0.55 s`) and `dinner-party` (`1.45 s`), verified in T27 (`duckCount=2`) `[MEASURED]`.
- **Persistence & Reduced Motion (M7):** Mute (`gattonia_audio_muted`) and master volume (`gattonia_audio_vol`) persist via `localStorage` with graceful fallback. **Reduced-motion does NOT mute audio** (`reducedMotionMutesAudio=false`); motion and sound remain independent controls.
- **Silence Before Input & Transitions (M8):** Zero `AudioContext`s are created before the first user gesture (`contextsBeforeInput=0`, `contextsAfterInput=1`, `state=running`) `[MEASURED]`. Zone/state transitions use **clean-cut with 15 ms release ramp** (`transitionMode=clean-cut-15ms-ramp`), cancelling active scheduled BGM nodes on room/zone change, death, and pause so zero notes stick.
- **Loop Integrity (M9):** Tempo is read strictly from each song's `bpm` field (`tickSec = 60 / (bpm * 4)`). Over 300 seconds (5 minutes) of simulated scheduling in `T25`, all 22 songs advance and wrap at exact `loopStart` with `0 s` drift `[MEASURED]`.

## 6. Automated Node Suite Results (T1–T19, T21–T22, T25–T26 Baseline vs. Mutant) `[MEASURED]`

HTML SHA-256: `b16263b5dddca22677a2bd029872333f8a84b6fc98d591759e24fb649e2c8a12` | Runner: `node-v18.20.4`

| ID | Test | Baseline | Mutant | Mutant Status | Detail |
| --- | --- | --- | --- | --- | --- |
| T1 | Determinism | PASS | Math.random() in core | KILLED | ticks=108000 checks=1080 hash=0x777fa12c |
| T2 | Reachability & 6 Wing Orders | PASS | Room gated by own upgrade | KILLED | reachable=160/160 legalWingOrders=6/6 |
| T3 | 0-Death Route | PASS | Corridor made unavoidably lethal | KILLED | 100% route has 0 mandatory deaths & 0 lethal hazards |
| T4 | Death Counter | PASS | Counter increments on respawn too | KILLED | exact +1 per death across respawn, save/load & password |
| T5 | Password Codec | PASS | Checksum ignored | KILLED | 200 seeded round-trips + grid<->string equiv + 560 single-tamper rejections |
| T6 | Dinner Party & Best Ending | PASS | Threshold changed to <= 15% | KILLED | 15% does not auto-kill, 14.9% auto-kills, cryptic hint & best ending verified |
| T7 | Bosses & Min Loadout | PASS | One boss HP doubled (520->1040) | KILLED | all 7 bosses killable with min gate loadout; Biggest Loser auto-killed <15% |
| T8 | Card Engine (1,000 Matches) | PASS | AI plays card not in hand | KILLED | 1,000 deterministic matches, 0 illegal AI moves, protected combo floor verified |
| T9 | Completion Accounting | PASS | One secret counted twice | KILLED | 20(upg)+15(rescues)+21(bosses)+24(secrets)+20(milestones)=100% |
| T10 | Economy & Card Cap | PASS | One shop price negative | KILLED | 1,000 runs Jollars>=0; total card-table cap finite (845 Jollars) |
| T11 | Scope Floors | PASS | One room removed from MAP data only | KILLED | zones=10 rooms=160 upg=10 bosses=7 enemies=22 refs=108 eggs=12 cards=36 opps=10 beats=237 |
| T12 | Static Scans | PASS | Control: Math.sin inserted in core copy | KILLED | 0 core/network/explanation/spoiler violations |
| T13 | No Leaks Between Games | PASS | Module-level counter read in core | KILLED | fresh game hash identical after playing unrelated game |
| T14 | Save Round Trip | PASS | serialize drops death counter | KILLED | 20 seeded mid-game states exact stateHash() across 3 slots |
| T15 | No Regression (Shot 1 Floors) | PASS | One room removed (160->159) | KILLED | all 10 Shot 1 floors held/exceeded (rooms=160, refs=108, beats=237) |
| T16 | Shot 1 Password Compat | PASS | Death counter dropped in decode | KILLED | 50/50 Shot 1 passwords restore identically (grid & string) |
| T17 | Zone Identity (Mechanical) | PASS | Two zones share a palette | KILLED | minRGBDist=72.9 (>=40), 10 unique tileStyles, 10 animated elements |
| T18 | Movement Feel Constants | PASS | COYOTE_TICKS set to 0 | KILLED | coyote=6t, buffer=6t, variable-jump verified |
| T19 | Reference Depth & Story Beats | PASS | One uncatalogued ref (IJ-999) placed | KILLED | refs=108 (>=90), beats=237 (>=220), dinnerHints=9, 1stRescueJollars=290 |
| T21 | Asset Integrity In-Game | PASS | One embedded row altered | KILLED | sprites=228 (476f), tiles=110, bgs=20, fnv=2299aac2, sha256=ac6192c54192... |
| T22 | Asset Coverage | PASS | One boss sprite unwired (count_ferretula) | KILLED | 358/358 manifest assets wired, unwired=0 (mutant unwired=5) |
| T25 | Audio Integrity In-Game | PASS | One note altered in title | KILLED | inst=18, songs=22, sfx=28, 5min-loop=0-drift, fnv=accc1e26, sha256=88d565582afb... |
| T26 | Audio Coverage | PASS | One song unwired (zone4) | KILLED | songs=22/22, sfx=28/28, unwired=0 (mutant unwired=1) |

## 7. Real Browser Verification: T27 Audio Smoke, T23 Render Smoke & T28 60s Frame Budget with Audio `[MEASURED]`

| Test / Metric | Value | Browser | Renderer | Label |
| --- | --- | --- | --- | --- |
| T27 Browser Audio Smoke Status | PASS (mutant: none) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T27 AudioContexts Before / After Input | 0 before / 1 after (`state=running`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T27 Oscillators Scheduled (Title / Wing / Boss) | Title=13, Wing(`zone2`)=17, Boss(`boss`)=15 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T27 BGM Ducking (`boss-telegraph`, `dinner-party`) | duckCount=2 (`boss-telegraph, dinner-party`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T23 Render Smoke Status | PASS (10/10 distinct zones, card table 10/10, felt=true) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T28 60s Session Duration (with Audio) | 60.4 s (mutant: none) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T28 Frames Captured | 3694 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T28 Average / p95 / Max Frame Time | 16.91 ms avg / 16.7 ms p95 / 833.17 ms max (boot spike) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T28 Audio Activity Over 60s | 1210 osc, 828 noise, 12 songs, 14 SFX | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Console Errors (T27 + T23 + Wing + T28) | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| In-Page Verify Button | 22 PASS, 22 KILLED, 1 SKIPPED / 23 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |

**Full-Wing Playthrough in Headless Chromium (`Ferret Spire`):** `jimmyRescued=true`, `glideUnlocked=true`, `visitedRooms=30`, `jollarsAtFirstRescue=250`, `boughtVigor={"ok":true}`, `jollarsAfterShop=160`, `completionPct=18%`, `consoleErrors=0` `[MEASURED]`.

## 8. Coverage Table (Shot 1–4 Requirements & Tests T1–T28)

| Spec Ref | Graded Requirement / Bar | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| S4 M1 | Carried T1–T22 Pass + Determinism Untouched | 108000t, hash=0x777fa12c | gattonia.html:3003 .. gattonia.html:3800 | `[MEASURED]` |
| S4 M2 | Floors Held (Rooms/Refs/Beats/Cards/Bosses/Enemies/Zones/Assets) | 160 / 108 / 237 / 36 / 7 / 22 / 10 / 358/358 | gattonia.html:3392, gattonia.html:3697, gattonia.html:3800 | `[MEASURED]` |
| S4 M3 | Shot 1/2/3 Passwords & Endings Unchanged | 50/50 fixtures | gattonia.html:3565, gattonia.html:3074 | `[MEASURED]` |
| S4 M4, T25 | Lossless Audio Embed + 5-Min Loop Integrity (Mutant KILLED) | 18 inst, 22 songs, 28 sfx, loopVerified=300s (0 drift) | gattonia.html:3887 | `[MEASURED]` |
| S4 M5–M6, T26 | All 22 Songs & 28 SFX Wired + Mapping Complete (Mutant KILLED) | 22/22 songs, 28/28 sfx, unwired=0 | gattonia.html:3948 | `[MEASURED]` |
| S4 M7–M8, T27 | Headless Browser Audio Smoke (0->1 Ctx, Title/Wing/Boss, Ducking) | PASS (0->1 ctx, osc=13/17/15, 0 errors) | intermediate/browser_verify.js | `[MEASURED]` |
| S4 T28 | 60s Real Browser Frame Budget with Audio Active | 16.91 ms avg, 16.7 ms p95 (SwiftShader) | intermediate/browser_verify.js | `[MEASURED]` |
| Hardware | Hardware GPU 60fps, Physical Speakers, Gamepad | Headless SwiftShader only | none | `untested` |
