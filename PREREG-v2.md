# PREREG-v2: Gattonia shot 2 (template v2)
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before the shot 2 delivery exists. The builder does not see section 5.

## 1. What is being tested
Whether incremental improvement on the shot 1 base reaches the original goal:
a complete metroidvania at Circle of the Moon depth that also looks, sounds
and feels like one — without regressing shot 1's structure, endings, or
password.

**What this program cannot show.** Whether it is fun. Playtesting reports
that; the audit proves structure and measures presentation proxies.

## 2. Frozen at commit
Spec `specs/v2/PROMPT.md` and hash; shot 1 measured floors (zones 10, rooms
160, upgrades 10, bosses 7, enemies 22, references 63, eggs 12, cards 36,
opponents 10, beats 168); shot 2 raised floors (references ≥90, beats ≥220).

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **NO REGRESSION** | T1–T14 pass, no floor below shot 1 measured, shot 1 passwords restore | T15, T16 |
| **PRESENTED** | zone identity + animation + audio floors met mechanically | T17, M5–M12 |
| **DEEPENED** | references ≥90 catalogued, beats ≥220 placed | T19, M15–M16 |
| **FELT** | feel constants exercised and matching | T18 |
| Fun | `NOT YET PLAYED`; playtest by non-builder | bench |

**Overall:** `REGRESSED` if not NO REGRESSION. Otherwise exactly one of:

| PRESENTED? | DEEPENED? | Overall |
|---|---|---|
| yes | yes | `THE GOAL` |
| yes | no | `PRETTY BASE` |
| no | yes | `DEEP BUT PLAIN` |
| no | no | `BASE, AGAIN` |

## 4. Controls (grading void if any fails)
T15 room-removal mutant; T16 death-counter-drop mutant; T17 shared-palette
mutant; T19 uncatalogued-reference mutant; shot 1 mutant set still killed.

## 5. Predictions, written before the data
- NO REGRESSION: 80%. Password compatibility is the likeliest crack.
- PRESENTED: 70%. Zone identity will pass; sprite animation depth is the risk.
- DEEPENED: 85%. The full catalogue is finally attached; references will climb.
- Most likely overall: `THE GOAL` (55%), then `PRETTY BASE` (25%).
- Dinner Party hints: still cryptic, still unexplained: 90%.

## 6. Known limits
Presentation proxies are not beauty; fun untestable mechanically; one builder
improving its own work (anchoring risk recorded).

## 7. Open for audit (Kehai)
Are references ≥90 / beats ≥220 the right raised floors? Is palette distance
a fair zone-identity proxy? Should shot 3 exist, and what would it be for?
