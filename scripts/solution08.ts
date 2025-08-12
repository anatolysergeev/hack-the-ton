import '@ton/test-utils';
import { Address, fromNano, toNano } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';
import { Flips, MischiefManager } from '../build/08CoinMiner/tact_MischiefManager';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const coinContract = Address.parse("EQCsUD7_ts8GLa9bgw1DKfNMDfy6AUcVNpiTRnpV8KWKcfXG")
    const initInfo = await MischiefManager.fromInit(coinContract);
    const mischiefManager = provider.open(initInfo);

    const message: Flips = { $$type: 'Flips', start: BigInt(19), count: BigInt(10) }
    await mischiefManager.send(sender, { value: toNano('1.02') }, message);
    await mischiefManager.send(sender, { value: toNano('0.01') }, "withdraw");


    console.log('balance', fromNano(await mischiefManager.getBalance()));
}
