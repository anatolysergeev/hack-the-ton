import '@ton/test-utils';
import { Address, beginCell, Contract, ContractProvider, crc32c, fromNano, toNano, TupleBuilder } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';
import { crc32 } from 'node:zlib';
import { LogicalMischieferContract } from '../wrappers/15LogicalMischiefer';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQAeYtFcQwzn1iupjixrvVltNxe1ExgFX3BsOrDFLReJtcnV');

    // const changeDestination = beginCell().storeUint(crc32('op::any'), 32).endCell();
    // await sender.send({ value: toNano('0.01'), to: hackAddress, body: changeDestination });

    const mischieferAddress = Address.parse('kQCZ3r3hzPn4rQF3NaVYQ2zblYfWNXBqspqayei7U-lgRSdc');
    // const mischiefBody = beginCell().storeStringTail("mischief").endCell();
    // await sender.send({ value: toNano('0.07'), to: mischieferAddress, body: mischiefBody });


    const mischieferContract = provider.open(LogicalMischieferContract.createFromAddress(mischieferAddress));
    console.log('hack address', await mischieferContract.getHackContract().then(a => a.toString()));

    const hackContract = provider.open(HackContract.fromAddress(hackAddress));

    console.log('locked', await hackContract.getLocked());
    console.log('previous logical time', await hackContract.getPrevLogicalTime().then(it => it.toString()));
    console.log('logical time diff', await hackContract.getLogicalTimeDiff().then(it => it.toString()));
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

    async getPrevLogicalTime(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('prevLogicalTime', builder.build())).stack;
        return source.readBigNumber();
    }

    async getLogicalTimeDiff(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('logicalTimeDiff', builder.build())).stack;
        return source.readBigNumber();
    }

}
