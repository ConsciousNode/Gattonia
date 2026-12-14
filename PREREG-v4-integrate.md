# PREREG-v4-integrate: Gattonia shot 4 (audio integration)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 4 delivery exists. Builder does not see section 5.

## 1. What is being tested
Second half of the audio pipeline split: builder thread integrates the
audited sound set (`SOUND SET`, 22 songs/28 SFX) into shot 3, incrementally,
without regressing structure, endings, passwords, or the asset import.

**What this cannot show.** Whether it sounds good in-game. Kham's ears.

## 2. Frozen at commit
Spec `specs/v4-integrate/PROMPT.md` and hash; audio JSON SHA-256
`245d725c78c2eecbb75acf12496ba7e55e8ff72d722feae4323976f8be027eae`;
shot 3 floors (rooms 160, refs 108, beats 237, assets 358/358).

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | T1–T22 pass, floors held, passwords restore | suite |
| **INTEGRATED** | embedded losslessly, 22/22 songs + 28/28 SFX wired or listed | T25, T26 |
| **MIXED** | ducking, persistence, silence-before-input, clean transitions | T27, M7–M8 |
| **PERFORMANT** | frame budget honest with audio | T28 |
| Sounds good | `NOT YET HEARD` | Kham |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise:

| INTEGRATED? | MIXED? | Overall |
|---|---|---|
| yes | yes | `GATTONIA, SINGING` |
| yes | no | `LOUD BUT ROUGH` |
| no | yes | `PARTIAL SCORE` |
| no | no | `STILL HUMMING` |

## 4. Controls
T25 altered-note mutant; T26 unwired-song mutant; prior mutant sets killed;
bench re-runs independently.

## 5. Predictions, written before the data
- NO REGRESSION: 85%. INTEGRATED zero unwired: 75%.
- MIXED fully: 60%. Stuck notes / transition cuts are the likeliest crack.
- File size lands 550–700 KB: 65%.
- Most likely overall: `GATTONIA, SINGING` (50%), then `LOUD BUT ROUGH` (25%).
- SFX key mapping table complete with ≥1 renamed pair noted: 90%.
- Dinner Party SFX audible as biggest sound, still unexplained: 80%.

## 6. Known limits
Headless audio is scheduling evidence, not listening; software renderer.

## 7. Open for audit (Kehai)
Ducking requirement vs simple priority: which gates MIXED?
