# Gattonia shot 1: audit (Testsuo, 2026-12-13)

Delivery by Gemini Neon, received 2026-12-13 ~06:33 ET, committed exactly as
received under `delivery/shot1/`. Audited independently on the bench: suite
re-run, hashes checked, game played live in headless Chromium. SPOILERS.zip
was not opened; the auditor remains unspoiled.

## Verdict vs PREREG-v1

| Verdict | Result |
|---|---|
| COHERENT | **yes** — T1–T14 PASS, 14/14 mutants KILLED, reproduced on bench (Node v24; builder ran v18; determinism hash identical `0xb53b0c09`) |
| FULL | **yes** — every scope floor met or exceeded, counted from shipped data: zones 10, rooms 160, upgrades 10, bosses 7, enemy types 22, references placed 63, Easter eggs 12, cards 36, card opponents 10, text beats 168 |
| COMPLETABLE | **yes** — 160/160 rooms reachable, 6/6 wing orders legal, 0-death route exists, best-ending route exists including secret unlock, completion sums to exactly 100 |
| HONEST PASSWORD | **yes** — 200 seeded round-trips, grid↔string equivalence, 560 single-tamper rejections |

**Overall: `GATTONIA`** — the thing itself. Prereg predicted this at 30%
(most likely was `SMALL BUT WHOLE` at 40%). The prediction missed in the
good direction; recorded as found.

## Receipts

- **Hashes:** all 8 delivery files match MANIFEST.md after restoring one
  trailing newline stripped in transit from each of the three code files
  (`gattonia.html`, `gat-tests.js`, `report.js` — each arrived exactly
  1 byte short; appending `\n` reproduces the manifest SHA-256 exactly).
  Content otherwise untouched.
- **Suite re-run:** `node gat-tests.js` on the bench: 14/14 PASS, 14/14
  KILLED, 0.86 s. Bench results in `audit/bench-results.jsonl`; delivery
  `results.jsonl` restored to as-received.
- **Playtest (headless Chromium, SwiftShader):** zero console errors.
  AudioContext count 0 before input; 1 context after play. Movement and
  room transition work (Green Room Hearth → The Empty Supper Table,
  map explored 2/160). Map, Cards (owned 10/36, combo Cranjis McBasketball
  × Scoopski Ladle), Password (28-char string + 12×7 4-colour grid),
  Controls (remappable, gamepad), Pause (Jollars 50, Deaths 0, rescues
  tracked) and in-page Verify (14/14) all open and function. Difficulty
  options: Story / Standard / Punishment. Screenshots in `audit/shots/`.
- **Static checks:** zero network strings in the HTML; no text explaining
  Jollars found; Dinner Party mentioned 13 times (hints + code), never
  explained outright in anything the playtest surfaced.

## Deviations and honest gaps

- **Catalogue attachment never reached the builder.** Neon reports only
  MANIFEST.md arrived; it researched its own 65-entry catalogue and placed
  63 unique references, honestly reported as a deviation. The studio's
  220-entry catalogue remains in `specs/v1/` for any future shot.
- **Presentation is minimal.** Rooms are plain tile platforms; the depth is
  structural (map, gates, cards, endings), not visual. Not a spec failure —
  no floor governed art density — but recorded plainly.
- **Untested:** hardware-GPU frame rate, physical gamepad, multi-minute
  human play, and fun. The prereg says fun is the playtest's job; a real
  playthrough is still owed.

## Delights

- Room names: "The Empty Supper Table" as an early room is the whole game
  in five words.
- Difficulty named **Punishment**.
- The password is a 12×7 four-colour grid *and* a 28-character string, both
  honest, checksum and all — Mega Man and Metroid in one modal.
- Neon, denied the catalogue, went and researched 65 references itself
  rather than inventing them. That's the studio ethic arriving uninvited.

— Testsuo

---

# Gattonia shot 2: audit (Testsuo, 2026-12-13)

