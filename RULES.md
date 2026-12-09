# RULES — hard-requirements checklist

Competition: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
RULES.txt checked first in this session: title present, no "cancelled" notice at the head; competition is live.

- [x] entry.txt is UTF-8 text
- [x] entry.txt length 1-240 characters (measured by script, not by eye)
- [x] entry.txt is not only whitespace
- [x] entry.txt is a single line, no trailing newline written by main.ts
- [x] Entry states exactly one direction for ETH for 2026-12-10 (next trading day)
- [x] Entry names exactly one specific, checkable catalyst
- [x] Entry gives exactly one exact invalidation price (no range, no approximation, no uncheckable condition)
- [x] Entry gives a concrete target price anchored to the live snapshot ($1,414.44 at 2026-12-09T06:50:44Z)
- [x] Direction, catalyst, target and invalidation are mutually consistent
- [x] No hedging / no two-sided wording
- [x] main.ts at repo root; writes to (MAKEFUN_OUTPUT_DIR ?? "/output")/entry.txt; does not delete the output directory itself
- [x] main.ts validates single-line and 1-240 chars before writing
- [x] Two runs in two separate temp output dirs produce byte-identical entry.txt (sha256 match)
- [x] LICENSE is MIT full text, copyright lixiong8703
- [x] .makefun/owner.json present with the wallet specified in the task brief
- [x] README.md carries the 3 live make.fun badges for this slug and repo, the entry text, price source + query time, and rationale
- [x] Repo created after 2026-12-09T00:00:00Z (verified via gh api created_at vs remote HEAD)
- [x] No entry full text copied into REQ.md / RULES.md / CANDIDATES.md
- [x] No submission performed by this R2 worker (R8 is the coordinator's step)
