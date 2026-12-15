# GATTONIA — Shot 10 Verification Report (SNES Hands, Frozen Text)

**Builder:** Gemini Neon | **Build Stamp:** `SHOT 10` | **Studio:** ConsciousNode SoftWorks ("Xinu") | **License:** MIT
**Deliverable:** `gattonia.html` (748,779 bytes, SHA-256: `0359fca92933bb4aadcb6402a0ffcb2ada94095cff0475246e98cad9ecf1e8b6`)
**Node Suite:** 46/46 PASS, 46/46 mutants KILLED | **Browser Suite:** 8/8 PASS (Total records in `results.jsonl`: 54)

## 1. Failures, Honest Caveats & Explicit Re-Baselines (Reported First)

- **Automated Test Failures:** None (0 baseline failures, 0 surviving mutants across 46 Node tests and 8 real-browser checks).
- **Software Renderer Disclosure:** All live browser checks (`T34_DOM`, `T37_PIXEL`, `T27`, `T35`, `T36`, `T33`, `T56`, `T28`) executed in **Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36** using software renderer **ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)** (software-rendered; physical GPU laptop, physical USB SNES gamepad, and SNES hardware remain untested).
- **Explicit Determinism Re-Baseline (M1, T1):** Shot 10 simulation hash re-baselined from `0xfa19272f` (Shot 8/9) to `0x53d361a6`. Reason: Shot 10 (M2) intentionally freezes simulation ticks whenever a dialogue/sign/prop text modal opens, and `T1`'s scripted input sends `interact: (tick % 120) === 0`. Shot 1 password compatibility (`T16`) remains **50/50 Shot 1 passwords restore identically (grid & string)** with zero password re-baseline.
- **Eyes-On Capture Note (`shot10_frozen_midcombat.png`):** The bottom SNES dialogue box (`y=146..218`) sits over the ground-floor strip where Giuseppe and floor enemies stand, so while `T56` verified `tickAfter === tickBefore`, `hpAfter === hpBefore`, and `enemyXAfter === enemyXBefore` across 200 ms mid-combat in Room 1, the floor enemy sprite itself sits behind the dialogue frame in that particular screenshot.

## 2. Frozen Text Modal & Zero Silent Truncation (M2–M3, T53–T54)

- **Frozen Text & Input Swallow (`T53`):** frozen=true, pages=2, wholeBri=true, swallow=true.
  - Opening dialogue, signs, readable props, wing intros (`Rm 32/50/68/146`), or ally rescues (`lm_15` Jimmy, `lm_21` Bri Cat, `lm_27` Sal) freezes `Game.prototype.step()` before `this.tick++`, halting physics, enemies, timers, and boss patterns.
  - **A** (`interact`) advances page by page; held **B** (`jump`) fast-forwards/skips pages every 4 ticks; closing input is masked in `_swallowInput` until released so closing text never triggers a jump, attack, or re-interact.
  - Short status pickups (Jollars, saves) queue in `toastQueue` inside an auto-sized non-blocking toast box (`droppedLines === 0`).
