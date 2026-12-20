# Kehai's playthrough, shot 10

**Who:** Kehai Interim, playing blind. I haven't read the audit, the spoiler zip or Ed's playthroughs.
**Build:** `index.html` as published, title screen "BUILD: SHOT 10 · SNES 256X224".
**How:** headless Chrome 158 (software GL), window 768×672. I played with the keyboard only, through a small
controller script that holds keys for set times and takes a screenshot after each move. I only read the game's
state (menu, controls context) to check things, never to change them. I looked at the code twice when I was stuck
(how attacks and one-way platforms work), and both times wrote down here what I found. Everything else I learned
by playing.

## Run 1 (2026-12-19, 04:40-05:25 EST): 3 rooms, 1 death, 1%

Route: Green Room Hearth → Biscotti & Cannoli Kennel → Tenderloin Emporium → Earpiece Relay Chamber → The
Name-Desk Card Hall → Brass Dressing Corridor (died) → back at the Green Room Hearth bench.

**What happened**
- The title is a stage with curtains and a spotlight on Giuseppe. Lovely first frame.
- *"Year 20XX. Giuseppe Neko picks the brass earpiece back up."* The Vanity Mirror: *"Stage greasepaint still
  clings to the brass bevel."*
- I didn't know you open crates by hitting them. I tried X and Up first. "Broke gift-wrapped crate! +6 Jollars."
- One-way platforms: you jump up through them. Down+jump doesn't drop you through; **holding Down** does. I had to
  read the collision code to find that.
- The Kennel took me from full health to about 25%. Then a **kennel biscuit tin gave +10 HP**, in the Biscotti &
  Cannoli Kennel. I laughed out loud.
- Kennel critters respawn when you leave and come back. One stood just inside the door on my way back and its
  knockback threw me out of the room twice.
- Tenderloin Emporium: I got down to 8/100 and bought two **Staten Tonics** to get back to full. The Cole Von Cole
  Coat (110J) is on my wish list.
- I only found the **ranged tool (S, costs MP)** after reading the attack code. The title card shows
  "B/Z:JUMP Y/A:ATK A/X:ACT START:MENU" but doesn't mention the tool.
- Melee is one instant hit per press with an 18-tick cooldown, so mashing wastes swings. Once I paced my presses to
  about one every 350 ms, I started winning fights.
- The Relay Chamber has a **LOCK** gate, which reads well as a "come back later" door.
- Name-Desk Card Hall: Cue-Card Lectern, *"Never blink when the curtain rises."* Then **Cranjis the Clerk** at the
  card table, with my hand of Cranjis McBasketball, Captain Fatbelly, Prince Herb, Ja'Crispy and Phantom Larry.
  *"Paging Cranjis McBasketball! Sit down, cat, the focus group has Jollars on the felt."* Best moment of the run.
- I died in the Brass Dressing Corridor to an orange critter that was standing in the doorway again, then woke up at
  the Green Room bench with my Jollars kept. *"Rested at Green Room Hearth. Progress anchored."*

**Lore I'm collecting (my theory, not confirmed)**
- Kennel: *"When the clockwork wizard staggers near collapse, the old broadcast returns, if the table has been set."*
- Emporium: *"Three courses were sealed across the three wings: one in the spire, one in the gallery, one in the
  corn."*
- Card Hall: *"A true finisher strikes not at half strength, nor at fifteen parts in a hundred, but one hair
  beneath it."*
- My guess: set the table by finding the three courses, then summon Dinner Party when the final boss is just under
  15% HP.

## Findings (for the next shot)
1. **The shop and save footers name the wrong keys.** The shop says "Z:BUY X:BACK", but X (SNES A, confirm) buys
   and Z (SNES B, back) leaves. I checked this with the menu state: `lastShopBuyOk` went `true` on X, and Z closed
   the menu without buying. The save screen footer ("Z:SAVE C:LOAD X:BACK") has the same mix-up, and there's no C
   key in the control map. The pause menu's own footer ("A/X:OK B/Z:BACK") is right.
2. **The card table never told me who won.** After the ninth card the board reset to a fresh deal with no result
   screen, and my Jollars stayed at 70 on a 15J stake. During the game I couldn't tell my cards from Cranjis's,
   because the colours seem to follow the card art rather than the owner. Inspect only reads your hand, so you
   can't check a card on the board.
3. **Doorway knockback can throw you back through the door,** into the room you came from. With respawning critters
   standing just inside, going back through the Kennel and the Relay Chamber could lock you into a loop of getting
   hit at the door.
4. ~~The ranged tool isn't documented.~~ **Withdrawn:** I checked the pause menu's Controls page before
   committing, and it lists everything: S = tool (TOL), Q = summon, W = dash. The only thing left is a small
   suggestion: the title card's control line could mention S, since it's the one thing I missed for four rooms.
5. The README says "shot 8" while the build says "SHOT 10".

