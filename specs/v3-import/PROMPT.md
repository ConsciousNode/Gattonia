# GATTONIA shot 3: import the asset set

You built shot 2 of Gattonia (verdict `THE GOAL`). A fresh thread has now
generated the complete visual asset set — audited `ASSET SET`: 228 sprites /
476 frames, 110 tiles, 20 parallax backgrounds, 36+2 cards, UI, in
`gattonia-assets.json` (format `gattonia-assets/1`, palette-indexed rows).
**Shot 3 is yours: implement those assets in the game.** Incremental, on top
of shot 2, no regressions. You are improving your own delivery, not
rebuilding it.

**Studio rules ("Xinu"), hard:** one HTML file; zero dependencies; works
offline, no network requests. The assets embed as data in the file. MIT.
Lifts labelled in `LIFTS.md`.

Two rules, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

"I can't" is allowed for any part. A stand-in is allowed if labelled
`STAND-IN` in code, UI where a player would see it, and the report.

---

## Attached
- `gattonia.html` (shot 2 as delivered), `AUDIT.md`: the base and receipts.
  Shot 1 M1–M34/T1–T14 and shot 2 M1–M18/T15–T20 remain in force.
- `gattonia-assets.json` + asset `REPORT.md` (identity mapping table:
  asset prefix → shot 2 ID for all 7 bosses; enemy/card identities likewise)
  + `check-assets.js`.

## 1. No regressions (M1–M3)
- **M1.** T1–T20 carried tests still pass, mutants killed. (T20 frame budget
  re-measured with assets in, renderer labelled.)
- **M2.** No floor regresses: zones 10, rooms 160, upgrades 10, bosses 7,
  enemies 22, references 108, eggs 12, cards 36, opponents 10, beats 237.
- **M3.** Passwords: shot 1 and shot 2 passwords still restore exactly.
  Endings unchanged, Dinner Party boundary unchanged, Jollars and Dinner
  Party still unexplained.

## 2. The import (M4–M9)
- **M4. Embed, don't fetch.** The asset data lives in the HTML file. File
  size reported honestly in REPORT.md; if embedding all 1.49 MB of JSON is
  a problem, compact encoding is allowed (run-length, base-N packing) if
  decoding is tested lossless against the source JSON hash.
- **M5. Every sprite wired.** Heroes (all states incl. highfive), 7 bosses
  (idle/telegraph/attack/hurt/defeat), 22 enemy families
  (idle/move/attack/hurt/death), env elements, cards, UI, title logo —
  rendered from asset data, not the shot 2 procedural drawing. Any asset
  not wired is listed in REPORT.md with the reason.
- **M6. Zones dressed.** Per zone: tileset tiles, far/near parallax
  backgrounds scrolling at different rates, animated env element. Wings
  read as their Joker in-game, not only in the preview.
- **M7. Animation timing stated.** Frame durations per state in CONSTANTS,
  tied to the 60 Hz tick; hurt flash, death, summon and high-five freeze
  frame use the asset frames. Reduced-motion option still honoured.
- **M8. Facing/flip correct.** Sprites face right in data; engine flips
  left without palette corruption. Giuseppe's cane/earpiece read at 1×.
- **M9. Identity reconciliation.** Boss/enemy/card asset identities map to
  shot 2 IDs per the asset REPORT table. Any mismatch found is listed in
  REPORT.md and reconciled explicitly — never silently renamed in data.

## 3. Tests (T21–T24 new, on top of T1–T20)
- **T21. Asset integrity in-game.** Embedded asset data decodes to the
  source JSON (hash match, or per-sprite frame/palette recount equal).
  Mutant: one embedded row altered.
- **T22. Coverage.** Every manifest sprite/tileset/background is referenced
  by the renderer or listed unwired in REPORT.md; count asserted.
  Mutant: one boss sprite unwired.
- **T23. Render smoke.** Headless browser: title, one room per zone, one
  boss, card table, secret-ending composition — screenshots or canvas
  pixel checks, zero console errors, renderer named. Mutant: none —
  report honestly.
- **T24. Frame budget with assets.** 60-second scripted session, avg/p95
  frame time, software renderer labelled as such. Mutant: none.

**Run it in a real browser** before reporting: play a full wing, open the
console, report errors. Name browser and renderer next to every number.

## 4. Forbidden
- Rebuilding from scratch; regressing any floor, test, ending or password.
- Fetching assets at runtime; external files; sampled audio.
- Editing the asset data to fix identity mismatches silently (M9).
- Explaining Jollars. Explaining Dinner Party.
- An audit screen or asset catalogue inside the game.

## 5. Deliverables
- `gattonia.html`: shot 3, assets in.
- `gat-tests.js` (T1–T24), `results.jsonl`, `report.js`, `REPORT.md`
  (failures first, coverage table, file size, unwired list, identity
  reconciliations), `LIFTS.md`, `MANIFEST.md` with SHA-256,
  `SPOILERS.zip` clearly marked, shot 1 password fixtures carried.

Package what you have at the end of every turn.
