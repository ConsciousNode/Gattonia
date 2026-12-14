# GATTONIA Shot 3 (Asset Import) — Build & Verification Report

Generated programmatically from `results.jsonl` by `report.js` (zero hand-typed numbers).

## 1. Failures, Honest Gaps & Deviations (Failures First)

- **Automated Suite Failures:** 0 of 21 Node tests (T1–T19, T21–T22) and 0 of 2 real-browser tests (T23–T24) failed `[MEASURED]`.
- **In-Page Verify T16 Status:** In the browser Verify modal, T16 reports `SKIPPED (fixtures external in browser)` because the 50 Shot 1 password fixtures live in external file `shot1-password-fixtures.json`; in Node (`node gat-tests.js`), all 50/50 fixtures run and pass with mutant KILLED `[MEASURED]`.
- **Software Renderer Caveat (T23–T24):** Real-browser render smoke (T23) and 60-second frame budget (T24) ran in headless Chromium on software Vulkan (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`, `isSoftwareRenderer=true`), achieving `16.87 ms` avg / `16.8 ms` p95 over `3645` frames (initial boot decode/bake spike max `733.3 ms`) `[MEASURED]`. Hardware-GPU laptop frame time and human subjective playtest remain `untested`.
- **Gamepad Hardware:** Gamepad API polling is wired in `gattonia.html`, but physical gamepad hardware is `untested` in headless Chromium.
- **Catalogue Note (`IJ-040`):** Shot 1 placed `IJ-040` (Frozen Goldfish), which the studio 220-entry catalogue flags as UNVERIFIED; retained unchanged for Shot 1/2 parity and paired with asset `card.foil_goldfish`.
- **STAND-IN Items:** None. All 228 sprites (476 frames), 10 tilesets (110 tiles), and 20 parallax backgrounds from `gattonia-assets.json` are embedded and rendered.

## 2. File Size & Lossless Embedded Asset Encoding (M4)

| Artifact | Bytes | Notes |
| --- | --- | --- |
| `gattonia.html` (Shot 3 complete single-file game) | 475231 | Single offline HTML file, zero external fetches, MIT |
| Embedded `<script id="gat-assets">` payload | 244407 | Lossless row + run-length encoding (RLE) of `gattonia-assets.json` (1,487,412 bytes source -> 16.4%) |
| Decoded Asset Canonical SHA-256 (`T21`) | `ac6192c5419247e13882f96e308eb61463b5779e449ec32999c3233a63aa5cb2` | Byte-for-byte identical to source `gattonia-assets.json` `[MEASURED]` |

## 3. Unwired Assets List (M5, T22)

- **Unwired count:** `0` of `358` manifest assets (`358/358` wired: 228 sprites / 476 frames, 110 tiles across 10 zones, 20 parallax backgrounds) `[MEASURED]`.
- **Unwired list:** None.

## 4. Identity Reconciliation (M9 — No Silent Renames in Asset Data)

Embedded asset keys in `GATAssets.PACKED` remain byte-for-byte identical to `gattonia-assets.json`. Shot 2 boss IDs are reconciled explicitly via `GATAssets.MAPPING.bosses`:

| Shot 2 Boss ID (`GATCore.DATA.bosses`) | Asset Prefix (`gattonia-assets.json`) | Reconciliation Note |
| --- | --- | --- |
| `count_ferretula` | `boss.ferretula.*` | Explicit map (`count_` prefix in Shot 2 vs `boss.ferretula` in asset set) |
| `baroness_red_x` | `boss.baroness-red-x.*` | Explicit map (underscores vs hyphens) |
| `dread_benjamin` | `boss.dread-benjamin.*` | Explicit map (underscores vs hyphens) |
| `senora_lonza` | `boss.senora-lonza.*` | Explicit map (underscores vs hyphens) |
| `captain_tram` | `boss.captain-tram.*` | Explicit map (underscores vs hyphens) |
| `grand_santiago` | `boss.grand-santiago.*` | Explicit map (underscores vs hyphens) |
| `biggest_loser` | `boss.biggest-loser.*` | Explicit map (underscores vs hyphens, 40x48 boss frame) |

- **Enemies (22/22):** Exact 1-to-1 ID match (`enemy.<id>.*`, zero mismatches).
- **Cards (36/36):** Exact 1-to-1 key match (`card.<key>`, zero mismatches), plus `card.back` and `card.felt`.
- **Animation Timings (M7):** Stated in `GATCore.CONSTANTS.ANIM_TIMING` (60 Hz ticks) without altering simulation `stateHash()` (`0x777fa12c`).

## 5. Automated Suite Results (T1–T19, T21–T22 Baseline vs. Mutant) `[MEASURED]`

HTML SHA-256: `bfd1e31acb83e24f1e8b9359da5cb6ef1f10510fe0dcedee4cd0b1c3101bb58b` | Runner: `node-v18.20.4`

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

## 6. Real Browser Verification: T23 Render Smoke, Full-Wing Playthrough & T24 Frame Budget `[MEASURED]`

| Test / Metric | Value | Browser | Renderer | Label |
| --- | --- | --- | --- | --- |
| T23 Render Smoke Status | PASS (mutant: none) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T23 Title / Boss / Secret Ending Colors | 84 / 200 / 118 unique RGBs | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T23 Distinct Zone Renders | 10/10 zones (min 138 colors) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T23 Card Table Sprites & Felt | 10/10 imgs decoded, felt=true | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T24 60s Session Duration | 60.3 s (mutant: none) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T24 Frames Captured | 3645 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T24 Average Frame Time | 16.87 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T24 p95 Frame Time | 16.8 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| T24 Max Frame Time (incl. boot bake) | 733.3 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Console Errors (T23 + Wing + T24) | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| In-Page Verify Button | 20 PASS, 20 KILLED, 1 SKIPPED / 21 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |

**Full-Wing Playthrough in Headless Chromium (`Ferret Spire`):** `jimmyRescued=true`, `glideUnlocked=true`, `visitedRooms=30`, `jollarsAtFirstRescue=250`, `boughtVigor={"ok":true}`, `jollarsAfterShop=160`, `completionPct=18%`, `consoleErrors=0` `[MEASURED]`.

## 7. Coverage Table (Shot 1 M1–M34, Shot 2 M1–M18, Shot 3 M1–M9 / T1–T24)

| Spec Ref | Graded Requirement / Bar | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| S1–S3 M2 | Zones / Rooms / Upgrades / Bosses / Enemies | 10 / 160 / 10 / 7 / 22 | gattonia.html:3218, gattonia.html:3360 | `[MEASURED]` |
| S2 M15–M16 | Catalogued Refs (>=90) / Beats (>=220) / Hints | 108 / 237 / 9 | gattonia.html:3523 | `[MEASURED]` |
| S1–S3 M2 | Eggs (>=12) / Cards (>=36) / Opponents (>=10) | 12 / 36 / 10 | gattonia.html:3218, gattonia.html:3360 | `[MEASURED]` |
| T1 | 30-min Determinism (108,000 ticks) | 108000t, hash=0x777fa12c | gattonia.html:2829 | `[MEASURED]` |
| T2 | Reachability & 6 Legal Wing Orders | 160/160, 6/6 | gattonia.html:2867 | `[MEASURED]` |
| T3–T15 | Carried Shot 1 & Shot 2 Tests + Mutants | All PASS + KILLED | gattonia.html:2900 .. gattonia.html:3360 | `[MEASURED]` |
| T16 | 50 Shot 1 Password Fixtures Compat | 50/50 | gattonia.html:3391 | `[MEASURED]` |
| T17–T19 | Zone Identity, Feel Constants, Depth | All PASS + KILLED | gattonia.html:3429, gattonia.html:3473, gattonia.html:3523 | `[MEASURED]` |
| T21 | Asset Integrity In-Game (Lossless Decode) | 228 sprites (476f), 110 tiles, 20 bgs | gattonia.html:3565 | `[MEASURED]` |
| T22 | Asset Coverage (0 Unwired + Boss Mutant) | 358/358 wired, unwired=0 | gattonia.html:3626 | `[MEASURED]` |
| T23 | Headless Browser Render Smoke | PASS (10/10 zones, 0 console errors) | intermediate/browser_verify.js | `[MEASURED]` |
| T24 / T20 | 60s Real Browser Frame Budget w/ Assets | 16.87 ms avg, 16.8 ms p95 (SwiftShader) | intermediate/browser_verify.js | `[MEASURED]` |
| Hardware GPU | Hardware Laptop 60fps & Gamepad | Software SwiftShader only | none | `untested` |
