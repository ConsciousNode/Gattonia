# GATTONIA shot 6: kill the frame, fit the screen

You built shots 2–5 (verdicts `THE GOAL`, `GATTONIA, DRESSED`,
`GATTONIA, SINGING`, `ACTUALLY A GAME`). Kham played shot 5 on his laptop
and reported, verbatim in substance:

> "There is no discernable difference between this and the last one tbh,
> also I'd meant to say the screen area is too big, and the menu should be
> part of the game not part of the frame, remember it's eventually
> getting an SNES port so the frame doesn't really make sense"

Three rulings. Shot 6 implements them. Incremental, no regressions.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies, offline,
MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 5 as delivered), `AUDIT.md`. All prior M/T remain.

## 1. No regressions (M1–M2)
- **M1.** T1–T33 carried tests pass, mutants killed; floors held (rooms
  160, refs 108, beats 237, cards 36, bosses 7, enemies 22, zones 10,
  assets 358/358, songs 22/22, SFX 28/28, grounded/alive/readable/
  traversable).
- **M2.** Passwords restore; endings/Dinner Party boundary unchanged;
  Jollars and Dinner Party unexplained; determinism re-baseline only
  explicitly with reason.

## 2. Kham's rulings (M3–M8)
- **M3. The game is the screen.** Everything — playfield, HUD, menus,
  story text, shop, card table, password, verify — renders inside the
  256×224 game canvas (SNES envelope). No HTML toolbar, no HTML HUD bar,
  no buttons around the frame. The page is a black void and the game.
- **M4. Menu is part of the game.** Pause menu in-canvas (Esc/Start):
  Resume, Map, Cards, Shop (where applicable), Card Table, Password,
  Controls, Mute/Volume, Difficulty, Reduced Motion, Verify — navigable
  by keyboard/gamepad, SNES-style. Every function the old frame had
  survives inside the game; list any that don't, honestly.
- **M5. Fit the screen.** Canvas scales to fit the viewport whole —
  never taller than the window, never requiring scroll — integer scale
  where possible, letterboxed on black. At 1280×720 and 1366×768 the
  entire game including HUD is visible at load, no scrolling, no cropped
  top/bottom.
- **M6. Readable in-canvas text.** Pixel font sized for the envelope:
  story/HUD/menu text legible at 2× on a laptop. No 4×5 mush for body
  text; if the envelope forces a tradeoff, say so and choose legibility.
- **M7. Build stamp.** Title screen shows version/shot (e.g. "SHOT 6")
  in-canvas, so a human can tell builds apart at a glance. (Kham couldn't
  tell shot 5 from shot 4; never again.)
- **M8. SNES envelope audit.** Report what now lives inside 256×224 and
  what, if anything, still depends on the browser frame. The port is an
  aim, not a commitment — but the frame must stop being load-bearing.

## 3. Tests (T34–T37 new)
- **T34. No frame.** DOM audit: no interactive HTML controls outside the
  canvas; all menu functions reachable in-canvas via keyboard events.
  Mutant: a frame button re-added.
- **T35. Fits viewport.** 1280×720 / 1366×768 / 1920×1080: canvas fully
  within viewport, document not scrollable, screenshots. Mutant: none.
- **T36. Menu traversal.** Keyboard-only: open pause, visit every menu
  item, return to play; shop buy + card game start from menu where
  applicable. Mutant: menu item dead.
- **T37. Stamp visible.** Title screenshot contains build stamp (pixel/
  state check). Mutant: stamp removed.

**Play it in a real browser at laptop resolution before reporting.**
Name browser/renderer/viewport next to every claim.

## 4. Forbidden
- Rebuilding; regressing floors/tests/endings/passwords; keeping frame
  controls "just in case"; explaining Jollars or Dinner Party.

## 5. Deliverables
`gattonia.html` shot 6; `gat-tests.js` (all T), `results.jsonl`,
`report.js`, `REPORT.md` (failures first, ruling-by-ruling disposition,
envelope audit), `LIFTS.md`, `MANIFEST.md`, `SPOILERS.zip`, fixtures
carried. Package every turn.
