# Gattonia shot 7 deep audit (Testsuo, 2026-12-14)

Kham asked whether audits actually look at code/maps. They were
reproduction + spot-checks. This is the deeper pass he ruled they should
be: independent recomputation from tile data + core code read
(gat-core, 146,984 bytes, 2,877 lines).

## Independently recomputed (audit/hallway-baseline.js on shot 7)
- Edges 191, cycles 32, avg degree 2.388, diameter 22 — builder's T42
  numbers reproduce exactly from raw exits.
- Distinct solid/platform shapes: 35.
- **Hallway-pattern by the pre-registered operational definition
  (flat floor/ceiling, no vertical door, zero interior solid):
  25/160 = 15.6% — above the ≤10% (≤16) bar.** Builder reported
  corridor 9/160 (5.6%) by archetype label. Difference: pit_bridge
  rooms (18) have hazard tiles but zero interior solid geometry, so
  they are hallway-shaped boxes with a trench. SHAPED verdict stands
  on archetypes; the hallway-count claim does not survive the
  operational definition filed before delivery.
- Adjacent identical shape: 1/191 (builder claimed 0 adjacent same
  grid; normalization differs — hazard/door codes).
- Still: every room is the same 16x14 box, flat floor, flat ceiling,
  doors only left/right at rows 10-12, zero vertical doors. Topology
  improved; room *dimensions* never vary.

## Code read findings
- Rooms are procedural templates: getRoomTiles stamps one of 10
  archetype patterns with a binary mirror variation (v = (id+zone*3)%2).
  No hand-placed geometry. Graph-coloring assigns archetypes so no two
  adjacent rooms share one — variety by coloring, not by design intent
  per room.
- step_wall/puzzle gate/split_level/l_shape/t_shape/shaft are real
  solid geometry. pit_bridge and corridor are platform sprinkles over
  a hallway box.
- Gating is graph-level (exits carry ability requirements; wings gated
  dash+double_jump, zones 5-9 progressively, final zone all rescues).
  Puzzles: 10 chambers, 4 types, gateCol always 13, switches placed
  per table. Real but templated.
- Completion accounting sums exactly 100 by construction.

## Corrected verdict
`A MAP` stands for topology/gating/platforming. SHAPED is weaker than
reported: 15.6% hallway-pattern vs 10% bar, uniform room boxes, no
vertical doors, template geometry. Shot 8 candidates: variable room
sizes, vertical transitions, hand-placed set-pieces, pit_bridge solid
geometry.

— Testsuo
