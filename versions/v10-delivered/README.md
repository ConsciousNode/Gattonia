# GATTONIA (Shot 10 — SNES Hands, Frozen Text)

**ConsciousNode SoftWorks ("Xinu")** | One HTML file (`gattonia.html`) | Zero dependencies | Offline | MIT License

Year 20XX. Giuseppe Neko picks the brass earpiece back up and returns to fortress **Truty Vi** to rescue Jimmy Ferret, Bri Cat, and Sal Vulture from **the Biggest Loser**.

## How to Play
Open `gattonia.html` directly in any modern browser (offline, no server required). Works with a standard SNES-layout gamepad (`navigator.getGamepads()`, buttons `0–9` & `12–15`) or keyboard. Every action is remappable in-game under **Pause (`Start`) → Controls** for both keyboard and gamepad.

## SNES Context-Dependent Control Map (Single Source of Truth)

Every button belongs to one consistent **verb family** across all 5 contexts (`A` confirms/talks/advances; `B` jumps/skips/backs out; no button attacks in one context and talks in another). Contexts are visually distinct (frozen text dialogue box ≠ field combat).

| SNES Button | Gamepad Index | Default Key | Verb Family | Field | Text Modal (Frozen) | Menu | Card Table | Map |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A** | `B1` (East) | `X` (`KeyX`) | Confirm / Act | Interact / Talk | Advance Page / Close | Confirm | Place Card / Confirm | Confirm / Fast Travel |
| **B** | `B0` (South) | `Z` (`KeyZ`) | Cancel / Jump | Jump | Fast-Forward / Skip (Hold) | Back | Back | Back |
| **Y** | `B2` (West) | `A` (`KeyA`) | Strike / Inspect | Cane Attack | — | — | Inspect Card | — |
| **X** | `B3` (North) | `S` (`KeyS`) | Tool | Ranged Tool | — | — | — | — |
| **L** | `B4` (L1) | `Q` (`KeyQ`) | Prev / Summon | Summon | — | Prev Tab | Prev Card | Prev Zone |
| **R** | `B5` (R1) | `W` (`KeyW`) | Next / Dash | Dash | — | Next Tab | Next Card | Next Zone |
| **Start** | `B9` | `Enter` (`Esc` alias) | System Pause | Pause | Pause | Resume | Pause | Resume |
| **Select** | `B8` | `Left Shift` | System Map | Open Map | — | Open Map | — | Close Map |
| **D-Pad** | `B12–B15` | Arrow Keys | Navigation | Move / Aim | — | Move Cursor / Adjust | Select Cell | Navigate |

## Frozen Text & Zero Truncation
- Reading signs, props, wing intros, and friend rescues opens a visibly distinct **frozen SNES dialogue box**: all physics, enemies, timers, and boss patterns pause while you read.
- **A** advances page by page; holding **B** fast-forwards/skips; the input that closes the box is swallowed so closing text never triggers an accidental jump or attack.
- Short status pickups (Jollars, saves) queue in an auto-sized non-blocking toast without ever dropping lines.
