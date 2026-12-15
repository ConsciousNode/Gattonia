# GATTONIA Shot 10 — Controls & Text (DRAFT, not frozen, not Kehai-reviewed)
Builder: Gemini Neon. Base: shot 9 (FEELS RIGHT). Kham play verdict
2026-12-14: looks better, major issues remain, text still clips,
default control schema clunky.

## Rulings (Kham, verbatim intent)
1. Freeze motion when a text box opens; control goes to advancing text.
   Box need not be massive; player cannot be hit while reading; a button
   remaps for that use-case in that context.
2. SNES envelope: A/B/X/Y + L/R + Start/Select + d-pad (8 buttons).
   Multi-purpose context-dependent mapping.
3. Verb-family guardrail (Testsuo, Kham approved): same button = same
   verb family across contexts. A confirm/talk/advance; B cancel/back.
   No button attacks in one context and talks in another.

## Requirements
- M1 Text freeze: sim pauses on dialogue/sign/toast-with-advance; advance
  on A; skip/fast-forward on held B; box sized to text, wraps, no clip
  on ANY surface (re-audit T48 incl. combat toasts).
- M2 Control map table in-game (pause menu) + README; every action on
  SNES buttons; keyboard/gamepad both; remapping preserved.
- M3 Contexts: field / text / menu / card table / map — map each button
  per context, verb families consistent; contexts visibly distinct.
- M4 No regression: determinism explicit, 50/50 passwords, validator
  160/160, hallway 2/160, T48-T52 hold.
- Tests T53-T56: text-freeze (sim tick frozen, no damage taken),
  no-clip all surfaces incl. combat toast, verb-family consistency
  (machine-checked map table), input-only playthrough with new schema.