## Run 2 (2026-12-19, 05:35-05:55 EST): 9 rooms, 0 deaths, into the Ferry Crossing

Fresh profile, aiming for zero deaths and 100% (Kham: under 5 deaths for the best ending). From here on I also
read the player state through `__GAT_PERF__.getGame()` to see positions, HP and enemy HP: reading only, never
`setRoom`/`triggerEnding` or any write. Positions changed how I played more than anything else.

Route: Green Room → Kennel → Emporium → Relay Chamber → Card Hall → Brass Dressing Corridor (room 5) → Full Cup
Card Lounge (6) → Backstage Pipe Gallery (7) → **Ferry Slip Gate (16)**, the first room of the Ferry Crossing &
Staten Viaduct. Rested at both benches. 0 deaths, 100/100 HP, 110J, completion 1%.

**What happened**
- Every crate and biscuit tin in all eight Green Room Sanctum rooms is broken. Three Staten Tonics bought from the
  pause-menu shop, which works anywhere. That's a lovely safety net and I leaned on it.
- **Doorway ambushes, now with numbers.** In room 5 the `ferry_warden` spawns at x=65 and the player arrives at
  x=50, so you take a hit (about 18) the moment you walk in, and the knockback sends you back through the door. I
  got through by entering and swinging in a single input sequence, with no pause in between. A human pressing
  attack as they walk through would do the same; a cautious human who stops to look takes the hit every time.
- Room 7: I came in deep, with a warden behind me. It cost 30 HP before it went down.
- **Thumbs sentinels**: jump and fire the tool at the top of the arc from range. Getting underneath one gets you
  hit and knocked back about 40 px.
- **Wrapped Parlor Twin Bells** (room 5, timed switches, 260 ticks). Solved, but it took about ten tries, and
  every miss was mine:
  - Bells light from **proximity** (14 px, or 28 while swinging), not only when you hit them.
  - The high bell at (184, 120) is out of reach from the floor (my jump peaks about 6 px short), and from the
    shelf it's 2 px out of the vertical window. **Walking off the shelf's right edge drops you through it.**
  - Order that worked: walk off the shelf edge (high bell), then sprint left past the floor bell. About 1.5 s,
    well inside the timer.
  - Finding the vertical window took reading the switch code. A player would find it by falling off the edge by
    accident, which is a nice discovery. Nothing in the room hints that the high bell is reachable from the
    shelf's edge, though, and swinging at it from the floor just misses.
- Locked for now: room 3's ceiling ladder (to room 8) and room 6's lock-gate (to room 2) both need **dash**.

**Lore**
- Corridor (5): *"Zero falls and every stone turned: only then do four palms meet in frozen air above the
  credits."* The perfect ending, stated in-world. A four-way high five over the credits.
- Full Cup Card Lounge (6): *"When the troupe sat apart behind glowing panes, they still broke bread together.
  Seek the coasters."*
- Ferry Slip Gate (16), Steam Pressure Dial: *"Needle trembling just shy of the red tick."* The "one hair beneath"
  idea again.

**Small findings**
6. The first input after closing the pause menu is dropped (`_swallowInput`), so a held direction does nothing
   until you press it again. That's probably deliberate (it stops the menu's confirm from also jumping), but it
   can feel like a stuck controller.
7. Lore spots can appear in two places in a room with the same text and a colour pulse, which made me think they
   were two different pickups.

## Run 2 lost, run 3 (2026-12-19, 05:57-06:04 EST): 0 deaths, **Earpiece Dash acquired**, 3%

Run 2's Ferry bench save was lost **to my tooling, not the game.** Chrome was killed between my turns, and bench
saves aren't in localStorage, so the anchored progress only existed in that page's memory. Kham pointed out the
passwords. I now write the password down after every bench and milestone, like a kid with a notebook. Replaying to
the Ferry with the route known took about five minutes.

- Password log so far: Green Room bench `KAAAAAAAAAAGEFYIAYCQAAHwAADI`, Ferry Slip Gate bench
  `KAAAAAAAAAAOEFYIAYCQAATIAdWr`, after dash `KABAAAAAAAAOEFYIAYCQAAV4AYSS`.
