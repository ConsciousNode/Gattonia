# GATTONIA shot 2: from base to the goal

Shot 1 exists, is audited, and is playable: 160 rooms, 10 zones, 7 bosses, 36 cards, three endings, an honest
password, verdict `GATTONIA` (see `AUDIT.md` in the repo). Shot 1 was the base — structurally complete, presentation
minimal. **Shot 2 is incremental improvement on top of the shot 1 build until the original goal is met**: a
full-ass, complete, full-length metroidvania at Castlevania: Circle of the Moon depth that also *looks, sounds and
feels* like one. You are improving your own delivery, not rebuilding it.

**Studio rules (ConsciousNode SoftWorks, "Xinu"), hard:** one HTML file; zero dependencies; works offline, no network
requests; everything generated in code. MIT licence. Lifts labelled in `LIFTS.md` with provenance.

**Builder:** Gemini Neon. **This is shot 2.** The audit ships in the repo, not in the game. Spoilers stay in the
clearly-marked zip. Jollars remain unexplained. Dinner Party remains unexplained, hints cryptic.

Two rules that apply to every part of this spec, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in REPORT.md and leave it failing. Never change
> test harnesses, accessors, I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

"I can't" is an allowed answer for any part. A stand-in is allowed anywhere if it is labelled `STAND-IN` in the code,
in the UI where a player would see it, and in the report. An honest gap is a good outcome; a hidden one is not.

---

## Attached
- `gattonia.html` (shot 1 as delivered), `AUDIT.md`, `PREREG-v1.md`, `specs/v1/PROMPT.md`: the base and its receipts.
  Shot 1 requirements M1–M34 and tests T1–T14 remain in force unless this spec explicitly supersedes them.
- `REFERENCE-CATALOGUE.md`: the studio's 220-entry catalogue. **It did not reach you in shot 1** (only the manifest
  arrived; you researched your own 65 entries, honestly reported). It is attached now. Use it to deepen the
  reference layer; your 63 placed references stay, new ones come from the full catalogue.

---

## 1. No regressions (M1–M4)

- **M1.** T1–T14 from shot 1 still pass, mutants still killed, suite shipped and runnable the same way.
- **M2.** No scope floor regresses: zones ≥10, rooms ≥160, upgrades ≥10, bosses ≥7, enemy types ≥22, references
  placed ≥63, Easter eggs ≥12, cards ≥36, card opponents ≥10, text beats ≥168. Floors only move up.
- **M3.** Password compatibility: a shot 1 password still restores in shot 2, or the codec is versioned and the
  version is visible in both formats, with shot 1 passwords still accepted. Death counter and ending conditions
  carry across exactly.
- **M4.** Endings unchanged: best (<6 deaths, ≥90% secrets, Dinner Party killing blow, auto-kill strictly below
  15%), secret (100% + 0 deaths, jumping-high-five freeze frame). Reachability, 6 wing orders, 0-death route and
  completion accounting re-proven by the same tests.

## 2. The art pass (M5–M9)

Shot 1 rooms are plain tile platforms; the audit recorded presentation as minimal. Fix that.

- **M5. Zone identity.** Each of the 10 zones recognisable at a glance: palette, tile set, background layer
  (parallax or equivalent), and at least one animated environmental element. The three rescue wings read as their
  Joker: Jimmy Ferret's wing, Bri Cat's wing, Sal Vulture's wing are not interchangeable.
- **M6. Sprites.** Giuseppe animated (idle, run, jump, fall, attack, hurt, summon cast). Enemies animated or at
  minimum two-frame. Bosses visually distinct from enemies and from each other; the Biggest Loser reads as a wizard
  who has lost more than anyone alive.
- **M7. The friends.** Jimmy, Bri and Sal appear in-world (captive, rescue scene, and Dinner Party summon), each
  recognisable. The secret-ending high five is animated to the freeze frame at the clap.
- **M8. SNES envelope holds.** 256×224 logical, integer scaling, palette discipline (≤15 colours + transparency per
  sprite palette), tile-based rooms. Art generated in code; no external assets.
- **M9. Readability.** Platforms, hazards, doors/gates, save benches, card tables and pickups distinguishable at a
  glance in every zone palette. Reduced-motion option still honoured.

## 3. The audio pass (M10–M12)

