import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode, TupleBuilder } from '@ton/core';

export class SeedMischieferInitData {

    constructor(readonly hackContract: Address) {
    }

    toCell(): Cell {
        return beginCell().storeAddress(this.hackContract).endCell();
    }
}

export class SeedMischieferContract implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static fromAddress(address: Address) {
        return new SeedMischieferContract(address);
    }

    static fromInit(config: SeedMischieferInitData, code: Cell, workchain = 0) {
        const data = config.toCell();
        const init = { code, data };
        return new SeedMischieferContract(contractAddress(workchain, init), init);
    }

    async send(provider: ContractProvider, via: Sender, value: bigint, body: Cell) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body: body,
        });
    }

    async getHackContract(provider: ContractProvider) : Promise<Address> {
        const result = await provider.get('hackContract', []);
        return result.stack.readAddress();
    }

    async getLastSeed(provider: ContractProvider) : Promise<bigint> {
        const result = await provider.get('lastSeed', []);
        return result.stack.readBigNumber();
    }
}