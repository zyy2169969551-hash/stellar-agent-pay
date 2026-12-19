// Real Stellar TESTNET payment: ephemeral keypairs (secrets never saved),
// friendbot funding, one transaction splitting 5 XLM worker 80% / reviewer 20%.
// Testnet only — no mainnet funds, no real wallet.
import * as StellarSdk from '@stellar/stellar-sdk';
import { splitPayment, friendbot } from '../src/pay.mjs';

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');

const payer = StellarSdk.Keypair.random();
const worker = StellarSdk.Keypair.random();
const reviewer = StellarSdk.Keypair.random();

for (const kp of [payer, worker, reviewer]) {
  await friendbot(kp.publicKey());
  console.log('friendbot funded', kp.publicKey());
}

const splits = splitPayment(50_000_000, [
  { destination: worker.publicKey(), weight: 80 },
  { destination: reviewer.publicKey(), weight: 20 },
]);
console.log('splits', splits);

const account = await server.loadAccount(payer.publicKey());
const tx = new StellarSdk.TransactionBuilder(account, {
  fee: StellarSdk.BASE_FEE,
  networkPassphrase: StellarSdk.Networks.TESTNET,
})
  .addOperation(StellarSdk.Operation.payment({
    destination: splits[0].destination,
    asset: StellarSdk.Asset.native(),
    amount: splits[0].amountXLM,
  }))
  .addOperation(StellarSdk.Operation.payment({
    destination: splits[1].destination,
    asset: StellarSdk.Asset.native(),
    amount: splits[1].amountXLM,
  }))
  .addMemo(StellarSdk.Memo.text('agent-task-42'))
  .setTimeout(120)
  .build();

tx.sign(payer);
const xdr = tx.toEnvelope().toXDR('base64');
console.log('TX_HASH_LOCAL', tx.hash().toString('hex'));
let res = null;
try {
  const r = await fetch('https://horizon-testnet.stellar.org/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ tx: xdr }),
    signal: AbortSignal.timeout(120000),
  });
  res = await r.json();
  console.log('submit status', r.status);
} catch (e) {
  console.log('submit fetch error (may still land):', e.message);
}
if (!res?.hash) {
  // Poll payer transactions for our memo
  for (let i = 0; i < 12 && !res?.hash; i++) {
    await new Promise((s) => setTimeout(s, 5000));
    const r = await fetch(`https://horizon-testnet.stellar.org/accounts/${payer.publicKey()}/transactions?order=desc&limit=5`);
    const d = await r.json();
    const hit = d?._embedded?.records?.find((t) => t.memo === 'agent-task-42' && t.successful);
    if (hit) res = hit;
    console.log('poll', i, hit ? 'found' : 'not yet');
  }
}
if (!res?.hash) { console.error('TX_NOT_CONFIRMED'); process.exit(2); }
console.log('TX_HASH', res.hash);
console.log('TX_LINK', `https://stellar.expert/explorer/testnet/tx/${res.hash}`);
console.log('PAYER', payer.publicKey());
console.log('WORKER', worker.publicKey());
console.log('REVIEWER', reviewer.publicKey());
