# Ed's playthrough: shot 8 (2026-12-14)

By Ed Interim, for Kham. Headless Chromium, the `index.html` that Pages serves (build stamp `SHOT 8`, repo commit `91df6f9`). Spoiler-light on purpose: room and boss ids, no story beats.

**Short version:** not borked. One real bug class (clipped text), no softlocks found, nothing crashed.

## What I did, and what each covers
| Method | What it tests | Script |
|---|---|---|
| Real keyboard in the live page (Enter, arrows, Z, X, Esc), 2 rooms per zone via `__GAT_PERF__.setRoom`, then menu screens | rendering, HUD, controls, menus | `zone-shots.js`, `menu-shots.js` |
| Headless `GATCore.Game` stepped by a bot, every room entered from its left door, walking to the right door | can the physics get you through each room | `room-walker.js`, `room-walker-retry.js` |
| The same, in every boss room, bot walks at the boss and mashes attack | are bosses reachable and killable; do they hit back | `boss-masher.js` |

Scripts expect `playwright` and the repo at `/home/claude/gattonia`. Seed 1337, standard difficulty.

## Results
**Stability.** 0 console errors or page errors in every run. Live frame time average 17.15 ms, p95 16.8 ms, one 700 ms hitch (probably the first frame after loading). That is software GL, so a real GPU should be smoother.

**Rooms (146 have a right-hand door).**
- With **all abilities granted**, a dumb jump-and-run bot passed 127 on the first try. The 19 that failed were all bot limits (stuck at a step or wall, killed by an enemy, or a puzzle room), and **all 19 passed on a retry with a different jump rhythm** and 999 HP. So no room is a dead end for the physics.
- With **no abilities**, most of the castle is sealed beyond the first two zones, as designed (zone 0: 7 of 16 right doors gated, zone 1: 12 of 16, zone 2 onward: nearly all).
- This is a reachability check, not a full-castle route. The audit's 160/160 logic result still stands separately.

**Bosses (7 rooms: 48, 66, 84, 99, 125, 143, 159).** At 999 HP the mash-bot defeated all seven (600 to 1,368 ticks). At 60 HP it died in 230 to 331 ticks (4 to 5 s) in every one, taking 45 to 57 damage. So they are reachable, killable and they hit. I can't judge difficulty from a bot that doesn't dodge. The player starts with 100 max HP.

**Zones.** All 10 look like different places (see `zone-sheet.png`: stage, steel bridge, clock gothic, red-X gallery, farm and moon, library, boiler room, giant wheel, colonnade, antenna tower). Rooms within one zone share their background and prop style, so a run of rooms in one zone is still alike.

**Menus.** Pause, map (building-shaped, current room boxed, fast travel prompt), cards (10 of 36 owned at the start, slot A/B combo line), shop and card table all open and navigate (`menu-sheet.png`).

## Bugs
**B1. HUD room and zone names are clipped on the left when long.** The name is right-aligned in a fixed slot and the overflow is cut off. Seen live:
- room 1 "Biscotti & Cannoli Kennel" shows as `ΓI & CANNOLI KENNEL` (the clipped B and part of I make a half-glyph)
- zone "Ferry Crossing & Staten Viaduct" shows as `OSSING & STATEN VIADU`
- "Arachnid Gallery & Drive-Way", "Haunted Cornfield & Bingo Crypt" and "FDNY Steam Boilerhouse" are clipped the same way

By character count, 38 of the 160 room names are over 21 characters (the longest visible slot I saw) and 5 of the 10 zone names are: Ferry Crossing & Staten Viaduct (31), Arachnid Gallery & Drive-Way (28), Haunted Cornfield & Bingo Crypt (31), The Name-Game Archives (22), Scoopski Kitchens & Cellars (27). The 25-plus ones clearly clip; I did not check each 22 to 24 one by eye. Longest: room 158 "Threshold of the Biggest Loser" (30). Fix: shrink, wrap or scroll the label, or shorten the names.

**B2. Card table intro text runs off the right edge of its box** ("...THE FOCUS GROUP HAS JOLLARS ON THE", rest cut off). The hand list also cuts "CAPTAIN FATBELLY" to "CAPTAIN FATBEL". Same fix family as B1.

## Not covered
Hand-played start to finish, feel (jump arcs, hit pause, how fair the fights are), endings, audio, passwords, gamepad, the card matches themselves, and anything that needs actually exploring (secrets, puzzles, the shop economy). A bot shows it doesn't break; only play shows it's fun.
