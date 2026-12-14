# GATTONIA Shot 6 ("Kill the Frame, Fit the Screen") — Build & Verification Report

Generated programmatically from `results.jsonl` and `gattonia.html` by `report.js` (zero hand-typed numbers).

## 1. Failures & Honest Gaps (Failures First)

- **Automated Suite Failures:** 0 of 28 Node tests (T1–T19, T21–T22, T25–T26, T29–T31, T34, T37) and 0 of 7 real-browser tests (T34_DOM, T37_PIXEL, T27, T35, T36, T33, T28) failed `[MEASURED]`.
- **Determinism Status (M2):** T1 30-minute (108,000-tick) `stateHash()` is `0x9efe5f0e` — identical to Shot 5 (`0x9efe5f0e`, zero re-baseline needed) `[MEASURED]`. One real core bug caught by T33 was fixed (`this._prevUp = inp.up;` at the end of `Game.prototype.step()`, preventing an archway Up-press latch after a melee hitstop); T1 hash was unaffected.
- **In-Canvas Verify T16 Status:** Inside the in-canvas `VERIFY` screen, T16 reports `SKIPPED (fixtures external in browser)` because the 50 Shot 1 password fixtures live in `shot1-password-fixtures.json`; in Node (`node gat-tests.js`), all 50/50 fixtures pass with mutant KILLED `[MEASURED]`.
- **Software Renderer Caveat (All Browser Tests):** All real-browser checks ran in `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` on `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` (`isSoftwareRenderer=true`) at viewports `1280x720`, `1366x768`, and `1920x1080` `[MEASURED]`. Hardware-GPU laptop frame time, physical speaker/headphone mix listening, physical gamepad hardware, and human subjective feel remain `untested`.
- **Catalogue Note (`IJ-040`):** Shot 1 placed `IJ-040` (Frozen Goldfish), flagged UNVERIFIED in the studio catalogue; retained unchanged for Shot 1–5 parity.
- **STAND-IN Items:** None.

## 2. Ruling-by-Ruling Disposition of Kham's Shot 6 Rulings

| # | Kham's Ruling | Shot 5 State | Shot 6 Implementation | Verifying Test |
| --- | --- | --- | --- | --- |
| 1 | **"The screen area is too big"** (`M5`) | HTML header + HUD bar + status bar + 12-button toolbar wrapped the canvas, pushing total page height past laptop screens. | Stripped all outer chrome and centered the `256x224` canvas in a `#000` `100vw x 100vh` `overflow: hidden` void with dynamic exact integer scaling (`Math.floor(Math.min(vw/256, vh/224))`): `3x` (`768x672`) at `1280x720` & `1366x768`, `4x` (`1024x896`) at `1920x1080`. | **T35 PASS** (3/3 laptop viewports, `fitsViewport=true`, `notScrollable=true`, exact integer scale) |
| 2 | **"The menu should be part of the game not part of the frame, remember it's eventually getting an SNES port"** (`M3`, `M4`, `M6`) | 12 HTML buttons, `<select>` difficulty dropdown, `<input>` volume slider, HTML HUD bar, and HTML modal dialogs lived outside the canvas. | Removed every HTML control outside `<canvas id="gat-canvas">` (`controlsOutside=0`). Built a complete 12-item SNES in-canvas Pause Menu (`RESUME`, `MAP`, `CARDS`, `SHOP`, `CARD TABLE`, `PASSWORD`, `SAVES`, `CONTROLS`, `AUDIO`, `DIFFICULTY`, `REDUCED MOTION`, `VERIFY`) and upgraded canvas text to a crisp `5x7` SNES bitmap pixel font (`0` `ctx.fillText()` calls). | **T34 PASS & KILLED** (`0` outside controls, `12/12` in-canvas) + **T36 PASS & KILLED** (keyboard-only traversal of all 12 items, Shop buy, Card Table move, Verify, Resume) |
| 3 | **"There is no discernable difference between this and the last one tbh"** (`M7`) | No visible build stamp on the Title screen; chrome looked identical to earlier shots. | Page is now unmistakably a black void + pure `256x224` SNES screen, and the Title screen prominently stamps `BUILD: SHOT 6  SNES 256X224` (`window.__GAT_BUILD_STAMP__ = "SHOT 6"`) in gold `5x7` pixel text. | **T37 PASS & KILLED** (Node check + `T37_PIXEL` live canvas pixel check: `326` gold pixels in stamp bar) |

