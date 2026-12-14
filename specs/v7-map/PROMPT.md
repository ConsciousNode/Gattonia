# GATTONIA shot 7: not a hallway — map design

You built shots 2–6 (verdicts `THE GOAL`, `GATTONIA, DRESSED`,
`GATTONIA, SINGING`, `ACTUALLY A GAME`, `SNES-SHAPED`). Kham played shot 6
and ruled, verbatim in substance:

> "It works basically now! ... It needs to actually not just be all one
> long hallway, it's the same thing over and over again, the enemies load
> now and the platforms work but it's just a long hallway with no
> variation and no reason to even use the platforms lmao. Where's the map
> design? The puzzles? The platforming? The mazes? You know? The skeleton
> is coming together and it's actually playable now as a skeleton, but
> it's in no way a metroidvania in actuality until it's more than a
> hallway lmao"

Shot 7 is the big patch: **map design**. Rooms with shapes, verticality,
gating, loops, secrets, puzzles, platforming with a reason. Incremental
on the skeleton, no regressions — but the map itself may be redesigned
wholesale. Room count, zones, bosses, refs, beats, cards, endings and
passwords must survive; room *geometry and topology* are yours to fix.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies, offline,
MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 6 as delivered), `AUDIT.md`. All prior M/T remain
  except where map redesign explicitly re-baselines (say so, with reason).

## 1. No regressions (M1–M2)
- **M1.** Carried tests pass, mutants killed; floors held (rooms ≥160,
  refs 108, beats 237, cards 36, bosses 7, enemies 22, zones 10,
  assets 358/358, songs 22/22, SFX 28/28, frameless, fits, stamped —
  stamp updates to SHOT 7).
- **M2.** Endings/Dinner Party boundary unchanged; Jollars and Dinner
  Party unexplained. Passwords: if map redesign breaks shot 1 fixture
  restore, say so explicitly, re-baseline fixtures with reason, and keep
  password codec honest (round-trip + tamper-evidence). Never silently.

## 2. Map design (M3–M10)
- **M3. Rooms have shapes.** No two adjacent rooms share the same tile
  layout pattern. Vertical rooms (shafts), L/T shapes, split-level,
  arena, corridor, chamber — at least 8 distinct layout archetypes,
  distributed across all zones. Report archetype census.
- **M4. Platforms have a reason.** Platforming is load-bearing: routes,
  secrets, upgrades, shortcuts and at least some main-path progress
  require jumping/climbing platforms. A player who never jumps cannot
  finish a wing. Hazards (spikes/pits/water/steam per zone) punish falls
  without soft-locking.
- **M5. Topology is a metroidvania.** Loops and shortcuts (one-way drops,
  unlockable doors, breakable walls), backtracking with new upgrades
  opening old rooms, at least 2 routes between wing hubs. The map screen
  shows a shape worth looking at, not a line.
- **M6. Gating is real.** Each upgrade (dash, double jump, glide, tools)
  gates progress somewhere and is required, not decorative. Report the
  gating graph: what blocks what, in what order a player can reach each
  wing/boss/rescue.
- **M7. Puzzles.** At least 1 puzzle room per zone: switches, blocks,
  timed gates, card-gated doors, enemy-as-key, light/order puzzles —
  using existing systems where possible. Solvable, resettable, no
  soft-locks.
- **M8. Secrets in the geometry.** ≥90% secrets ending must be earnable:
  hidden rooms behind breakable walls, platforming detours, false floors.
  Secrets are placed, counted, and reachable (prove reachability).
- **M9. Zone identity in layout.** Each zone's geometry feels like its
  theme (kennel cages, spire verticality, gallery loops, bingo chaos),
  not palette swaps of one hallway.
- **M10. Traversal proof.** Input-only playthroughs: (a) to first rescue
  (carried), (b) a platforming-heavy route segment, (c) one puzzle room
  solved by inputs, (d) one secret found by inputs. Honest stuck-points
  if any.

## 3. Tests (T38–T42 new)
- **T38. Archetype census.** ≥8 layout archetypes; no adjacent identical
  layouts; hallway-pattern rooms ≤10% of total. Mutant: all rooms one pattern.
- **T39. Jump required.** Simulated no-jump traversal cannot complete
  wing 1; jump traversal can. Mutant: platforms flattened.
- **T40. Gating graph.** Reachability analysis: every boss/rescue/ending
  reachable in some upgrade order; no upgrade reachable only past its own
  gate; no soft-lock states in sampled search. Mutant: gate removed/added wrongly.
- **T41. Secrets reachable.** Every counted secret reachable by simulated
  traversal with endgame upgrades; ≥90% threshold earnable. Mutant: secret sealed.
- **T42. Map shape.** Map graph metrics: cycles ≥10, average degree >2,
  longest shortest-path reported; not a path graph. Mutant: linearized map.

**Play it in a real browser before reporting.** Name browser/renderer/
viewport next to every claim. Screenshot 6 rooms from different zones
showing layout variety.

## 4. Forbidden
- Rebuilding the skeleton; regressing floors/endings; decorative
  platforms; explaining Jollars or Dinner Party; soft-locks.

## 5. Deliverables
`gattonia.html` shot 7; `gat-tests.js` (all T), `results.jsonl`,
`report.js`, `REPORT.md` (failures first, archetype census, gating graph,
map metrics, traversal logs, 6 room screenshots described), `LIFTS.md`,
`MANIFEST.md`, `SPOILERS.zip`, fixtures (re-baselined only explicitly).
Package every turn.
