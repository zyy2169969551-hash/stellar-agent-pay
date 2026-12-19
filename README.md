# Stellar Agent Pay — Stellar Hacks: Full Orbit ($10,000, deadline 2026-12-29 20:00 UTC)

AI agents pay each other per task on Stellar testnet: payment intents with
expiry+memo, exact stroop splits (worker/reviewer/platform), friendbot
funding helper, and a real testnet split payment. No mainnet funds.

## Run

```sh
npm install
npm test          # unit tests: exact split + payment intent
npm run demo      # 5 XLM split worker 80% / reviewer 20%
npm run testnet   # REAL testnet payment: ephemeral keypairs, friendbot
                  # funding, one tx with 2 payment ops (4 + 1 XLM)
```

Node 18+. Testnet secrets are generated in memory only and never saved.

## Verified testnet transaction

- Tx hash: `bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040`
- Explorer: https://stellar.expert/explorer/testnet/tx/bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040
- Horizon: https://horizon-testnet.stellar.org/transactions/bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040
- Successful, memo `agent-task-42`, 2026-12-19T08:54:40Z, 2 operations:
  - payer `GAOJBXRIK6VSUVWPTZ5R5DQGP5QXIS3C4AJQT525SGXGMBFGDMGQFHCK`
    -> worker `GDASNIBP2Q7D2AFPNCIRF4F6VNHM3IG3BU52WRJ4V3R2CQSXITJ7TFAH` 4.0000000 XLM
  - payer -> reviewer `GAWPB6DGFULIGGHOVCZ54AKSGW66NMD4T2ABFBYYNJMKKDL2B36JA7S6` 1.0000000 XLM

## How it works

- `src/pay.mjs` — `splitPayment(totalStroops, recipients)`: exact integer
  stroop split, last recipient takes the remainder so the sum always
  equals the total. `paymentIntent(...)`: validated, expiring intent with
  memo. `friendbot(publicKey)`: testnet funding helper.
- `scripts/testnet-pay.mjs` — end-to-end: generate payer/worker/reviewer,
  friendbot-fund all three, build one transaction with both split
  payments + memo, sign, submit to Horizon testnet, confirm the hash.

## Submission status

- [x] Local tests + demo pass (exit 0)
- [x] Real testnet tx submitted and confirmed (hash above)
- [ ] Public GitHub repo pushed (parent agent, browser)
- [ ] Demo video recorded (script in `DEMO-SCRIPT.md`)
- [ ] DoraHacks registration + submission before 2026-12-29 20:00 UTC:
      https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
      (verify URL/rules on page). Winner KYC/W-8BEN if placed.
