# PREREG-v3-assets: Gattonia visual asset pass
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Written
2026-12-14 after the asset spec was committed (`b48458d`) and before any
asset delivery exists. The builder does not see section 5. This prereg covers
the asset set only; importing it into the game (the v2 thread's shot) gets
its own prereg before that delivery exists.

## 1. What is being tested
Kham's pipeline split (2026-12-14): a fresh Neon thread generates the complete
visual asset set in an importable format; the thread that built v2 implements
it. This prereg tests the first half — whether a fresh thread, given the
spec, the 220-entry catalogue, and shot 2's game + report, can produce a
complete, well-formed, style-coherent asset set that the importer can count
on mechanically.

**What this program cannot show.** Whether the game looks better with the
assets in it, and whether it is fun. Those belong to the import shot and to
human play. A beautiful preview sheet is not a presented game.

## 2. Frozen at commit
Spec `specs/v3-assets/PROMPT.md`, SHA-256
`e955c0464864da790ee2508246994d241a80ffcb1305f61dfc0b56b409ecac3b`.
Manifest floors, counted from the spec: heroes 70 frames (Giuseppe 31
including highfive, Jimmy/Bri/Sal 13 each); bosses 7 × 13 = 91 frames;
enemies 22 × 10 = 220 frames; 381 sprite frames in total. Zones: 10 × 11
tiles = 110 tiles, 20 parallax backgrounds (256×224), 10 animated elements
(4f each). Cards: 36 faces + back + felt. UI set and 128×32 title logo as
listed. Format `gattonia-assets/1`, palette-indexed rows, ≤15 colours +
transparency per palette.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **COMPLETE** | every manifest entry present at spec size/frame count; gaps only as labelled STAND-INs | checker + bench recount |
| **WELL-FORMED** | row lengths, frame heights, palette limits, index range all exact; checker passes delivery, fails the shortened-row mutant | `check-assets.js`, re-run on bench |
| **COHERENT** | one style language across the set: outline weight, shading steps, proportions held from the anchor; wings read as their Joker | preview.html eyeball + REPORT style rules |
| **REFERENCED** | visual deep cuts listed by catalogue ID; nothing explains Jollars or Dinner Party | REPORT.md vs catalogue |
| Import | `NOT YET IMPORTED`; separate shot, separate prereg | — |

**Overall:** `MALFORMED` if not WELL-FORMED (the importer cannot count on
it, whatever it looks like). Otherwise exactly one of:

| COMPLETE? | COHERENT? | Overall |
|---|---|---|
| yes | yes | `ASSET SET` |
| yes | no | `FULL BUT DRIFTED` |
| no | yes | `ANCHOR ONLY` |
| no | no | `PIXEL SOUP` |

REFERENCED is reported alongside, not gating: a coherent set with thin
references is still importable; the import shot can deepen it.

## 4. Controls (grading void if any fails)
Shortened-row mutant must fail the checker; a palette over 15 colours must
fail; a removed manifest entry must fail. Bench re-runs the checker and all
three mutants independently — the builder's own pass claim is not evidence.

## 5. Predictions, written before the data
- The delivery arrives one-shot, without an actual anchor-approval
  checkpoint: 65%. Prior Neon deliveries have been one-shot; the spec's
  fallback (state style rules first, hold to them) is the likelier path.
- WELL-FORMED: 85%. The checker is self-verifying and the format is
  countable; the likeliest crack is a background row-length slip at 256 wide.
- COMPLETE with zero STAND-INs: 40%. 381 sprite frames plus 110 tiles and
  20 backgrounds is a lot of hand-placed pixels for one thread; honest
  STAND-INs somewhere (cards or zone decoration) are more likely than not.
- COHERENT: 55%. Style drift across a batch this size is the named enemy,
  and the anchor defence probably won't get its checkpoint (see above).
  Giuseppe and the heroes will hold together better than the 22 enemies.
- Most likely overall: `FULL BUT DRIFTED` (35%), then `ASSET SET` (30%).
- REFERENCED: ≥12 visual references placed by ID, none explaining Jollars
  or Dinner Party: 80%. The frozen goldfish appears somewhere: 60%.
- At least one boss/enemy naming or identity mismatch against shot 2 that
  the import shot has to reconcile: 50%. The spec leaves wing-boss names as
  placeholders to be taken from shot 2's report — exactly where drift hides.

## 6. Known limits
Coherence is an eyeball verdict with mechanical proxies, not a measurement;
preview rendering is not in-game rendering (palette behaviour under the
engine's flip/scale is untested until import); one builder, no second rater
unless Kehai or Kham eyeballs the preview sheet independently.

## 7. Open for audit (Kehai)
Is COHERENT gating the right call, or should drift be an import-shot fix?
Should the anchor checkpoint be enforced (two-step send) rather than
predicted around? Are 36 card faces worth their pixel budget vs zone tiles?
