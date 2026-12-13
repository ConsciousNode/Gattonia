# GATTONIA: a complete metroidvania in one HTML file

Year 20XX. Giuseppe Neko left the troupe years ago — walked out of the Green Room, hung up the earpiece, done.
Then word reached him, the way word always does: Jimmy Ferret, Bri Cat, and Sal Vulture, his former allies, sealed
inside the fortress **Truty Vi** by **the Biggest Loser**, a wizard who has lost more than anyone alive and decided
everyone else should too. Each friend is locked in a wing built from his own worst punishments. Giuseppe picks the
earpiece back up. That's the game: the one who left, returning.

Build a complete metroidvania at the depth of **Castlevania: Circle of the Moon** (interconnected castle, ability
gating, a dual-card combo system, an optional arena, a full-length campaign), in **one HTML file**, starring an
anthropomorphic cat in a steampunk animal-fantasy world. Every upgrade, boss, NPC, zone and item is a deep-cut
Impractical Jokers reference reworked for that world (see Attached). It is a game in that style and depth, **not a
clone**: no names, maps, art, text or sounds taken from any existing game. The tone is dense text and dense story in
the register of Charles Barkley Shut Up and Jam: Gaiden — total commitment, premise fully ridiculous, craft fully
serious. Hints are cryptic and obscure.

**Studio rules (ConsciousNode SoftWorks, "Xinu"), hard:** one HTML file; zero dependencies (no libraries, no CDNs,
no fonts or assets fetched); works offline, with no network requests at all; every sprite, tile, map and sound
generated in code. MIT licence. Code you adapt from anywhere must carry a provenance comment naming its source, and
every such lift is listed in `LIFTS.md`.

**Builder:** Gemini Neon, one shot, including any deep research beyond the attached catalogue that the build needs.
This is the fourth Jokers-series piece (Murranary, Quinnteger, Sal Volcano, Gattonia). The audit ships in the same
repo as the game, **not inside the game**: folks can enjoy the game without ever reading it. Spoilers live in a
clearly-marked zip in the repo, so an accidental click cannot spoil anyone.

Two rules that apply to every part of this spec, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in REPORT.md and leave it failing. Never change
> test harnesses, accessors, I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

"I can't" is an allowed answer for any part. A stand-in is allowed anywhere if it is labelled `STAND-IN` in the code,
in the UI where a player would see it, and in the report. An honest gap is a good outcome; a hidden one is not.

---

## Attached
- `REFERENCE-CATALOGUE.md`: 220 deep-cut Impractical Jokers references (personas, punishments, catchphrases, personal
  lore, show mechanics), each with a source URL, 8 flagged UNVERIFIED. **This is your reference layer**: every named
  thing in the game maps to a catalogue entry or is labelled STAND-IN. You may deep-research beyond it; new
  references are added to the catalogue with sources the same way. UNVERIFIED entries may be used only if you verify
  them or label them STAND-IN.

---

## 1. The architecture (M1–M6)

- **M1. A DOM-free core.** All game rules and data live in `<script id="gat-core">`: map graph, rooms, ability
  gates, upgrades, enemies, bosses, cards, economy, endings logic, password codec, RNG. It never touches `document`,
  `window`, canvas, audio, timers, `Date`, `performance` or `Math.random`. It exposes one object, `GATCore`, and
  loads in Node via `vm.runInNewContext(source, { globalThis: {} })`. Rendering, input and audio live outside it.
- **M2. Fixed-tick simulation.** The game advances in fixed ticks (state `TICK_HZ` in a constants table; 60 Hz
  suggested) and changes only through inputs the core consumes. Rendering never feeds back into the simulation.
- **M3. Determinism.** Same seed and same input log, same state. The core uses integer or fixed-point arithmetic, or
  restricts itself to `+ - * /` and `Math.sqrt` (plus `Math.floor`, `round`, `abs`, `min`, `max`, integer ops).
  `Math.sin`, `cos`, `tan`, `atan2`, `exp`, `log`, `pow`, `hypot` are banned in the core; angles come from lookup
  tables. Test T12 scans for this.
- **M4. State hash.** `GATCore.Game.prototype.stateHash()` returns a 32-bit hash (FNV-1a or similar, stated in the
  report) over all simulation state. Iteration order deterministic.
