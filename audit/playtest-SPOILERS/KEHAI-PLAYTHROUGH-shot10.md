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