## 3. M8 — SNES 256×224 Envelope Audit (In-Canvas vs. Browser Runtime Dependencies)

This audit separates what already lives strictly inside the `256x224` SNES logical envelope from what still relies on the browser runtime and would be replaced by SNES hardware equivalents in a future port.

| Subsystem | Lives Inside `256x224` Envelope? | Browser Runtime Dependency (To Replace on SNES) |
| --- | --- | --- |
| Playfield, Parallax, Sprites, Tiles, Particles | **Yes (100%)** — `256x224` logical framebuffer, fixed-point integer `core.js` | `CanvasRenderingContext2D` blitting + `requestAnimationFrame` VBlank pacing |
| HUD, Story Toast, Boss Bar, Damage/Jollar Popups | **Yes (100%)** — `5x7` bitmap pixel font (`PX_FONT`) drawn directly in-canvas | None (pure pixel blits) |
| Pause Menu & All 12 Subscreens (Map, Cards, Shop, Card Table, Password, Saves, Controls, Audio, Difficulty, Reduced Motion, Verify) | **Yes (100%)** — 12-item SNES grid, keyboard/gamepad navigable inside `256x224` | KeyboardEvent / Gamepad API polling; `VERIFY` screen runs JS test suite (`runGattoniaSuite`) |
| Title Screen & Build Stamp (`SHOT 6`) | **Yes (100%)** — `256x224` title & bottom stamp bar | None |
| Audio Synthesis (`gattonia-audio/1`, 22 songs, 28 SFX, <=8 channels) | **Tracker data & voice model yes** | WebAudio `AudioContext` + browser user-gesture unlock policy (SNES SPC700 hardware needs no unlock) |
| Persistence (3 Save Slots + Password) | **Password codec yes (100% deterministic)** | `window.localStorage` for the 3 save slots (SNES battery-backed SRAM equivalent) |
| Viewport Scaling & Letterboxing | **N/A (display shell)** | CSS `#000` black void + `window.innerWidth`/`innerHeight` integer CSS scaling (`fitCanvasToViewport`) |

## 4. T35 — Real-Browser Viewport Fit & Integer Scaling `[MEASURED]`

Browser: `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` | Renderer: `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]**` | Status: **PASS** (mutant: none) | Console Errors: `0`

| Viewport | Canvas Size | Integer Scale | Fits Viewport | Not Scrollable (`scrollW x scrollH`) | Screenshot |
| --- | --- | --- | --- | --- | --- |
| `1280x720` | 768x672 | 3x (`true`) | `true` | `true` (`1280x720`) | `shot6_1280x720.png` |
| `1366x768` | 768x672 | 3x (`true`) | `true` | `true` (`1366x768`) | `shot6_1366x768.png` |
| `1920x1080` | 1024x896 | 4x (`true`) | `true` | `true` (`1920x1080`) | `shot6_1920x1080.png` |

## 5. T36 — Real-Browser Keyboard-Only In-Canvas Menu Traversal `[MEASURED]`

- **Status:** `PASS` | **Mutant (`Dead menu item removed`):** `KILLED` | **Browser:** `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` | **Renderer:** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]**` | **Viewport:** `1366x768`
- **Outcome:** `all12Visited=true` (`main, map, cards, shop, card_table, password, saves, controls, audio, difficulty, motion, verify, resume`), `shopBuyOk=true`, `cardMoveOk=true`, `returnedToPlay=true`, `inCanvasVerify=27 PASS / 27 KILLED / 1 SKIPPED / 28`, `consoleErrors=0`.

## 6. T33 — Input-Only Keyboard Playthrough to First Rescue (Zero Teleports) `[MEASURED]`

- **Status:** `PASS` (mutant: none) | **Browser:** `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36` | **Renderer:** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]**` | **Viewport:** `1366x768`
- **Outcome:** `jimmyRescued=true`, `finalRoom=48`, `durationSec=79.8s`, `upgrades=[dash, double_jump, glide]`, `visitedRooms=34`, `enemiesEncountered=36` across `24` rooms, `jollars=304`, `deaths=0`, `consoleErrors=0`.

&lt;details&gt;&lt;summary&gt;Complete Room-by-Room Input-Only Playthrough Log (34 steps)&lt;/summary&gt;

