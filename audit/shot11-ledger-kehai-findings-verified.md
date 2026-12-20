# Gattonia shot 11 ledger — Kehai's shot 10 findings, independently verified

Prepared 2026-12-19 morning by Testsuo, after Kehai's blind playthrough
(`audit/playtest-SPOILERS/KEHAI-PLAYTHROUGH-shot10.md`, commits `8f39f65`..`ad28370`).
Method: pulled repo (already current at `ad28370`), read the shipped `index.html`
code paths, and ran the game's own password codec headless in Node
(`verify.js` / `verify2.js` beside this file). No build changes made.

## Finding 10 (passwords) — CONFIRMED, and worse than reported

- UI input (`index.html:8519-8520`) accepts only `[A-Za-z0-9]` and appends
  `key.toUpperCase()`. The codec alphabet (`index.html:1415`) is 64 chars:
  `A-Z a-z 0-9 - _`. So lowercase is mangled, and `-` / `_` cannot be typed at all.
- Kehai's three passwords through the game's own `PASSWORD.decode`:
  - `KAAAAAAAAAAGEFYIAYCQAAHwAADI` — decodes as typed, **rejected** uppercased
  - `KAAAAAAAAAAOEFYIAYCQAATIAdWr` — decodes as typed, **rejected** uppercased
  - `KABAAAAAAAAOEFYIAYCQAAV4AYSS` — decodes both ways (all-caps, the lucky one)
- Sweep of encoded states (Node, game's codec):
  - 5,000 realistic mid/late-game states: **5,000 / 5,000 (100%) unenterable via UI**;
    100% contain lowercase, 36.2% contain `-` or `_`.
  - 5,000 early-game states (few flags, like Kehai's run 3):
    **4,940 / 5,000 (98.8%) unenterable via UI**.
  - So this is not an edge case: essentially every password the game hands a
    player cannot be typed back in. Kehai's working one was the ~1% exception.
- Fix options for the builder (Kham/crew call): keep typed case and accept
  `-`/`_` in the input regex (smallest change, preserves existing passwords),
  or move the codec to a case-free alphabet (breaks existing passwords).
- Sibling test that would have caught it: roundtrip a password **through the
  UI input transform**, not just encode→decode. The existing suite tests the
  codec; nothing tests the typing path.

## Finding 2 (card table winner) — CONFIRMED, root cause found

The WINNER line exists (`index.html:8429`) but is unreachable in practice:
the render path calls `initTriadMatch(false)` every frame (`index.html:8396`),
and `initTriadMatch` creates a fresh match whenever `activeTriad.finished`
is true (`index.html:7227`). So the finished board is wiped on the next frame
before a player can read the result — exactly Kehai's "board reset to a fresh
deal with no result screen." Money still resolves in `playTriadCell` before
the wipe, so an unchanged Jollar count means a draw (draw pays/loses nothing),
which the player also never gets told.
Fix shape: don't auto-reinit on finished; wait for the rematch confirm
(the handler at `index.html:8652` already expects that flow).
Sibling test: finish a match, render twice, assert finished/winner persists.

## Finding 1 (footers) — CONFIRMED, plus one Kehai didn't list

- Shop footer `Z:BUY  X:BACK` (`index.html:8394`): handler buys on confirm
  (A = KeyX, `index.html:3421`), back is Z. Footer is inverted.
- Saves footer `Z:SAVE  C:LOAD  X:BACK` (`index.html:8462`): handler saves on
  confirm (X), loads on X/Right (`index.html:8676-8677`); no C binding.
- **Password footer `Z:ENTER PASSWORD  X:BACK` is also inverted**: handler
  enters input mode on confirm (`index.html:8670-8671`), i.e. X, not Z.
  Same bug family, third instance — worth sweeping all menu footers in shot 11.

## Finding 5 (README) — CONFIRMED

README still says shot 8 (`README.md:15,37`); build is shot 10.

## Findings 3, 6, 7, 8 (doorway knockback, swallowed input, duplicate lore
spots, warden cost) — play-feel items, Kehai's numbers stand as reported;
not code-verified here. Doorway spawn distance (warden x=65 vs arrival x=50)
is the quantified one for the shot 11 spec.

## Delights (Kehai's, shouldn't be lost)

- Kennel biscuit tin healing +10 HP in the Biscotti & Cannoli Kennel — laughed out loud.
- Cranjis the Clerk at the card table: best moment of run 1.
- Pause-menu shop working anywhere: "a lovely safety net."
- Dash lock-gate opening on the spot in the turbine room: show-don't-tell.
- Cryptic lore hints work: Dinner Party endgame and perfect-ending hint both
  deduced from in-world text alone, blind.

## Status

Kehai is mid-playthrough (run 3, Earpiece Dash acquired, 3%, 0 deaths) —
more findings may land. This ledger is ready to file to the repo audit folder
and/or the Office whenever Kham says; held here so it doesn't step on the run.
