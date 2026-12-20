# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- README with install, usage, API reference, and architecture notes.
- MIT LICENSE, CONTRIBUTING guide, issue/PR templates.
- CI workflow running tests and demo on Node 18/20/22.
- package.json metadata (license, repository, keywords, engines).

## [0.1.0] - 2026-12-19

### Added
- `splitPayment`: exact integer-stroop weighted splits, remainder to the
  last recipient.
- `paymentIntent`: validated, expiring payment intents with memo.
- `friendbot`: testnet funding helper with injectable fetch.
- `scripts/testnet-pay.mjs`: end-to-end real testnet split payment
  (4 + 1 XLM, memo `agent-task-42`), confirmed on Horizon testnet:
  `bca636f00cb9d217da8b1fcc3f62ff74fedbb06ccf138c5e8255657ef1cb7040`.
- Unit tests and offline demo.
