# GATTONIA Shot 5 (Playability, Collision, Enemies & Crisp Typography) — Build & Verification Report

Generated programmatically from `results.jsonl` and `gattonia.html` by `report.js` (zero hand-typed numbers).

## 1. Failures, Honest Gaps & Determinism Re-Baseline (Failures First)

- **Automated Suite Failures:** 0 of 26 Node tests (T1–T19, T21–T22, T25–T26, T29–T31) and 0 of 4 real-browser tests (T27, T32, T33, T28) failed `[MEASURED]`.
- **Explicit Determinism Re-Baseline (M2):** T1 30-minute (108,000-tick) `stateHash()` changed from Shot 2–4 (`0x777fa12c`) to Shot 5 (`0x9efe5f0e`) `[MEASURED]`. **Reason:** Shot 5 replaced the hardcoded ghost-platform physics in `core.js` with real swept AABB tile-grid collision against `getRoomTiles(roomId)`, adjusted `JUMP_VEL` (`-420 -> -510`) and `HIGH_JUMP_VEL` (`-520 -> -630`) so 3-tile platform steps are jumpable, populated enemies in early non-safe rooms (`1, 3, 5, 6, 7+`), and oriented Room 0 right-exit toward Room 1. T1 determinism still passes 100% with mutant KILLED.
- **In-Page Verify T16 Status:** In the browser Verify modal, T16 reports `SKIPPED (fixtures external in browser)` because the 50 Shot 1 password fixtures live in `shot1-password-fixtures.json`; in Node (`node gat-tests.js`), all 50/50 fixtures pass with mutant KILLED `[MEASURED]`.
- **Software Renderer Caveat (T27, T32, T33, T28):** All real-browser tests ran in `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` on `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` (`isSoftwareRenderer=true`) at viewports `1280x720`, `1366x768`, and `1920x1080` `[MEASURED]`. Hardware-GPU laptop frame time, physical speaker/headphone mix listening, physical gamepad hardware, and human subjective fun remain `untested`.
- **Catalogue Note (`IJ-040`):** Shot 1 placed `IJ-040` (Frozen Goldfish), flagged UNVERIFIED in the studio catalogue; retained unchanged for Shot 1–4 parity.
- **STAND-IN Items:** None.

## 2. Defect-by-Defect Disposition of Kham's Playtest Findings

