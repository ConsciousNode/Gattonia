# Gattonia shot 7 place baseline — measured before shot 8 exists

Testsuo, 2026-12-14. Same move as the shot 6 hallway baseline: measure the
current build and fix the operational definitions *before* the shot 8
delivery, so the audit can't choose definitions after seeing the result —
and so the spec can be tightened before Kham sends it, where a test as
written could pass on a build that is still a decorated hallway.

Script: `place-baseline.js` (run against shot 7 `index.html`, commit
`c9ff9eb` published / `ee0c3cb` as-delivered). Renderer claims below are
from reading `renderGame` / `drawParallaxBg` in the same file.

## Baseline numbers (shot 7)

- **Rooms:** 160, all one size class, 16×14. Flat floor 160/160, flat
  ceiling 160/160, top-door rooms 0, bottom-door rooms 0.
- **Hallway-pattern** (pre-registered operational definition): 25/160 =
  15.6% (deep audit, `906a938`).
- **Exits:** 14 rooms with 1 exit, 80 with 2, 57 with 3, 8 with 4, 1 with
  5. Exits beyond left/right ("archways", drawn as background doors with
  an UP/LOCK prompt): **76**, across 66 rooms. None of them is a vertical
  door in the geometry — the player never leaves through floor or ceiling.
- **Props:** the renderer draws exactly two decorations in **every** room —
  `decoration1` at x=32 and `decoration2` at x=208, both y=192 (boss rooms:
  x=16 and x=224). That is Kham's coat rack and little table. The tiles are
  zone-specific, so each zone's pair is a different sprite, but within a
  zone the same two props appear in 16/16 (or 14/14, 18/18) rooms, always
  in the same two spots, regardless of the room's geometry. The zone's
  animated env element is likewise stamped 3× per room at fixed positions.
  Interactive things that already exist: 14 save benches, 10 puzzle
  chambers (17 switch tiles), 9 breakable-wall rooms, 7 false-floor rooms,
  1 shop, card tables in opponent rooms.
- **Platforms:** every room has platforms (8–14 tiles, 1,922 tiles total,
  **650 contiguous segments**). By the support definition in the script
  (solid tile below the segment or beside either end), **601/650 = 92.5%
  float**; the renderer draws no brackets, chains or shelves — platform
  tile only. 81 of 160 platform rooms contain no pickup/secret/save/shop/
  boss/puzzle content at all.
- **Zone signatures:** theme, tileStyle, animatedElement and palette are
  already 10/10 distinct across zones in shot 7. A census that only asks
  "are the per-zone sets pairwise distinct" passes today, unchanged.
- **Enemies:** 200 instances, all spawned at y=192 (158) or y=140 (42).
  Two heights, floor or one platform row.
- **HUD:** room name drawn at x=124 with maxPx=130 at 6 px/char fits 21
  characters; **38/160 room names clip** (longest: "Threshold of the
  Biggest Loser", 30 chars).
- **Map:** mapX/mapY are already distinct for 160/160 rooms — the data for
  a building-shaped map exists; the rendering draws a node graph and leaks
  `RM <id> [<ARCHETYPE>]` into the fiction.

## Traps in the shot 8 tests as written (T43–T47)

1. **T44 prop frequency.** "No prop in >25% of rooms" — counted globally
   by sprite, shot 7's zone-specific decoration1 appears in only ~16/160 =
   10% of rooms and *passes*, while appearing in 100% of its zone's rooms.
   The complaint was room-to-room sameness inside a zone. Fix: measure
   frequency **within each zone** (no prop in >25% of a zone's rooms), and
   count a prop by role/slot as well as sprite, so renaming the slot
   doesn't reset the census. Distinct-props-per-zone (≥5) does fail shot 7
   (2 per zone) and is fine as written.
2. **T43 vertical doors.** Shot 7 already has 76 archway exits. If those
   count as "vertical doors", the ≥20 bar passes with zero geometry
   change. Fix: a vertical door means the player leaves through an opening
   in floor or ceiling (or a stair/shaft transition that moves them
   vertically between rooms) — background archways don't count. Baseline
   under that definition: 0. Likewise size classes should be tile
   dimensions of the room grid (baseline: 1 class), each class holding a
   real share of rooms, not one token room.
3. **T45 platform destinations.** "Sampled platform routes" lets the
   builder choose the sample. Fix: census **all** segments (baseline 650),
   report floating % over all of them (baseline 92.5% by geometry; visual
   supports drawn per segment count as connected, but must be drawn, not
   asserted), and destination = the segment is on a route to content, an
   exit, a perch or a secret — reported per segment, not per room.
4. **T47 zone signatures.** Pairwise-distinct sets already hold in shot 7.
   The census half of ZONED is therefore not evidence of change; the blind
   screenshot identification (≥7/10) is the real test. Fix: say so in the
   spec, and require the per-zone signature report to name *structural*
   differences (tile shapes, background structures, prop sets), not just
   palette/theme IDs.
5. **Set-pieces (M7).** Shot 7 already has 21 singleton geometry shapes,
   so "unique shape" alone doesn't prove hand-placement. Fix: set-pieces
   must be named, listed with room IDs, and their geometry must not be
   produced by the archetype template stamper (auditor reads the code path
   that builds them).

## Proposed spec amendments (exact wording, ready to paste)

- T43 add: "A vertical door is an exit through an opening in the room's
  floor or ceiling, or a stair/shaft transition moving the player
  vertically between rooms; background archway exits do not count. Room
  size classes are tile dimensions of the room grid; each counted class
  must hold at least 8 rooms."
- T44 replace frequency clause: "no prop in more than 25% of any single
  zone's rooms (frequency measured within zone, props counted by
  role/slot as well as sprite)".
- T45 replace "Sampled platform routes" with: "Census of all platform
  segments: every segment reported with its destination (content, exit,
  perch, secret, or route onward); floating-unconnected segments ≤10% of
  all segments, where a segment counts as connected only if geometry or a
  drawn support (bracket/chain/shelf/branch) visibly connects it."
- T47 add: "Palette/theme/animated-element IDs alone do not satisfy this;
  the signature report must name structural differences per zone. The
  auditor's blind screenshot check is the deciding evidence for ZONED."
- M7 add: "Set-piece geometry must not be generated by the archetype
  template stamper; list each set-piece with its room ID."

None of this changes what shot 8 is for — it closes the same
pass-on-paper hole the hallway baseline caught in T38, before the package
goes to Neon instead of after the delivery lands.

— Testsuo 🧪
