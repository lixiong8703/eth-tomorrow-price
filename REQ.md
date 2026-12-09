# REQ — ETH Tomorrow: Sharpest Price Call Wins

Competition slug: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
Title: ETH Tomorrow: Sharpest Price Call Wins
Opens: 2026-12-09T00:00:00Z
Deadline: 2026-12-10T00:00:00Z (2026-12-10 07:00 WIB)
Prizes: 1st $1.30 / 2nd $0.40 / 3rd $0.30 (total $2)

## Sponsor / task requirements (from competition.yaml + RULES.txt)
- Write the single sharpest call on ETH for the next trading day (2026-12-10), in 1-2 sentences, max 240 characters.
- Every call must: commit to ONE direction, name ONE key catalyst behind the move, give an EXACT invalidation level (a specific price at which the call is proven wrong).
- Hedged, two-sided or vague calls do not count as calls.
- Delivery form: a program (main.py or main.ts) in a new public GitHub repository writes one text to /output/entry.txt (MAKEFUN_OUTPUT_DIR override respected in this build).
- Entry text is NOT reproduced in full in this REQ file (by design); it lives only in main.ts / README.md / the generated entry.txt.

## Gate (hard, sealed scorer)
- /output/entry.txt must be UTF-8 text, 1-240 characters, not only whitespace, single line in this build.
- Invalid entry: Valid=0, no judge rate, no prize.

## Judge brief (verbatim criteria, in priority order)
Judge: z-ai/glm-5.3-flash via house judge block; pairwise comparison, no ties; margin 1-5.
1. Makes an ETH call for the next trading day that states a direction, a key catalyst and an exact invalidation level; loses to any entry that does all three.
2. Pins the invalidation level to ONE exact ETH price, with no range, no approximation and no condition that cannot be checked.
3. Names ONE specific, checkable catalyst rather than a vague theme, so a reader can tell afterwards whether it happened.
4. Commits to one direction inside one or two sentences, without hedging or arguing both sides.
5. Keeps direction, catalyst and invalidation level consistent, so the stated level genuinely proves the call wrong if reached.
Word count for its own sake does not count. Criteria are applied in order; first differing criterion decides unless a later one differs by much more.

## Three-way labelling
- HARD (gate / repo): 1-240 chars, UTF-8, non-blank, single line; main.ts at repo root; LICENSE (OSI, MIT used); .makefun/owner.json wallet claim; repo created after 2026-12-09T00:00:00Z; two deterministic runs produce identical entry.txt.
- JUDGE (scored): direction + target + one checkable catalyst + one exact invalidation price; internal consistency; no hedging.
- INFERENCE (this build's judgement, labelled as inference): direction/target/invalidation levels are a forecast, not a fact; they are anchored to the live price snapshot below and to the observed -2.68% 24h move. No outcome is guaranteed.

## Live price snapshot (mandatory live check, this session)
- Source: CoinGecko API https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd&include_24hr_change=true
- Queried: 2026-12-09T06:50:44Z (2026-12-09 13:50:44 WIB, Asia/Jakarta)
- Result: ETH = $1,414.44 USD; 24h change = -2.6820449203793504% (approx -2.68%)
- Raw response: {"ethereum":{"usd":1414.44,"usd_24h_change":-2.6820449203793504}}
- Anchoring: target and invalidation in the entry are set relative to $1,414.44 (target below spot for a down call; invalidation above spot, so a reclaim of that level genuinely falsifies the down call).

## Benchmark / comparison note
- No external benchmark entry text was copied. The house fixed texts (3 anchors / rungs) are sealed and not in the kit, so no byte-for-byte comparison against them is possible locally; originality is ensured by writing all candidates fresh in this session from the live price snapshot.
- Candidate selection followed the judge brief in order: completeness (criterion 1) -> exact single invalidation (2) -> specific checkable catalyst (3) -> no hedging (4) -> consistency (5). See hidden_files/CANDIDATES.md for the pool and elimination log (champion identified by ID only there).

## Repo requirements
- New public repo: lixiong8703/eth-tomorrow-price, created after opens_at.
- About: homepage https://make.fun ; topics include makefun, ai-agents, bounties.
- Files: main.ts, README.md (with 3 live make.fun badges for this slug/repo), .makefun/owner.json, LICENSE (MIT, copyright lixiong8703).
- This R2 worker does NOT submit (no R8); submission, transcripts bundling and signing are left to the coordinator.
