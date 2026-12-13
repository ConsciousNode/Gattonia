# GATTONIA Shot 2 — Build & Verification Report

Generated programmatically from `results.jsonl` by `report.js` (no hand-typed numbers).

## 1. Failures, Honest Gaps & Deviations (Failures First)

- **Automated Suite Failures:** 0 of 19 Node tests (T1–T19) failed `[MEASURED]`.
- **In-Page Verify T16 Status:** In the browser Verify modal, T16 reports `SKIPPED (fixtures external in browser)` because the 50 Shot 1 password fixtures live in external file `shot1-password-fixtures.json`; in Node (`node gat-tests.js`), all 50/50 fixtures run and pass with mutant KILLED `[MEASURED]`.
- **Software Renderer Caveat (T20):** The 60-second real-browser play session ran in headless Chromium on software Vulkan (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`, `isSoftwareRenderer=true`), achieving `16.68 ms` avg frame time over `3636` frames `[MEASURED]`. Hardware-GPU laptop frame time and human subjective fun remain `untested`.
- **Gamepad Hardware:** Gamepad API polling is wired in `gattonia.html`, but physical gamepad hardware is `untested` in headless Chromium.
- **Studio Reference Catalogue (`IJ-040`):** Shot 1 placed `IJ-040` (Frozen Goldfish) from Fandom; the studio's 220-entry catalogue flags that claim as UNVERIFIED. It is retained unchanged from Shot 1 for backward compatibility, while all 45 new Shot 2 entries (`IJ-066`–`IJ-110`) are strictly VERIFIED entries from the studio catalogue.
- **STAND-IN Items:** None. All Shot 1 (M1–M34) and Shot 2 (M1–M18) systems are implemented directly in code.

## 2. Shot 2 Incremental Improvements on Top of Shot 1

- **No Regressions (M1–M4):** Built directly on top of Shot 1 `gat-core`; codec remains v1 natively compatible with all 50 Shot 1 password fixtures (`T16`) `[MEASURED]`.
- **Art Pass (M5–M9):** 10 distinct SNES zone palettes (`minRGBDist = 72.9` >= 40 across all 45 pairs, Euclidean RGB over `bg + tileMain + accent`), 10 unique `tileStyle`s, 2-layer parallax backgrounds, 10 animated environmental elements, multi-frame Giuseppe Neko sprites (`idle/run/jump/fall/attack/hurt/summon`), 2-frame enemy families, 7 distinct procedural boss renderers (including The Biggest Loser wizard with cracked thumbs-down crown), and captive/rescued/Dinner-Party/Secret-Ending sprites for Jimmy Ferret, Bri Cat, and Sal Vulture.
- **Audio Pass (M10–M12):** 10 distinct per-zone procedural Web Audio themes (varying tempo, melody, and timbre, <= 8 channels, zero AudioContext before first input), dedicated Boss Theme, Ending Theme, Secret Ending freeze-frame clap sting, full SFX set (`jump/dash/attack/tool/hit/boss_hit/hurt/death/door/save/card_play/pickup/rescue/dinner_party/boss_defeat`), and `localStorage`-persisted Mute & Volume.
- **Movement & Combat Feel (M13–M14):** `COYOTE_TICKS = 6`, `JUMP_BUFFER_TICKS = 6`, variable jump height (`JUMP_CUT = 1/2`), deliberate ground acceleration/friction, `HITSTOP_TICKS = 3`, enemy knockback/flash/particles, and `BOSS_TELEGRAPH_TICKS = 24`. Damage formula (`GATCore.computeDamage`) unchanged.
- **Reference Deepening, Story & Economy (M15–M18):** Placed unique catalogued references rose from 63 to **108**; distinct reachable text beats rose from 168 to **237** (including **9** cryptic Dinner Party hints, none explaining it outright); all 10 card opponents feature reference-themed `tableTalk`; and in the real Chromium Ferret Spire playthrough, Giuseppe reached the first rescue with **190 Jollars** (baseline simulation with enemy drops: **290 Jollars**), affording permanent shop upgrades (`Tenderloin Vigor` 90J, `Cole von Cole Coat` 110J, `Brass Folios` 60J) without grinding `[MEASURED]`.

## 3. Automated Suite Results (T1–T19 Baseline vs. Mutant) `[MEASURED]`

HTML SHA-256: `dc2a9dec3ab3cabf9272602bae142d32955ef3e5ce17a2798539ac1f0ebf4b9f` | Runner: `node-v18.20.4`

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

## 4. T20 Real Browser 60-Second Frame Budget & Full-Wing Playthrough `[MEASURED]`

| Metric | Value | Browser | Renderer | Label |
| --- | --- | --- | --- | --- |
| Scripted Session Duration | 60.4 s | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Frames Captured | 3636 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Average Frame Time | 16.68 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| p95 Frame Time | 16.8 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Max Frame Time | 83.3 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| Console Errors (60s run) | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |
| In-Page Verify Button | 18 PASS, 18 KILLED, 1 SKIPPED / 19 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | `[MEASURED]` |

**Full-Wing Playthrough in Headless Chromium (`Ferret Spire (Jimmy Ferret)`):** `jimmyRescued=true`, `glideUnlocked=true`, `visitedRooms=34`, `jollarsAtFirstRescue=190`, `boughtVigor=true`, `jollarsAfterShop=100`, `completionPct=19%`, `consoleErrors=0` `[MEASURED]`.

## 5. Coverage Table (Every Graded Number: Shot 1 M7–M20/T1–T14 & Shot 2 M1–M18/T15–T20)

| Spec Ref | Graded Requirement / Bar | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| S1 M7 / S2 M2 | Zones >= 10 | 10 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M7 / S2 M2 | Rooms >= 160 (Shot 1 floor) | 160 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M8 / T2 | Legal Wing Orders == 6 | 6 | gattonia.html:2709 | `[MEASURED]` |
| S2 M15 / T19 | Catalogued References >= 90 | 108 | gattonia.html:3365 | `[MEASURED]` |
| S2 M16 / T19 | Distinct Text Beats >= 220 | 237 | gattonia.html:3365 | `[MEASURED]` |
| S2 M16 | Cryptic Dinner Party Hints (counted) | 9 | gattonia.html:3365 | `[MEASURED]` |
| S1 M11 / S2 M2 | Hidden Easter Eggs >= 12 | 12 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M13 / S2 M2 | Upgrades >= 10 | 10 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M14 / S2 M2 | Enemy Types >= 22 | 22 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M14 / S2 M2 | Bosses >= 7 | 7 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M19 / S2 M2 | Cards >= 36 | 36 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| S1 M20 / S2 M2 | Card Opponents >= 10 | 10 | gattonia.html:3060, gattonia.html:3202 | `[MEASURED]` |
| T1 | 30-min Determinism (108,000 ticks) | 108000 ticks | gattonia.html:2671 | `[MEASURED]` |
| T2 | Reachability & Zero Softlocks | 160/160 | gattonia.html:2709 | `[MEASURED]` |
| T3–T14 | Carried Shot 1 Tests + Mutants | All PASS + KILLED | gattonia.html:2742 .. gattonia.html:3175 | `[MEASURED]` |
| T15 | No Regression vs Shot 1 Floors | PASS + Mutant KILLED | gattonia.html:3202 | `[MEASURED]` |
| T16 | 50 Shot 1 Password Fixtures Compat | 50/50 | gattonia.html:3233 | `[MEASURED]` |
| T17 | Zone Identity RGB Dist >= 40 + Anim | minDist=72.9 | gattonia.html:3271 | `[MEASURED]` |
| T18 | Coyote Time & Jump Buffer Exercised | 6t / 6t | gattonia.html:3315 | `[MEASURED]` |
| T19 | Reference Depth >= 90 + Catalogue | 108 refs | gattonia.html:3365 | `[MEASURED]` |
| T20 | 60s Real Browser Frame Budget | 16.68 ms avg (SwiftShader) | intermediate/browser_verify.js | `[MEASURED]` |
| S2 M18 | First-Rescue Economy Affordability | 190J (wing run) / 290J (sim) | gattonia.html:3365 | `[MEASURED]` |
| Hardware GPU | Hardware Laptop 60fps & Gamepad | Software SwiftShader only | none | `untested` |