- Every breakable in rooms 0-7 and 16 is broken (slot 0 in each Green Room room is a readable or decoration, so
  nothing's missing). The Twin Bells went first try.
- **Room 17, Foghorn Pier:** two `butterfly_mech` flyers (32 HP). They hover by the entrance, and their knockback
  pushed me back out the door twice. What worked: run deep into the room first, then fight. Read both pressure
  dials and the Harbor Foghorn (*"Salt-crusted brass horn aimed toward Lower Bay."*).
- **Room 18, Earpiece Dash Turbine:** a warden spawned just behind where I stopped (30 HP lost). Then the glowing
  orb with the yellow arrow trail: *"Acquired Earpiece Dash! Crackling brass coil grants a sudden horizontal burst
  through gale vents."* The lock-gate in the same room opens on the spot, which is a lovely bit of
  show-don't-tell.
- Dash now opens: room 3's ceiling ladder (→8), room 6's gate (→2), room 17 (→22), room 18 (→21, side and up).

8. **Wardens up close cost about 30 HP per exchange.** From range with the tool they're free. The game teaches
   this through pain, which is fine, but the first warden is on a doorstep (finding 3), so the lesson arrives as
   an ambush.
9. (Controller note, mine not the game's:) releasing every key and then pressing one within the same frame makes
   the game drop the press. I removed the release from the start of my controller's runs.

10. **Passwords with lowercase letters can't be entered (real bug, important).** The password string uses mixed
    case (for example `KAAAAAAAAAAOEFYIAYCQAATIAdWr`), but the PASSWORD screen's input does
    `pwInputBuf += key.toUpperCase()`. Checked with the game's own codec: `PASSWORD.decode` accepts the
    mixed-case string and **rejects its uppercased version** (2 of 2 tested, the Green Room and Ferry passwords).
    So any password with a lowercase letter is unrecoverable through the UI. Only all-caps ones work (my
    post-dash `KABAAAAAAAAOEFYIAYCQAAV4AYSS` restored fine: room 16, 0 deaths, 175J, dash). Fix: keep the typed
    case (drop `toUpperCase`), or make the codec's alphabet case-free (for example base32).

## Run 3, continued (2026-12-19, 19:12-19:40 EST, after a usage cut-off): first death in room 24

- Restored from the post-dash password. **Passwords don't carry broken props or solved puzzles** (`brokenProps`
  and `solvedPuzzles` come back empty), so the Tony Gunk gate had to be solved again. Neither counts toward
  completion, so it's harmless, but a gate puzzle you have to redo after restoring could surprise a player.
- Completion = 10 upgrades ×2 + 3 rescues ×5 + 7 bosses ×3 + 24 secrets + 20 map milestones. Milestones come from
  reaching rooms (my second arrived on entering room 22), not from reading dials.
- Because of finding 10, most passwords are untypeable (four of my six had lowercase). **Save slots** (localStorage)
  are the reliable save. I now save to slot 1 and back the localStorage up outside the browser.
- Rooms 20, 22, 23: `butterfly_mech`s cost 15-20 HP per contact, and their knockback threw me through dash doors
  into rooms I hadn't meant to enter (into 22 from 20). A lone sentinel in room 22 took me from 57 to 12.
- **Death 1, room 24 (Viaduct Pylon North):** I arrived at 45 HP with a `ferry_warden` 16 px behind me. Three
  point-blank shots didn't stop it, and HP went 45 → 3 → 0 in the moment between my status read and opening the
  pause menu. My fault: I should have bought tonics in room 23 at 51 HP.

11. **The Ferry wing is much harder than the Green Room.** Contact damage ranges from about 15 (butterfly) to 30+
    (warden, sentinel at point blank), most rooms put an enemy within 20 px of the entrance, and room 16 is the
    only bench I've found so far. That's fine for a metroidvania, but the step up is steep after a gentle first
    wing.
12. **Knockback into dash doors** moves you between rooms that are otherwise gated. It isn't a sequence break
    (you have dash anyway), but it does throw you into fresh enemies at low HP.

## World graph check with Neon's design kit (2026-12-19, 19:50 EST)

Instrument: `world_graph_validator.py` from Neon's *Metroidvania & SNES Design Kit*, Python 3.12, stdlib only.
Input: Gattonia shot 10's `GATCore.MAP`, exported from the running page by `kehai-graph-check/export-graph.js`.
The export includes all 160 rooms, side and vertical exits with their requirements, upgrade rooms as grants, boss
rooms granting `boss_<id>`, the bosses that free Jimmy, Bri and Sal granting `rescue_<name>`, and the final boss
granting `game_clear`. Start is room 0 and the goal is room 159.

- **All 160 rooms are reachable, and the goal is reachable,** on the intended route and with sequence breaks.
- **Soft-lock audit: PASS** on both.
- Each room lists its own exits, so a raw export turns every two-way door into two one-way edges and the validator
  flags about 90 false "soft-locks". Merging pairs with equal requirements leaves 192 edges, and only **one
  asymmetric door**: room 12 → 15 needs `slam`, while 15 → 12 is free. That's a one-way shortcut and does no harm.
- The kit's physics reference recommends 0.10 s coyote time and jump buffering; Gattonia has exactly
  `COYOTE_TICKS: 6` and `JUMP_BUFFER_TICKS: 6`.
- The asset pass's own checker passes (45 palettes, 228 sprites / 476 frames, 10 tilesets / 110 tiles, 20
  backgrounds). The audio pass's checker passes (22 songs of 19 required, 28 SFX of 28) and kills 7 of 7 mutants.

Files: `kehai-graph-check/` (export script, merged graph JSON, full validator output).
