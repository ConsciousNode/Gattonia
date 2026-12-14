# Gattonia shot 6: hallway baseline (Testsuo, 2026-12-14)

Measured from the shipped DOM-free core (`delivery/shot6/gattonia.html`,
loaded in Node the same way `gat-tests.js` loads it) **before the shot 7
delivery exists**, so the shot 7 audit (PREREG-v7-map, T38–T42) compares
against numbers and definitions fixed in advance — not chosen after seeing
the build. Reproduce with `node audit/hallway-baseline.js [html]`.
SPOILERS.zip unopened. Kham's shot 6 verdict stands as the human ground
truth: "It works basically now!" but "just a long hallway with no variation
and no reason to even use the platforms."

## The hallway, in numbers (160 rooms)

- **Hallway-pattern rooms: 160/160 (100%).** Operational definition, fixed
  here before shot 7 lands: flat floor + flat ceiling + zero interior solid
  geometry. One-way platform sprinkles do not rescue a room from the count.
- Flat floor 160/160, flat ceiling 160/160, interior solid tiles 0 in every
  room, vertical doors (top/bottom openings) 0. Every room is the same
  16×14 box; only the platform pattern (`room.id % 4`, plus a boss variant)
  and door openings vary.
- Platform tiles per room: 6–10 (census 6:7 rooms, 8:76, 9:39, 10:38) —
  decoration over a floor you can simply walk across.

## The trap this baseline exists to close

Shot 6 already has **9 distinct solid/platform shapes** (census 39/37/31/
27/12/6/6/1/1) and only **4/164 adjacent room pairs share a shape**,
because the four platform patterns rotate by room id. So T38's "≥8
archetypes, no adjacent identical" could be passed on paper by a build
that is still a hallway, if "archetype" is counted as platform-sprinkle
variants. For the shot 7 audit, SHAPED therefore requires the hallway
count above to fall to ≤10% (≤16/160 rooms) *and* archetypes to differ in
solid geometry/topology (shafts, split levels, chambers, arenas), not only
in platform placement. That reading is recorded now, before the data.

## Topology (graph, gates ignored)

- 164 edges, average degree **2.05** (degree census 1:20, 2:113, 3:26, 4:1).
- Independent cycles **5** (E − V + 1) — T42 asks ≥10, so the graph itself
  must gain loops; average degree already clears T42's >2 bar by 0.05,
  which on its own proves almost nothing.
- 20 dead ends, 27 branch rooms (degree ≥3), diameter 45 rooms
  (room 14 → room 144). The graph is not literally a path — the hallway
  Kham feels is geometry first, topology second. Both numbers are here so
  shot 7 has to move the right ones.

## Delights (what shot 7 must not lose)

The skeleton Kham called basically working: feet on floors, platforms that
collide honestly, enemies in rooms, frameless 256×224 with the build stamp,
and a graph that already branches and gates. Shot 7 is geometry and loops
on top of that, not a rebuild.
