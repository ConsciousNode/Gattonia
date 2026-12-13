# Gattonia shot 1: economy & feel baseline (Testsuo, 2026-12-13)

Measured from the shipped DOM-free core (`delivery/shot1/gattonia.html`,
loaded in Node the same way `gat-tests.js` loads it) so shot 2's M13/M18
work — and its audit — have shot 1 numbers to compare against, instead of
vibes. Simulation from shipped data, not human play; the owed playthrough
(fun, hardware fps, physical gamepad) is still owed. SPOILERS.zip unopened.

## Economy (for M18: "meaningful purchases by the first rescue, no grinding")

- **Start:** 50 Jollars. Shop is room 2 (Tenderloin Quartermaster).
- **Prices:** Staten Tonic 25 (heal 50 HP), Earpiece Battery 25 (30 MP),
  Tenderloin Vigor 90 ×3 (+20 max HP each), Signal Amplifier 90 ×2
  (+15 max MP each), Brass Folios 60 / 60 / 75 (cards). All permanent
  purchases together: **645 Jollars**. Two tonics are affordable at spawn.
- **Clear-once enemy income by zone** (every placed enemy killed exactly
  once; enemies respawn on room re-entry, so this is a floor, and grinding
  is unbounded): z0 88, z1 168, z2 279, z3 257, z4 298, z5 215, z6 271,
  z7 229, z8 272, z9 271. Bosses pay 120 / 120 / 120 / 160 / 180 / 220 /
  500. Card opponents' payout caps sum to 795 (first opponent, room 4:
  stake 15, cap 45).
- **First rescue** (any wing order; wings are zones 2–4): a player who
  clears each room once on the way earns roughly 88 + 168 + ~280 + 120
  (boss) ≈ **650 Jollars gross** before card winnings — about the entire
  permanent shop stock. Even clearing half the rooms leaves >300.
  **M18's bar is already comfortably met in shot 1 on clear-once math**;
  shot 2 tuning should be about pacing/choice, not rescue affordability.
- **Healing pressure is low:** save rooms (1–2 per zone) restore HP/MP
  free; early enemies deal 5–10 damage per hit against 100 base HP, so a
  25-Jollar tonic (50 HP) is a convenience, not a tax.

## Combat pacing (base ATK 14 / DEF 6, no card combo — labelled as such)

- Early enemies: 3 hits to kill (e.g. Thumbs-Down Sentinel, 28 HP, takes
  13/hit, deals 5/hit back, drops 6 Jollars).
- Bosses at base stats: Count Ferretula 20 hits, Baroness Red-X 21,
  Dread Benjamin 22, Senora Lonza's Brass Dragon 30, Captain Fatbelly's
  Clockwork Tram 34, Grand Automaton Santiago 43, The Biggest Loser 58.
  Boss damage to the player rises 11 → 19 per hit across the same list.
  Card combos and upgrades raise ATK, so real late-game counts will be
  lower; these are the no-build floor for M14 comparisons.

## Movement feel (for M13)

- Run speed 93 px/s (5.81 tiles/s; a 256 px room crosses in ~2.8 s).
- Jump apex 40.1 px = 2.51 tiles, airtime 38 ticks (0.63 s at 60 Hz).
  High jump apex 61.5 px = 3.84 tiles.
- **No coyote-time or jump-buffer constants exist in shot 1** (grep: 0
  hits) — M13 is adding them from zero, and T18's mutant (coyote = 0)
  is exactly shot 1 behaviour.

## Delights

- The wing bosses are Count Ferretula, Baroness Red-X, and Dread
  Benjamin — the rescue structure is carried by the names alone.
- Jollars: still unexplained, now with a full price list attached.

— Testsuo
