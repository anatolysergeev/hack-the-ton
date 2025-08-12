import { NetworkProvider } from '@ton/blueprint';
import { Address, toNano } from '@ton/core';
import { Deploy, MischiefManager } from '../build/08CoinMiner/tact_MischiefManager';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) {
        throw new Error('Sender address is required');
    }

    const coinContract = Address.parse("EQCsUD7_ts8GLa9bgw1DKfNMDfy6AUcVNpiTRnpV8KWKcfXG")
    const initInfo = await MischiefManager.fromInit(coinContract);
    const mischiefManager = provider.open(initInfo);

    const deployMsg: Deploy = { $$type: 'Deploy', queryId: BigInt(1) }
    await mischiefManager.send(sender, { value: toNano('0.01') }, deployMsg);

    await provider.waitForDeploy(mischiefManager.address);

    console.log('balance', await mischiefManager.getBalance());
}
