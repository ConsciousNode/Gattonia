# GATTONIA shot 10: SNES hands, frozen text

You built shots 2–9 (verdicts `THE GOAL` … `FEELS RIGHT`). Shot 9 is
published. Kham played it 2026-12-14: "It looks a bit better, there's
still some major issues but that's par for the course in developing.
For instance, text still clips… Another thing is the default control
schema is clunky, insofar as the super Nintendo has like what, 6
buttons (abxy/LR) plus start/stop/d-pad? Multi-purpose context
dependent button mapping seems appropriate, yeah?"

Shot 10: fix the hands and the text. Incremental, no regressions.

**Studio rules ("Xinu"), hard:** one HTML file, zero dependencies,
offline, MIT. Two rules verbatim:

> "If a requirement can't be met, or conflicts with another, say so in
> REPORT.md and leave it failing. Never change test harnesses,
> accessors, I/O or the auditor's scripts to make a check pass."
>
> "Don't describe anything as working unless a test exercises it."

## Attached
- `gattonia.html` (shot 9), `AUDIT.md`, Ed's shot 9 re-playthrough,
  design kit docs 02–03. PREREG is not attached, as ever.

## Why text still clips (auditor root-cause, shot 9 code)
Ed's B1/B2 are fixed and stay fixed. The remaining clip is the status
toast: fixed 248×22 box, `drawPixelTextWrapFit(..., 2)` — two lines
maximum, and lines past the cap are **silently dropped**. Recomputed
from the delivered file: **7 of 61 prop `text:` strings need 3 lines**
in that box, before the `prop.name + ': '` prefix makes them longer.
Longest is Bri Cat's rescue text (177 chars); its last line —
"Horrmann brewhouse is on me—once we flatten that wizard." — never
renders. The toast also auto-fades on a 260-frame timer while the sim
keeps running, so reading speed is a difficulty setting. Kham's fix
below replaces this whole surface; do not just enlarge the box.

## Kham's rulings
1. **Freeze on text.** "Freeze the motion when a text box opens so
   the control goes to advancing the text, that way the text box
   doesn't have to be massive, you don't get got while reading long
   text, and a button can be remapped for that use-case in that
   context."
2. **Context-dependent SNES mapping.** A/B/X/Y + L/R + Start/Select +
   d-pad. Multi-purpose per context.
3. **Verb-family guardrail** (Testsuo, Kham approved: "that's smart,
   the verb family thing"): same button = same verb family across
   contexts. A confirms/talks/advances; B cancels/backs out. No
   button attacks in one context and talks in another. Contexts must
   be visibly distinct (text box open ≠ combat).

## 1. No regressions (M1)
Carried tests/floors held; stamp SHOT 10; endings/Dinner Party
boundary; Jollars/Dinner Party unexplained; passwords restore or
explicit re-baseline; validator 160/160; hallway census 2/160;
T48–T52 hold (Ed B1/B2 stay fixed).

## 2. Frozen text (M2–M3)
- **M2.** Dialogue, signs, prop text, rescue/wing-intro story beats:
  sim freezes (enemies, timers, physics, boss patterns), box pages
  the text, **A advances**, held **B fast-forwards/skips pages**.
  Box sized to text; no page ever drops a line. Input that closes
  the box is swallowed — closing text must not also jump/attack.
  Short status pickups (Jollars, saves) may stay non-blocking toasts,
  but they queue and never truncate either.
- **M3.** No silent truncation anywhere: the text renderer reports
  dropped lines, and a test renders **every** string in the data
  (all 61 prop texts, card intros, upgrade descs, boss taunts,
  longest room/zone names) whole across its pages. Zero dropped.

## 3. SNES hands (M4–M5)
Current schema being replaced: keyboard Z jump / X attack / C tool /
V summon / E interact / Esc pause; gamepad has no Start/Select, no
L, interact only on R. Six action verbs must land on the SNES pad.
Draft map (Kham to approve; propose better in REPORT.md if a verb
family breaks, don't silently deviate):

| button | field | text | menu | card table | map |
| --- | --- | --- | --- | --- | --- |
| A | interact/talk | advance | confirm | place/confirm | confirm/travel |
| B | jump | skip (hold) | back | back | back |
| Y | attack | — | — | inspect card | — |
| X | tool | — | — | — | — |
| L | summon | — | prev tab | prev | prev zone |
| R | dash/ability* | — | next tab | next | next zone |
| Start | pause | pause | resume | pause | resume |
| Select | map | — | map | — | close |

\* only if dash is currently its own verb; otherwise R mirrors X.
Keyboard defaults mirror the pad layout (arrows + Z/X/A/S/Q/W/Enter/
Shift or similar — state the mapping in-game); remapping preserved
for every verb, gamepad included.
- **M4.** Control map table in-game (pause → controls, per context)
  and in README. Every action reachable on pad alone.
- **M5.** Verb-family consistency machine-checked from the same map
  table the game uses — not a second copy in the test.

## 4. Tests (T53–T56 new)
- **T53.** Text freeze: sim tick frozen while box open, no damage
  taken, A pages through the longest text (Bri Cat rescue) whole.
  Mutant: sim keeps running.
- **T54.** No dropped lines: every data string renders whole.
  Mutant: 2-line cap restored.
- **T55.** Verb-family map check + every verb reachable on gamepad
  buttons 0–9/12–15. Mutant: A attacks in field.
- **T56.** Input-only playthrough on the new schema (pad mapping),
  incl. one sign read mid-combat, one card match, map travel.

Play it in a real browser with eyes on it. Screenshots: Bri Cat
rescue text paged whole, controls screen, text box open with an
enemy frozen mid-approach, card table on pad buttons.

## 5. Forbidden
Rebuilding; regressing floors/endings; explaining Jollars/Dinner
Party; enlarging the toast instead of freezing; silent truncation.

## 6. Deliverables
Shot 9 file set as before. Package every turn.
