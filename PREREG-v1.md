# PREREG-v1: Gattonia (template v2)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** To be committed,
with the spec as sent, before the delivery exists. The builder does not see
the predictions in section 5.

## 1. What is being tested
1. **The game**: whether a one-shot build can be a complete, full-length
   metroidvania at Circle of the Moon scope in one HTML file — completable,
   no softlocks, endings attainable, password honest.
2. **Template v2** on a fourth kind of project: a full game (after research
   instrument Quinnteger), built by Neon from `specs/v1/PROMPT.md` in one shot.

**What this program cannot show.** Whether the game is fun. Playtesting
reports that; the Audit proves structure. A COHERENT verdict with a dull
game is a possible and reportable outcome.

## 2. Frozen at commit
Spec file and hash; scope floors (section 4 of spec); reference catalogue
hash; ending conditions M16-M18; Dinner Party rules M14-M15.

## 3. Verdicts (each computed by the delivered scripts / audit)
| Name | Rule | Source |
|---|---|---|
| **COHERENT** | all X1-X12 pass, independent checker agrees on reachability | mechanical |
| **FULL** | every scope floor met or exceeded, counted from shipped data | X1 |
| **COMPLETABLE** | 100% attainable, 0-death route exists, best-ending route exists incl. secret unlock | X2, X3, X6, X9 |
| **HONEST PASSWORD** | round-trip exact both formats, tamper rejected | X5 |
| Persuasion/fun | `NOT YET PLAYED`; playtest report by non-builder | bench |

**Overall:** `FAILED BUILD` if not COHERENT. Otherwise exactly one of:

| FULL? | COMPLETABLE? | Overall |
|---|---|---|
| yes | yes | `GATTONIA` (the thing itself) |
| yes | no | `BIG BUT BROKEN` |
| no | yes | `SMALL BUT WHOLE` |
| no | no | `EMPTY FORTRESS` |

A surprising result is reported as found. We don't tune the game to produce
the expected verdict.

## 4. Controls (grading is void if any fails)
X2 planted unreachable room caught; X3 planted forced-death caught;
X4 death double-increment caught; X5 checksum bypass caught;
X12 uncatalogued reference caught. The unmutated build passes every test
it uses as a mutant check.

## 5. Predictions, written before the data
- COHERENT on first delivery: 35%. Likeliest breakage: reachability edge
  (a gate that only works in one wing order) or password payload overflow.
- FULL: 50%. Rooms and enemy types are the floors most likely to fall short;
  references and text beats will over-deliver.
- COMPLETABLE: 60%. 100% accounting (X9) is the likeliest miss.
- Most likely overall: `SMALL BUT WHOLE` (40%), then `GATTONIA` (30%).
- Dinner Party hint density: builder will over-hint (make it too findable)
  rather than under-hint: 65%.

## 6. Known limits
One builder, one shot; fun is not mechanically testable; reference quality
is judged by readers who know the show; SNES envelope is preference-tier,
so port-readiness is assessed, not proven.

## 7. Open for audit (Kehai)
Are the scope floors the right translation of Circle of the Moon? Is 150
rooms honest for one file? Should the card table have its own prereg?
Is the death-counter best-ending gate too cruel at <6?
