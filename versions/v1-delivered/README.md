# v1 as delivered

Shot 1 exactly as received from Gemini Neon on 2026-12-13, byte-for-byte,
before any audit handling. Canonical filenames; contents untouched.

Transit note: `gattonia.html`, `gat-tests.js` and `report.js` each arrived
exactly 1 byte short of MANIFEST.md — the upload path stripped each file's
trailing newline. Appending one `\n` to each reproduces the manifest SHA-256
exactly. `delivery/shot1/` holds the manifest-true copies with newlines
restored; this folder holds the as-received bytes.

Audit: see `../../AUDIT.md`. Verdict: `GATTONIA`.
