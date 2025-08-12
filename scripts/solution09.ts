import '@ton/test-utils';
import { Address, fromNano, toNano } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';
import { MischiefManager } from '../build/09GatekeeperMischiefer/tact_MischiefManager';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const mischiefManagerAddress = Address.parse("kQDjytEj8Oo5FvdrHhxX_v3GKQgMGGt7ZeUbKufaZyOskf2i")
    const mischiefManagerContract = MischiefManager.fromAddress(mischiefManagerAddress);
    const mischiefManager = provider.open(mischiefManagerContract)

    await mischiefManager.send(sender, { value: toNano('0.015') }, null);

    console.log('balance', fromNano(await mischiefManager.getBalance()));
}
