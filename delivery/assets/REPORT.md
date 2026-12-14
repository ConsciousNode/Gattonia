# GATTONIA Visual Asset Pass — Report

## 1. Failures, Honest Gaps & Caveats (Failures First)

- **Automated Asset Verification (`check-assets.js --mutant`):** 0 failures. Baseline `PASS`, shortened-row mutant `KILLED` (`[MEASURED]`).
- **Interactive Human Checkpoint:** This delivery ran one-shot without a mid-run human approval pause after the style anchor; per spec Section 2, the style rules are stated explicitly below and held uniformly across all assets, and a rendered contact sheet (`giuseppe.idle`, 4-hero high-five, `zone0` tileset, all 7 bosses, `GATTONIA` logo, cards, and enemies) was visually inspected before packaging.
- **Human Subjective Playtest & In-Game Integration:** These assets have not yet been imported into `gattonia.html` (per spec: *assets only — no game code*). In-game rendering inside the playable build remains `untested` until the v2 game thread imports `gattonia-assets.json`.
- **Catalogue Caveat (`IJ-040`):** Card `card.foil_goldfish` (`Tin-Foil Goldfish`) corresponds to Shot 2's `IJ-040` (Frozen Goldfish), which `REFERENCE-CATALOGUE.md` flags as `UNVERIFIED`. Included to preserve 1-to-1 parity with Shot 2's 36-card roster.
- **STAND-IN Items:** None. Every manifest entry (21 hero sprites, 35 boss sprites across 7 bosses, 110 enemy sprites across 22 families, 10 zone tilesets × 11 tiles, 20 parallax backgrounds, 10 animated env elements, 36 card faces + back + felt, and 14 UI sprites) is generated directly in `gattonia-assets.json`.

## 2. Style Anchor & Rules Held Across the Batch

Anchor pair: **`giuseppe.idle`** (16×24, 4f) + **`zone0`** tileset (Green Room Sanctum, 11 tiles × 16×16).