- **Zero Dropped Lines Across Every Data String (`T54`):** strings=494, dropped=0, mismatched=0, maxPages=2.
  - `GATCore.TEXT.paginateText()` paginates every prop text (raw and `prop.name + ": "` prefixed), landmark (including Bri Cat's 177-char rescue ending in `"Horrmann brewhouse is on me—once we flatten that wizard."`), card intro, upgrade description, boss taunt, text beat, and room/zone name with **0 dropped lines** and **0 character mismatches**.
  - `drawPixelTextWrapFit()` reports `droppedLines` and logs telemetry to `window.__GAT_TEXT_AUDIT__.getDroppedLines()`.

## 3. SNES Context-Dependent Control Map & Verb-Family Guardrail (M4–M5, T55–T56)

- **Machine-Checked Verb-Family Consistency (`T55`):** valid=true, padButtons=12/12, errors=0 — checked directly against `GATCore.CONTROLS.map`, the exact same single-source-of-truth table used by `app.js` (not a duplicate test copy).
- **R Button Decision:** `dash` is a real traversal verb in `core.js` (`Earpiece Dash`), so **R** (`B5` / `KeyW`) is wired directly to dedicated `dash` in `field` (while `Up+Jump` remains supported for legacy muscle memory), `next_tab` in `menu`, `next` card in `card_table`, and `next_zone` highlight in `map`.
- **Remapping Preserved:** Both keyboard (`A:REMAP KEY`) and gamepad (`Y:REMAP PAD`) remapping work live in the in-game **Pause → Controls** screen, which renders the full per-context table.

| Button | Pad Index | Default Key | Verb Family | Field | Text | Menu | Card Table | Map |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A** | `B1` | `KeyX` | `confirm` | interact | advance | confirm | confirm | confirm |
| **B** | `B0` | `KeyZ` | `cancel_jump` | jump | skip_hold | back | back | back |
| **Y** | `B2` | `KeyA` | `strike_inspect` | attack | — | — | inspect | — |
| **X** | `B3` | `KeyS` | `tool` | tool | — | — | — | — |
| **L** | `B4` | `KeyQ` | `prev_summon` | summon | — | prev_tab | prev | prev_zone |
| **R** | `B5` | `KeyW` | `next_dash` | dash | — | next_tab | next | next_zone |
| **START** | `B9` | `Enter` | `system_pause` | pause | pause | resume | pause | resume |
| **SELECT** | `B8` | `ShiftLeft` | `system_map` | map | — | map | — | close |
| **UP** | `B12` | `ArrowUp` | `dpad` | up | — | up | up | up |
| **DOWN** | `B13` | `ArrowDown` | `dpad` | down | — | down | down | down |
| **LEFT** | `B14` | `ArrowLeft` | `dpad` | left | — | left | left | left |
| **RIGHT** | `B15` | `ArrowRight` | `dpad` | right | — | right | right | right |

## 4. SNES Pad Playthrough & Eyes-On Screenshots (T56)

- **T56 Live Pad Playthrough (HeadlessChrome / SwiftShader):** **PASS** — simulated 16-button Standard Gamepad (`navigator.getGamepads()`) executed mid-combat sign read with sim frozen (`frozenMidCombat=true`), Bri Cat 2-page rescue read whole (`briPagesTotal=2`, `briPage2HasWizard=true`), Card Table inspect (`Y`) + hand cycle (`R`) + card placement (`A`) (`cardMatchPadOk=true`), and Map fast travel (`Select -> R -> A`, `0 -> 3`).
- **Eyes-On Screenshots Inspected:**
  - `shot10_title.png`: `BUILD: SHOT 10  SNES 256X224` crisp in gold, updated `B/Z:JUMP Y/A:ATK A/X:ACT START:MENU` legend, zero outside DOM controls.
  - `shot10_bri_rescue_pg1.png` & `shot10_bri_rescue_pg2.png`: `BRI CAT RESCUE SCENE` paged in crisp 5×7 pixel font across `PG 1/2` and `PG 2/2`, ending cleanly with `"THE RUBSAM & HORRMANN BREWHOUSE IS ON ME-ONCE WE FLATTEN THAT WIZARD."` — zero dropped lines.
  - `shot10_controls_screen.png`: Full 8-button per-context SNES Controls table (`BTN KEY PAD FLD TXT MNU CRD MAP`) + D-pad note + `A:REMAP KEY  Y:REMAP PAD  B:BACK` unclipped.
  - `shot10_frozen_midcombat.png`: Frozen dialogue modal open over Room 1 with darkened scrim and `PG 1/2` indicator.
  - `shot10_card_table_pad.png`: Card Table driven on SNES pad buttons (`HAND (L/R):`, `A:PLACE B:BACK Y:INSPECT L/R:HAND`, 4 cards played on felt, `CAPTAIN FATBELLY` and intro text unclipped).

## 5. Carried Floors & Validator Confirmation (M1)

- **Carried Shot 9 Bars Held:** `T48` (clipped=0, maxRm=120px/130, maxZn=124px/130, maxCard=88px/106, introLines<=2), `T49` (coyote=6t(live:true), buf=6t(live:true), varJump=34px, land=4t), `T50` (survive=1860t(hp=56), fightWon=true in 3189t (hp=78/100)), `T51` (reachable=160/160, goalReached=true, waves=6), `T52` (minBackdropVariants=3/zone, minArchs=9/zone, adjSameBoth=0).
- **Kit `world_graph_validator.py`:** Still `160/160` reachable, `room_159` reached, 6 progression waves, `Soft-lock audit: PASS` (map topology unchanged in Shot 10).

## 6. Complete Node Verification Suite (T1–T55)

| ID | Test | Baseline | Mutant | Detail |
| :--- | :--- | :--- | :--- | :--- |
| T1 | Determinism | PASS | KILLED | ticks=108000 checks=1080 hash=0x53d361a6 |
| T2 | Reachability & 6 Wing Orders | PASS | KILLED | reachable=160/160 legalWingOrders=6/6 |
| T3 | 0-Death Route | PASS | KILLED | 100% route has 0 mandatory deaths & 0 lethal hazards |
| T4 | Death Counter | PASS | KILLED | exact +1 per death across respawn, save/load & password |
| T5 | Password Codec | PASS | KILLED | 200 seeded round-trips + grid<->string equiv + 560 single-tamper rejections |
| T6 | Dinner Party & Best Ending | PASS | KILLED | 15% does not auto-kill, 14.9% auto-kills, cryptic hint & best ending verified |
| T7 | Bosses & Min Loadout | PASS | KILLED | all 7 bosses killable with min gate loadout; Biggest Loser auto-killed <15% |
| T8 | Card Engine (1,000 Matches) | PASS | KILLED | 1,000 deterministic matches, 0 illegal AI moves, protected combo floor verified |
| T9 | Completion Accounting | PASS | KILLED | 20(upg)+15(rescues)+21(bosses)+24(secrets)+20(milestones)=100% |
| T10 | Economy & Card Cap | PASS | KILLED | 1,000 runs Jollars>=0; total card-table cap finite (845 Jollars) |
| T11 | Scope Floors | PASS | KILLED | zones=10 rooms=160 upg=10 bosses=7 enemies=22 refs=108 eggs=12 cards=36 opps=10 beats=237 |
| T12 | Static Scans | PASS | KILLED | 0 core/network/explanation/spoiler violations |
| T13 | No Leaks Between Games | PASS | KILLED | fresh game hash identical after playing unrelated game |
| T14 | Save Round Trip | PASS | KILLED | 20 seeded mid-game states exact stateHash() across 3 slots |
| T15 | No Regression (Shot 1 Floors) | PASS | KILLED | all 10 Shot 1 floors held/exceeded (rooms=160, refs=108, beats=237) |
| T16 | Shot 1 Password Compat | PASS | KILLED | 50/50 Shot 1 passwords restore identically (grid & string) |
| T17 | Zone Identity (Mechanical) | PASS | KILLED | minRGBDist=72.9 (>=40), 10 unique tileStyles, 10 animated elements |
| T18 | Movement Feel Constants | PASS | KILLED | coyote=6t, buffer=6t, variable-jump verified |
| T19 | Reference Depth & Story Beats | PASS | KILLED | refs=108 (>=90), beats=237 (>=220), dinnerHints=9, 1stRescueJollars=290 |
| T21 | Asset Integrity In-Game | PASS | KILLED | sprites=228 (476f), tiles=110, bgs=20, fnv=2299aac2, sha256=ac6192c54192... |
| T22 | Asset Coverage | PASS | KILLED | 358/358 manifest assets wired, unwired=0 (mutant unwired=5) |
| T25 | Audio Integrity In-Game | PASS | KILLED | inst=18, songs=22, sfx=28, 5min-loop=0-drift, fnv=accc1e26, sha256=88d565582afb... |
| T26 | Audio Coverage | PASS | KILLED | songs=22/22, sfx=28/28, unwired=0 (mutant unwired=1) |
| T29 | Grounded & Collision | PASS | KILLED | grounded=10/10 zones, ceiling=true, wall=true, hazard=true |
| T30 | Platform Traversal | PASS | KILLED | patterns=5/5 (jump-through, land, stand, walk-off) |
| T31 | Enemies Alive & Combat Loop | PASS | KILLED | zonesAlive=10/10, unexcusedEmpty=0, respawnOk=true |
| T34 | No Frame (SNES Envelope) | PASS | KILLED | controlsOutside=0, inCanvasMenuItems=12/12 |
| T37 | Build Stamp Visible | PASS | KILLED | stamp="SHOT 10" drawn on title screen |
| T38 | Archetype Census | PASS | KILLED | archetypes=10, adjSameArch=0, adjSameGrid=0, corridor=9 (5.6%) |
| T39 | Jump Required (Wing 1) | PASS | KILLED | noJumpCleared=false (stopped x=10599), jumpCleared=true (->Rm 34) |
| T40 | Gating Graph & Zero Soft-Locks | PASS | KILLED | all10UpgGated=true, reachable=160/160, bosses=7/7, rescues=3/3, softLocks=0 |
| T41 | Secrets Reachable (>=90%) | PASS | KILLED | secretsReachable=24/24 (100%) |
| T42 | Map Shape (Cycles & Degree) | PASS | KILLED | V=160, E=191, cycles=32, avgDegree=2.388, diameter=22 |
| T43 | Operational Hallway Census & Vertical Doors | PASS | KILLED | opHallway=2/160 (1.3%), vertRooms=28, sizeClasses=standard/wide/tall/compact |
| T44 | Prop Census & No Universal Stamp | PASS | KILLED | distinct=50 (min 5/zone), maxProp=18/160 (11.3%), interactive=305 |
| T45 | Platform Destinations & Supports | PASS | KILLED | runs=785, unconnected=65 (8.3%), supports=true |
| T46 | Zero Internal Labels in UI | PASS | KILLED | leaks=0 |
| T47 | Distinct Zone Signatures (10/10) | PASS | KILLED | distinctSigs=10/10, propSets=10/10, archMotifs=10/10 |
| T48 | No Clipped Text (B1 & B2) | PASS | KILLED | clipped=0, maxRm=120px/130, maxZn=124px/130, maxCard=88px/106, introLines<=2 |
| T49 | Movement Forgiveness Ticks Measured | PASS | KILLED | coyote=6t(live:true), buf=6t(live:true), varJump=34px, land=4t |
| T50 | Dodging-Bot Boss Fairness (100 HP) | PASS | KILLED | survive=1860t(hp=56), fightWon=true in 3189t (hp=78/100) |
| T51 | World Dependency Graph Validator | PASS | KILLED | reachable=160/160, goalReached=true, waves=6 |
| T52 | Within-Zone Variety Census | PASS | KILLED | minBackdropVariants=3/zone, minArchs=9/zone, adjSameBoth=0 |
| T53 | Text Freeze & Paging (Bri Cat Rescue) | PASS | KILLED | frozen=true, pages=2, wholeBri=true, swallow=true |
| T54 | No Dropped Lines (All Data Strings) | PASS | KILLED | strings=494, dropped=0, mismatched=0, maxPages=2 |
| T55 | SNES Verb-Family & Pad Reachability | PASS | KILLED | valid=true, padButtons=12/12, errors=0 |

## 7. Real-Browser Verification Suite (HeadlessChrome / SwiftShader)

| ID | Check | Viewport | Baseline | Mutant | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T34_DOM | Live Browser No-Frame DOM Audit | 1366x768 | PASS | NONE | outsideControls=0 |
| T37_PIXEL | Live Browser Title Build Stamp Pixel Check (SHOT 10) | 1366x768 | PASS | NONE | stamp=SHOT 10, goldPx=338 |
| T27 | Browser Audio Smoke | 1366x768 | PASS | NONE | ctx=1, osc=22 |
| T35 | Fits Viewport at Laptop Resolutions (Not Scrollable, Integer Scale) | 1366x768 | PASS | NONE | 1280x720(3x), 1366x768(3x), 1920x1080(4x) |
| T36 | Keyboard-Only In-Canvas Menu Traversal (All 12 Items + 2D Castle Map) | 1366x768 | PASS | KILLED | 12/12 items, verify=45/46 |
| T33 | M10 Input-Only Playthrough (First Rescue + Step-Walls + Puzzles + Secret) | 1366x768 | PASS | NONE | Jimmy=true, vert=1, props=7, puzzles=3, secrets=2 |
| T56 | Input-Only Playthrough on SNES Pad Mapping (Mid-Combat Freeze + Card Match + Map Travel) | 1366x768 | PASS | NONE | frozenMidCombat=true, briPg2=true, cardPad=true, mapTravel=0->3 |
| T28 | Real-Browser Frame Budget with Audio & Playthrough | 1366x768 | PASS | NONE | frames=4000, avg=16.67ms, p95=16.7ms |
