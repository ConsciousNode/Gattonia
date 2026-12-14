# GATTONIA shot 5: make it actually be the thing it claims to be

You built shots 2–4 (verdicts `THE GOAL`, `GATTONIA, DRESSED`,
`GATTONIA, SINGING`). Structure, art and audio all audited. Then a human
played it on a laptop. Kham's playtest report, verbatim in substance:

> "The text is garbled on laptop screen and while you can walk from 1 room
> to the next you aren't walking in the floor, platforms don't work,
> there's no enemies or anything"

Shot 5's focus, in Kham's words: **"making it actually be the thing it
claims to be."** The tests proved the data; nobody proved the game. This
shot is playability: physics, collision, enemies alive in rooms, readable
text at real resolutions, and a full human-style traversal. Incremental,
no regressions. Fix the game, not the tests — if a test passes while the
game is broken, the test gets a sibling that would have caught it.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies, offline,
MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 4 as delivered), `AUDIT.md`. All prior M/T remain.

## 1. No regressions (M1–M2)
- **M1.** T1–T22, T25–T26 carried tests pass, mutants killed; floors held
  (rooms 160, refs 108, beats 237, cards 36, bosses 7, enemies 22,
  zones 10, assets 358/358, songs 22/22, SFX 28/28).
- **M2.** Passwords restore; endings/Dinner Party boundary unchanged;
  Jollars and Dinner Party unexplained. Determinism: if physics changes
  alter stateHash, say so explicitly and re-baseline with reason — never
  silently.

## 2. The playability defects (M3–M9)
- **M3. Floor is floor.** Giuseppe stands ON the floor tiles, feet aligned,
  in every room. No sinking, floating, or walking inside geometry.
- **M4. Platforms work.** Every platform tile is standable, jumpable onto
  from below/side as designed, landable, walkable off. One-way platforms
  (if any) behave one-way consistently.
- **M5. Collision everywhere.** Walls block, ceilings bonk, hazards hurt,
  doors/gates transition at their tiles. No clipping through geometry at
  run speed, dash speed, or knockback.
- **M6. Enemies exist.** Enemies spawn in rooms per zone design, move,
  attack, can be hit, die, drop Jollars. Bosses trigger, fight, and die
  in their arenas. A room with no enemies is a stated design choice
  (save/shop/card rooms), not an accident.
- **M7. Text readable.** All UI/story text legible at 1280×720, 1366×768,
  1920×1080 laptop viewports: no garbling, overlap, clipping (HUD room
  name included), or sub-readable sizes. Integer scaling preserved.
- **M8. Full traversal.** A scripted/human-style playthrough: start →
  first wing → first boss → first rescue, using only real inputs
  (keyboard events), no teleporting, no state injection. Report where it
  gets stuck, honestly, if it does.
- **M9. Combat loop closes.** Cane hits connect with visible feedback,
  damage numbers/formula as specced, player hurt/death/respawn at save
  with death counter +1, shop/card table usable end to end.

## 3. Tests (T29–T33 new — tests that would have caught this)
- **T29. Grounded.** Simulated inputs: Giuseppe falls, lands feet-on-floor
  in 10 sampled rooms across zones, stays grounded walking. Mutant:
  gravity/collision off by one tile.
- **T30. Platform traversal.** Jump onto each platform type, stand, walk
  off, land below. Mutant: platform collision removed.
- **T31. Enemies alive.** Per zone, sampled rooms contain spawned enemies
  that move over 600 ticks and take damage. Mutant: spawn table emptied.
- **T32. Text at resolutions.** Render smoke at 1280×720 / 1366×768 /
  1920×1080: screenshots, zero console errors, HUD text within bounds
  (pixel/DOM check). Mutant: none — report honestly.
- **T33. Input-only playthrough.** Keyboard-event-driven run to first
  rescue (or honest stuck-point report). Mutant: none.

**Play it in a real browser at laptop resolution before reporting.**
Name browser/renderer/viewport next to every claim.

## 4. Forbidden
- Rebuilding; regressing floors/tests/endings/passwords; fixing tests
  instead of the game; teleport/state-injection "playthroughs";
  explaining Jollars or Dinner Party.

## 5. Deliverables
`gattonia.html` shot 5; `gat-tests.js` (all T), `results.jsonl`,
`report.js`, `REPORT.md` (failures first, defect-by-defect disposition of
Kham's four findings, playthrough log), `LIFTS.md`, `MANIFEST.md`,
`SPOILERS.zip`, fixtures carried. Package every turn.
