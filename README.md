# Stellar Agent Pay

[![License: MIT](https://img.shields.io/github/license/zyy2169969551-hash/stellar-agent-pay)](LICENSE) [![Top language](https://img.shields.io/github/languages/top/zyy2169969551-hash/stellar-agent-pay)](https://github.com/zyy2169969551-hash/stellar-agent-pay) [![Last commit](https://img.shields.io/github/last-commit/zyy2169969551-hash/stellar-agent-pay)](https://github.com/zyy2169969551-hash/stellar-agent-pay/commits/main)

AI agents pay each other per task on the Stellar testnet: exact stroop
splits (worker / reviewer / platform), expiring payment intents with memo,
a friendbot funding helper, and a real end-to-end testnet split payment.

Testnet only — no mainnet funds, no real wallet. Secrets for the demo are
generated in memory and never saved.

Built for Stellar Hacks: Full Orbit.

## Install

Requires Node.js 18+.

```sh
git clone https://github.com/zyy2169969551-hash/stellar-agent-pay.git
cd stellar-agent-pay
npm install
```

## Usage

```sh
npm test          # unit tests: exact split + payment intent
npm run demo      # print a 5 XLM split, worker 80% / reviewer 20%
npm run testnet   # REAL testnet payment: ephemeral keypairs, friendbot
                  # funding, one tx with 2 payment ops (4 + 1 XLM)
```

## API

All exports live in `src/pay.mjs`.

### `splitPayment(totalStroops, recipients)`

Split an integer amount of stroops (1 XLM = 10,000,000 stroops) by weight.
Integer arithmetic only; the last recipient takes the remainder, so the
parts always sum exactly to the total — no stroop is created or lost.

```js
import { splitPayment } from './src/pay.mjs';

splitPayment(50_000_000, [
  { destination: 'G...WORKER',   weight: 80 },
  { destination: 'G...REVIEWER', weight: 20 },
]);
// [
//   { destination: 'G...WORKER',   amountStroops: 40000000, amountXLM: '4.0000000' },
//   { destination: 'G...REVIEWER', amountStroops: 10000000, amountXLM: '1.0000000' },
// ]
```

Throws if `totalStroops` is not a positive safe integer.

### `paymentIntent({ from, to, amountXLM, memo, expiresInSec = 300, now })`

Build a validated, expiring payment intent an agent can hand to a signer.
Validates both Stellar public keys (`G` + 55 base32 chars), requires a
positive amount, truncates the memo to Stellar's 28-byte text-memo limit.

```js
import { paymentIntent } from './src/pay.mjs';

paymentIntent({ from: 'G...PAYER', to: 'G...WORKER', amountXLM: 4, memo: 'agent-task-42' });
// { network: 'testnet', horizon: 'https://horizon-testnet.stellar.org',
//   from, to, amountXLM: 4, memo: 'agent-task-42',
//   expiresAt: '<ISO timestamp>', status: 'awaiting_signature' }
```

### `friendbot(publicKey, fetchFn = fetch)`

Fund a testnet account from friendbot. Returns the parsed JSON response;
throws on a non-OK status. `fetchFn` is injectable for tests.

## Architecture

```
src/pay.mjs            core library: splitPayment, paymentIntent, friendbot
scripts/testnet-pay.mjs  end-to-end: ephemeral keypairs -> friendbot funding
                         -> one transaction, two payment ops + memo, signed
                         and submitted to Horizon testnet, hash confirmed
                         (polls by memo if the submit response is lost)
demo.mjs               offline split demo, no network
test.mjs               unit tests (node:assert, no test framework)
```

Design choices:

- **Exact money math.** Splits are computed in integer stroops, never
  floats; rounding remainder goes to the last recipient deterministically.
- **One transaction, many payees.** Worker/reviewer/platform are paid in a
  single Stellar transaction, so a task payout is atomic.
- **No stored secrets.** Demo keypairs are ephemeral and in-memory only.

## Verified testnet transaction

- Tx hash: `bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040`
- Explorer: https://stellar.expert/explorer/testnet/tx/bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040
- Horizon: https://horizon-testnet.stellar.org/transactions/bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040
- Successful, memo `agent-task-42`, 2026-12-19T08:54:40Z, 2 operations:
  - payer `GAOJBXRIK6VSUVWPTZ5R5DQGP5QXIS3C4AJQT525SGXGMBFGDMGQFHCK`
    -> worker `GDASNIBP2Q7D2AFPNCIRF4F6VNHM3IG3BU52WRJ4V3R2CQSXITJ7TFAH` 4.0000000 XLM
  - payer -> reviewer `GAWPB6DGFULIGGHOVCZ54AKSGW66NMD4T2ABFBYYNJMKKDL2B36JA7S6` 1.0000000 XLM

Demo video: https://youtu.be/j6KFyRDdH4A

## Tests

```sh
npm test
```

CI runs the same suite on every push and pull request
(`.github/workflows/ci.yml`, Node 18/20/22).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and PRs welcome.

## License

MIT — see [LICENSE](LICENSE).
