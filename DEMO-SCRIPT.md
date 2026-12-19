# Stellar Full Orbit — submission checklist + demo video script

Event: Stellar Hacks: Full Orbit, $10,000 pool, top 10 get $400–3000 XLM,
deadline 2026-12-29 20:00 UTC. Winners: KYC + W-8BEN.
DoraHacks: https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
(verify URL, categories, required fields on the page before submitting)

## Done locally (verified 2026-12-19)

- [x] `npm test` exit 0 — exact stroop split sums to total, intent validates
- [x] `npm run demo` exit 0 — 5 XLM -> worker 4.0 / reviewer 1.0
- [x] Real testnet tx confirmed:
      `bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040`
      https://stellar.expert/explorer/testnet/tx/bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040
      (memo agent-task-42, 2 payment ops 4 + 1 XLM, successful)
      Ephemeral testnet keypairs, secrets never saved; no mainnet wallet.

## GitHub repo material (parent agent pushes via browser)

Repo name suggestion: `stellar-agent-pay` under zyy2169969551-hash, public.
Files to push (verbatim, do not simplify):
- README.md
- package.json (+ package-lock.json)
- src/pay.mjs
- demo.mjs
- test.mjs
- scripts/testnet-pay.mjs
- DEMO-SCRIPT.md
- .gitignore (node_modules/)
Do NOT push node_modules. About: description "AI agents pay each other per
task on Stellar testnet — exact stroop splits + real testnet tx", website =
DoraHacks event page once verified, topics: stellar, testnet, ai-agents,
payments.

## Demo video script (~90 seconds, screen recording, no voiceover needed —
## captions on screen)

1. (0:00) Title card: "Stellar Agent Pay — agents pay agents, per task."
2. (0:10) Terminal: `npm test` -> "stellar tests ok" (exact split, no
   rounding loss).
3. (0:25) Terminal: `npm run demo` -> 5 XLM split worker 4.0 / reviewer 1.0.
4. (0:40) Terminal: `npm run testnet` -> friendbot funds 3 ephemeral
   accounts, submits ONE transaction with both payments + memo
   agent-task-42, prints TX_HASH.
5. (1:05) Browser: open stellar.expert testnet tx page, highlight
   successful, 2 operations, 4 + 1 XLM, memo.
6. (1:20) End card: repo URL + "testnet only, no mainnet funds" +
   tx hash.

## Still missing (browser / user steps)

1. Push public GitHub repo (files above).
2. Record + upload demo video (script above); paste link into README/DoraHacks.
3. DoraHacks: register for the event, create Build, fill GitHub repo link,
   tx hash/explorer link, demo video link, submit before
   2026-12-29 20:00 UTC. Verify required fields on page first.
4. If placed top 10: user personally does KYC + W-8BEN (do not fake).
