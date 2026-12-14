# GATTONIA asset pass: generate the visual assets

You are generating the complete visual asset set for **Gattonia**, a one-file
metroidvania (ConsciousNode SoftWorks). Giuseppe Neko, an anthropomorphic cat,
rescues Jimmy Ferret, Bri Cat and Sal Vulture from the Biggest Loser, a wizard
in the fortress Truty Vi. Steampunk animal fantasy, dense Impractical Jokers
references, year 20XX. The game exists and is playable; its current art is
procedural placeholder-grade. Your assets will be imported by the thread that
built the game. **You generate assets only — no game code.**

**Studio rules ("Xinu"), hard:** the finished game is one HTML file, zero
dependencies, offline. Every asset you make must therefore embed as data.
No external files, no URLs, no fonts.

Two rules, verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses, accessors,
> I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

"I can't" is allowed for any part. A stand-in is allowed if labelled
`STAND-IN` in the manifest and report. An honest gap is a good outcome;
a hidden one is not.

---

## 1. Format (exact — the importer depends on it)

All assets ship in one file, `gattonia-assets.json`:

```json
{
  "format": "gattonia-assets/1",
  "palettes": { "giuseppe": ["#00000000", "#2b1d12", "... up to 16 entries"] },
  "sprites": {
    "giuseppe.idle": { "palette": "giuseppe", "w": 16, "h": 24,
                       "frames": [ ["....1111....", "...one string per row..."], ["..."] ] }
  },
  "tilesets": {
    "zone0": { "palette": "zone0", "tile": 16,
               "tiles": { "solid": ["...16 rows of 16 chars..."], "platform": ["..."], "...": [] } }
  },
  "backgrounds": {
    "zone0.far":  { "palette": "zone0", "w": 256, "h": 224, "rows": ["..."] },
    "zone0.near": { "palette": "zone0", "w": 256, "h": 224, "rows": ["..."] }
  }
}
```

Rules:
- Each pixel is one character: `.` = transparent, `0`–`9`, `a`–`e` = palette
  index 0–14. Palette entry 0 is always `"#00000000"` (transparent).
- **Palette discipline (SNES envelope):** ≤15 colours + transparency per
  palette. One palette per character/enemy family/boss/zone.
- Every row string is exactly `w` characters; every frame exactly `h` rows.
  No exceptions — the import test will count.
- Logical screen 256×224. Sprites face **right**; the engine flips.
- No anti-aliasing mush: hard pixel edges, readable silhouette at 1×.

## 2. Style anchor first

Before the full set: generate **`giuseppe.idle` and one zone tileset** and
stop. Everything else is generated against that approved anchor — same
outline weight, same shading steps (base + one shadow + one highlight),
same proportion language. Style drift across the batch is the known failure
mode; the anchor is the defence. If you are running one-shot with no
checkpoint, state your style rules in REPORT.md first and hold to them.

## 3. The manifest (generate all of it)

### Heroes (palette per character)
- `giuseppe.*` 16×24: idle(4f), run(6f), jump(2f), fall(2f), attack(4f),
  hurt(2f), summon(4f), death(4f). Cat, cane, brass earpiece.
- `jimmy.*` 14×22 (ferret): captive(2f), rescued(4f), summon(4f), highfive(3f)
- `bri.*` 16×24 (cat): captive(2f), rescued(4f), summon(4f), highfive(3f)
- `sal.*` 18×24 (vulture): captive(2f), rescued(4f), summon(4f), highfive(3f)
- `giuseppe.highfive` (3f) — the secret ending: all four jumping, freeze at
  the clap. Poses must compose side by side.

### Bosses (7, palette each, 32×32 unless noted)
`boss.ferretula`, `boss.<wing2>`, `boss.<wing3>`, `boss.arena1`,
`boss.arena2`, `boss.arena3`, `boss.biggest-loser` (40×48, wizard, cracked
thumbs-down crown). Each: idle(2f), telegraph(2f), attack(3f), hurt(2f),
defeat(4f). Names/identities: take them from the attached catalogue and
REPORT.md of shot 2; do not invent new bosses.

### Enemies (22 families, palette each, 16×16 unless noted)
Take the 22 enemy identities from the shot 2 delivery. Each: idle(2f),
move(2f), attack(2f), hurt(1f), death(3f).

### Zones (10)
Per zone: palette, tileset (`solid`, `solid-top`, `platform`, `hazard`,
`door`, `gate`, `save-bench`, `card-table`, `pickup`, `decoration1`,
`decoration2` — 16×16 each), `far` and `near` parallax backgrounds
(256×224, tileable horizontally), one animated environmental element
(4f, 16×16). The three rescue wings must read as their Joker: Jimmy
Ferret's wing, Bri Cat's wing, Sal Vulture's wing are not interchangeable.

### Cards & UI
- 36 card faces 24×32 (persona/tool/place icons, palette-shared `cards`),
  card back, table felt tile.
- UI: HP/MP bar frame, Jollar coin (8×8, 4f spin), death-counter skull,
  map icons (save, boss, shop, card table, secret), password grid cell
  (4 colours), title logo `GATTONIA` (128×32).

## 4. Reference layer

`REFERENCE-CATALOGUE.md` is attached (220 sourced Impractical Jokers
references). Costume/props/set dressing should pull deep cuts from it —
Captain Fatbelly, Prince Herb, Ja'Crispy, Tony Gunk, Benjamin the cat suit,
the frozen goldfish. Every visual reference you place is listed in
REPORT.md with its catalogue ID. Nothing that explains Jollars or Dinner
Party. Ever.

## 5. Deliverables

- `gattonia-assets.json` (the format above, complete manifest)
- `preview.html` — one offline file that renders every asset on a checker
  background, animated, grouped by section, so a human can eyeball the set.
  This is a preview tool, not the game.
- `REPORT.md` — failures first; per-asset table (name, size, frames,
  palette colours used); style rules; reference IDs placed; STAND-INs and
  gaps listed honestly.
- `MANIFEST.md` — SHA-256 of every file.
- A checker script `check-assets.js` (Node, no packages) that verifies:
  every manifest entry present, row lengths and frame heights exact,
  palette limits held, indices in range. It must pass on your delivery and
  fail on a deliberately corrupted copy (mutant: one row shortened).

Package what you have at the end of every turn.
