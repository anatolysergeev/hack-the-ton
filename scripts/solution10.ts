import '@ton/test-utils';
import { Address, fromNano, toNano } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';
import { MischiefManager } from '../build/10BruteforceMischiefer/tact_MischiefManager';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');


    const hackContract = Address.parse("EQBNI7aWCy8-q_Tt2HJ4AH1e8FJqo3GQ0L_QTWmhAw7OEd-C")
    const mischiefManagerContract = await MischiefManager.fromInit(hackContract);
    const mischiefManager = provider.open(mischiefManagerContract)

    // await mischiefManager.send(sender, { value: toNano('2.015') }, null);


    // console.log('mapA', await mischiefManager.getMapA());
    // console.log('mapB', await mischiefManager.getMapB());
    // console.log('mapC', await mischiefManager.getMapC());
    // console.log('mapD', await mischiefManager.getMapD());

    console.log('balance before', fromNano(await mischiefManager.getBalance()));
    await mischiefManager.send(sender, { value: toNano('0.01') }, 'withdraw');
    console.log('balance after', fromNano(await mischiefManager.getBalance()));
}
