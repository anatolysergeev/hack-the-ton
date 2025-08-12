import { NetworkProvider } from '@ton/blueprint';
import { Address, toNano } from '@ton/core';
import { MischiefManager, Deploy } from '../build/09GatekeeperMischiefer/tact_MischiefManager';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) {
        throw new Error('Sender address is required');
    }

    const hackContract = Address.parse("EQB8ooiVToIa6Ve7HXrdRWs5VrGU9Qw8PnSwk2tUhduvDvX-")
    const initInfo = await MischiefManager.fromInit(hackContract);
    const mischiefManager = provider.open(initInfo);

    const deployMsg: Deploy = { $$type: 'Deploy', queryId: BigInt(1) }
    await mischiefManager.send(sender, { value: toNano('0.01') }, deployMsg);

    await provider.waitForDeploy(mischiefManager.address);

    console.log('balance', await mischiefManager.getBalance());
}
