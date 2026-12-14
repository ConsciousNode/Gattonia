# PREREG-v7-map: Gattonia shot 7 (not a hallway)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 7 delivery exists. Builder does not see section 5.

## 1. What is being tested
Kham's shot 6 verdict: works basically, but one long hallway, same thing
over and over, no reason to use platforms, no map design/puzzles/
platforming/mazes — a playable skeleton, not yet a metroidvania. Shot 7
tests whether geometry/topology redesign makes it one.

**What this cannot show.** Whether exploration is fun. Kham's play does.

## 2. Frozen at commit
Spec `specs/v7-map/PROMPT.md` and hash; Kham's hallway ruling; shot 6 floors.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | carried tests/floors held (password re-baseline only explicit) | suite |
| **SHAPED** | ≥8 archetypes, hallway ≤10%, no adjacent identical | T38 |
| **PLATFORMED** | no-jump cannot finish wing 1; jump can | T39 |
| **GATED** | reachability sound, no soft-locks sampled | T40 |
| **SECRETED** | secrets reachable, 90% earnable | T41 |
| **LOOPED** | map cycles ≥10, avg degree >2 | T42 |
| Metroidvania | Kham's play | human |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise `A MAP` if
SHAPED+PLATFORMED+GATED, `SHAPED BUT SOFT` if SHAPED only,
`STILL A HALLWAY` if not SHAPED.

## 4. Controls
T38–T42 mutants killed; bench room screenshots across zones; Kham replays.

## 5. Predictions, written before the data
- SHAPED: 80%. PLATFORMED: 75%. LOOPED: 70%.
- GATED clean on first delivery: 55% — gating graphs bite; expect at
  least one soft-lock or unreachable secret found by T40/T41 or bench.
- Password fixtures break and need explicit re-baseline: 50%.
- Most likely overall: `A MAP` (45%), then `SHAPED BUT SOFT` (30%).

## 6. Known limits
Reachability analysis ≠ felt exploration; sampled soft-lock search ≠ proof.

## 7. Open for audit (Kehai)
Should full-game input-only completion gate a future shot?
