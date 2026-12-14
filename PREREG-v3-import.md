# PREREG-v3-import: Gattonia shot 3 (asset import)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 3 delivery exists. The builder does not see section 5.

## 1. What is being tested
The second half of Kham's pipeline split: the v2 thread implements the
audited asset set (`ASSET SET`, 228 sprites/476 frames) in the game,
incrementally, without regressing shot 2's structure, endings, or passwords.

**What this program cannot show.** Whether it is fun, and whether a human
finds it beautiful in motion. Playtesting reports that.

## 2. Frozen at commit
Spec `specs/v3-import/PROMPT.md` and hash; asset JSON SHA-256
`ac6192c5419247e13882f96e308eb61463b5779e449ec32999c3233a63aa5cb2`;
shot 2 measured floors (rooms 160, refs 108, beats 237, cards 36, bosses 7,
enemies 22, zones 10).

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | T1–T20 pass, floors held, shot 1+2 passwords restore | suite |
| **IMPORTED** | asset data embedded losslessly, every sprite wired or listed | T21, T22 |
| **PRESENTED** | zones dressed, parallax, animation timing, render smoke clean | T23, M6–M8 |
| **PERFORMANT** | frame budget measured honestly with assets in | T24 |
| Fun | `NOT YET PLAYED` | bench |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise exactly one of:

| IMPORTED? | PRESENTED? | Overall |
|---|---|---|
| yes | yes | `GATTONIA, DRESSED` |
| yes | no | `ASSETS IN, FLAT` |
| no | yes | `PARTIAL WARDROBE` |
| no | no | `STILL PROCEDURAL` |

## 4. Controls (grading void if any fails)
T21 altered-row mutant; T22 unwired-boss mutant; shot 1/2 mutant sets
still killed; bench re-runs suite independently.

## 5. Predictions, written before the data
- NO REGRESSION: 85%. Passwords are the likeliest crack, as ever.
- IMPORTED complete with zero unwired: 70%. Cards/UI are where wiring
  quietly gets skipped.
- PRESENTED: 75%. Parallax + tilesets are mechanical; animation timing
  feel is the risk.
- File size: lands 1.2–1.8 MB with assets embedded; compact encoding
  attempted: 50%.
- Most likely overall: `GATTONIA, DRESSED` (55%), then `ASSETS IN, FLAT` (25%).
- At least one identity mismatch reconciled in REPORT.md: 50% (carried
  from the asset prereg; boss naming was the flagged seam).
- Dinner Party still unexplained, goldfish card visible in-game: 90% / 80%.

## 6. Known limits
Render smoke is not beauty; software-renderer frame numbers; one builder
improving its own work (anchoring risk recorded).

## 7. Open for audit (Kehai)
Is ~1.5 MB acceptable for the one-file envelope, or does compact encoding
become a requirement? Should unwired assets gate IMPORTED harder?