| # | Kham's Finding | Root Cause in Shot 4 | Shot 5 Fix | Verifying Test |
| --- | --- | --- | --- | --- |
| 1 | **"The text is garbled on laptop screen"** | `app.js` drew `6px`/`7px monospace` via `ctx.fillText()` onto a `256x224` pixelated canvas scaled 3x (causing subpixel antialiasing mush), and `768x672` overflowed 720p/768p laptop heights. | Replaced all 11 canvas `fillText` calls with a custom 1px crisp `4x5` bitmap pixel font (`PX_FONT` + `drawPixelText`), added a clean native-font wrapping HTML HUD bar (`#gat-hud-bar`), and added height-aware exact integer scaling (`2x` `512x448` at `1280x720`/`1366x768`, `3x` `768x672` at `1920x1080`). | **T32 PASS** (3/3 viewports, `hudNoClip=true`, exact integer scale, 0 console errors) |
| 2 | **"you aren't walking in [on] the floor"** | `core.js` used `this.y = 18400` (top of 24px player box whose feet sit at `184+24=208`), but `app.js` drew Giuseppe at `y/100 - 16 = 168` (feet at `192`, floating 16 px above floor Row 13 `y=208`), and enemies spawned at `y=160` (floating 40 px in midair). | Aligned `app.js` sprite anchors to pixel foot bounds (`gyPos = floor(y/100)+1` for 1px-padded 24px Giuseppe; `ey = floor(e.y/100)` with `e.y=19200` for 16px ground enemies; `by = floor(b.y/100)-h+3` with `b.y=20800` for bosses) and backed physics with swept AABB floor/wall/ceiling/hazard collision against `getRoomTiles()`. | **T29 PASS & KILLED** (`10/10` zones grounded on Row 13, ceiling/wall/hazard verified) |
| 3 | **"platforms don't work"** | `core.js` collided against a single hardcoded invisible platform at `y=13600` (`x=4800..20800`) and completely ignored `getRoomTiles()` `t===2` platforms drawn by `app.js`; additionally `JUMP_VEL=-420` (40px apex) couldn't clear 48px 3-tile gaps. | Implemented real swept tile collision against `getRoomTiles(roomId)` for every `t===2` one-way platform (jump up through from below, land from above, stand stably, walk off edges, drop through with Down), tuned `JUMP_VEL=-510` (59px apex), and standardized all 4 room patterns + boss arena to <=3-tile steps. | **T30 PASS & KILLED** (`5/5` platform patterns: jump-through, land, stand, walk-off) |
| 4 | **"there's no enemies or anything"** | `core.js` skipped enemy spawning for `er <= 6 || er === 12`, leaving 8 consecutive starting rooms completely empty, and rooms with `exits[2]`/`exits[3]` (like Room 28 -> Ferret Spire) had no physical doorway transition. | Populated enemies in every non-safe room across all 10 zones (starting in Room 1; only `save_room`, `shop_room`, `boss_arena`, `card_table_room`, and `story_landmark` Room 12 are empty by explicit `safeReason`), added enemy chase + floating pixel damage/Jollar popups, and added physical `ArrowUp` background archways for `exits[2]`/`exits[3]`. | **T31 PASS & KILLED** (`10/10` zones alive, `0` unexcused empty) + **T33 PASS** (`36` enemies seen across `24` rooms) |

## 3. T32 Real-Browser Text & Integer Scaling at Laptop Resolutions `[MEASURED]`

Browser: `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` | Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]**` | Status: **PASS** (mutant: none) | Console Errors: `0`

| Viewport | Canvas Size | Integer Scale | HUD Font | HUD No-Clip | Toolbar Bottom / Viewport H | Fits Viewport | Screenshot |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `1280x720` | 512x448 | 2x (`true`) | 12 px | `true` | 668 / 720 px | `true` | `shot5_1280x720.png` |
| `1366x768` | 512x448 | 2x (`true`) | 12 px | `true` | 668 / 768 px | `true` | `shot5_1366x768.png` |
| `1920x1080` | 768x672 | 3x (`true`) | 12 px | `true` | 876 / 1080 px | `true` | `shot5_1920x1080.png` |

## 4. T33 Input-Only Keyboard Playthrough to First Rescue (Zero Teleports / Zero State Injection) `[MEASURED]`

- **Status:** `PASS` (mutant: none) | **Browser:** `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` | **Renderer:** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]**` | **Viewport:** `1366x768`
- **Outcome:** `jimmyRescued=true`, `finalRoom=48`, `durationSec=80.2s`, `upgrades=[dash, double_jump, glide]`, `visitedRooms=34`, `enemiesEncountered=36` across `24` rooms, `jollars=301`, `deaths=0`, `shopBuyClickable=true`, `cardPlayable=true`, `consoleErrors=0`.
- **Stuck Points:** None.

&lt;details&gt;&lt;summary&gt;Complete Room-by-Room Input-Only Playthrough Log (34 steps)&lt;/summary&gt;

