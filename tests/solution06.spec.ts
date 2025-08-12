import '@ton/test-utils';
import {printTransactionFees} from '@ton/sandbox';
import {Cell} from '@ton/core';
import {Address, TonClient} from '@ton/ton';


it('solutions6', async () => {
  const endpoint = "https://testnet.toncenter.com/api/v2/jsonRPC"

  const client = new TonClient({endpoint});
  const address = Address.parse('kQAOpd_Q6sUrLGNqYymR7b8Edy5aqPUyzdc_z4xKuOHVA_Mh');
  const transactions = await client.getTransactions(address, {limit: 10});
  console.log("length " + transactions.length)

  printTransactionFees(transactions)
  const base64 = "te6ccgECEQEAAyUAAYvAAodtGm2HSl4Xgg91MrLOEigJRl8Esij7Q5rZ4s0KS+9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhFXWw3eAQEBwAIBBaGnXwMBFP8A9KQT9LzyyAsEAgFiBQYC6tAB0NMDAXGwowH6QAEg10mBAQu68uCIINcLCiCBBP+68tCJgwm68uCIVFBTA28E+GEC+GLbPFUT2zzy4ILI+EMBzH8BygBVMFBDINdJgQELuvLgiCDXCwoggQT/uvLQiYMJuvLgiM8WgQEBzwASyx/KAMntVA4HAgEgDA0C7u2i7fsBkjB/4HAh10nCH5UwINcLH94gghAhlNqOuo4cMNMfAYIQIZTajrry4IHTHwExgW3eMiK68vRwf+AgghCUapi2uo6oMNMfAYIQlGqYtrry4IHTPwExyAGCEK/5D1dYyx/LP8n4QgFwbds8f+DAAJEw4w1wCAkBOm1tIm6zmVsgbvLQgG8iAZEy4hAkcAMEgEJQI9s8CgGu+QGC8LkqsbNQSgkubhC5C+uFp865kEUrpzwJN1vy3SpWy89/uo6v+EJwgEBwi0cGVla4JcAAyFmCEG3ze01QA8sfyFjPFskBzMoAyRRDMG1t2zx/2zHgCgHKyHEBygFQBwHKAHABygJQBSDXSYEBC7ry4Igg1wsKIIEE/7ry0ImDCbry4IjPFlAD+gJwAcpoI26zkX+TJG6z4pczMwFwAcoA4w0hbrOcfwHKAAEgbvLQgAHMlTFwAcoA4skB+wALAJh/AcoAyHABygBwAcoAJG6znX8BygAEIG7y0IBQBMyWNANwAcoA4iRus51/AcoABCBu8tCAUATMljQDcAHKAOJwAcoAAn8BygACyVjMAhG+zb7Z5tnjYgwODwARvhX3aiaGkAAMAeztRNDUAfhj0gABji36QAEg10mBAQu68uCIINcLCiCBBP+68tCJgwm68uCIAYEBAdcA0x/SAFUwbBTg+CjXCwqDCbry4In6QAEg10mBAQu68uCIINcLCiCBBP+68tCJgwm68uCIAYEBAdcAgQEB1wBVIAPRWNs8EAACIAACfw=="
  const statInitBase = Cell.fromBase64(base64)
  const tx = transactions[5]
  const inMsg = tx.inMessage;
  const init = inMsg?.init
  const data = init?.data as Cell
  const hash1 = data.toBoc().toString("base64")
  const hash2 = statInitBase.toBoc().toString("base64")
  const slice = statInitBase.beginParse()

  console.log('hash:', base64);
  console.log('hash1:', hash1);
  console.log('hash2:', hash2);

  console.log('Found message:', inMsg);
  console.log('Found init info:', init);
  console.log('Found init data:', data);

  // const op = slice.loadUintBig(267)

  console.log('offset bits:', slice.offsetBits);
  console.log('remaining bits:', slice.remainingBits);
  slice.loadBits(557 - 32)
  const initAddress = slice.remainingBits
  // const nonce = slice.loadInt(32)
  const password = slice.loadUint(32)
  // const password1 = slice.loadUint(32)

  console.log('Found init address:', initAddress);
  // console.log('Found init nonce:', nonce);
  console.log('Found init password:', password); // 720069051
  // console.log('Found init password:', password1);

  if (inMsg?.body?.hash().toString('hex') === 'YOUR_HASH') {
    console.log('Found message:', inMsg);
    // Proceed to decode the body
  }
});