1. Start: Rm 0 (Green Room Hearth)
2. Rm 0 -> Rm 1 (Biscotti & Cannoli Kennel, enemies=2, upg=[], hp=100, J=25)
3. Rm 1 -> Rm 2 (Tenderloin Emporium, enemies=0, upg=[], hp=100, J=39)
4. Rm 2 -> Rm 3 (Earpiece Relay Chamber, enemies=2, upg=[], hp=100, J=39)
5. Rm 3 -> Rm 4 (The Name-Desk Card Hall, enemies=0, upg=[], hp=100, J=53)
6. Rm 4 -> Rm 5 (Brass Dressing Corridor, enemies=2, upg=[], hp=100, J=53)
7. Rm 5 -> Rm 6 (Full Cup Card Lounge, enemies=0, upg=[], hp=94, J=67)
8. Rm 6 -> Rm 7 (Backstage Pipe Gallery, enemies=2, upg=[], hp=94, J=67)
9. Rm 7 -> Rm 16 (Ferry Slip Gate, enemies=0, upg=[], hp=100, J=75)
10. Rm 16 -> Rm 17 (Foghorn Pier, enemies=2, upg=[], hp=100, J=75)
11. Rm 17 -> Rm 18 (Earpiece Dash Turbine, enemies=1, upg=[], hp=100, J=75)
12. Rm 18 -> Rm 19 (Tony Gunk Inspection Post, enemies=0, upg=[dash], hp=100, J=83)
13. Rm 19 -> Rm 20 (Monsignor Iron Arch, enemies=1, upg=[dash], hp=100, J=83)
14. Rm 20 -> Rm 22 (Toll-Booth Bastion, enemies=1, upg=[dash], hp=100, J=83)
15. Rm 22 -> Rm 23 (White-Castle Guardhouse, enemies=2, upg=[dash], hp=100, J=89)
16. Rm 23 -> Rm 24 (Viaduct Pylon North, enemies=1, upg=[dash], hp=100, J=89)
17. Rm 24 -> Rm 25 (Viaduct Pylon South, enemies=2, upg=[dash], hp=95, J=97)
18. Rm 25 -> Rm 26 (Double-Dutch Cobble Hall, enemies=1, upg=[dash], hp=95, J=109)
19. Rm 26 -> Rm 27 (Harbor Steam Conduit, enemies=2, upg=[dash,double_jump], hp=95, J=109)
20. Rm 27 -> Rm 28 (Borough Crossroads, enemies=1, upg=[dash,double_jump], hp=89, J=117)
21. Rm 28 -> Rm 32 (Spire Base Vestibule, enemies=0, upg=[dash,double_jump], hp=100, J=117)
22. Rm 32 -> Rm 33 (Acrophobia Stairwell, enemies=2, upg=[dash,double_jump], hp=100, J=117)
23. Rm 33 -> Rm 34 (Dracula Choir Loft, enemies=1, upg=[dash,double_jump], hp=100, J=128)
24. Rm 34 -> Rm 35 (Count Ravioli Parlor, enemies=0, upg=[dash,double_jump], hp=95, J=128)
25. Rm 35 -> Rm 36 (Sky-Shaft Observation, enemies=1, upg=[dash,double_jump], hp=95, J=128)
26. Rm 36 -> Rm 37 (Centaur Hunting Track, enemies=2, upg=[dash,double_jump], hp=95, J=128)
27. Rm 37 -> Rm 38 (Silver-Wig Armory, enemies=1, upg=[dash,double_jump], hp=95, J=161)
28. Rm 38 -> Rm 39 (Shark-Tank Aqueduct, enemies=2, upg=[dash,double_jump], hp=85, J=173)
29. Rm 39 -> Rm 40 (Novocaine Mixing Room, enemies=1, upg=[dash,double_jump], hp=71, J=173)
30. Rm 40 -> Rm 42 (Yanni Pipe Organ, enemies=1, upg=[dash,double_jump], hp=60, J=173)
31. Rm 42 -> Rm 44 (Subway Monster Tunnel, enemies=1, upg=[dash,double_jump], hp=51, J=184)
32. Rm 44 -> Rm 45 (Contacessa Clinic Hall, enemies=2, upg=[dash,double_jump], hp=46, J=184)
33. Rm 45 -> Rm 46 (Gospel Belfry Ascent, enemies=0, upg=[dash,double_jump], hp=100, J=184)
34. Rm 46 -> Rm 48 (Ferret Cage Antechamber, enemies=0, upg=[dash,double_jump], hp=100, J=184)