1. **Hard 1px Dark Outline:** Every foreground character, boss, enemy, prop, card, and UI icon uses palette index `1` as a crisp 1px dark silhouette ink — zero anti-aliasing, zero feathered edges, readable at 1× on the 256×224 logical screen.
2. **3-Step Shading Ramp:** Primary surfaces use a consistent shadow / base / highlight triplet (top-left light source) plus selective specular white (`e`) for eyes, metallic glints, and hurt-frame flashes.
3. **SNES Palette Envelope:** Every palette has entry `0 = "#00000000"` (transparent) and ≤ 15 total entries (indices `1`–`9`, `a`–`e`, max 14 opaque colors ≤ 15 colors + transparency), avoiding any ambiguity around `'0'` vs `'.'` or `'f'`.
4. **Facing & Composition:** All characters, bosses, and enemies face **right** (engine flips left). All four `*.highfive` animations align vertically so `giuseppe`, `jimmy`, `bri`, and `sal` compose side by side in the secret ending freeze-frame clap.
5. **Distinct Rescue Wings:** Zone 2 (`zone2`, Jimmy Ferret's Ferret Spire: purple/copper, pipe organs, miniature HO viaduct arches, skydiving ribbons), Zone 3 (`zone3`, Bri Cat's Arachnid Gallery: crimson/brick, Red-X painted canvases, tarantula webs), and Zone 4 (`zone4`, Sal Vulture's Haunted Cornfield & Bingo Crypt: olive/harvest gold, corn stalks, tombstones with glowing cat eyes, full moon) are visually distinct in palette, tiles, props, and parallax.

## 3. Verification Output (`check-assets.js --mutant`) `[MEASURED]`

```text
PASS: /working_dir/c_1de36e8c78968c43/artifacts/file_generation/ttl=63d/output/gattonia-assets.json — palettes=45, sprites=228 (476 frames), tilesets=10 (110 tiles), backgrounds=20
MUTANT KILLED: shortened row rejected as expected -> sprite:giuseppe.idle[0] row 0: expected length 16, got 15
```

## 4. Boss & Enemy Identity Mapping (Shot 2 Parity)

| Asset Prefix | Shot 2 ID (`gattonia.html`) | Name | Ref ID | Size |
| --- | --- | --- | --- | --- |
| `boss.ferretula.*` | `count_ferretula` | Count Ferretula (Wing 1 — Jimmy) | IJ-012 | 32×32 |
| `boss.baroness-red-x.*` | `baroness_red_x` | Baroness Red-X (Wing 2 — Bri) | IJ-022 | 32×32 |
| `boss.dread-benjamin.*` | `dread_benjamin` | Dread Benjamin (Wing 3 — Sal) | IJ-031 | 32×32 |
| `boss.senora-lonza.*` | `senora_lonza` | Senora Lonza's Brass Dragon | IJ-053 | 32×32 |
| `boss.captain-tram.*` | `captain_tram` | Captain Fatbelly's Clockwork Tram | IJ-048 | 32×32 |
| `boss.grand-santiago.*` | `grand_santiago` | Grand Automaton Santiago | IJ-052 | 32×32 |
| `boss.biggest-loser.*` | `biggest_loser` | The Biggest Loser | IJ-007 | 40×48 |

## 5. Visual References Placed (Catalogue & Shot 2 IDs)

| Ref ID | Subject | Placed In |
| --- | --- | --- |
| IJ-003 | Jimmy Ferret (Murr) & Ferret Spire | `jimmy.*`, `zone2` tiles/backgrounds |
| IJ-004 | Bri Cat (Q) | `bri.*` (flat cap, scruffy beard, navy jacket, red bandana) |
| IJ-005 / IJ-105 | Sal Vulture & oversized pinstripe suit | `sal.*` |
| IJ-006 / IJ-007 | Heart of Truty Vi & The Biggest Loser | `zone9`, `boss.biggest-loser.*` (cracked thumbs-down crown), `enemy.loser_acolyte.*` |
| IJ-008 | Green Room Sanctum & brass earpiece | `zone0`, `giuseppe.*` earpiece, `card.earpiece_coil` |
| IJ-009 | Staten Island Ferry & Viaduct | `zone1`, `enemy.ferry_warden.*` |
| IJ-011 | Skydiving Ferret ribbons | `env.zone2`, `zone2.near`, `card.sky_ferret` |
| IJ-012 | Count Ferretula & gospel choir pipes | `boss.ferretula.*`, `zone2` organ pipes, `card.ferretula` |
| IJ-014 | Brass Centaur | `enemy.brass_centaur.*` |
| IJ-015 | Q's Hair Wig / Silver-Wig Specter | `enemy.wig_specter.*`, `card.q_wig` |
| IJ-016 | Clockwork Shark | `enemy.clock_shark.*` |
| IJ-017 | Subway Awakener / Damned Film Reel | `enemy.subway_awakener.*`, `card.damned_reel` |
| IJ-018 | HellCopter Drone | `enemy.hellcopter.*` |
| IJ-019 | Dr. Contacessa Automaton | `enemy.doc_automaton.*` |
| IJ-020 | Yanni's Lute | `card.yanni_lute` |
| IJ-021 | Clockwork Tarantula & Arachnid Gallery | `zone3`, `env.zone3`, `enemy.clock_tarantula.*` |
| IJ-022 | Baroness Red-X & Red-X painted canvases | `boss.baroness-red-x.*`, `zone3` decoration1/near, `card.baroness_x`, `card.red_x_brush` |
| IJ-023 | Puppet Carriage | `enemy.puppet_carriage.*` |
| IJ-025 | Tethered Mime & chain | `enemy.tethered_mime.*`, `card.mime_chain` |
| IJ-026 | Three-Cat Crest | `card.three_cat` |
| IJ-027 | Tony Gunk | `card.tony_gunk` |
| IJ-028 | Tell 'Em Steve-Dave Mic | `card.steve_dave` |
| IJ-030 | Bite-Suit Hound | `enemy.bitesuit_hound.*` |
| IJ-031 | Benjamin Cat Suit / Dread Benjamin | `boss.dread-benjamin.*`, `card.benjamin_cat`, `zone4` cat-eye tombstone |
| IJ-032 | Haunted Cornfield & Corn-Stalker Scarecrow | `zone4`, `env.zone4`, `enemy.corn_stalker.*` |
| IJ-033 | Bingo Caller Automaton & Bingo Cage | `enemy.bingo_caller.*`, `card.bingo_cage` |
| IJ-034 | Flatfoot the Pirate | `card.flatfoot` |
| IJ-035 | Prince Herb (crown & pierced gold stud) | `card.prince_herb`, `sal.*` ear stud |
| IJ-036 | Ja'Crispy | `card.jacrispy` |
| IJ-037 | Tanka Jahari (whole pizza) | `card.tanka_jahari` |
| IJ-038 | Dr. Shrimp Puerto Rico | `card.dr_shrimp` |
| IJ-039 | Bog Automaton & Bog Lantern | `enemy.bog_automaton.*`, `card.bog_lantern` |
| IJ-040 | Frozen Goldfish (UNVERIFIED in catalogue) | `card.foil_goldfish` |
| IJ-041 | Oath of Unforgiveness | `card.oath_unforgive` |
| IJ-042 | Twin-Thigh Sigil | `card.thigh_sigil` |
| IJ-044 | Butterfly Automaton | `enemy.butterfly_mech.*` |
| IJ-045 | Stadium Chime | `card.stadium_chime` |
| IJ-046 | Phantom Larry megaphone | `card.phantom_larry` |
| IJ-047 | Scoopski Kitchens, Boiler Imp & Ladle | `zone6`, `env.zone6`, `enemy.scoop_boiler.*`, `card.scoopski_ladle` |
| IJ-048 | Captain Fatbelly & Roosevelt Island Clockwork Tram | `boss.captain-tram.*`, `card.captain_fb` |
| IJ-049 | Harnessed Genie & Brass Lamp | `enemy.harnessed_genie.*`, `card.brass_lamp` |
| IJ-050 | Clockwork Hounds Biscotti & Cannoli | `card.biscotti`, `card.cannoli` |
| IJ-051 | Cranjis McBasketball & Name-Game Archives | `zone5`, `env.zone5`, `card.cranjis` |
| IJ-052 | Grand Automaton Santiago | `boss.grand-santiago.*`, `card.santiago` |
| IJ-053 | Senora Lonza's Brass Dragon | `boss.senora-lonza.*`, `card.senora_lonza` |
| IJ-055 | The Misery Arena & Misery Gauge | `zone8`, `env.zone8`, `card.misery_gauge` |
| IJ-056 | Wheel of Doom Spire & Doom Wheel | `zone7`, `env.zone7`, `enemy.doom_wheel.*` |
| IJ-058 | Thumbs-Down Sentinel | `enemy.thumbs_sentinel.*` |
| IJ-059 | Time Thug | `enemy.time_thug.*` |
| IJ-060 | Agent Randy Beans | `card.randy_beans` |
| IJ-061 | Count Ravioli | `card.count_ravioli` |
| IJ-063 | Turtle-Back Automaton | `enemy.turtle_bot.*` |

## 6. Per-Asset Table (228 Sprites / 476 Frames, 10 Tilesets / 110 Tiles, 20 Backgrounds)

### Sprites

| Asset Name | Size | Frames | Palette | Colors Used (of Palette Opaque) |
| --- | --- | --- | --- | --- |
| `giuseppe.idle` | 16×24 | 4 | `giuseppe` | 14 / 14 |
| `giuseppe.run` | 16×24 | 6 | `giuseppe` | 14 / 14 |
| `giuseppe.jump` | 16×24 | 2 | `giuseppe` | 14 / 14 |
| `giuseppe.fall` | 16×24 | 2 | `giuseppe` | 13 / 14 |
| `giuseppe.attack` | 16×24 | 4 | `giuseppe` | 14 / 14 |
| `giuseppe.hurt` | 16×24 | 2 | `giuseppe` | 13 / 14 |
| `giuseppe.summon` | 16×24 | 4 | `giuseppe` | 14 / 14 |
| `giuseppe.death` | 16×24 | 4 | `giuseppe` | 13 / 14 |
| `giuseppe.highfive` | 16×24 | 3 | `giuseppe` | 14 / 14 |
| `jimmy.captive` | 14×22 | 2 | `jimmy` | 13 / 14 |
| `jimmy.rescued` | 14×22 | 4 | `jimmy` | 13 / 14 |
| `jimmy.summon` | 14×22 | 4 | `jimmy` | 13 / 14 |
| `jimmy.highfive` | 14×22 | 3 | `jimmy` | 13 / 14 |
| `bri.captive` | 16×24 | 2 | `bri` | 10 / 14 |
| `bri.rescued` | 16×24 | 4 | `bri` | 12 / 14 |
| `bri.summon` | 16×24 | 4 | `bri` | 12 / 14 |
| `bri.highfive` | 16×24 | 3 | `bri` | 12 / 14 |
| `sal.captive` | 18×24 | 2 | `sal` | 12 / 14 |
| `sal.rescued` | 18×24 | 4 | `sal` | 12 / 14 |
| `sal.summon` | 18×24 | 4 | `sal` | 13 / 14 |
| `sal.highfive` | 18×24 | 3 | `sal` | 12 / 14 |
| `boss.ferretula.idle` | 32×32 | 2 | `boss.ferretula` | 13 / 14 |
| `boss.ferretula.telegraph` | 32×32 | 2 | `boss.ferretula` | 12 / 14 |
| `boss.ferretula.attack` | 32×32 | 3 | `boss.ferretula` | 13 / 14 |
| `boss.ferretula.hurt` | 32×32 | 2 | `boss.ferretula` | 13 / 14 |
| `boss.ferretula.defeat` | 32×32 | 4 | `boss.ferretula` | 13 / 14 |
| `boss.baroness-red-x.idle` | 32×32 | 2 | `boss.baroness-red-x` | 10 / 14 |
| `boss.baroness-red-x.telegraph` | 32×32 | 2 | `boss.baroness-red-x` | 10 / 14 |
| `boss.baroness-red-x.attack` | 32×32 | 3 | `boss.baroness-red-x` | 9 / 14 |
| `boss.baroness-red-x.hurt` | 32×32 | 2 | `boss.baroness-red-x` | 10 / 14 |
| `boss.baroness-red-x.defeat` | 32×32 | 4 | `boss.baroness-red-x` | 11 / 14 |
| `boss.dread-benjamin.idle` | 32×32 | 2 | `boss.dread-benjamin` | 9 / 14 |
| `boss.dread-benjamin.telegraph` | 32×32 | 2 | `boss.dread-benjamin` | 10 / 14 |
| `boss.dread-benjamin.attack` | 32×32 | 3 | `boss.dread-benjamin` | 9 / 14 |
| `boss.dread-benjamin.hurt` | 32×32 | 2 | `boss.dread-benjamin` | 9 / 14 |
| `boss.dread-benjamin.defeat` | 32×32 | 4 | `boss.dread-benjamin` | 10 / 14 |
| `boss.senora-lonza.idle` | 32×32 | 2 | `boss.senora-lonza` | 8 / 14 |
| `boss.senora-lonza.telegraph` | 32×32 | 2 | `boss.senora-lonza` | 9 / 14 |
| `boss.senora-lonza.attack` | 32×32 | 3 | `boss.senora-lonza` | 9 / 14 |
| `boss.senora-lonza.hurt` | 32×32 | 2 | `boss.senora-lonza` | 8 / 14 |
| `boss.senora-lonza.defeat` | 32×32 | 4 | `boss.senora-lonza` | 9 / 14 |
| `boss.captain-tram.idle` | 32×32 | 2 | `boss.captain-tram` | 9 / 14 |
| `boss.captain-tram.telegraph` | 32×32 | 2 | `boss.captain-tram` | 10 / 14 |
| `boss.captain-tram.attack` | 32×32 | 3 | `boss.captain-tram` | 10 / 14 |
| `boss.captain-tram.hurt` | 32×32 | 2 | `boss.captain-tram` | 9 / 14 |
| `boss.captain-tram.defeat` | 32×32 | 4 | `boss.captain-tram` | 10 / 14 |
| `boss.grand-santiago.idle` | 32×32 | 2 | `boss.grand-santiago` | 9 / 14 |
| `boss.grand-santiago.telegraph` | 32×32 | 2 | `boss.grand-santiago` | 8 / 14 |
| `boss.grand-santiago.attack` | 32×32 | 3 | `boss.grand-santiago` | 9 / 14 |
| `boss.grand-santiago.hurt` | 32×32 | 2 | `boss.grand-santiago` | 9 / 14 |
| `boss.grand-santiago.defeat` | 32×32 | 4 | `boss.grand-santiago` | 9 / 14 |
| `boss.biggest-loser.idle` | 40×48 | 2 | `boss.biggest-loser` | 10 / 14 |
| `boss.biggest-loser.telegraph` | 40×48 | 2 | `boss.biggest-loser` | 11 / 14 |
| `boss.biggest-loser.attack` | 40×48 | 3 | `boss.biggest-loser` | 11 / 14 |
| `boss.biggest-loser.hurt` | 40×48 | 2 | `boss.biggest-loser` | 10 / 14 |
| `boss.biggest-loser.defeat` | 40×48 | 4 | `boss.biggest-loser` | 11 / 14 |
| `enemy.thumbs_sentinel.idle` | 16×16 | 2 | `enemy.thumbs_sentinel` | 6 / 14 |
| `enemy.thumbs_sentinel.move` | 16×16 | 2 | `enemy.thumbs_sentinel` | 6 / 14 |
| `enemy.thumbs_sentinel.attack` | 16×16 | 2 | `enemy.thumbs_sentinel` | 6 / 14 |
| `enemy.thumbs_sentinel.hurt` | 16×16 | 1 | `enemy.thumbs_sentinel` | 2 / 14 |
| `enemy.thumbs_sentinel.death` | 16×16 | 3 | `enemy.thumbs_sentinel` | 4 / 14 |
| `enemy.brass_centaur.idle` | 16×16 | 2 | `enemy.brass_centaur` | 6 / 14 |
| `enemy.brass_centaur.move` | 16×16 | 2 | `enemy.brass_centaur` | 6 / 14 |
| `enemy.brass_centaur.attack` | 16×16 | 2 | `enemy.brass_centaur` | 6 / 14 |
| `enemy.brass_centaur.hurt` | 16×16 | 1 | `enemy.brass_centaur` | 2 / 14 |
| `enemy.brass_centaur.death` | 16×16 | 3 | `enemy.brass_centaur` | 4 / 14 |
| `enemy.wig_specter.idle` | 16×16 | 2 | `enemy.wig_specter` | 6 / 14 |
| `enemy.wig_specter.move` | 16×16 | 2 | `enemy.wig_specter` | 6 / 14 |
| `enemy.wig_specter.attack` | 16×16 | 2 | `enemy.wig_specter` | 7 / 14 |
| `enemy.wig_specter.hurt` | 16×16 | 1 | `enemy.wig_specter` | 2 / 14 |
| `enemy.wig_specter.death` | 16×16 | 3 | `enemy.wig_specter` | 4 / 14 |
| `enemy.clock_shark.idle` | 16×16 | 2 | `enemy.clock_shark` | 7 / 14 |
| `enemy.clock_shark.move` | 16×16 | 2 | `enemy.clock_shark` | 7 / 14 |
| `enemy.clock_shark.attack` | 16×16 | 2 | `enemy.clock_shark` | 7 / 14 |
| `enemy.clock_shark.hurt` | 16×16 | 1 | `enemy.clock_shark` | 2 / 14 |
| `enemy.clock_shark.death` | 16×16 | 3 | `enemy.clock_shark` | 4 / 14 |
| `enemy.subway_awakener.idle` | 16×16 | 2 | `enemy.subway_awakener` | 6 / 14 |
| `enemy.subway_awakener.move` | 16×16 | 2 | `enemy.subway_awakener` | 6 / 14 |
| `enemy.subway_awakener.attack` | 16×16 | 2 | `enemy.subway_awakener` | 6 / 14 |
| `enemy.subway_awakener.hurt` | 16×16 | 1 | `enemy.subway_awakener` | 2 / 14 |
| `enemy.subway_awakener.death` | 16×16 | 3 | `enemy.subway_awakener` | 4 / 14 |
| `enemy.hellcopter.idle` | 16×16 | 2 | `enemy.hellcopter` | 6 / 14 |
| `enemy.hellcopter.move` | 16×16 | 2 | `enemy.hellcopter` | 6 / 14 |
| `enemy.hellcopter.attack` | 16×16 | 2 | `enemy.hellcopter` | 6 / 14 |
| `enemy.hellcopter.hurt` | 16×16 | 1 | `enemy.hellcopter` | 2 / 14 |
| `enemy.hellcopter.death` | 16×16 | 3 | `enemy.hellcopter` | 4 / 14 |
| `enemy.doc_automaton.idle` | 16×16 | 2 | `enemy.doc_automaton` | 7 / 14 |
| `enemy.doc_automaton.move` | 16×16 | 2 | `enemy.doc_automaton` | 7 / 14 |
| `enemy.doc_automaton.attack` | 16×16 | 2 | `enemy.doc_automaton` | 7 / 14 |
| `enemy.doc_automaton.hurt` | 16×16 | 1 | `enemy.doc_automaton` | 2 / 14 |
| `enemy.doc_automaton.death` | 16×16 | 3 | `enemy.doc_automaton` | 4 / 14 |
| `enemy.clock_tarantula.idle` | 16×16 | 2 | `enemy.clock_tarantula` | 5 / 14 |
| `enemy.clock_tarantula.move` | 16×16 | 2 | `enemy.clock_tarantula` | 5 / 14 |
| `enemy.clock_tarantula.attack` | 16×16 | 2 | `enemy.clock_tarantula` | 6 / 14 |
| `enemy.clock_tarantula.hurt` | 16×16 | 1 | `enemy.clock_tarantula` | 2 / 14 |
| `enemy.clock_tarantula.death` | 16×16 | 3 | `enemy.clock_tarantula` | 4 / 14 |
| `enemy.puppet_carriage.idle` | 16×16 | 2 | `enemy.puppet_carriage` | 7 / 14 |
| `enemy.puppet_carriage.move` | 16×16 | 2 | `enemy.puppet_carriage` | 7 / 14 |
| `enemy.puppet_carriage.attack` | 16×16 | 2 | `enemy.puppet_carriage` | 7 / 14 |
| `enemy.puppet_carriage.hurt` | 16×16 | 1 | `enemy.puppet_carriage` | 2 / 14 |
| `enemy.puppet_carriage.death` | 16×16 | 3 | `enemy.puppet_carriage` | 4 / 14 |
| `enemy.tethered_mime.idle` | 16×16 | 2 | `enemy.tethered_mime` | 5 / 14 |
| `enemy.tethered_mime.move` | 16×16 | 2 | `enemy.tethered_mime` | 5 / 14 |
| `enemy.tethered_mime.attack` | 16×16 | 2 | `enemy.tethered_mime` | 5 / 14 |
| `enemy.tethered_mime.hurt` | 16×16 | 1 | `enemy.tethered_mime` | 2 / 14 |
| `enemy.tethered_mime.death` | 16×16 | 3 | `enemy.tethered_mime` | 4 / 14 |
| `enemy.bitesuit_hound.idle` | 16×16 | 2 | `enemy.bitesuit_hound` | 6 / 14 |
| `enemy.bitesuit_hound.move` | 16×16 | 2 | `enemy.bitesuit_hound` | 6 / 14 |
| `enemy.bitesuit_hound.attack` | 16×16 | 2 | `enemy.bitesuit_hound` | 7 / 14 |
| `enemy.bitesuit_hound.hurt` | 16×16 | 1 | `enemy.bitesuit_hound` | 2 / 14 |
| `enemy.bitesuit_hound.death` | 16×16 | 3 | `enemy.bitesuit_hound` | 4 / 14 |
| `enemy.corn_stalker.idle` | 16×16 | 2 | `enemy.corn_stalker` | 7 / 14 |
| `enemy.corn_stalker.move` | 16×16 | 2 | `enemy.corn_stalker` | 7 / 14 |
| `enemy.corn_stalker.attack` | 16×16 | 2 | `enemy.corn_stalker` | 8 / 14 |
| `enemy.corn_stalker.hurt` | 16×16 | 1 | `enemy.corn_stalker` | 2 / 14 |
| `enemy.corn_stalker.death` | 16×16 | 3 | `enemy.corn_stalker` | 4 / 14 |
| `enemy.bingo_caller.idle` | 16×16 | 2 | `enemy.bingo_caller` | 7 / 14 |
| `enemy.bingo_caller.move` | 16×16 | 2 | `enemy.bingo_caller` | 7 / 14 |
| `enemy.bingo_caller.attack` | 16×16 | 2 | `enemy.bingo_caller` | 7 / 14 |
| `enemy.bingo_caller.hurt` | 16×16 | 1 | `enemy.bingo_caller` | 2 / 14 |
| `enemy.bingo_caller.death` | 16×16 | 3 | `enemy.bingo_caller` | 4 / 14 |
| `enemy.bog_automaton.idle` | 16×16 | 2 | `enemy.bog_automaton` | 6 / 14 |
| `enemy.bog_automaton.move` | 16×16 | 2 | `enemy.bog_automaton` | 6 / 14 |
| `enemy.bog_automaton.attack` | 16×16 | 2 | `enemy.bog_automaton` | 5 / 14 |
| `enemy.bog_automaton.hurt` | 16×16 | 1 | `enemy.bog_automaton` | 2 / 14 |
| `enemy.bog_automaton.death` | 16×16 | 3 | `enemy.bog_automaton` | 4 / 14 |
| `enemy.butterfly_mech.idle` | 16×16 | 2 | `enemy.butterfly_mech` | 6 / 14 |
| `enemy.butterfly_mech.move` | 16×16 | 2 | `enemy.butterfly_mech` | 6 / 14 |
| `enemy.butterfly_mech.attack` | 16×16 | 2 | `enemy.butterfly_mech` | 7 / 14 |
| `enemy.butterfly_mech.hurt` | 16×16 | 1 | `enemy.butterfly_mech` | 2 / 14 |
| `enemy.butterfly_mech.death` | 16×16 | 3 | `enemy.butterfly_mech` | 4 / 14 |
| `enemy.harnessed_genie.idle` | 16×16 | 2 | `enemy.harnessed_genie` | 6 / 14 |
| `enemy.harnessed_genie.move` | 16×16 | 2 | `enemy.harnessed_genie` | 6 / 14 |
| `enemy.harnessed_genie.attack` | 16×16 | 2 | `enemy.harnessed_genie` | 7 / 14 |
| `enemy.harnessed_genie.hurt` | 16×16 | 1 | `enemy.harnessed_genie` | 2 / 14 |
| `enemy.harnessed_genie.death` | 16×16 | 3 | `enemy.harnessed_genie` | 4 / 14 |
| `enemy.doom_wheel.idle` | 16×16 | 2 | `enemy.doom_wheel` | 7 / 14 |
| `enemy.doom_wheel.move` | 16×16 | 2 | `enemy.doom_wheel` | 7 / 14 |
| `enemy.doom_wheel.attack` | 16×16 | 2 | `enemy.doom_wheel` | 7 / 14 |
| `enemy.doom_wheel.hurt` | 16×16 | 1 | `enemy.doom_wheel` | 2 / 14 |
| `enemy.doom_wheel.death` | 16×16 | 3 | `enemy.doom_wheel` | 4 / 14 |
| `enemy.time_thug.idle` | 16×16 | 2 | `enemy.time_thug` | 6 / 14 |
| `enemy.time_thug.move` | 16×16 | 2 | `enemy.time_thug` | 6 / 14 |
| `enemy.time_thug.attack` | 16×16 | 2 | `enemy.time_thug` | 7 / 14 |
| `enemy.time_thug.hurt` | 16×16 | 1 | `enemy.time_thug` | 2 / 14 |
| `enemy.time_thug.death` | 16×16 | 3 | `enemy.time_thug` | 4 / 14 |
| `enemy.turtle_bot.idle` | 16×16 | 2 | `enemy.turtle_bot` | 7 / 14 |
| `enemy.turtle_bot.move` | 16×16 | 2 | `enemy.turtle_bot` | 7 / 14 |
| `enemy.turtle_bot.attack` | 16×16 | 2 | `enemy.turtle_bot` | 7 / 14 |
| `enemy.turtle_bot.hurt` | 16×16 | 1 | `enemy.turtle_bot` | 2 / 14 |
| `enemy.turtle_bot.death` | 16×16 | 3 | `enemy.turtle_bot` | 4 / 14 |
| `enemy.scoop_boiler.idle` | 16×16 | 2 | `enemy.scoop_boiler` | 6 / 14 |
| `enemy.scoop_boiler.move` | 16×16 | 2 | `enemy.scoop_boiler` | 6 / 14 |
| `enemy.scoop_boiler.attack` | 16×16 | 2 | `enemy.scoop_boiler` | 7 / 14 |
| `enemy.scoop_boiler.hurt` | 16×16 | 1 | `enemy.scoop_boiler` | 2 / 14 |
| `enemy.scoop_boiler.death` | 16×16 | 3 | `enemy.scoop_boiler` | 4 / 14 |
| `enemy.ferry_warden.idle` | 16×16 | 2 | `enemy.ferry_warden` | 6 / 14 |
| `enemy.ferry_warden.move` | 16×16 | 2 | `enemy.ferry_warden` | 6 / 14 |
| `enemy.ferry_warden.attack` | 16×16 | 2 | `enemy.ferry_warden` | 6 / 14 |
| `enemy.ferry_warden.hurt` | 16×16 | 1 | `enemy.ferry_warden` | 2 / 14 |
| `enemy.ferry_warden.death` | 16×16 | 3 | `enemy.ferry_warden` | 4 / 14 |
| `enemy.loser_acolyte.idle` | 16×16 | 2 | `enemy.loser_acolyte` | 7 / 14 |
| `enemy.loser_acolyte.move` | 16×16 | 2 | `enemy.loser_acolyte` | 7 / 14 |
| `enemy.loser_acolyte.attack` | 16×16 | 2 | `enemy.loser_acolyte` | 6 / 14 |
| `enemy.loser_acolyte.hurt` | 16×16 | 1 | `enemy.loser_acolyte` | 2 / 14 |
| `enemy.loser_acolyte.death` | 16×16 | 3 | `enemy.loser_acolyte` | 4 / 14 |
| `env.zone0` | 16×16 | 4 | `zone0` | 5 / 14 |
| `env.zone1` | 16×16 | 4 | `zone1` | 5 / 14 |
| `env.zone2` | 16×16 | 4 | `zone2` | 3 / 14 |
| `env.zone3` | 16×16 | 4 | `zone3` | 3 / 14 |
| `env.zone4` | 16×16 | 4 | `zone4` | 4 / 14 |
| `env.zone5` | 16×16 | 4 | `zone5` | 3 / 14 |
| `env.zone6` | 16×16 | 4 | `zone6` | 3 / 14 |
| `env.zone7` | 16×16 | 4 | `zone7` | 3 / 14 |
| `env.zone8` | 16×16 | 4 | `zone8` | 4 / 14 |
| `env.zone9` | 16×16 | 4 | `zone9` | 3 / 14 |
| `card.cranjis` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.captain_fb` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.benjamin_cat` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.prince_herb` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.tony_gunk` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.jacrispy` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.tanka_jahari` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.dr_shrimp` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.flatfoot` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.ferretula` | 24×32 | 1 | `cards` | 9 / 14 |
| `card.baroness_x` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.phantom_larry` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.randy_beans` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.count_ravioli` | 24×32 | 1 | `cards` | 6 / 14 |
| `card.santiago` | 24×32 | 1 | `cards` | 9 / 14 |
| `card.senora_lonza` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.biscotti` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.cannoli` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.scoopski_ladle` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.earpiece_coil` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.sky_ferret` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.q_wig` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.damned_reel` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.yanni_lute` | 24×32 | 1 | `cards` | 6 / 14 |
| `card.red_x_brush` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.mime_chain` | 24×32 | 1 | `cards` | 6 / 14 |
| `card.three_cat` | 24×32 | 1 | `cards` | 6 / 14 |
| `card.steve_dave` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.bingo_cage` | 24×32 | 1 | `cards` | 9 / 14 |
| `card.bog_lantern` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.foil_goldfish` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.oath_unforgive` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.thigh_sigil` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.stadium_chime` | 24×32 | 1 | `cards` | 7 / 14 |
| `card.brass_lamp` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.misery_gauge` | 24×32 | 1 | `cards` | 8 / 14 |
| `card.back` | 24×32 | 1 | `cards` | 6 / 14 |
| `card.felt` | 16×16 | 1 | `cards` | 3 / 14 |
| `ui.hp_bar_frame` | 64×12 | 1 | `ui` | 6 / 14 |
| `ui.mp_bar_frame` | 64×12 | 1 | `ui` | 6 / 14 |
| `ui.jollar` | 8×8 | 4 | `ui` | 5 / 14 |
| `ui.death_skull` | 12×12 | 1 | `ui` | 3 / 14 |
| `ui.map_save` | 8×8 | 1 | `ui` | 3 / 14 |
| `ui.map_boss` | 8×8 | 1 | `ui` | 3 / 14 |
| `ui.map_shop` | 8×8 | 1 | `ui` | 3 / 14 |
| `ui.map_card` | 8×8 | 1 | `ui` | 4 / 14 |
| `ui.map_secret` | 8×8 | 1 | `ui` | 3 / 14 |
| `ui.pw_cell_0` | 12×12 | 1 | `ui` | 4 / 14 |
| `ui.pw_cell_1` | 12×12 | 1 | `ui` | 4 / 14 |
| `ui.pw_cell_2` | 12×12 | 1 | `ui` | 4 / 14 |
| `ui.pw_cell_3` | 12×12 | 1 | `ui` | 4 / 14 |
| `ui.title_logo` | 128×32 | 1 | `ui` | 7 / 14 |

### Tilesets

| Tileset | Tile Size | Tiles | Palette | Colors Used (of Palette Opaque) |
| --- | --- | --- | --- | --- |
| `zone0` | 16×16 | 11 | `zone0` | 11 / 14 |
| `zone1` | 16×16 | 11 | `zone1` | 11 / 14 |
| `zone2` | 16×16 | 11 | `zone2` | 11 / 14 |
| `zone3` | 16×16 | 11 | `zone3` | 11 / 14 |
| `zone4` | 16×16 | 11 | `zone4` | 12 / 14 |
| `zone5` | 16×16 | 11 | `zone5` | 11 / 14 |
| `zone6` | 16×16 | 11 | `zone6` | 11 / 14 |
| `zone7` | 16×16 | 11 | `zone7` | 11 / 14 |
| `zone8` | 16×16 | 11 | `zone8` | 11 / 14 |
| `zone9` | 16×16 | 11 | `zone9` | 12 / 14 |

### Backgrounds

| Background | Size | Frames | Palette | Colors Used (of Palette Opaque) |
| --- | --- | --- | --- | --- |
| `zone0.far` | 256×224 | 1 | `zone0` | 5 / 14 |
| `zone0.near` | 256×224 | 1 | `zone0` | 4 / 14 |
| `zone1.far` | 256×224 | 1 | `zone1` | 8 / 14 |
| `zone1.near` | 256×224 | 1 | `zone1` | 4 / 14 |
| `zone2.far` | 256×224 | 1 | `zone2` | 6 / 14 |
| `zone2.near` | 256×224 | 1 | `zone2` | 4 / 14 |
| `zone3.far` | 256×224 | 1 | `zone3` | 5 / 14 |
| `zone3.near` | 256×224 | 1 | `zone3` | 4 / 14 |
| `zone4.far` | 256×224 | 1 | `zone4` | 8 / 14 |
| `zone4.near` | 256×224 | 1 | `zone4` | 3 / 14 |
| `zone5.far` | 256×224 | 1 | `zone5` | 6 / 14 |
| `zone5.near` | 256×224 | 1 | `zone5` | 4 / 14 |
| `zone6.far` | 256×224 | 1 | `zone6` | 5 / 14 |
| `zone6.near` | 256×224 | 1 | `zone6` | 4 / 14 |
| `zone7.far` | 256×224 | 1 | `zone7` | 6 / 14 |
| `zone7.near` | 256×224 | 1 | `zone7` | 2 / 14 |
| `zone8.far` | 256×224 | 1 | `zone8` | 5 / 14 |
| `zone8.near` | 256×224 | 1 | `zone8` | 3 / 14 |
| `zone9.far` | 256×224 | 1 | `zone9` | 6 / 14 |
| `zone9.near` | 256×224 | 1 | `zone9` | 3 / 14 |
