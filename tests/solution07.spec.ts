import '@ton/test-utils';
import {printTransactionFees} from '@ton/sandbox';
import {Cell, fromNano, toNano} from '@ton/core';
import {Address, TonClient} from '@ton/ton';


it('solutions7', async () => {
  const endpoint = "https://testnet.toncenter.com/api/v2/jsonRPC"

  const client = new TonClient({endpoint});
  const address = Address.parse('kQBvQ6viw1QS62rN7zjgOaDMTtRAoYOxmHqKXzVtYjVP3JUk');
  const contractState = await client.getContractState(address);
  const tokenBalance = await client.runMethod(address, "balance")
  const tt = (fromNano(4166856))
  console.log("ton need   " + toNano("1000"))
  console.log("ton need   " + tt)
  console.log("token balance   " + fromNano(tokenBalance.stack.readNumber()))
  console.log("balance " + fromNano(contractState.balance))
  console.log("last\n" + contractState.lastTransaction?.hash + "\n" + contractState.lastTransaction?.lt)

  await new Promise(f => setTimeout(f, 2000));



  const addressMain = Address.parse('kQAz8F-QwtzeDV2OoLnNUqU5GFePG3GOiSTRoddpbSbjbXX0');
  const contractStateMain = await client.getContractState(addressMain);
  console.log("main balance " + fromNano(contractStateMain.balance))
  console.log("main last\n" + contractStateMain.lastTransaction?.hash + "\n" + contractStateMain.lastTransaction?.lt)

});

// token balance  0.004166856
// balance 0.004153867
// main balance 0.088689767

// token balance 0.092856174
// balance 0.004153618
// main balance 0.173321699

// token balance  0.266177111
// balance 0.004153216
// main balance 0.25795332

// send 5 ton
// token balance  0.52413016
// balance 0.004153061
// main balance 5.242585432

// send 0.01 ton
// token balance  5.766715506
// balance  0.004153012
// main balance 5.242585336

// -- withdraw
// token balance  5.766715506
// balance  0.004153012
// main balance 0.004153012