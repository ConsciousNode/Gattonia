# PREREG-v6-frame: Gattonia shot 6 (kill the frame, fit the screen)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 6 delivery exists. Builder does not see section 5.

## 1. What is being tested
Kham's shot 5 laptop play: no discernible difference from shot 4, screen
area too big, menu should be part of the game not the frame (SNES port
envelope). Shot 6 tests whether the game becomes self-contained in
256×224 and fits a laptop whole.

**What this cannot show.** Whether Kham can feel the difference this time.
His play does — the build stamp exists so he can at least see it.

## 2. Frozen at commit
Spec `specs/v6-frame/PROMPT.md` and hash; Kham's three rulings; shot 5 floors.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | carried tests pass, floors held | suite |
| **FRAMELESS** | no interactive HTML outside canvas; all functions in-game | T34, T36 |
| **FITS** | whole game visible, no scroll, 3 laptop viewports | T35 |
| **STAMPED** | build stamp on title | T37 |
| Discernible | Kham can tell it's new | human |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise `SNES-SHAPED`
if FRAMELESS+FITS, `FRAMELESS BUT CROPPED` if FRAMELESS only,
`FITS BUT FRAMED` if FITS only, `STILL A WEBPAGE` if neither.

## 4. Controls
T34/T36/T37 mutants killed; bench screenshots at laptop viewports;
Kham replays.

## 5. Predictions, written before the data
- FRAMELESS: 75%. Something (password entry? verify modal?) will fight
  the envelope; most likely casualty is text input.
- FITS: 90%. STAMPED: 95%.
- Most likely overall: `SNES-SHAPED` (60%), then `FRAMELESS BUT CROPPED` (15%).
- In-canvas text legibility becomes the new complaint: 40%.

## 6. Known limits
Headless screenshots ≠ Kham's laptop; envelope compliance ≠ portability.

## 7. Open for audit (Kehai)
Password entry inside 256×224: grid-only, or string too?
