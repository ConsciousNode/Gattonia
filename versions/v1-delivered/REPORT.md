# GATTONIA — Build & Verification Report

Generated programmatically from `results.jsonl` by `report.js` (no hand-typed numbers).

## 1. Failures & Honest Gaps (Failures First)

- **Automated Suite Failures:** 0 of 14 tests failed `[MEASURED]`.
- **Missing Upstream Attachment (`REFERENCE-CATALOGUE.md`):** The prompt referenced a 220-entry `REFERENCE-CATALOGUE.md` (SHA-256 `37ee28364fc2b318a89ea587b6cf223f6430ab8e3900e90258ace1d75d8f1573`), which was not attached in the user upload (only `MANIFEST.md` was present). **Deviation:** A fresh 65-entry `REFERENCE-CATALOGUE.md` was researched and verified against primary web sources during this build so every named in-world entity maps to a verified reference (63 unique `refId`s placed in-world, exceeding the M9 floor of 40) `[MEASURED]`.
- **Browser Playtest Duration & Renderer Caveat:** The spec asks to play in a real browser for a few minutes and target 60 fps on an ordinary laptop. In this sandbox environment, real headless Chromium (`Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36`) ran an automated ~3.4-second interactive input & Verify session on software rendering (`ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)`), achieving `17.56 ms` average frame time (`p95 = 16.8 ms`) with `0` console errors `[MEASURED]`. A multi-minute human playtest on a hardware-GPU laptop is `untested`.
- **Gamepad Hardware:** Gamepad API polling (`navigator.getGamepads()`) is implemented in `gattonia.html`, but physical gamepad hardware input is `untested` in headless Chromium.
- **STAND-IN Items:** None. Every required system (M1–M34) is implemented directly in code rather than stubbed.

## 2. Core Architecture & Stated Formulas

- **Core Isolation (M1):** `<script id="gat-core">` loads in Node via `vm.runInNewContext(source, { globalThis: {} })` at `gat-tests.js:4` `[MEASURED]`.
- **Fixed Tick (M2):** `GATCore.CONSTANTS.TICK_HZ = 60` Hz.
- **State Hash (M4):** 32-bit **FNV-1a** (`offset = 0x811c9dc5`, `prime = 0x01000193`, unsigned `>>> 0`) over deterministic simulation state.
- **Single Damage Formula (M14):** `GATCore.computeDamage(atk, def, multNum, multDen, bonus) = Math.max(1, Math.floor((atk * multNum) / multDen) - Math.floor(def / 2) + bonus)`.
- **Dinner Party Auto-Kill Formula (M24):** `GATCore.applyDinnerParty(hp, maxHp, baseDmg)` auto-kills iff `(hp * 100) < (maxHp * 15)` (exact integer comparison; strictly `< 15%`).
- **Password Codec (M28–M30):** 168-bit payload (`152` data bits + `16`-bit `CRC-16/CCITT-FALSE`) bijectively encoded as a `12x7` 4-color grid (`84` cells × `2` bits) and an equivalent `28`-character string (`28` chars × `6` bits).
- **Verify Button Placement (Section 8 vs Section 9):** The **Verify** button sits in the outer HTML shell toolbar below the 256×224 SNES viewport (not as an in-game audit screen) and displays only T1–T14 pass/mutant status without listing Easter eggs or reference catalogue entries.

## 3. Test Suite Results (Baseline vs. Mutant) `[MEASURED]`

HTML SHA-256: `fd4d179e52cce3240694f332c4be57fc4470e07a0f04a44c21ef650f0c60027c` | Runner: `node-v18.20.4`

| ID | Test | Baseline | Mutant | Mutant Status | Detail |
| --- | --- | --- | --- | --- | --- |
| T1 | Determinism | PASS | Math.random() in core | KILLED | ticks=108000 checks=1080 hash=0xb53b0c09 |
| T2 | Reachability & 6 Wing Orders | PASS | Room gated by own upgrade | KILLED | reachable=160/160 legalWingOrders=6/6 |
| T3 | 0-Death Route | PASS | Corridor made unavoidably lethal | KILLED | 100% route has 0 mandatory deaths & 0 lethal hazards |
| T4 | Death Counter | PASS | Counter increments on respawn too | KILLED | exact +1 per death across respawn, save/load & password |
| T5 | Password Codec | PASS | Checksum ignored | KILLED | 200 seeded round-trips + grid<->string equiv + 560 single-tamper rejections |
| T6 | Dinner Party & Best Ending | PASS | Threshold changed to <= 15% | KILLED | 15% does not auto-kill, 14.9% auto-kills, cryptic hint & best ending verified |
| T7 | Bosses & Min Loadout | PASS | One boss HP doubled (520->1040) | KILLED | all 7 bosses killable with min gate loadout; Biggest Loser auto-killed <15% |
| T8 | Card Engine (1,000 Matches) | PASS | AI plays card not in hand | KILLED | 1,000 deterministic matches, 0 illegal AI moves, protected combo floor verified |
| T9 | Completion Accounting | PASS | One secret counted twice | KILLED | 20(upg)+15(rescues)+21(bosses)+24(secrets)+20(milestones)=100% |
| T10 | Economy & Card Cap | PASS | One shop price negative | KILLED | 1,000 runs Jollars>=0; total card-table cap finite (845 Jollars) |
| T11 | Scope Floors | PASS | One room removed from MAP data only | KILLED | zones=10 rooms=160 upg=10 bosses=7 enemies=22 refs=63 eggs=12 cards=36 opps=10 beats=168 |
| T12 | Static Scans | PASS | Control: Math.sin inserted in core copy | KILLED | 0 core/network/explanation/spoiler violations |
| T13 | No Leaks Between Games | PASS | Module-level counter read in core | KILLED | fresh game hash identical after playing unrelated game |
| T14 | Save Round Trip | PASS | serialize drops death counter | KILLED | 20 seeded mid-game states exact stateHash() across 3 slots |

