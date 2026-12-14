# PREREG-v4-audio: Gattonia audio asset pass
**Status: DRAFT by Testsuo, unfrozen, not reviewed by Kehai.** Committed with
the spec before any audio delivery exists. The builder does not see section 5.
Covers the asset set only; integration gets its own prereg.

## 1. What is being tested
Kham's pipeline split, second application (visual pass: `ASSET SET`, import:
`GATTONIA, DRESSED`): a fresh Neon thread generates the complete audio asset
set in an importable tracker format; the builder thread integrates it.

**What this program cannot show.** Whether it sounds good. Ears report that —
Kham's, in the preview. The bench proves structure, counts, and that it
plays without errors.

## 2. Frozen at commit
Spec `specs/v4-audio/PROMPT.md` and hash. Manifest floors: songs title +
zone0–9 + boss + boss-final + card-table + shop + rescue + ending +
ending-secret + gameover (≥18); SFX ≥28 named one-shots; ≤8 channels/song;
format `gattonia-audio/1`.

## 3. Verdicts
| Name | Rule | Source |
|---|---|---|
| **COMPLETE** | every manifest song/SFX present; gaps only as labelled STAND-INs | checker + bench recount |
| **WELL-FORMED** | tick-sums equal, notes valid, limits held; checker fails both mutants | `check-audio.js` re-run |
| **COHERENT** | Giuseppe motif stated and recurring; wings musically distinct; style rules held | REPORT + preview listen |
| **REFERENCED** | musical deep cuts by catalogue ID; nothing explains Jollars/Dinner Party | REPORT vs catalogue |
| Sounds good | `NOT YET HEARD` — Kham's ears, preview | human |

**Overall:** `MALFORMED` if not WELL-FORMED. Otherwise exactly one of:

| COMPLETE? | COHERENT? | Overall |
|---|---|---|
| yes | yes | `SOUND SET` |
| yes | no | `FULL BUT NOISE` |
| no | yes | `ANCHOR ONLY` |
| no | no | `STATIC` |

## 4. Controls (grading void if any fails)
Shortened-pattern mutant and invalid-note mutant must fail the checker;
bench re-runs independently; preview plays with zero console errors and
zero AudioContexts before input.

## 5. Predictions, written before the data
- One-shot, no anchor checkpoint: 70% (visual pass set the precedent).
- WELL-FORMED: 85%. Tick-sum slips in long patterns are the likeliest crack.
- COMPLETE zero STAND-INs: 55%. 18 songs is composition, not pixels —
  zone themes may thin out toward zone9.
- COHERENT (motif actually recurs recognisably): 50%. Stated in REPORT is
  likelier than audible in the data; bench checks motif notes present in
  title + ≥2 wing themes mechanically.
- Most likely overall: `SOUND SET` (40%), then `FULL BUT NOISE` (30%).
- Dinner Party SFX is the biggest sound in the set: 75%.
- At least one zone-identity mismatch vs shot 3 naming: 40%.

## 6. Known limits
Coherence is part eyeball/part ear; bench cannot judge beauty; preview
synthesis ≠ in-game mix (ducking, priority) until integration.

## 7. Open for audit (Kehai)
Is tracker-JSON the right envelope vs note-event lists? Should motif
recurrence gate COHERENT mechanically?
