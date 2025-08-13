import { compile, NetworkProvider } from '@ton/blueprint';
import { Address, beginCell, toNano } from '@ton/core';
import { Deploy, MischiefManager } from '../build/10BruteforceMischiefer/tact_MischiefManager';
import { LogicalMischieferConfig, LogicalMischieferContract } from '../wrappers/15LogicalMischiefer';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) {
        throw new Error('Sender address is required');
    }

    const hackContract = Address.parse("EQAeYtFcQwzn1iupjixrvVltNxe1ExgFX3BsOrDFLReJtcnV")
    const initData = new LogicalMischieferConfig(hackContract)
    const initCode = await compile('15LogicalMischiefer')
    const initInfo = LogicalMischieferContract.createFromConfig(initData,  initCode);
    const mischiefManager = provider.open(initInfo);

    await mischiefManager.send(sender, toNano('0.01'), beginCell().endCell());
    await provider.waitForDeploy(mischiefManager.address);

    console.log('hack address', await mischiefManager.getHackContract());
}