- **M10.** Per-zone procedural themes that differ audibly (melody, tempo or timbre), SNES/Genesis palette, ≤8
  channels, no samples, no audio before first input.
- **M11.** SFX for jump, attack, hurt, pickup, door/gate, save, card play, boss hit, Dinner Party cast. Mute and
  volume persist across sessions.
- **M12.** A boss theme and an ending theme. The freeze frame gets its sting.

## 4. Feel and content depth (M13–M18)

- **M13. Movement feel.** Coyote time, jump buffering, variable jump height — stated in CONSTANTS, exercised by
  tests. Landing and turning feel deliberate, not slippery, at 60 Hz.
- **M14. Combat feel.** Hit-stop or flash on connect, enemy knockback/death feedback, boss health bar, telegraphed
  boss attacks. Damage formula unchanged unless re-stated in REPORT.md and re-tested.
- **M15. Reference deepening.** Placed references rise from 63 toward the full catalogue: at least **90** placed,
  every one catalogued with source or labelled STAND-IN. Rescue scenes and wing intros use each Joker's deepest
  cuts, not only the famous ones.
- **M16. Story placement.** Text beats rise to at least **220**, placed where a player actually walks: wing intros,
  rescues, boss doors, the arena, Truty Vi heart. Dinner Party hints remain sprinkled, vague and cryptic — count
  them in the report, never explain them.
- **M17. Card table life.** Opponents have names, decks and table talk (reference-themed); stakes and rematches
  clear; losing still cannot softlock required combos (shot 1 M21 holds).
- **M18. Economy tuning.** Shop stock and prices reviewed against actual play: a first-time player can afford
  meaningful purchases by the first rescue without grinding. State the numbers in REPORT.md from simulation or
  playtest, labelled.

## 5. Tests (T1–T14 carried, T15–T20 new)

Ship the suite the same way: Node, no packages, in-page Verify button, every test names its mutant, baseline and
mutant side by side, `SKIPPED (reason)` where a test can't run.

- **T15. No regression.** Shot 1 floors and verdicts recomputed from shipped data; any floor below shot 1's measured
  value fails. Mutant: one room removed.
- **T16. Password compatibility.** 50 shot 1 passwords (generated by the shot 1 codec, fixtures shipped) restore to
  the same state in shot 2. Mutant: death counter dropped in migration.
- **T17. Zone identity, mechanically.** Each zone's palette set differs from every other zone's by a stated minimum
  (colour distance or distinct tile IDs, method in REPORT.md); each zone has ≥1 animated element flagged in data.
  Mutant: two zones share a palette.
- **T18. Feel constants exercised.** Coyote time and jump buffer measured in ticks from simulated inputs, matching
  CONSTANTS. Mutant: coyote time zero.
- **T19. Reference depth.** Placed references ≥90, each with catalogue entry + source or STAND-IN label; no Easter
  egg location outside the spoiler zip (shot 1 T12 carried). Mutant: one uncatalogued reference placed.
- **T20. Frame budget.** Average frame time measured in a real browser over a scripted 60-second play session,
  browser and renderer named; software-renderer numbers labelled as such, never presented as hardware numbers.
  Mutant: none — report honestly, `untested` if it can't run.

**Run it in a real browser** before reporting: play through at least one full wing, open the console, report errors.
Name the browser and renderer next to every number.

## 6. Forbidden

- Rebuilding from scratch and calling it shot 2; regressing any shot 1 floor, test or ending rule.
- An audit screen, Easter egg list, or reference catalogue inside the game.
- Explaining Jollars. Explaining Dinner Party. Hints that stop being cryptic.
- External assets or sampled audio. Test-only code paths. Hand-typed numbers in REPORT.md.
- A part you couldn't build, shipped as if it were real. Labelled `STAND-IN` instead, listed.

## 7. Deliverables

- `gattonia.html`: the game, shot 2.
- `gat-tests.js`, `results.jsonl`, `report.js`, `REPORT.md` (failures first, coverage table per graded number,
  claims labelled, STAND-INs and deviations listed), `REFERENCE-CATALOGUE.md` as extended, `LIFTS.md`,
  `MANIFEST.md` with SHA-256 of every file, `SPOILERS.zip` clearly marked.
- Shot 1 password fixtures used by T16, shipped with the suite.

Package what you have at the end of every turn, so the work can be audited even if you stop.
