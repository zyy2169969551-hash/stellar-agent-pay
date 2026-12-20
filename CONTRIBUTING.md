# Contributing

Thanks for your interest in Stellar Agent Pay.

## Setup

Requires Node.js 18+.

```sh
git clone https://github.com/zyy2169969551-hash/stellar-agent-pay.git
cd stellar-agent-pay
npm install
npm test
```

## Ground rules

- Testnet only. Never commit secrets, secret keys, or mainnet credentials;
  demo keypairs must stay ephemeral and in memory.
- Money math stays in integer stroops — no float amounts in split logic.
- Keep the core library dependency-light (`src/pay.mjs` has no imports).

## Making a change

1. Open an issue first for anything beyond a small fix, so we can agree on
   the approach.
2. Fork, branch, and make the change with a test in `test.mjs` covering it.
3. Run `npm test` and `npm run demo`; both must pass (CI runs them on
   Node 18/20/22).
4. Open a pull request describing what changed and why. Link the issue.

## Reporting bugs

Use the bug report template. Include the command you ran, what you expected,
what happened, and your Node version. For testnet payment failures, include
the transaction hash or memo if you have one — never a secret key.
