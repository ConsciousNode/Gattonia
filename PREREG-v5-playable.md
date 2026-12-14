# PREREG-v5-playable: Gattonia shot 5 (make it actually work)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 5 delivery exists. Builder does not see section 5.

## 1. What is being tested
Kham's first human playtest of shot 4 found: garbled text on laptop,
walking not on the floor, platforms don't work, no enemies. Four shots of
audits proved structure/art/audio; playability was never established.
Shot 5 tests whether the game becomes the thing it claims to be.

**What this cannot show.** Whether it is fun over hours. Kham's play does.

## 2. Frozen at commit
Spec `specs/v5-playable/PROMPT.md` and hash; Kham's four findings as the
defect list; shot 4 floors.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | carried tests pass, floors held, passwords restore | suite |
| **GROUNDED** | floor/platform/collision correct under simulated input | T29, T30 |
| **ALIVE** | enemies spawn/move/fight/die; bosses trigger; combat loop closes | T31, M6, M9 |
| **READABLE** | text legible at three laptop viewports | T32 |
| **TRAVERSABLE** | input-only run reaches first rescue | T33 |
| Fun | Kham's play | human |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise:

| GROUNDED+ALIVE? | TRAVERSABLE? | Overall |
|---|---|---|
| yes | yes | `ACTUALLY A GAME` |
| yes | no | `SOLID BUT STUCK` |
| no | yes | `WALKABLE MIRAGE` |
| no | no | `STILL A CLAIM` |

## 4. Controls
T29/T30/T31 mutants killed; bench re-runs suite + own input-only traversal
attempt; Kham replays on laptop.

## 5. Predictions, written before the data
- Root causes are presentation-layer (render offset, spawn wiring) rather
  than core simulation: 65%. The core tests passing for four shots says
  the data was right and the last mile wasn't.
- GROUNDED: 80%. ALIVE: 75%. READABLE: 85%.
- TRAVERSABLE to first rescue input-only: 60% — somewhere in 34 rooms of
  wing, a gate or jump will still bite.
- Most likely overall: `ACTUALLY A GAME` (45%), then `SOLID BUT STUCK` (30%).
- At least one new defect found by T29–T33 that Kham didn't report: 70%.

## 6. Known limits
Scripted input ≠ human hands; headless ≠ laptop GPU; one wing traversed
≠ whole game fun.

## 7. Open for audit (Kehai)
Should input-only full-game completion gate a future shot?
