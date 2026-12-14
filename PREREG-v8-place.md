# PREREG-v8-place: Gattonia shot 8 (make it a place)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 8 delivery exists. Builder does not see section 5.

## 1. What is being tested
Kham + auditor eyes-on shot 7: looks/sounds good, hella bored, still a
hallway, same props everywhere, template rooms. Shot 8 tests whether
zone architecture, variable rooms, living props, platform destinations,
set-pieces and a building-shaped map make it a place.

**What this cannot show.** Whether it's no longer boring. Kham's play does.

## 2. Frozen at commit
Spec `specs/v8-place/PROMPT.md` and hash; hallway operational definition
and shot 7 baseline (25/160); shot 7 floors.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | carried tests/floors held | suite |
| **ZONED** | zone signatures distinct; auditor blind-identifies ≥7/10 zone screenshots | T47 + bench |
| **UNHALLWAYED** | hallway-pattern ≤10% operational; vertical doors ≥20; ≥3 size classes | T43, independent recompute |
| **LIVED-IN** | prop census + interactive props; platform destinations | T44, T45 |
| **CARTOGRAPHED** | building map, no internal labels | T46 + screenshots |
| Not boring | Kham's play | human |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise `A PLACE` if
ZONED+UNHALLWAYED+LIVED-IN, `DECORATED HALLWAY` if ZONED only,
`STILL BORED` if neither.

## 4. Controls
T43–T47 mutants killed; auditor independently recomputes hallway census
and reads changed core code; blind zone screenshot check; Kham replays.

## 5. Predictions, written before the data
- ZONED by census: 75%; blind identification ≥7/10: 55%.
- UNHALLWAYED: 60% — variable room sizes are the hard part in this core.
- LIVED-IN: 70%. CARTOGRAPHED: 80%.
- Most likely overall: `A PLACE` (40%), then `DECORATED HALLWAY` (35%).

## 6. Known limits
Blind screenshot ID is auditor judgment, labelled as such; census ≠ felt place.

## 7. Open for audit (Kehai)
Scrolling rooms vs SNES envelope honesty?