&lt;/details&gt;

## 7. Automated Node Suite Results (T1–T19, T21–T22, T25–T26, T29–T31, T34, T37 Baseline vs. Mutant) `[MEASURED]`

HTML Size: `601249` bytes | HTML SHA-256: `4a1edf171277141aa2c9b13bbbe9157be78f19459dda9b9c429464118343f929` | Runner: `node-v18.20.4`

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
| T34 | No Frame (SNES Envelope) | PASS | Frame button re-added in body | KILLED | controlsOutside=0, inCanvasMenuItems=12/12 |
| T37 | Build Stamp Visible | PASS | Build stamp removed | KILLED | stamp="SHOT 6" drawn on title screen |

## 8. Real-Browser DOM Audit (T34_DOM), Title Stamp (T37_PIXEL), Audio Smoke (T27) & Frame Budget (T28) `[MEASURED]`

| Test / Metric | Value | Browser | Renderer | Viewport |
| --- | --- | --- | --- | --- |
| T34_DOM Live No-Frame Audit | PASS (`controlsOutside=0`, `bodyChildren=[CANVAS#gat-canvas]`, `bg=rgb(0, 0, 0)`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| T37_PIXEL Title Build Stamp | PASS (`stamp=SHOT 6`, `goldPixels=326`, `shot6_title.png`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| T27 Browser Audio Smoke | PASS (`0->1` ctx, `state=running`, `osc=22`, `duck=2`) | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| T28 Frame Budget (Playthrough + Audio) | 4000 frames, `16.67 ms` avg, `16.7 ms` p95, `16.8 ms` max | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| In-Canvas Verify Screen | 27 PASS, 27 KILLED, 1 SKIPPED / 28 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |
| Console Errors (All Browser Tests) | 0 | Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/156.0.0.0 Safari/537.36 | ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) **[SOFTWARE RENDERER]** | 1366x768 |

## 9. Coverage Table (Shot 6 M1–M8 / T1–T37)

| Spec Ref | Graded Requirement | Measured Value | Assertion Location | Status |
| --- | --- | --- | --- | --- |
| S6 M1 | Carried T1–T33 Pass + Floors Held | 160 rm / 108 refs / 237 beats / 358/358 art / 22s+28fx | gattonia.html:3064, gattonia.html:3453, gattonia.html:3861, gattonia.html:4009, gattonia.html:4062–gattonia.html:4182 | `[MEASURED]` |
| S6 M2 | Passwords, Endings & Determinism Held | 50/50 pw, hash=0x9efe5f0e (unchanged from Shot 5) | gattonia.html:3064, gattonia.html:3626 | `[MEASURED]` |
| S6 M3, T34 | The Game Is the Screen (Zero HTML Frame Controls) | controlsOutside=0, inCanvasMenuItems=12/12 + live DOM `PASS` | gattonia.html:4267, intermediate/browser_verify.js | `[MEASURED]` |
| S6 M4, T36 | In-Canvas SNES Pause Menu (All 12 Functions, Keyboard-Only) | PASS (12/12 visited, shopBuy=true, cardMove=true, mutant=KILLED) | intermediate/browser_verify.js | `[MEASURED]` |
| S6 M5, T35 | Fits Viewport at 1280x720 / 1366x768 / 1920x1080 (Not Scrollable) | PASS (3x / 3x / 4x exact integer, notScrollable=true) | intermediate/browser_verify.js | `[MEASURED]` |
| S6 M6 | Readable In-Canvas 5x7 Pixel Font (Zero fillText) | 0 ctx.fillText() calls, 5x7 crisp bitmap font across HUD/title/menus | intermediate/app.js | `[MEASURED]` |
| S6 M7, T37 | Visible Build Stamp (`SHOT 6`) on Title Screen | stamp="SHOT 6" drawn on title screen + `326` gold pixels | gattonia.html:4293, intermediate/browser_verify.js | `[MEASURED]` |
| S6 M8 | SNES 256x224 Envelope Audit | In-canvas vs. browser runtime dependencies tabulated in Section 3 | REPORT.md §3 | `[DOCUMENTED]` |
| Hardware | Hardware GPU, Physical Speakers, Gamepad, Human Feel | Headless SwiftShader only | none | `untested` |
