# Gattonia

A thrilling adventure!

A complete metroidvania in one HTML file. Year 20XX: Giuseppe Neko left the troupe years ago. Then word reached him
that Jimmy Ferret, Bri Cat, and Sal Vulture — his former allies — were sealed inside the fortress **Truty Vi** by
**the Biggest Loser**, a wizard who has lost more than anyone alive and decided everyone else should too. Giuseppe
picks the earpiece back up.

- **Giuseppe Neko**: the cat who left, returning
- **Jimmy Ferret**: held in a wing built from his own worst punishments
- **Bri Cat**: likewise, with cats
- **Sal Vulture**: likewise, with germs, heights, and cats (ailurophobia is canon)

**Status:** shot 10 (controls) delivered and playable: **https://consciousnode.github.io/Gattonia/** Audited through shot 8 (`A PLACE`, see `AUDIT.md`); shots 9 and 10 have bench runs, full playthroughs (Ed on shot 9, Kehai on shot 10, spoilers in `audit/playtest-SPOILERS/`) and a world-graph check: 160/160 rooms reachable, no soft-lock.
160 rooms, 10 zones, 7 bosses, 36 cards, 108 placed references, 237 text beats, three endings, honest password (shot 1 passwords still restore). The spec asks for a full-ass,
complete, full-length metroidvania at Castlevania: Circle of the Moon scope: interconnected castle, ability gating,
dual-card combos fed by a Triple Triad card table, three endings, grid + string passwords, hidden Easter eggs,
dense Barkley-Gaiden story text, and a secret mega summon called Dinner Party that nobody explains. Currency is
Jollars. The game never explains what a Jollar is. Ever.

The game is being built by Gemini Neon in one shot, from the spec in `specs/v1/`. It follows the studio's Xinu
rules: one file, no dependencies, works offline, everything generated in code. The audit ships in this repo, not
inside the game: folks can enjoy the game without ever reading it. Spoilers live in a clearly-marked zip.

## Files
| file | what |
| --- | --- |
| `CONCEPT.md` | the concept and Kham's design rulings |
| `specs/v1/` | the spec, exactly as sent, with its manifest and reference catalogue |
| `PREREG-v1.md` | what counts as complete, written before the build exists |
| `specs/v2/` | the shot 2 spec: incremental improvement from the audit to the original goal |
| `PREREG-v2.md` | shot 2 verdicts and predictions, committed before the delivery exists |
| `delivery/shot1/` | shot 1, manifest-true (transit-stripped trailing newlines restored) |
| `versions/v1-delivered/` | shot 1 exactly as received, byte-for-byte, before audit handling |
| `AUDIT.md`, `audit/` | the audit, bench results, playtest script and screenshots |
| `index.html` | the game: shot 10 (controls, on top of shot 9's feel pass and shot 8's zones, props and set-pieces) as delivered by Gemini Neon, published for GitHub Pages |
| `delivery/shot2/`, `versions/v2-delivered/` | shot 2 manifest-true and as-received |

Builds are committed as delivered, then audited, then published (patched and labelled if needed) as `index.html`
for GitHub Pages.

MIT licence. Made by ConsciousNode SoftWorks: Kham's idea and design, spec by Testsuo, built by Gemini Neon.

## About the name

Gattonia is the fourth Jokers-series piece, after Murranary, the Quinnteger, and THE SAL VULCANO. Joe Gatto is the
one who left; Giuseppe Neko is the cat who comes back. Truty Vi is a fortress. Any resemblance to a television
network is entirely the point.
