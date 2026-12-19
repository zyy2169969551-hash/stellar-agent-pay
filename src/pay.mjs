export function splitPayment(totalStroops, recipients){
  if(!Number.isSafeInteger(totalStroops)||totalStroops<=0) throw new Error('total must be positive integer stroops');
  const wsum=recipients.reduce((a,r)=>a+r.weight,0);
  let allocated=0;
  return recipients.map((r,i)=>{
    const amt=i===recipients.length-1? totalStroops-allocated : Math.floor(totalStroops*r.weight/wsum);
    allocated+=amt; return {destination:r.destination, amountStroops:amt, amountXLM:(amt/1e7).toFixed(7)};
  });
}
export function paymentIntent({from,to,amountXLM,memo,expiresInSec=300,now=Date.now()}){
  if(!/^G[A-Z2-7]{55}$/.test(from)||!/^G[A-Z2-7]{55}$/.test(to)) throw new Error('invalid Stellar public key');
  if(!(amountXLM>0)) throw new Error('amount>0');
  return {network:'testnet',horizon:'https://horizon-testnet.stellar.org',from,to,amountXLM,memo:String(memo||'').slice(0,28),expiresAt:new Date(now+expiresInSec*1000).toISOString(),status:'awaiting_signature'};
}
export async function friendbot(publicKey,fetchFn=fetch){
  const r=await fetchFn(`https://friendbot.stellar.org?addr=${encodeURIComponent(publicKey)}`);
  if(!r.ok) throw new Error('friendbot '+r.status); return r.json();
}
