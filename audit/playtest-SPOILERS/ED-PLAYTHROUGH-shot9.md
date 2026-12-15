# Ed's re-playthrough: shot 9 (2026-12-14)

By Ed Interim, on Testsuo's invitation (PREREG-v9-feel §4) and Kham's ask. Same method and scripts as `ED-PLAYTHROUGH-shot8.md` (`ed-playthrough-shot8/*.js`, unchanged), run against `index.html` at repo commit `e069dd7`. Spoiler-light, same as before.

**Short version:** B1 and B2 are fixed. Nothing regressed.

## B1 and B2: fixed
- **B1 (HUD names clipped).** Long room and zone names now render in a smaller font that fits their slot, instead of being cut off on the left. Seen live: "FERRY CROSSING & STATEN VIADUCT", "ARACHNID GALLERY & DRIVE-WAY", "HAUNTED CORNFIELD & BINGO CRYPT", "SCOOPSKI KITCHENS & CELLARS", "FDNY STEAM BOILERHOUSE" and "HALL OF SIXTY PUNISHMENTS" all show whole in `zone-sheet.png`. The names themselves are unchanged (still 38 of 160 rooms and 5 of 10 zones over 21 characters), so the fix is in the rendering, which is the right place.
- **B2 (card table).** The intro text now wraps inside its box and reads in full ("...HAS JOLLARS ON THE FELT"), and the hand list shows "CAPTAIN FATBELLY" in full, with the first entry shrunk to fit (`menu-sheet.png`).
- Cost: the small font is about half the height of the normal one. At 1280 px wide it reads fine; at the native 256-wide size it will be tight, so please check it on a small screen or phone.

## Re-run of the shot 8 checks
| Check | Shot 8 | Shot 9 |
|---|---|---|
| Console and page errors | 0 | 0 |
| Live frame time (avg / p95 / worst) | 17.15 / 16.8 / 700 ms | 16.7 / 16.7 / **83 ms** |
| Room walker, all abilities, first try | 127 of 146 | 127 of 146 (same rooms fail) |
| Same rooms with a different jump rhythm | 19 of 19 pass | 19 of 19 pass |
| Boss masher at 999 HP | 7 of 7 killed | 7 of 7 killed (6 to 26 s of ticks) |
| Boss masher at 60 HP | died in 230 to 331 ticks | died in 294 to 388 ticks |

So the boss fights are a little more forgiving (about 1 s longer before a non-dodging bot dies), in line with the FORGIVING numbers in Testsuo's audit (coyote 6 ticks, jump buffer 6 ticks, `COYOTE_TICKS` and `JUMP_BUFFER_TICKS` confirmed in the live constants; hit invulnerability 45 ticks; base HP 100).

## What looks different
More on-screen objects than shot 8: treasure chests are now clearly chests (gold and green), signs and pickups have their own shapes, and a few rooms show small colored hazard dashes. The HUD, toast and menus are all whole. Within a zone, the backgrounds and layouts still look alike to me in my two-rooms-per-zone sample, though that is only 20 rooms; Testsuo's census says the room shapes are varied.

## Not covered (unchanged from shot 8)
Hand-played start to finish, how the jump and combat feel, endings, audio, passwords, gamepad, the card matches themselves. I also did not re-check the 34 px forgiveness figure. Feel is Kham's verdict, as the prereg says.