1. Start: Rm 0 (Green Room Hearth)
2. Rm 0 -> Rm 1 (Biscotti & Cannoli Kennel, enemies=2, upg=[], hp=100, J=50)
3. Rm 1 -> Rm 2 (Tenderloin Emporium, enemies=0, upg=[], hp=100, J=64)
4. Rm 2 -> Rm 3 (Earpiece Relay Chamber, enemies=2, upg=[], hp=100, J=64)
5. Rm 3 -> Rm 4 (The Name-Desk Card Hall, enemies=0, upg=[], hp=94, J=78)
6. Rm 4 -> Rm 5 (Brass Dressing Corridor, enemies=2, upg=[], hp=94, J=78)
7. Rm 5 -> Rm 6 (Full Cup Card Lounge, enemies=0, upg=[], hp=94, J=78)
8. Rm 6 -> Rm 7 (Backstage Pipe Gallery, enemies=2, upg=[], hp=94, J=78)
9. Rm 7 -> Rm 16 (Ferry Slip Gate, enemies=0, upg=[], hp=100, J=86)
10. Rm 16 -> Rm 17 (Foghorn Pier, enemies=2, upg=[], hp=100, J=86)
11. Rm 17 -> Rm 18 (Earpiece Dash Turbine, enemies=1, upg=[], hp=100, J=86)
12. Rm 18 -> Rm 19 (Tony Gunk Inspection Post, enemies=0, upg=[dash], hp=100, J=86)
13. Rm 19 -> Rm 20 (Monsignor Iron Arch, enemies=1, upg=[dash], hp=100, J=86)
14. Rm 20 -> Rm 22 (Toll-Booth Bastion, enemies=1, upg=[dash], hp=93, J=94)
15. Rm 22 -> Rm 23 (White-Castle Guardhouse, enemies=2, upg=[dash], hp=93, J=100)
16. Rm 23 -> Rm 24 (Viaduct Pylon North, enemies=1, upg=[dash], hp=93, J=100)
17. Rm 24 -> Rm 25 (Viaduct Pylon South, enemies=2, upg=[dash], hp=88, J=108)
18. Rm 25 -> Rm 26 (Double-Dutch Cobble Hall, enemies=1, upg=[dash], hp=88, J=120)
19. Rm 26 -> Rm 27 (Harbor Steam Conduit, enemies=2, upg=[dash,double_jump], hp=88, J=120)
20. Rm 27 -> Rm 28 (Borough Crossroads, enemies=1, upg=[dash,double_jump], hp=88, J=128)
21. Rm 28 -> Rm 32 (Spire Base Vestibule, enemies=0, upg=[dash,double_jump], hp=100, J=128)
22. Rm 32 -> Rm 33 (Acrophobia Stairwell, enemies=2, upg=[dash,double_jump], hp=100, J=128)
23. Rm 33 -> Rm 34 (Dracula Choir Loft, enemies=1, upg=[dash,double_jump], hp=100, J=139)
24. Rm 34 -> Rm 35 (Count Ravioli Parlor, enemies=0, upg=[dash,double_jump], hp=89, J=139)
25. Rm 35 -> Rm 36 (Sky-Shaft Observation, enemies=1, upg=[dash,double_jump], hp=89, J=139)
26. Rm 36 -> Rm 37 (Centaur Hunting Track, enemies=2, upg=[dash,double_jump], hp=89, J=150)
27. Rm 37 -> Rm 38 (Silver-Wig Armory, enemies=1, upg=[dash,double_jump], hp=89, J=183)
28. Rm 38 -> Rm 39 (Shark-Tank Aqueduct, enemies=2, upg=[dash,double_jump], hp=79, J=195)
29. Rm 39 -> Rm 40 (Novocaine Mixing Room, enemies=1, upg=[dash,double_jump], hp=65, J=195)
30. Rm 40 -> Rm 42 (Yanni Pipe Organ, enemies=1, upg=[dash,double_jump], hp=54, J=195)
31. Rm 42 -> Rm 44 (Subway Monster Tunnel, enemies=1, upg=[dash,double_jump], hp=45, J=206)
32. Rm 44 -> Rm 45 (Contacessa Clinic Hall, enemies=2, upg=[dash,double_jump], hp=40, J=206)
33. Rm 45 -> Rm 46 (Gospel Belfry Ascent, enemies=0, upg=[dash,double_jump], hp=100, J=206)
34. Rm 46 -> Rm 48 (Ferret Cage Antechamber, enemies=0, upg=[dash,double_jump], hp=100, J=206)

