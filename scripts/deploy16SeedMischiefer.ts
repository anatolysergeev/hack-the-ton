import { compile, NetworkProvider } from '@ton/blueprint';
import { Address, beginCell, toNano } from '@ton/core';
import { Deploy, MischiefManager } from '../build/10BruteforceMischiefer/tact_MischiefManager';
import { LogicalMischieferConfig, LogicalMischieferContract } from '../wrappers/15LogicalMischiefer';
import { SeedMischieferContract, SeedMischieferInitData } from '../wrappers/16SeedMischiefer';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) {
        throw new Error('Sender address is required');
    }

    const hackContract = Address.parse("EQCQVeFLrv1Wjw8HjIIDix7spFcU15KSYJXui76VUvYS5MKa")
    const initData = new SeedMischieferInitData(hackContract)
    const initCode = await compile('16SeedMischiefer')
    const mischiefManagerContract = SeedMischieferContract.fromInit(initData,  initCode);
    const mischiefManager = provider.open(mischiefManagerContract);

    await mischiefManager.send(sender, toNano('0.01'), beginCell().endCell());
    await provider.waitForDeploy(mischiefManager.address);

    console.log('hack address', await mischiefManager.getHackContract());
}
