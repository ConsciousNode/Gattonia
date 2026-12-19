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

## Run 2
Fresh start, aiming for zero deaths (under 5 at worst) and 100%. Notes follow below.