&lt;/details&gt;

## 5. Automated Node Suite Results (T1–T19, T21–T22, T25–T26, T29–T31 Baseline vs. Mutant) `[MEASURED]`

HTML Size: `594384` bytes | HTML SHA-256: `2ee5b46a192d89dfbd2b23a881a61cdccb93ed8b152c12b271b9586e345a4588` | Runner: `node-v18.20.4`

| ID | Test | Baseline | Mutant | Mutant Status | Detail |
| --- | --- | --- | --- | --- | --- |
| T1 | Determinism | PASS | Math.random() in core | KILLED | ticks=108000 checks=1080 hash=0x9efe5f0e |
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
| T29 | Grounded & Collision | PASS | Collision off by 1 tile (PL_H=4000) | KILLED | grounded=10/10 zones, ceiling=true, wall=true, hazard=true |
| T30 | Platform Traversal | PASS | One-way platform collision removed | KILLED | patterns=5/5 (jump-through, land, stand, walk-off) |
| T31 | Enemies Alive & Combat Loop | PASS | Enemy spawn table emptied | KILLED | zonesAlive=10/10, unexcusedEmpty=0, respawnOk=true |

## 6. Real-Browser Audio Smoke (T27) & Frame Budget (T28) `[MEASURED]`

| Test / Metric | Value | Browser | Renderer | Viewport |
| --- | --- | --- | --- | --- |
| T27 Browser Audio Smoke | PASS (`0->1` ctx, `state=running`, `osc=20`, `duck=2`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| T28 Frame Budget (Playthrough + Audio) | 4000 frames, `16.67 ms` avg, `16.7 ms` p95, `16.8 ms` max | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| In-Page Verify Button | 25 PASS, 25 KILLED, 1 SKIPPED / 26 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| Console Errors (All Browser Tests) | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |

## 7. Coverage Table (Shot 5 M1–M9 / T1–T33)

| Spec Ref | Graded Requirement | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| S5 M1 | Carried T1–T22, T25–T26 Pass + Floors Held | 160 rm / 108 refs / 237 beats / 358/358 art / 22s+28fx | gattonia.html:3162, gattonia.html:3551, gattonia.html:3959, gattonia.html:4107 | `[MEASURED]` |
| S5 M2 | Passwords, Endings & Determinism Re-Baseline | 50/50 pw, hash=0x9efe5f0e (re-baselined from 0x777fa12c) | gattonia.html:3162, gattonia.html:3724 | `[MEASURED]` |
| S5 M3, M5, T29 | Grounded Feet-on-Floor + Wall/Ceiling/Hazard Collision | 10/10 zones, ceil/wall/haz=true | gattonia.html:4160 | `[MEASURED]` |
| S5 M4, T30 | One-Way Platform Traversal (Jump, Stand, Walk Off) | 5/5 patterns | gattonia.html:4220 | `[MEASURED]` |
| S5 M6, M9, T31 | Enemies Alive in All 10 Zones + Combat/Hurt/Respawn | 10/10 zones, unexcusedEmpty=0, respawnOk=true | gattonia.html:4280 | `[MEASURED]` |
| S5 M7, T32 | Text Readable & Integer Scaling at 1280x720/1366x768/1920x1080 | PASS (3/3 viewports, 0 errors) | intermediate/browser_verify.js | `[MEASURED]` |
| S5 M8–M9, T33 | Input-Only Keyboard Playthrough to First Rescue + Shop/Cards | PASS (34 rooms, Jimmy rescued, 0 teleports) | intermediate/browser_verify.js | `[MEASURED]` |
| Hardware | Hardware GPU, Physical Speakers, Gamepad, Human Fun | Headless SwiftShader only | none | `untested` |
