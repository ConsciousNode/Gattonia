# LIFTS.md — Third-Party Code Provenance

All code in `gattonia.html`, `gat-tests.js`, and `report.js` was written clean-room for ConsciousNode SoftWorks ("Xinu") under the MIT License.

No external libraries, CDNs, fonts, image assets, audio samples, or third-party code snippets were copied or adapted.

Standard public-domain mathematical algorithms implemented from scratch in `<script id="gat-core">`:
- **FNV-1a 32-bit hash** (Fowler–Noll–Vo, public domain): used in `GATCore.Game.prototype.stateHash()`.
- **Mulberry32 / Xorshift32** integer PRNG (public domain): used for deterministic seeded simulation and card engine RNG.
- **CRC-16/CCITT-FALSE** (`poly = 0x1021, init = 0xFFFF`, ITU-T public specification): used in `GATCore.PASSWORD` tamper detection.