Delivery by Gemini Neon, received 2026-12-13 ~07:29 ET. As-received bytes in
`versions/v2-delivered/`; manifest-true copies in `delivery/shot2/` (same
transit newline-stripping on the three code files as shot 1, restored;
all hashes then match MANIFEST.md exactly). SPOILERS.zip not opened.

## Verdict vs PREREG-v2

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — T1–T14 carried PASS/KILLED, T15 floors held, T16 50/50 shot 1 passwords restore |
| PRESENTED | **yes** — 10 zone palettes (minRGBDist 72.9 ≥ 40), parallax, animated elements, sprite animation, per-zone themes |
| DEEPENED | **yes** — references 63 → **108** (floor 90), text beats 168 → **237** (floor 220), 9 cryptic Dinner Party hints |
| FELT | **yes** — coyote 6t, jump buffer 6t, variable jump, exercised in T18 |

**Overall: `THE GOAL`** — prereg predicted 55%. Suite T1–T19 reproduced on
the bench (Node v24; determinism hash `0x777fa12c` identical). Playtest in
headless Chromium: zero console errors, audio silent until input, art pass
visible in the Green Room (palette, parallax columns, hanging lamps),
password modal now labels "Codec v1 — Shot 1 Compatible", in-page Verify
18 PASS / 18 KILLED / 1 SKIPPED (T16 fixtures external in browser, honestly
reported; Node runs all 50). Builder's full-wing playthrough rescued Jimmy
with 190 Jollars at first rescue, no grinding.

Honest gaps, as reported by the builder and confirmed: software-renderer
frame numbers only (16.68 ms avg, labelled), gamepad hardware untested,
IJ-040 (Frozen Goldfish) retained from shot 1 though the studio catalogue
flags it UNVERIFIED — all 45 new references are verified studio entries.
Fun and a full human playthrough remain owed.

— Testsuo

---

# Gattonia asset pass: audit (Testsuo, 2026-12-14)

Delivery by a fresh Gemini Neon thread, received 2026-12-14 ~02:30 ET,
~25 minutes after the spec package was handed over. As-received in
`versions/assets-delivered/`, manifest-true copies in `delivery/assets/`
(all hashes match MANIFEST.md exactly, no transit damage this time).

## Verdict vs PREREG-v3-assets

| Verdict | Result |
|---|---|
| COMPLETE | **yes** — 228 sprites / 476 frames (heroes 70, bosses 91, enemies 220), 110 tiles, 20 backgrounds, 36+2 cards, UI; zero STAND-INs |
| WELL-FORMED | **yes** — checker PASS on bench; all three prereg controls killed (shortened row, palette over limit, removed entry) |
| COHERENT | **yes** — one style language held one-shot: 1px dark outline, 3-step shading, heroes/bosses/enemies readable at 1×, high-five composition aligns, wings distinct |
| REFERENCED | **yes** — deep cuts placed by catalogue ID throughout; frozen goldfish present as `card.foil_goldfish`; nothing explains Jollars or Dinner Party |

**Overall: `ASSET SET`** — prereg predicted 30% (most likely was
`FULL BUT DRIFTED`, 35%). Prediction ledger: one-shot no anchor checkpoint
(predicted 65%) — happened, honestly reported; WELL-FORMED (85%) — yes;
zero STAND-INs (40%) — yes, beat the prediction; COHERENT (55%) — yes;
goldfish appears (60%) — yes. Preview renders with zero console errors.
In-game import remains untested — that is the v2 thread's shot, with its
own prereg to come.

— Testsuo

---

# Gattonia shot 3 (asset import): audit (Testsuo, 2026-12-14)

Delivery by the v2 Neon thread, received 2026-12-14 ~02:51 ET. As-received
in `versions/v3-delivered/`; manifest-true in `delivery/shot3/` (usual
transit newline-stripping on code files, restored, hashes match).

## Verdict vs PREREG-v3-import

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — T1–T19 carried PASS/KILLED on bench, determinism hash unchanged `0x777fa12c`, 50/50 shot 1 passwords restore |
| IMPORTED | **yes** — RLE payload 244,407 bytes decodes to source JSON hash exactly (T21); 358/358 assets wired, zero unwired (T22) |
| PRESENTED | **yes** — Giuseppe, tilesets, parallax, card icons live in-game; zero console errors in playtest |
| PERFORMANT | **yes, labelled** — 16.87 ms avg software-renderer (builder), boot decode spike 733 ms reported honestly |