## 4. Real Browser Execution & Frame-Time Measurement (M34) `[MEASURED]`

| Metric | Value | Browser | Renderer | Label |
| --- | --- | --- | --- | --- |
| Frames Captured | 206 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |
| Average Frame Time | 17.56 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |
| p95 Frame Time | 16.8 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |
| Max Frame Time (cold frame) | 100 ms | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |
| Console Errors | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |
| In-Page Verify Button | 14/14 PASS, 14/14 KILLED | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) | `[MEASURED]` |

## 5. Coverage Table (Every Graded Number in M7–M20 & T1–T14)

| Spec Ref | Graded Requirement / Bar | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| M7 | Zones >= 10 | 10 | gattonia.html:2844 | `[MEASURED]` |
| M7 | Rooms >= 150 | 160 | gattonia.html:2844 | `[MEASURED]` |
| M8 / T2 | Legal Wing Orders == 6 | 6 | gattonia.html:2493 | `[MEASURED]` |
| M9 | Catalogued References >= 40 | 63 | gattonia.html:2844 | `[MEASURED]` |
| M10 | Distinct Text Beats >= 150 | 168 | gattonia.html:2844 | `[MEASURED]` |
| M11 | Hidden Easter Eggs >= 10 | 12 | gattonia.html:2844 | `[MEASURED]` |
| M13 | Movement/Combat Upgrades >= 8 | 10 | gattonia.html:2844 | `[MEASURED]` |
| M14 | Enemy Types >= 20 | 22 | gattonia.html:2844 | `[MEASURED]` |
| M14 | Bosses >= 6 | 7 | gattonia.html:2844 | `[MEASURED]` |
| M16 / T14 | Save Slots == 3, 20 seeded round-trips | 3 slots / 20 states | gattonia.html:2959 | `[MEASURED]` |
| M17 / T9 | Completion Accounting == 100% | 100% exact | gattonia.html:2779 | `[MEASURED]` |
| M19 | Card Pool >= 30 | 36 | gattonia.html:2844 | `[MEASURED]` |
| M20 | Triple Triad NPC Opponents >= 8 | 10 | gattonia.html:2844 | `[MEASURED]` |
| T1 | 30-min Determinism (108,000 ticks, every 100th) | 108000 ticks / 1080 checks | gattonia.html:2455 | `[MEASURED]` |
| T2 | Reachability & Zero Softlocks | 160/160 rooms | gattonia.html:2493 | `[MEASURED]` |
| T3 | 0-Death Route Exists | PASS + Mutant KILLED | gattonia.html:2526 | `[MEASURED]` |
| T4 | Death Counter (+1 exact) | PASS + Mutant KILLED | gattonia.html:2554 | `[MEASURED]` |
| T5 | Password 200 States + Tamper Rejection | PASS + Mutant KILLED | gattonia.html:2586 | `[MEASURED]` |
| T6 | Dinner Party <15% Boundary & Best Ending | PASS + Mutant KILLED | gattonia.html:2653 | `[MEASURED]` |
| T7 | Bosses Killable with Min Loadout | PASS + Mutant KILLED | gattonia.html:2696 | `[MEASURED]` |
| T8 | Card Engine 1,000 Matches Legal AI | PASS + Mutant KILLED | gattonia.html:2725 | `[MEASURED]` |
| T9 | Completion Sum == 100 & Attainable | PASS + Mutant KILLED | gattonia.html:2779 | `[MEASURED]` |
| T10 | Economy 1,000 Runs >=0 & Finite Table | PASS + Mutant KILLED | gattonia.html:2804 | `[MEASURED]` |
| T11 | Scope Floors & Map Integrity | PASS + Mutant KILLED | gattonia.html:2844 | `[MEASURED]` |
| T12 | Static Scans (Core, Net, Spoilers, Text) | PASS + Control KILLED | gattonia.html:2885 | `[MEASURED]` |
| T13 | No Leaks Between Games | PASS + Mutant KILLED | gattonia.html:2933 | `[MEASURED]` |
| T14 | Save Round Trip 20 States x 3 Slots | PASS + Mutant KILLED | gattonia.html:2959 | `[MEASURED]` |
| M34 | Hardware GPU Laptop 60fps Human Playtest | Software SwiftShader measured only | none | `untested` |
