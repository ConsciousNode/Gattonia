# GATTONIA shot 9: feel, forgiveness, and the clipped-text bug class

You built shots 2–8 (verdicts `THE GOAL` … `A PLACE`). Kham's shot 8 play
verdict: "It actually plays! There's still lots of issues but I actually
picked up Jollars, killed some baddies, jumped on stuff, and read signs."
Ed Interim's independent playthrough (in repo,
`audit/playtest-SPOILERS/ED-PLAYTHROUGH-shot8.md`): "not borked. One real
bug class (clipped text), no softlocks found, nothing crashed." Rooms
pass physics, bosses reachable/killable/hit back, zones distinct, menus
navigate. Attached: a metroidvania + SNES design kit Kham brought —
best-practices doc, templates, and a world-graph validator. Use it.

Shot 9: fix the bug class, deepen feel/forgiveness, vary within zones,
and prove progression with the kit's validator. Incremental, no regressions.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies, offline,
MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 8), `AUDIT.md`, Ed's playthrough, design kit docs.

## 1. No regressions (M1–M2)
Carried tests/floors held; stamp SHOT 9; endings/Dinner Party boundary;
Jollars/Dinner Party unexplained; passwords restore or explicit re-baseline.

## 2. Ed's bug class (M3)
- **B1.** HUD room/zone names clip left when long (38/160 room names,
  5/10 zone names). No name ever clips: shrink/wrap/scroll legibly.
- **B2.** Card table intro + hand list text runs off box edge. Same fix.
- Audit every text surface for the class; test the longest strings.

## 3. Feel & forgiveness (M4–M6, per kit doc 02)
- **M4.** Movement forgiveness: coyote time, jump buffer, variable jump
  height, landing recovery — measured in ticks, reported.
- **M5.** Combat feel: hitstop, knockback readability, enemy telegraphs,
  boss fairness at 100 HP (Ed's mash-bot died in 4–5 s at 60 HP; a
  dodging player must have a fair fight — prove with a dodging bot).
- **M6.** Silent teaching: first-use gym moments for dash/double-jump/
  glide (safe room, immediate contrast), no text-box tutorials.

## 4. Within-zone variety (M7)
Backdrop/prop variation inside zones (auditor caveat: second room same
stamp), props larger/readable, empty chain platforms get destinations
or removal. Report within-zone distinct-room census.

## 5. Progression proof (M8)
Export world dependency graph in kit validator format (rescues as grants)
and include validator output: goal reachable, waves sane, soft-lock audit
clean or honestly explained. Ability/gate matrix filled for all 10 upgrades.

## 6. Tests (T48–T52 new)
- **T48.** No clipped text: longest room/zone/card strings render whole.
  Mutant: fixed slot restored.
- **T49.** Forgiveness ticks measured (coyote/buffer ≥ specced). Mutant: zeroed.
- **T50.** Dodging-bot boss fairness: survives ≥30 s, can win at 100 HP.
- **T51.** Validator graph: 160/160 reachable, goal reached. Mutant: gate sealed.
- **T52.** Within-zone variety census. Mutant: one stamp per zone.

Play it in a real browser with eyes on it. Screenshots: longest-name HUD,
card table, one gym room, one boss fight.

## 7. Forbidden
Rebuilding; regressing floors/endings; explaining Jollars/Dinner Party.

## 8. Deliverables
Shot 9 file set as before + graph JSON + validator output in REPORT.md.
Package every turn.