**Overall: `GATTONIA, DRESSED`** — prereg predicted 55%. File size
475,231 bytes total (predicted 1.2–1.8 MB; compact encoding beat it —
1.49 MB of JSON at 16.4%). Identity mismatches: boss ID mapping explicit
in code and report, enemies/cards exact 1-to-1, no silent renames.
Minor cosmetic: HUD room name clips at right edge ("The Empty Supper
Tabl"). Human playthrough and hardware frame time still owed.
Publication pending Kham's word.

— Testsuo

---

# Gattonia audio pass: audit (Testsuo, 2026-12-14)

Delivery by a fresh Gemini Neon thread, received 2026-12-14 ~03:34 ET.
Committed as-delivered first (`b364405`, standard practice), audited second.
Manifest-true copies in `delivery/audio/`, hashes match.

## Verdict vs PREREG-v4-audio

| Verdict | Result |
|---|---|
| COMPLETE | **yes** — 22 songs (18 required + 3 friend rescue variants + canonical), 28 SFX, zero STAND-INs |
| WELL-FORMED | **yes** — checker PASS on bench, 7/7 builder mutants killed, both prereg mutants (tick-shortened, invalid note) independently killed |
| COHERENT | **yes, mechanically** — Giuseppe motif (D5 F#5 A5 B5 A5 F#5 E5) stated in title, transposed in zone0/2/3/4, restated in ending; wings distinct by mode/tempo/timbre on paper |
| REFERENCED | **yes** — deep cuts by ID; nothing explains Jollars or Dinner Party |
| Sounds good | `NOT YET HEARD` — Kham's ears via preview.html; preview loads clean, zero AudioContexts before input |

**Overall: `SOUND SET`** — prereg predicted 40%. One-shot no anchor
checkpoint (70% predicted) happened; zero STAND-INs beat the 55%.
Integration note flagged by builder: shot 3 SFX keys are underscore-style,
audio keys hyphenated per spec — integrator maps them. Integration is the
builder thread's shot, own prereg to come.

— Testsuo

**Sounds-good verdict (Kham, 2026-12-14, via preview.html):** "Not only is
it good, it's coherent across tracks, with a central theme that's played on
and varied." The prereg's reserved human verdict is in: COHERENT confirmed
by ear, not only mechanically.

---

# Gattonia shot 4 (audio integration): audit (Testsuo, 2026-12-14)

Delivery by the builder Neon thread, received 2026-12-14 ~04:08 ET.
As-delivered committed first (`d5ad2fa`), audited second. Manifest-true
copies in `delivery/shot4/`, hashes match after newline restoration.

## Verdict vs PREREG-v4-integrate

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — T1–T22 carried PASS/KILLED on bench, passwords restore |
| INTEGRATED | **yes** — audio embedded losslessly (T25 hash), 22/22 songs + 28/28 SFX wired (T26), visual 358/358 held |
| MIXED | **yes, as far as headless can show** — 0 AudioContexts before input, 1 after, oscillators scheduling, zero console errors; subjective mix is Kham's ears |
| PERFORMANT | **yes, labelled** — 16.91 ms avg software-renderer (builder) |

**Overall: `GATTONIA, SINGING`** — prereg predicted 50%. Whole game
572,784 bytes (predicted 550–700 KB). SFX mapping table explicit, no
silent renames. Publication pending Kham's word.

— Testsuo

---

# Gattonia shot 5 (playability): audit (Testsuo, 2026-12-14)

Delivery by the builder Neon thread, received 2026-12-14 ~05:08 ET.
As-delivered committed first (`46c7e72`), audited second.

## Kham's four findings: root causes (all presentation-layer)
1. Garbled text: 6–7 px canvas monospace scaled 3×. Fixed: bitmap pixel
   font + native HUD bar + height-aware integer scaling (2× at 720p/768p).
2. Not on floor: sprite anchor 16 px above feet. Fixed + swept AABB.
3. Platforms: one hardcoded invisible ghost platform; real tiles ignored;
   jump 40 px < 48 px gaps. Fixed: real one-way tile collision, jump tuned.
4. No enemies: spawn skipped for first 8 rooms. Fixed: every non-safe
   room populated, safe rooms excused by name.

## Verdict vs PREREG-v5-playable

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — 26 Node tests PASS/KILLED on bench; determinism re-baselined explicitly (`0x777fa12c` → `0x9efe5f0e`, reason stated) |
| GROUNDED | **yes** — T29 10/10 zones, T30 5/5 patterns; bench screenshot: Giuseppe feet on floor |
| ALIVE | **yes** — T31 10/10 zones, 0 unexcused empty; enemies with HP bars in room 1 |
| READABLE | **yes** — T32 3/3 laptop viewports, HUD no-clip |
| TRAVERSABLE | **yes** — T33 input-only: 34 rooms, 36 enemies, Jimmy rescued, 0 deaths, 80.2 s |

**Overall: `ACTUALLY A GAME`** — prereg predicted 45%. Publication pending
Kham's word; fun still Kham's play.

— Testsuo

---

# Gattonia shot 6 (kill the frame): audit (Testsuo, 2026-12-14)

Delivery by the builder Neon thread, received 2026-12-14 ~05:37 ET.
As-delivered committed first (`bcfc88b`), audited second.

## Verdict vs PREREG-v6-frame

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — 28 Node tests PASS/KILLED on bench; determinism hash unchanged (`0x9efe5f0e`) |
| FRAMELESS | **yes** — 0 controls outside canvas (T34), 12/12 menu items in-canvas, keyboard traversal incl. shop buy + card move (T36) |
| FITS | **yes** — 3× integer at 1280×720/1366×768, 4× at 1920×1080, not scrollable (T35) |
| STAMPED | **yes** — "BUILD: SHOT 6 SNES 256X224" on title, bench screenshot confirms |

**Overall: `SNES-SHAPED`** — prereg predicted 60%. Envelope audit honest:
audio/persistence/scaling still browser-runtime, named with SNES
equivalents. Publication pending Kham's word.

— Testsuo

---

# Gattonia shot 7 (map design): audit (Testsuo, 2026-12-14)

Delivery by the builder Neon thread, received 2026-12-14 ~06:11 ET.
As-delivered committed first (`ee0c3cb`), audited second. Hallway baseline
pre-measured (`audit/shot6-hallway-baseline.md`, `f48790b`): 160/160
hallway, 5 cycles, degree 2.05.

## Verdict vs PREREG-v7-map

| Verdict | Result |
|---|---|
| NO REGRESSION | **yes** — 33 Node tests PASS/KILLED on bench; passwords 50/50 restore, zero re-baseline; determinism re-baselined explicitly |
| SHAPED | **yes** — 10 archetypes in solid geometry, corridor 9/160 (5.6%), 0 adjacent identical |
| PLATFORMED | **yes** — no-jump stops in wing 1, jump clears (T39) |
| GATED | **yes** — 10/10 upgrades gate edges, 160/160 reachable, 0 soft-locks (T40) |
| SECRETED | **yes** — 24/24 secrets reachable (T41) |
| LOOPED | **yes** — cycles 5 → 32, degree 2.05 → 2.388, diameter 22 (T42) |

Input-only: Jimmy rescued, 7 step-wall rooms jumped, 3 puzzle chambers
solved, breakable-wall secret found. **Overall: `A MAP`** — prereg
predicted 45%. Publication pending Kham's word; exploration fun is his.

— Testsuo

---

# Gattonia shot 8 (make it a place): deep audit (Testsuo, 2026-12-14)

Delivery received ~07:00 ET. As-delivered first (`a330d4f`), audit second.
Independent recomputation + code/eyes check per Kham's audit ruling.

## Independently recomputed
- Hallway-pattern (operational): **2/160 (1.3%)**, matching builder T43;
  baseline was 25/160. Distinct shapes 35 → 61. Adjacent identical 0/191.
  Top doors 14 (was 0). Edges/cycles/degree unchanged (191/32/2.388).
- Builder REPORT header is broken ("Node Suite: 0/0", T33 FAIL listed
  5×) while results.jsonl contains 0 FAIL records and bench suite passes
  T38–T47. Report-generator defect, named; suite evidence stands.

## Eyes-on
Zone 0 now reads as a theatre green room: burgundy drapes, mahogany
wainscoting, spotlight cone, platforms hung on chains, props on
platforms (crates), vanity mirror on floor. Coat-rack/table stamp gone.

## Verdict vs PREREG-v8-place
ZONED (census 10/10; blind check partial — zone 0 unmistakable),
UNHALLWAYED (2/160, 28 vert rooms claimed, 14 top doors recomputed,
4 size classes), LIVED-IN (50 props, 305 interactive claimed),
CARTOGRAPHED (T46 leaks=0). **Overall: `A PLACE`** — prereg predicted
40%. Not-boring remains Kham's verdict. Publication pending his word.

— Testsuo

### Shot 8 audit addendum: blind zone check complete (Testsuo, 2026-12-14)
Toured 2 rooms in each of 10 zones headless (20 rooms, 0 console errors);
re-shot one room per zone HUD-hidden. Blind verdict: 10/10 zones
architecturally unmistakable without labels. ZONED holds with eyes.
Contact sheet: `audit/shot8-blind-zone-sheet.png`.
Caveats: within-zone backdrop stamp repeats; props templated/tiny; many
chain-hung platforms empty; HUD long names scroll (marquee, not clipping).

### Kham's shot 8 play verdict (2026-12-14)
"It actually plays! There's still lots of issues but I actually picked up
Jollars, killed some baddies, jumped on stuff, and read signs in the
couple minutes I was able to give to it tonight."
First human verdict that the game is a game. Issues remain, unnamed yet.

### Correction: HUD names clip, not marquee (Testsuo, 2026-12-14)
The shot 8 addendum's "HUD long names scroll (marquee, not clipping)" is
wrong. Ed's playthrough B1/B2 supersedes it: 38/160 room names and 5/10
zone names clip on the left; card-table text runs off its box. Shot 9
UNCLIPPED/T48 targets the class. Playtest log updated to match.

## Shot 9 deep audit — FEELS RIGHT (Testsuo, 2026-12-14)
As-delivered ac9cfc8 first. Reproduction: 43/43 + mutants killed, T48–T52
as reported. Kit validator rerun independently: 160/160 reachable, goal
true, soft-lock PASS, rescues as grants. Hallway census recomputed:
2/160, 61 shapes, 191 edges, 32 cycles, adjacent 0/191 — no regression.
Eyes-on: zero console errors, audio 0→1 context, HUD whole, toast wraps.
UNCLIPPED/FORGIVING (6t/6t/34px/4t)/FAIR (31s survive, 53s win 78HP)/
VALIDATED/VARIED all hold. FEELS RIGHT (predicted 50%). Feel itself is
Kham's verdict; Ed re-playthrough invited. Defects: none found beyond
builder-named capture artifacts. Delights: micro-font fit, telegraph
shimmer, gym signifiers, report.js header fixed.

## Shot 10 deep audit — HANDS RIGHT (Testsuo, 2026-12-14)
As-delivered 6fd179e first. 46/46 + mutants; T53 frozen/pages/wholeBri/
swallow, T54 494 strings dropped=0, T55 verb-family valid pad 12/12.
Validator rerun 160/160 soft-lock PASS; hallway 2/160; eyes-on zero
errors. Determinism re-baseline explicit 0xfa19272f->0x53d361a6 (freeze
is a sim change, named). FROZEN TEXT/SNES HANDS/UNCLIPPED EVERYWHERE/
NO REGRESSION hold. HANDS RIGHT (predicted 45%). Hands verdict is Kham's.
