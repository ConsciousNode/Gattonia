# GATTONIA shot 8: make it a place, not a hallway with name tags

You built shots 2–7 (verdicts `THE GOAL`, `GATTONIA, DRESSED`,
`GATTONIA, SINGING`, `ACTUALLY A GAME`, `SNES-SHAPED`, `A MAP`). Then the
auditor actually played shot 7 with eyes on it, and Kham played it too.
Kham, verbatim in substance:

> "2 rooms, still a hallway, and the coat rack and little table thing
> just stay there lmao ... Now we get to the real work, it looks and
> sounds good but it's Hella borked otherwise lmao"

Auditor's eyes-on findings (deep audit in `AUDIT.md` addendum /
`audit/shot7-deep-audit.md`): every room is the same 16×14 green box with
the same pillars/lamps/floor; archetypes change furniture, not
architecture; platforms float with nothing on them; masonry reads as
wallpaper; HUD room name clips ("EARPIECE RELAY CHAMBE"); map is a
spaghetti node graph leaking internal labels ("RM 4 [PIT_BRIDGE]");
hallway-pattern rooms are 25/160 (15.6%) by the pre-registered
operational definition, not 9/160 by label; zero vertical doors; room
dimensions never vary; geometry is template stamps with a mirror flip.

Shot 8 is the real work: **make it a place**. Interesting rooms, distinct
zones, props that belong, platforms with destinations, a map that looks
like a building. Incremental on the skeleton, no regressions.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies, offline,
MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 7 as delivered), `AUDIT.md`. All prior M/T remain.

## 1. No regressions (M1–M2)
- **M1.** Carried tests pass, mutants killed; floors held (rooms ≥160,
  refs 108, beats 237, cards 36, bosses 7, enemies 22, zones 10,
  assets 358/358, songs 22/22, SFX 28/28, frameless/fits, stamp SHOT 8).
- **M2.** Endings/Dinner Party boundary unchanged; Jollars and Dinner
  Party unexplained; passwords restore or explicit re-baseline with reason.

## 2. Make it a place (M3–M11)
- **M3. Zones are architecture, not palette.** Each zone has distinct
  structural language: tile shapes, background structures, prop sets,
  lighting/mood. A screenshot with HUD hidden should be zone-identifiable.
  Report per-zone signature; auditor will blind-check screenshots.
- **M4. Rooms vary in size and connection.** Variable room dimensions
  (wide, tall, small), vertical doors/transitions (up/down exits that
  read as stairs/shafts), scrolling rooms if the envelope allows honestly.
  Hallway-pattern rooms ≤10% by the operational definition (flat
  floor/ceiling, no vertical door, zero interior solid) — measured the
  auditor's way, not by label.
- **M5. Props belong and do things.** No identical coat-rack-and-table in
  every room. Props are zone-appropriate, varied, and at least some are
  interactive (breakable, readable, climbable, hiding secrets/Jollars).
  Report prop census per zone.
- **M6. Platforms have destinations.** Every platform route leads
  somewhere: item, secret, shortcut, enemy perch, story beat, or the way
  onward. Platforms visually connect to structures (brackets, chains,
  shelves, branches) — nothing floats unexplained.
- **M7. Set-pieces.** At least 2 hand-placed set-piece rooms per zone
  (unique geometry, not template): a kennel run, a spire climb, a bingo
  cage drop, a gallery loop — moments a player remembers. Name them.
- **M8. Map looks like a building.** Castle-layout map: rooms as blocks
  in spatial arrangement, zones coloured, visited/unvisited, player
  marker, save/boss icons. No internal labels (no archetype names, no
  room IDs) anywhere in the fiction.
- **M9. HUD honest.** Room names never clip (scroll, shrink, or wrap);
  player never vanishes without readable feedback (invincibility blink
  must read as blink, not disappearance).
- **M10. Enemies belong.** Enemy placement/behaviour fits rooms (perched,
  patrolling platforms, guarding doors), not just floor walkers in a box.
- **M11. Traversal proof.** Input-only: first rescue carried; one
  vertical transition; one set-piece cleared; one interactive prop used;
  map opened and read. Screenshots: 10 rooms, one per zone, HUD hidden
  variants for blind zone check.

## 3. Tests (T43–T47 new)
- **T43. Hallway census, operational.** ≤10% hallway-pattern by the
  filed definition; ≥20 rooms with vertical doors; ≥3 room size classes.
  Mutant: uniform boxes restored.
- **T44. Prop census.** ≥5 distinct props per zone, no prop in >25% of
  rooms, ≥30 interactive props game-wide. Mutant: coat rack everywhere.
- **T45. Platform destinations.** Sampled platform routes terminate at
  content/exit; floating-unconnected platforms ≤10%. Mutant: platforms
  stripped of destinations.
- **T46. No internal labels.** String audit of rendered UI text: no
  archetype names, room IDs, or builder-speak in fiction. Mutant: label leaked.
- **T47. Zone signatures.** Per-zone tile/prop/background sets pairwise
  distinct by census. Mutant: one zone cloned.

**Play it in a real browser with eyes on it before reporting.** Screenshot
every zone. Name browser/renderer/viewport next to every claim.

## 4. Forbidden
- Rebuilding the skeleton; regressing floors/endings; palette-swap
  "variety"; explaining Jollars or Dinner Party; soft-locks.

## 5. Deliverables
`gattonia.html` shot 8; `gat-tests.js` (all T), `results.jsonl`,
`report.js`, `REPORT.md` (failures first, zone signatures, set-piece
list, prop census, hallway census operational, screenshots described),
`LIFTS.md`, `MANIFEST.md`, `SPOILERS.zip`, fixtures carried. Package
every turn.