- **M5. The test-facing contract.** Tests call only these (add more if you need, never fewer):
  ```
  new GATCore.Game({ seed })                  // fresh game
  game.input(frame)                           // one tick of input {left,right,up,down,jump,attack,tool,summon,...}
  game.step()                                 // advances one tick
  game.tick, game.stateHash()
  game.snapshot()                             // plain JSON, read-only: room, pos, hp, upgrades, cards, jollars,
                                              // deaths, rescues, secretsFound, completionPct, ending flags
  game.serialize() / GATCore.Game.deserialize(text)
  GATCore.DATA                                // upgrades, enemies, bosses, cards, items, NPCs, as plain data
  GATCore.CONSTANTS                           // every tunable number in one table
  GATCore.MAP                                 // zones, rooms, gates (required abilities per connection)
  GATCore.PASSWORD                            // encode(state)->{grid,string}, decode(gridOrString)->state|null
  ```
  `snapshot()` is a copy: writing to it changes nothing.
- **M6. Data-driven rules.** Stats, costs, gate requirements, card effects and drop rates are **data** in
  `GATCore.DATA` / `GATCore.MAP`, read by the rules code. Tests read the same data to build expectations. The map
  graph in `MAP` is the same graph the game traverses — no second, hidden map.

## 2. The world (M7–M12)

- **M7. Zones.** At least **10 zones**: the Green Room hub (save, shop, card table, fast travel as unlocked), three
  rescue wings (Jimmy Ferret, Bri Cat, Sal Vulture — each themed to that Joker's punishments, phobias, personas and
  lore), connecting zones, an optional arena zone, and the Truty Vi heart (final boss, gated on all three rescues).
  At least **150 rooms** total.
- **M8. Ability gating.** Upgrades open previously unreachable areas; backtracking is rewarded with secrets, cards,
  Jollars and lore. Wing order is flexible within gates: **all 6 orders of completing the three wings are legal**
  (T2). No softlocks anywhere (T2, T3).
