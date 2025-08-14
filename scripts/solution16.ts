import '@ton/test-utils';
import { Address, beginCell, Contract, ContractProvider, toNano, TupleBuilder } from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';
import { SeedMischieferContract } from '../wrappers/16SeedMischiefer';
import { crc32 } from 'node:zlib';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQCQVeFLrv1Wjw8HjIIDix7spFcU15KSYJXui76VUvYS5MKa');

    const mischieferAddress = Address.parse('kQApLV_3rzl_08II0GRrFjxbypPJEnpkdh3sMsuq8LZpogV4');
    const mischiefBody = beginCell()
        .storeUint(0b111111, 32)
        .storeUint(30927488269448545696334602335658888541019703953090381249529138244794502850464n, 256)
        // .storeStringTail("mischief")
        .endCell();
    // await sender.send({ value: toNano('0.01'), to: mischieferAddress, body: mischiefBody });
    const mischiefManagerContract = SeedMischieferContract.fromAddress(mischieferAddress);
    const mischiefManager = provider.open(mischiefManagerContract);
    console.log('hack contract', await mischiefManager.getHackContract());
    console.log('last seed', await mischiefManager.getLastSeed());

    const unlockBody = beginCell()
        .storeUint(crc32('op::unlock'), 32)
        .storeUint(100624171883564863072177557130478461747424103712457745313448848142277445292318n, 256)
        .endCell();
    // await sender.send({ value: toNano('0.01'), to: hackAddress, body: unlockBody });
    const hackContract = provider.open(HackContract.fromAddress(hackAddress));
    // await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('locked', await hackContract.getLocked());
    console.log('seed', await hackContract.getSeed());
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

    async getSeed(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('seed', builder.build())).stack;
        return source.readBigNumber();
    }
}

//30927488269448545696334602335658888541019703953090381249529138244794502850464n
//91215276220570635102427574311039989704530780156378503715394648136183770693018n