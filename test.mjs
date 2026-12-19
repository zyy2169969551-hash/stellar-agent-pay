import assert from 'node:assert'; import {splitPayment,paymentIntent} from './src/pay.mjs';
const s=splitPayment(10000001,[{destination:'A',weight:1},{destination:'B',weight:2}]);
assert.equal(s.reduce((a,x)=>a+x.amountStroops,0),10000001);
const k='G'+'A'.repeat(55); assert.equal(paymentIntent({from:k,to:k,amountXLM:1,memo:'agent-task-42'}).status,'awaiting_signature');
console.log('stellar tests ok',s);