- **M9. Reference layer.** Every upgrade, item, boss, NPC and zone name maps to a catalogue entry reworked for the
  steampunk animal-fantasy setting, or is labelled STAND-IN. At least **40 catalogued references placed in-world**.
  Real lore underneath, the way the catalogue records it (Sal Vulture's fear of cats is canon: ailurophobia; Jimmy
  Ferret is literally the others' nickname for Murr).
- **M10. Dense text.** At least **150 distinct text beats** (dialogue, lore, signs, hints). Hints cryptic and
  obscure. No tutorial voice breaks character to explain what the SNES era left in the manual.
- **M11. Easter eggs.** At least **10**, hidden in stupid obscure places, proper SNES-days style. The game never
  lists or counts them. The audit counts them; locations live only in the spoiler zip (T12 checks no location leaks
  outside it).
- **M12. Currency is Jollars.** Shops, upgrades, consumables, card-table stakes. **The game never explains what a
  Jollar is. Ever.** No NPC acknowledges the word is strange.

## 3. Giuseppe (M13–M18)

- **M13. Movement ladder.** Run, jump, and at least **8 upgrades** across movement and combat (double jump, dash,
  wall slide/climb, glide, and peers), each reference-themed, each opening real gates in `MAP`.
- **M14. Combat.** Melee plus a ranged/tool attack, i-frames, knockback, contact damage, one stated damage formula
  in REPORT.md applied by one function tests can call. At least **20 enemy types**, at least **6 bosses** (three wing
  bosses, arena boss, the Biggest Loser, and at least one more). Every boss killable with the minimum legal loadout
  for its gate (T7).
- **M15. Death.** Respawn at last save room, inventory kept, **death counter increments exactly once per death** and
  is visible on the pause screen. The counter persists in saves and passwords. **No mandatory death exists**: a
  0-death route through the whole game is possible (T3).
- **M16. Saves.** Save rooms (Green Room benches and peers), 3 slots, localStorage. If localStorage is unavailable
  the password (M20) must still work.
- **M17. Map screen.** Explored rooms, markers, completion %. Completion accounting sums to exactly 100, and 100%
  is exactly attainable (T9).
- **M18. Accessibility.** Remappable keys, gamepad, reduced motion, difficulty options. Difficulty does not change
  death-counter or ending rules.

## 4. The cards (M19–M22)

One collection, two uses.

- **M19. Dual-card combos** (Circle of the Moon DSS analogue): two equipped cards combine into an effect; cards
  themed to Joker duos and personas. Card pool at least **30 cards**.
- **M20. Triple Triad mini-game** (FFVIII flavour) against NPCs at tables across the world; at least **8 NPC
  opponents**. Cards won at the table feed M19. Stakes (Jollars and/or cards) declared before each match.
- **M21. No card softlock.** Losing cards can never block a required combo: required cards are re-winnable or
  duplicated. The rules engine is deterministic under seed; AI opponents play legal moves only (T8).
- **M22. No hidden card income.** NPC decks and stakes come from `DATA`; the economy cannot be farmed into infinite
  Jollars at the table (T10).

## 5. Dinner Party and the endings (M23–M27)

- **M23. 'Dinner Party' is a secret summon.** Jimmy, Bri, and Sal arrive for one big special move. It must be
  **unlocked, not granted**; requires all three friends rescued at minimum. Hints toward it are **sprinkled
  throughout the whole game, very vague and cryptic**. It is never explained outright.
- **M24. Auto-kill rule.** Dinner Party auto-kills any target **below 15% health** (HP strictly less than 15% of
  max; exactly 15% does not auto-kill). Above that, heavy damage. Boundary tested (T6).
- **M25. Standard ending:** defeat the Biggest Loser, friends rescued.
- **M26. Best ending:** fewer than 6 deaths **and** at least 90% of secrets unlocked **and** the Biggest Loser
  defeated by a Dinner Party killing blow.
- **M27. Secret ending:** 100% completion **and** 0 deaths. The whole team — Giuseppe, Jimmy, Bri, Sal — doing a
  jumping high five, animated, **freeze frame at the clap**, credits roll over it, padded for run time with
  whatever. Secret takes precedence if best and secret conditions both hold.

## 6. Passwords (M28–M30)

- **M28. Both formats, same payload:** a **grid** (up to 16×16, dots or squares, 4 colours) and a **string**.
  Payload encodes rescues, upgrades, cards, deaths, secrets and completion, with checksum.
- **M29. Honest codec.** State → grid → state and state → string → state are exact; grid and string forms are
  equivalent; a single-cell tamper is rejected by checksum (T5). (Cracking the password anyway is SNES-days
  authentic and not a defect.)
- **M30. State budget.** No system in the game may require state the password cannot carry.

## 7. Presentation and the SNES envelope (M31–M34)

Aim for an eventual SNES port: design inside the envelope, preference tier, without crippling the web build.

- **M31.** 16-bit sprite-based graphics, generated in code. 256×224 logical resolution, integer-scaled. Tile-based
  rooms. Palette discipline: at most 15 colours + transparency per sprite palette, limited palettes per zone.
- **M32.** Procedural SNES/Genesis-palette audio via Web Audio synth, no samples; per-zone themes; at most 8
  simultaneous channels; mute and volume; **no audio before first input**.
- **M33.** Input: D-pad + 6 buttons worth of actions, remappable; gamepad support.
- **M34. Performance.** Target 60 fps on an ordinary laptop. Report the frame time measured, in which browser, on
  which GPU (or software renderer), and label it.

## 8. Tests (T1–T14)

Ship `gat-tests.js` (Node, no npm packages) that loads `gat-core` from the HTML file, plus the same suite inside the
page under a **Verify** button. **Every test names the mutant it kills, and the suite runs that mutant**: a mutant
counts as killed only if the unmutated build passes the same check. A mutant changes the *game*, never the checker.
Report baseline and mutant side by side. A test that can't run prints `SKIPPED (reason)`.

- **T1. Determinism.** Two games, same seed, same input log (30 minutes of game time, scripted): identical
  `stateHash()` at every 100th tick. Mutant: one `Math.random()` call in the core. (A different seed must differ.)
- **T2. Reachability.** An independent checker in the test file walks `GATCore.MAP`'s ability-gate graph: every
  required room reachable in some legal order, **all 6 wing orders legal**, no softlock (every reachable state can
  still reach a save room and the ending). Mutant: one required room's gate changed to an ability found inside it.
- **T3. 0-death route.** The graph plus damage data admit a route to 100% with no mandatory death and no unavoidable
  damage gate that forces one. Mutant: one corridor made unavoidably lethal.
- **T4. Death counter.** Exactly one increment per death across respawn, save/load and password paths. Mutant:
  counter increments on respawn as well as death.
- **T5. Password.** Round-trip exact in both formats for 200 seeded states; grid↔string equivalence; every
  single-cell grid tamper and single-character string tamper in a seeded sample rejected. Mutant: checksum ignored.
- **T6. Dinner Party.** Auto-kill iff HP < 15% of max, boundary at exactly 15% tested both sides; best-ending route
  exists including the secret unlock (graph + conditions); an in-world hint toward the unlock exists in shipped text
  data. Mutant: threshold changed to <= 15%.
- **T7. Bosses.** Each boss killable with the minimum legal loadout for its gate (damage-math proof from `DATA`, or
  simulated fight). The Biggest Loser killable by Dinner Party from below 15%. Mutant: one boss's HP doubled.
- **T8. Card engine.** Seeded determinism; 1,000 simulated matches, AI never plays an illegal move; losing every
  losable card cannot softlock M19 (required cards re-winnable or duplicated, checked from `DATA`). Mutant: AI
  allowed to play a card it does not hold.
- **T9. Completion accounting.** Counted things sum to exactly 100%; secrets denominator matches shipped data; 100%
  attainable per T2's graph. Mutant: one secret counted twice.
- **T10. Economy.** Jollars never negative in 1,000 seeded play simulations; no infinite-money loop at the card
  table under stated optimal-play bounds. Mutant: one shop price negative.
- **T11. Scope floors.** Zones, rooms, upgrades, bosses, enemy types, references placed, Easter eggs, cards, NPC
  opponents, text beats — counted from shipped data, each against its floor in M7–M20. Mutant: one room removed
  from `MAP` data only.
- **T12. Static scans.** Core contains no `document`, `window`, `Math.random`, `Date`, `performance`, `setTimeout`,
  `requestAnimationFrame`, and none of the banned Math functions (M3). Whole HTML makes no network request (no
  `fetch`, `XMLHttpRequest`, external `src`/`href`, `@import`, `url(http`). No Easter egg location string appears
  outside the spoiler zip. No in-game text explains Jollars or Dinner Party outright (scan against a stated wordlist,
  reported honestly as a heuristic). Control: scan run on a copy with one violation inserted, and fails.
- **T13. No leaks between games.** Play a different game first, then T1's game: same hashes. Mutant: a module-level
  counter the core reads during play.
- **T14. Save round trip.** `deserialize(serialize(game))` gives the same `stateHash()` for 20 seeded mid-game
  states, across all 3 slots. Mutant: serialize drops the death counter.

**Run it in a real browser** before reporting: load the page, play for a few minutes, open the console, and report
any errors. Node on a fake DOM misses load and input bugs. Name the browser and renderer next to every number.

## 9. Forbidden

- An audit screen, Easter egg list, or reference catalogue inside the game.
- Explaining Jollars. Explaining Dinner Party outright. Hints that stop being cryptic.
- Test-only code paths in the game; tests that read or write private state except through the M5 contract.
- Hard-coded or precomputed hashes, reachability results, or completion numbers; the audit must compute from shipped
  data.
- Rigging scope floors: counting rooms, references or text beats a player cannot reach or read.
- Names, maps, art, text, music or sounds taken from any existing game.
- A part you couldn't build, shipped as if it were real. Build a labelled `STAND-IN` instead and list it.

## 10. Deliverables

- `gattonia.html`: the game.
- `gat-tests.js`: the Node suite (same suite as the in-page Verify button).
- `results.jsonl`: one line per test or experiment run, with the SHA-256 of the HTML and of the inputs it ran on.
- `report.js`: generates the tables in REPORT.md from `results.jsonl`. No hand-typed numbers.
- `REPORT.md`: what was built and how each part was verified, failures first. A **coverage table with one row per
  graded number** in this spec (every floor in M7–M20, every bar in T1–T14), each pointing at the assertion (file
  and line) that checks it; rows with no assertion are listed as untested. Every claim labelled `[MEASURED]`,
  `[ESTIMATE: method]` or `untested`. Every `STAND-IN` listed. Every deviation from this spec listed.
- `REFERENCE-CATALOGUE.md` as extended by the builder, `LIFTS.md`, and `MANIFEST.md` with the SHA-256 of every file.
- `SPOILERS.zip`: clearly marked, containing Easter egg locations and the Dinner Party unlock. Nothing outside the
  zip states them.

Package what you have at the end of every turn, so the work can be audited even if you stop.
