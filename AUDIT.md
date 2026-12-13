# Gattonia shot 1: audit (Testsuo, 2026-12-13)

Delivery by Gemini Neon, received 2026-12-13 ~06:33 ET, committed exactly as
received under `delivery/shot1/`. Audited independently on the bench: suite
re-run, hashes checked, game played live in headless Chromium. SPOILERS.zip
was not opened; the auditor remains unspoiled.

## Verdict vs PREREG-v1

| Verdict | Result |
|---|---|
| COHERENT | **yes** — T1–T14 PASS, 14/14 mutants KILLED, reproduced on bench (Node v24; builder ran v18; determinism hash identical `0xb53b0c09`) |
| FULL | **yes** — every scope floor met or exceeded, counted from shipped data: zones 10, rooms 160, upgrades 10, bosses 7, enemy types 22, references placed 63, Easter eggs 12, cards 36, card opponents 10, text beats 168 |
| COMPLETABLE | **yes** — 160/160 rooms reachable, 6/6 wing orders legal, 0-death route exists, best-ending route exists including secret unlock, completion sums to exactly 100 |
| HONEST PASSWORD | **yes** — 200 seeded round-trips, grid↔string equivalence, 560 single-tamper rejections |

**Overall: `GATTONIA`** — the thing itself. Prereg predicted this at 30%
(most likely was `SMALL BUT WHOLE` at 40%). The prediction missed in the
good direction; recorded as found.

## Receipts

- **Hashes:** all 8 delivery files match MANIFEST.md after restoring one
  trailing newline stripped in transit from each of the three code files
  (`gattonia.html`, `gat-tests.js`, `report.js` — each arrived exactly
  1 byte short; appending `\n` reproduces the manifest SHA-256 exactly).
  Content otherwise untouched.
- **Suite re-run:** `node gat-tests.js` on the bench: 14/14 PASS, 14/14
  KILLED, 0.86 s. Bench results in `audit/bench-results.jsonl`; delivery
  `results.jsonl` restored to as-received.
- **Playtest (headless Chromium, SwiftShader):** zero console errors.
  AudioContext count 0 before input; 1 context after play. Movement and
  room transition work (Green Room Hearth → The Empty Supper Table,
  map explored 2/160). Map, Cards (owned 10/36, combo Cranjis McBasketball
  × Scoopski Ladle), Password (28-char string + 12×7 4-colour grid),
  Controls (remappable, gamepad), Pause (Jollars 50, Deaths 0, rescues
  tracked) and in-page Verify (14/14) all open and function. Difficulty
  options: Story / Standard / Punishment. Screenshots in `audit/shots/`.
- **Static checks:** zero network strings in the HTML; no text explaining
  Jollars found; Dinner Party mentioned 13 times (hints + code), never
  explained outright in anything the playtest surfaced.

## Deviations and honest gaps

- **Catalogue attachment never reached the builder.** Neon reports only
  MANIFEST.md arrived; it researched its own 65-entry catalogue and placed
  63 unique references, honestly reported as a deviation. The studio's
  220-entry catalogue remains in `specs/v1/` for any future shot.
- **Presentation is minimal.** Rooms are plain tile platforms; the depth is
  structural (map, gates, cards, endings), not visual. Not a spec failure —
  no floor governed art density — but recorded plainly.
- **Untested:** hardware-GPU frame rate, physical gamepad, multi-minute
  human play, and fun. The prereg says fun is the playtest's job; a real
  playthrough is still owed.

## Delights

- Room names: "The Empty Supper Table" as an early room is the whole game
  in five words.
- Difficulty named **Punishment**.
- The password is a 12×7 four-colour grid *and* a 28-character string, both
  honest, checksum and all — Mega Man and Metroid in one modal.
- Neon, denied the catalogue, went and researched 65 references itself
  rather than inventing them. That's the studio ethic arriving uninvited.

— Testsuo
